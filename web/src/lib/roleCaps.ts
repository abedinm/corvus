// Role checks for the console, kept out of rbac.ts (which imports the app context) so they can be unit tested.

/**
 * What the console lets a role do. An empty or missing role, and any role the console does not know,
 * is read-only. The server enforces roles on its own, so this only decides which controls are shown.
 */
export function roleCaps(role: string | undefined | null) {
  const r = role || "viewer";
  const isAdmin = r === "admin";
  return { role: r, isAdmin, can: isAdmin || r === "operator" };
}
