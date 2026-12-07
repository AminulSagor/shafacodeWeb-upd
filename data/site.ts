/**
 * Company contact details shown on the site (footer, contact page, careers,
 * legal pages). Change them here only.
 */
export const site = {
  /** Public contact address. Use a mailbox that exists before changing it. */
  email: 'aminulislamsagor@shafacode.com',
  phone: '+8801540233587',
  phoneDisplay: '+880 1540-233587',
  whatsapp: 'https://wa.me/8801540233587',
  address: 'Swarupkathi, Barishal, Bangladesh',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Swarupkathi%2C%20Barishal%2C%20Bangladesh',
  linkedin: 'https://www.linkedin.com/company/shafacodedotcom/',
  linkedinHandle: '@shafacodedotcom',
  facebook: 'https://www.facebook.com/profile.php?id=61580938442647',
  /** Team hours in Bangladesh time (the clock section on the home page). */
  workingHours: { start: 10, end: 20, utcOffset: 6 },
} as const;

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
