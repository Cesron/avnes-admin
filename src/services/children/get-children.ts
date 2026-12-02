import { NO_GROUP } from "@/lib/children-filters";
import {
  makePage,
  PAGE_SIZE,
  type PageRequest,
  type PageResult,
  readCursor,
} from "@/lib/pagination";
import { searchColumn, searchPattern } from "@/lib/search";
import { sql } from "@/lib/sql";
import type { Child } from "@/types/child";
import { childHasNoActiveGroup } from "./child-record";

export type ChildWithFamily = Child & {
  penpal_code: string | null;
  family_biography_url: string | null;
  family_photo_url: string | null;
  /** Active group assigned to the child (null when the child is not in any group). */
  group_id: string | null;
  group_name: string | null;
  group_club_name: string | null;
};

type GetChildrenParams = PageRequest & {
  clubId?: string;
  groupId?: string;
  search?: string;
  mentorGroupIds?: string[];
};

export async function getChildren(
  params: GetChildrenParams = {},
): Promise<PageResult<ChildWithFamily>> {
  const cursor = readCursor(params);
  const unassignedOnly = params.groupId === NO_GROUP;
  const groupId = unassignedOnly ? undefined : params.groupId;
  const uuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (
    (unassignedOnly && params.clubId) ||
    [params.clubId, groupId].some((value) => value && !uuid.test(value))
  ) {
    return { items: [], previous: null, next: null };
  }
  const backwards = cursor?.backwards ?? false;
  const values: (string | string[] | number)[] = [];
  const conditions: string[] = [];
  const groupConditions: string[] = [];
  if (params.clubId) {
    values.push(params.clubId);
    groupConditions.push(`g.club_id = $${values.length}::uuid`);
  }
  if (groupId) {
    values.push(groupId);
    groupConditions.push(`g.id = $${values.length}::uuid`);
  }
  if (params.mentorGroupIds !== undefined) {
    values.push(params.mentorGroupIds);
    groupConditions.push(`g.id = ANY($${values.length}::uuid[])`);
  }
  const isMentor = params.mentorGroupIds !== undefined;
  const hasNoGroup = childHasNoActiveGroup("c");
  if (unassignedOnly) {
    conditions.push(hasNoGroup);
  } else if (isMentor && !params.clubId && !groupId) {
    conditions.push(`(membership.group_id IS NOT NULL OR ${hasNoGroup})`);
  } else if (groupConditions.length) {
    conditions.push("membership.group_id IS NOT NULL");
  }
  if (params.search?.trim()) {
    values.push(searchPattern(params.search));
    const pattern = `$${values.length}`;
    conditions.push(
      `(${searchColumn("c.name")} LIKE ${pattern} OR f.penpal_code LIKE ${pattern})`,
    );
  }
  if (cursor) {
    values.push(cursor.key, cursor.id);
    conditions.push(`(COALESCE(LPAD(f.penpal_code, 4, '0'), '99999'), c.id) ${backwards ? "<" : ">"}
      ($${values.length - 1}::text, $${values.length}::uuid)`);
  }
  values.push(PAGE_SIZE + 1);
  const direction = backwards ? "DESC" : "ASC";
  const result = await sql.query<ChildWithFamily & { penpal_sort: string }>(
    `
    SELECT c.id, c.name, c.gender,
      to_char(c.birth_date, 'YYYY-MM-DD') AS birth_date, c.pamphlet_url,
      c.child_photo_url, c.created_at, c.updated_at, f.id AS family_id,
      ${isMentor ? "CASE WHEN membership.group_id IS NOT NULL THEN c.notes END" : "c.notes"} AS notes,
      f.penpal_code, f.family_biography_url, f.family_photo_url,
      membership.*, COALESCE(LPAD(f.penpal_code, 4, '0'), '99999') AS penpal_sort
    FROM children c
    LEFT JOIN LATERAL (
      SELECT g.id AS group_id, g.name AS group_name, cl.name AS group_club_name
      FROM children_groups cg
      JOIN groups g ON g.id = cg.group_id
      JOIN clubs cl ON cl.id = g.club_id
      WHERE cg.child_id = c.id AND cg.active = true
        ${groupConditions.length ? `AND ${groupConditions.join(" AND ")}` : ""}
      ORDER BY g.name, g.id LIMIT 1
    ) membership ON true
    LEFT JOIN families f ON f.id = c.family_id
      ${isMentor ? "AND membership.group_id IS NOT NULL" : ""}
    ${conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""}
    ORDER BY COALESCE(LPAD(f.penpal_code, 4, '0'), '99999') ${direction}, c.id ${direction}
    LIMIT $${values.length}
  `,
    values,
  );
  return makePage(result.rows, cursor);
}
