import { budgetOptions, getPackage, projectTypeOptions } from '@/data/packages';

const labelFor = (options: { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

export const projectTypeLabel = (value: string) =>
  value ? labelFor(projectTypeOptions, value) : 'Not given';
export const budgetLabel = (value: string) => (value ? labelFor(budgetOptions, value) : 'Not given');
export const packageLabel = (value: string) => {
  if (!value) return '';
  const pkg = getPackage(value);
  return pkg ? `${pkg.name} (from ${pkg.price})` : value;
};

export { projectTypeOptions };

/** "5 minutes ago", "3 days ago"; '' for invalid dates. */
export const timeAgo = (iso: string, now = Date.now()) => {
  const t = new Date(iso).getTime();
  if (!iso || Number.isNaN(t)) return '';
  const minutes = Math.max(0, Math.round((now - t) / 60000));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
};

/** "25m", "4.2h" or "2.5d" from milliseconds. */
export const formatDuration = (ms: number) => {
  const hours = ms / 3_600_000;
  if (hours < 1) return `${Math.max(1, Math.round(ms / 60_000))}m`;
  if (hours < 48) return `${hours.toFixed(1)}h`;
  return `${(hours / 24).toFixed(1)}d`;
};
