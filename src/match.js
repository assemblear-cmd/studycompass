// What fits whom: the rules that decide which programmes a visitor sees and when a call is open.
// Pure functions without DOM or network. Shared by the browser scripts, the build, the tests and
// the reminder e-mails (supabase/functions/remind), so the answer is the same everywhere.

/** Current or last completed education of the visitor. A programme lists the ones it is the next step for. */
export const STAGES = ['school', 'bachelor', 'master', 'phd'];

/** What the visitor is looking for; every programme has one or more. */
export const INTERESTS = ['scholarship', 'grant', 'exchange', 'research'];

/**
 * Who may apply, by country, written as in src/data/programs.mjs:
 *   '*'        everyone            '+CL PE'   only these countries      '-GB'   everyone except these
 * An unknown country ('') is never a reason to hide a programme.
 */
export function acceptsFrom(rule, country) {
  if (!country || !rule || rule === '*') return true;
  const listed = rule.slice(1).split(' ').includes(country);
  return rule[0] === '-' ? !listed : listed;
}

/** `program` is { from, stages, types }, `profile` is { country, stage, interests }. Empty answers match everything. */
export function fits(program, profile) {
  return (
    acceptsFrom(program.from, profile.country) &&
    (!profile.stage || program.stages.includes(profile.stage)) &&
    (!profile.interests?.length || program.types.some((type) => profile.interests.includes(type)))
  );
}

/** Months from `month` (1–12) until the call is next open: 0 = open now, 12 = the calendar is not fixed. */
export function monthsUntilOpen(months, month) {
  if (!months.length) return 12;
  return Math.min(...months.map((m) => (m - month + 12) % 12));
}

/**
 * The call in a given month:
 *   'open'     usually open          'last'   open, and closed in the next month
 *   'closed'   opens later           'varies' every university or country sets its own dates
 */
export function callInMonth(months, month) {
  if (!months.length) return 'varies';
  if (!months.includes(month)) return 'closed';
  return months.length < 12 && !months.includes((month % 12) + 1) ? 'last' : 'open';
}
