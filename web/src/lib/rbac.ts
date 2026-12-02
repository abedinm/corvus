import { useApp } from "./app";
import type { Key } from "../i18n";
import { roleCaps } from "./roleCaps";

export type Role = "admin" | "operator" | "viewer";

export const roleKey: Record<string, Key> = { admin: "roleAdmin", operator: "roleOperator", viewer: "roleViewer" };

/** Role-derived capabilities for the signed-in user. Unknown roles are treated as read-only. */
export function useCan() {
  const { role, isAdmin, can } = roleCaps(useApp().user.role);
  return { role: role as Role, isAdmin, can };
}
