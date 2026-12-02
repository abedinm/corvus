import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { roleCaps } from "../src/lib/roleCaps.ts";

describe("roleCaps", () => {
  it("lets an admin manage everything", () => {
    assert.deepEqual(roleCaps("admin"), { role: "admin", isAdmin: true, can: true });
  });

  it("lets an operator edit but not administer", () => {
    assert.deepEqual(roleCaps("operator"), { role: "operator", isAdmin: false, can: true });
  });

  it("keeps a viewer read-only", () => {
    assert.deepEqual(roleCaps("viewer"), { role: "viewer", isAdmin: false, can: false });
  });

  it("treats an empty or missing role as read-only, not admin", () => {
    for (const empty of ["", undefined, null]) {
      assert.deepEqual(roleCaps(empty), { role: "viewer", isAdmin: false, can: false });
    }
  });

  it("treats an unknown role as read-only", () => {
    assert.deepEqual(roleCaps("auditor"), { role: "auditor", isAdmin: false, can: false });
  });
});
