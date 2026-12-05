/**
 * Job compensation labels. Pure helpers shared by the admin job form and the
 * public careers pages.
 */
export const jobCompensations = ['Not shown', 'Paid', 'Paid stipend', 'Unpaid'] as const;

/** The label to show on the public site, or '' when it should stay hidden. */
export const visibleCompensation = (value: unknown) =>
  typeof value === 'string' &&
  value !== 'Not shown' &&
  (jobCompensations as readonly string[]).includes(value)
    ? value
    : '';
