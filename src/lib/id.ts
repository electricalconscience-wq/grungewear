/**
 * Lightweight, dependency-free id generator for the local prototype.
 * Swap for `crypto.randomUUID()` / DB-generated ids once Supabase is connected.
 */
export function generateId(prefix?: string): string {
  const time = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 10);
  const id = `${time}${random}`;
  return prefix ? `${prefix}_${id}` : id;
}
