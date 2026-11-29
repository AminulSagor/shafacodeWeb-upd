import { Hanken_Grotesk } from 'next/font/google';

// Figma sets the Services page headings (section titles, accordion items,
// service headings) in Hanken Grotesk, so it is loaded only for these pages.
export const hanken = Hanken_Grotesk({
  weight: ['500', '700'],
  subsets: ['latin'],
  display: 'swap',
});
