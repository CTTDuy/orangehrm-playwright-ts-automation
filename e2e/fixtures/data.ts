/**
 * Test-data helpers. The public demo is SHARED — every created record must use
 * a unique identifier so parallel runs (and other people's data) never collide,
 * and so cleanup can find exactly what this test made.
 *
 * Note: Math.random/Date.now are fine in test runtime (unlike workflow scripts).
 */

let counter = 0;

/** A short unique token, e.g. "qa7f3a1b". Stable within a process, unique across. */
export function uniqueToken(prefix = 'qa'): string {
  counter += 1;
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}${rand}${counter}`;
}

/** A unique username (<= reasonable length, letters+digits only). */
export function uniqueUsername(): string {
  return uniqueToken('user');
}

/** A unique person name pair for Add Employee etc. */
export function uniqueName(): { first: string; last: string } {
  const t = uniqueToken('');
  return { first: `QA${t}`, last: `Auto${t}` };
}

/** A strong password that satisfies OrangeHRM's rules. */
export const STRONG_PASSWORD = 'Passw0rd!2024';
