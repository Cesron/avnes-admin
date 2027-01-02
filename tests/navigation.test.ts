import assert from "node:assert/strict";
import test from "node:test";
import {
  ariaCurrent,
  getMobileNav,
  getSidebarNav,
} from "../src/components/layout/navigation";
import type { UserRole } from "../src/types/user";

const urls = (items: { url: string }[]) => items.map((item) => item.url);
const roles: (UserRole | null)[] = ["admin", "coordinator", "mentor", null];

test("el teléfono ofrece las mismas secciones que el menú lateral", () => {
  for (const role of roles) {
    const sidebar = getSidebarNav(role).flatMap((group) => urls(group.items));
    const { bar, panel } = getMobileNav(role);
    const mobile = [
      ...urls(bar),
      ...panel.flatMap((group) => urls(group.items)),
    ];
    assert.deepEqual(mobile.toSorted(), sidebar.toSorted(), `rol ${role}`);
  }
});

test("la barra muestra como máximo cuatro secciones y respeta el rol", () => {
  const bar = ["/dashboard", "/families", "/children", "/attendance"];
  assert.deepEqual(urls(getMobileNav("admin").bar), [
    "/dashboard",
    "/families",
    "/children",
    "/university-students",
  ]);
  assert.deepEqual(urls(getMobileNav("coordinator").bar), bar);
  assert.deepEqual(urls(getMobileNav("mentor").bar), bar);
  assert.deepEqual(getMobileNav(null), { bar: [], panel: [] });
});

test("el panel agrupa lo que queda fuera de la barra según el rol", () => {
  assert.deepEqual(
    getMobileNav("admin").panel.map((group) => urls(group.items)),
    [
      ["/groups", "/activities", "/attendance"],
      ["/universities"],
      ["/mentors", "/clubs", "/users"],
    ],
  );
  assert.deepEqual(
    getMobileNav("coordinator").panel.map((group) => urls(group.items)),
    [["/groups", "/activities"], ["/mentors"]],
  );
  assert.deepEqual(getMobileNav("mentor").panel, []);
});

test("marca la sección actual sin confundir rutas con el mismo prefijo", () => {
  assert.equal(ariaCurrent("/children", "/children"), "page");
  assert.equal(ariaCurrent("/children/1/attendance", "/children"), "true");
  assert.equal(ariaCurrent("/children/1/attendance", "/attendance"), undefined);
  assert.equal(ariaCurrent("/universities", "/university"), undefined);
});
