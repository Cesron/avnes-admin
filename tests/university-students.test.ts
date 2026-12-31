import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  editUniversityStudentSchema,
  type UniversityStudentFormValues,
  universityStudentSchema,
} from "../src/app/(main)/university-students/_lib/university-student.schema";
import { PAGE_SIZE } from "../src/lib/pagination";
import { hasAccess } from "../src/lib/permissions";
import { sql } from "../src/lib/sql";
import { getUniversities } from "../src/services/universities/get-universities";
import {
  createUniversity,
  updateUniversity,
} from "../src/services/universities/save-university";
import { getFamilyUniversityStudents } from "../src/services/university-students/get-family-university-students";
import { getUniversityStudent } from "../src/services/university-students/get-university-student";
import { getUniversityStudents } from "../src/services/university-students/get-university-students";
import {
  createUniversityStudent,
  updateUniversityStudent,
} from "../src/services/university-students/save-university-student";
import { CustomError } from "../src/utils/custom-error";
import {
  getCurrentYear,
  getGraduationCountdown,
} from "../src/utils/graduation";

const id = (n: number) =>
  `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const status = (code: number) => (error: unknown) =>
  error instanceof CustomError && error.statusCode === code;

const values: UniversityStudentFormValues = {
  code: "U2701",
  name: "Ana Rivera",
  penpalCode: "361",
  universityId: id(1),
  career: "Psicología",
  expectedGraduationYear: "2031",
  status: "active",
  statusReason: "",
  photoUrl: "",
  comments: "",
  birthDate: "",
  phone: "",
  email: "",
  supporter: "",
  schoolReportUrl: "",
  about: "",
};
const input = (changes: Partial<UniversityStudentFormValues> = {}) =>
  universityStudentSchema.parse({ ...values, ...changes });
const issues = (changes: Partial<UniversityStudentFormValues>) =>
  universityStudentSchema
    .safeParse({ ...values, ...changes })
    .error?.issues.map((issue) => issue.path[0]) ?? [];

test("only administrators reach the university module", () => {
  for (const route of [
    "/university-students",
    `/university-students/${id(1)}`,
    "/universities",
  ]) {
    assert.equal(hasAccess("admin", route), true);
    assert.equal(hasAccess("coordinator", route), false);
    assert.equal(hasAccess("mentor", route), false);
    assert.equal(hasAccess(null, route), false);
  }
});

test("graduation countdown uses calendar years in El Salvador", () => {
  assert.equal(getGraduationCountdown(2029, "active", 2026), "Faltan 3 años");
  assert.equal(getGraduationCountdown(2027, "active", 2026), "Falta 1 año");
  assert.equal(
    getGraduationCountdown(2026, "active", 2026),
    "Se gradúa este año",
  );
  assert.equal(
    getGraduationCountdown(2025, "unknown", 2026),
    "Fecha superada hace 1 año",
  );
  assert.equal(getGraduationCountdown(2029, "graduated", 2026), null);
  assert.equal(getGraduationCountdown(2029, "withdrew", 2026), null);
  assert.equal(getCurrentYear(new Date("2027-01-01T05:59:00Z")), 2026);
  assert.equal(getCurrentYear(new Date("2027-01-01T06:00:00Z")), 2027);
});

test("student form normalizes values and can validate its own output", () => {
  const parsed = input({ code: " u2701 " });
  assert.equal(parsed.code, "U2701");
  assert.equal(parsed.penpalCode, "0361");
  assert.equal(parsed.expectedGraduationYear, 2031);
  // The server action validates what the browser already transformed.
  assert.deepEqual(universityStudentSchema.parse(parsed), parsed);
  assert.equal(input({ penpalCode: "" }).penpalCode, "");
  assert.equal(
    editUniversityStudentSchema.safeParse({ ...parsed, id: "x" }).success,
    false,
  );
});

test("contact details share one format", () => {
  for (const phone of [
    "70001234",
    "7000-1234",
    "7000 1234 ",
    "+503 7000 1234",
    "0050370001234",
  ]) {
    assert.equal(input({ phone }).phone, "70001234");
  }
  assert.equal(input({ email: " Ana@Example.COM " }).email, "ana@example.com");
  for (const phone of ["7000123", "700012345", "10001234"]) {
    assert.deepEqual(issues({ phone }), ["phone"]);
  }
  assert.deepEqual(issues({ email: "ana@" }), ["email"]);
  assert.deepEqual(issues({ birthDate: "2999-01-01" }), ["birthDate"]);
  assert.deepEqual(issues({ birthDate: "2001-02-30" }), ["birthDate"]);
  assert.deepEqual(issues({ schoolReportUrl: "javascript:alert(1)" }), [
    "schoolReportUrl",
  ]);
});

test("student form rejects invalid values", () => {
  assert.deepEqual(issues({ code: "2701" }), ["code"]);
  assert.deepEqual(issues({ penpalCode: "12a" }), ["penpalCode"]);
  assert.deepEqual(issues({ expectedGraduationYear: "" }), [
    "expectedGraduationYear",
  ]);
  assert.deepEqual(issues({ expectedGraduationYear: "abcd" }), [
    "expectedGraduationYear",
  ]);
  assert.deepEqual(
    issues({ photoUrl: "https://drive.google.com/drive/folders/abc" }),
    ["photoUrl"],
  );
  assert.deepEqual(issues({ photoUrl: "javascript:alert(1)" }), ["photoUrl"]);
  assert.deepEqual(
    issues({ photoUrl: "https://drive.google.com/file/d/abc" }),
    [],
  );
  for (const needsReason of ["inactive", "not_eligible", "unknown"] as const) {
    assert.deepEqual(issues({ status: needsReason }), ["statusReason"]);
    assert.deepEqual(issues({ status: needsReason, statusReason: "work" }), []);
  }
  assert.deepEqual(issues({ name: "", status: "inactive" }).sort(), [
    "name",
    "statusReason",
  ]);
});

test(
  "university students: catalog, family link, filters, pagination and edits",
  { skip: !process.env.DB_HOST },
  async (t) => {
    const client = await sql.connect();
    // Runs the real migration in a throwaway schema that is always rolled back.
    const mocked = t.mock.method(
      sql,
      "query",
      async (query: string, params?: unknown[]) => {
        await client.query("SAVEPOINT statement");
        try {
          return await client.query(query, params);
        } catch (error) {
          await client.query("ROLLBACK TO SAVEPOINT statement");
          throw error;
        }
      },
    );
    try {
      await client.query("BEGIN");
      await client.query("CREATE SCHEMA university_test");
      await client.query("SET LOCAL search_path TO university_test, public");
      await client.query(`
        CREATE TABLE families (id uuid PRIMARY KEY, penpal_code char(4) UNIQUE,
          family_photo_url text, family_biography_url text, history text);
        CREATE TABLE children (id uuid PRIMARY KEY, name text, family_id uuid);
        INSERT INTO families (id, penpal_code) VALUES ('${id(11)}', '0361');
        INSERT INTO children VALUES ('${id(21)}', 'Noé Rivera', '${id(11)}');
      `);
      for (const name of ["students", "student-contact"]) {
        const migration = readFileSync(
          `src/db/migrations/2026-12-31-add-university-${name}.sql`,
          "utf8",
        );
        await client.query(migration.replace(/^(BEGIN|COMMIT);\r?$/gm, ""));
      }

      const udb = await createUniversity({ name: "Don Bosco", acronym: "UDB" });
      const ped = await createUniversity({
        name: "Pedagógica",
        acronym: "UPED",
      });
      await assert.rejects(
        createUniversity({ name: "PEDAGOGICA", acronym: "X1" }),
        status(409),
      );
      await assert.rejects(
        updateUniversity(ped.id, { name: "Otra", acronym: "udb" }),
        status(409),
      );
      await assert.rejects(
        updateUniversity(id(99), { name: "Otra", acronym: "X2" }),
        status(404),
      );

      const student = await createUniversityStudent(
        input({
          code: "U2001",
          name: "José Muñoz",
          universityId: udb.id,
          status: "inactive",
          statusReason: "unknown",
          birthDate: "2004-02-29",
          phone: "7000-1234",
        }),
      );
      const created = await getUniversityStudent(student.id);
      assert.equal(created?.birth_date, "2004-02-29");
      assert.equal(created?.phone, "70001234");
      assert.equal(created?.status_reason, "unknown");
      await assert.rejects(
        createUniversityStudent(input({ code: "U2001", universityId: udb.id })),
        status(409),
      );
      await assert.rejects(
        createUniversityStudent(input({ code: "U2099", universityId: id(99) })),
        status(400),
      );

      const total = PAGE_SIZE * 2 + 3;
      for (let n = 2; n <= total; n++) {
        await createUniversityStudent(
          input({
            code: `U20${String(n).padStart(2, "0")}`,
            penpalCode: n === 2 ? "0361" : n === 3 ? "0999" : "",
            universityId: ped.id,
          }),
        );
      }
      assert.deepEqual(
        (await getUniversities()).map((row) => [
          row.acronym,
          row.student_count,
        ]),
        [
          ["UDB", 1],
          ["UPED", total - 1],
        ],
      );

      const codes: string[] = [];
      let page = await getUniversityStudents();
      assert.equal(page.previous, null);
      for (;;) {
        codes.push(...page.items.map((item) => item.code));
        if (!page.next) break;
        const next = await getUniversityStudents({ after: page.next });
        assert.ok(next.previous);
        assert.deepEqual(
          (await getUniversityStudents({ before: next.previous })).items,
          page.items,
        );
        page = next;
      }
      assert.equal(new Set(codes).size, total);
      assert.deepEqual(codes, [...codes].sort());

      const find = async (
        params: Parameters<typeof getUniversityStudents>[0],
      ) => (await getUniversityStudents(params)).items.map((item) => item.code);
      assert.deepEqual(await find({ search: "jose munoz" }), ["U2001"]);
      assert.deepEqual(await find({ search: "u2002" }), ["U2002"]);
      assert.deepEqual(await find({ search: "0361" }), ["U2001", "U2002"]);
      assert.deepEqual(await find({ universityId: udb.id }), ["U2001"]);
      assert.deepEqual(await find({ status: "inactive" }), ["U2001"]);
      assert.deepEqual(await find({ status: "invalid" }), []);
      assert.deepEqual(await find({ universityId: "invalid" }), []);

      const profile = await getUniversityStudent(student.id);
      assert.equal(profile?.family?.id, id(11));
      assert.deepEqual(profile?.family?.children, [
        { id: id(21), name: "Noé Rivera" },
      ]);
      assert.equal(profile?.relatives.length, 1);
      assert.equal((await getFamilyUniversityStudents(id(11))).length, 2);
      assert.equal(await getUniversityStudent("invalid"), null);
      assert.equal(await getUniversityStudent(id(99)), null);

      // A family registered later is linked without touching the student.
      const pending = (await getUniversityStudents({ search: "0999" }))
        .items[0];
      assert.equal(pending.family_id, null);
      await sql.query(
        "INSERT INTO families (id, penpal_code) VALUES ($1, '0999')",
        [id(12)],
      );
      assert.equal((await getUniversityStudent(pending.id))?.family_id, id(12));
      // Correcting a family's code keeps its students linked.
      await sql.query(
        "UPDATE families SET penpal_code = '0500' WHERE penpal_code = '0361'",
      );
      assert.equal((await getUniversityStudent(student.id))?.family_id, id(11));

      // Leaving a status that needs a reason clears the previous one.
      await updateUniversityStudent(
        student.id,
        input({
          code: "U2001",
          universityId: udb.id,
          status: "graduated",
          statusReason: "work",
        }),
      );
      const graduated = await getUniversityStudent(student.id);
      assert.equal(graduated?.status, "graduated");
      assert.equal(graduated?.status_reason, null);
      await assert.rejects(
        updateUniversityStudent(id(99), input({ universityId: udb.id })),
        status(404),
      );
    } finally {
      mocked.mock.restore();
      await client.query("ROLLBACK");
      client.release();
      await sql.end();
    }
  },
);
