import type { BadgeTone } from '@/components/admin/shared/status-badge';

/** Admin workflow states for a contact inquiry (Figma: Contact Inquiries 1:3880). */
export const inquiryStatuses = [
  { value: 'new', label: 'New', tone: 'dark' },
  { value: 'reviewing', label: 'Under review', tone: 'slate' },
  { value: 'contacted', label: 'Contacted', tone: 'green' },
  { value: 'closed', label: 'Closed, not a fit', tone: 'red' },
] as const satisfies readonly { value: string; label: string; tone: BadgeTone }[];

export type InquiryStatus = (typeof inquiryStatuses)[number]['value'];

export const INQUIRY_STATUS_VALUES = inquiryStatuses.map((s) => s.value) as [
  InquiryStatus,
  ...InquiryStatus[],
];

/** "Handled" means someone replied or closed it. */
export const isHandled = (status: InquiryStatus) => status === 'contacted' || status === 'closed';

export const statusMeta = (status: string) =>
  inquiryStatuses.find((s) => s.value === status) ?? inquiryStatuses[0];
