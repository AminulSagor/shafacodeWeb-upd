/**
 * Legal pages copy: Privacy Policy, Terms and Conditions, Cookie Policy.
 * Inline text supports two tiny markers: [label](href) for links and
 * **bold**. Have a lawyer review this copy before relying on it.
 */

import { site } from './site';

export const legalCompany = {
  name: 'ShafaCode',
  location: 'Barishal, Bangladesh',
  email: site.email,
  website: 'shafacode.com',
};

export type LegalBlock = string | { list: string[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  slug: 'privacy-policy' | 'terms-and-conditions' | 'cookie-policy';
  title: string;
  /** Word(s) of the title shown in lime. */
  accent: string;
  description: string;
  /** ISO date of the latest revision. */
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const mail = `[${legalCompany.email}](mailto:${legalCompany.email})`;

const contactSection = (id = 'contact'): LegalSection => ({
  id,
  title: 'Contact us',
  blocks: [
    `If you have any questions about this page, write to us at ${mail}.`,
    `**${legalCompany.name}**, ${legalCompany.location}.`,
  ],
});

export const privacyPolicy: LegalDoc = {
  slug: 'privacy-policy',
  title: 'Privacy',
  accent: 'Policy',
  description:
    'How ShafaCode collects, uses and protects information from website visitors, clients, partners and job applicants.',
  updated: '2026-11-29',
  intro: `This policy explains what personal information ${legalCompany.name} ("we", "us") collects through ${legalCompany.website}, why we collect it, and the choices you have. We collect only what we need to answer you, deliver our services and hire.`,
  sections: [
    {
      id: 'information-we-collect',
      title: 'Information we collect',
      blocks: [
        'We collect the information you choose to send us through the forms on this website:',
        {
          list: [
            '**Contact form:** your name, email address, phone number, subject and message.',
            '**Partner (affiliate) program form:** your name, email address, phone number, message, and any file you attach.',
            '**Career applications:** your name, contact details, the experience and profile links you share (such as a portfolio or LinkedIn), your cover letter and the CV or resume file you upload.',
          ],
        },
        'Our hosting provider also keeps standard technical logs (such as IP address, browser type and the pages requested) to run the website securely. We do not use advertising or analytics trackers.',
      ],
    },
    {
      id: 'how-we-use-information',
      title: 'How we use information',
      blocks: [
        {
          list: [
            'To reply to your inquiry, prepare estimates and run the projects you hire us for.',
            'To review partner referrals and pay commissions that we agree in writing.',
            'To review job applications and contact candidates.',
            'To keep the website secure and prevent spam or abuse.',
          ],
        },
        'We never sell your personal information and we do not use it for advertising.',
      ],
    },
    {
      id: 'storage-and-providers',
      title: 'Where your data is stored',
      blocks: [
        'Form submissions are stored in Google Firebase (Cloud Firestore) and are also delivered to our team by email. CV and resume files from career applications, and files attached to partner forms, are stored in Supabase Storage.',
        'These providers process data on our behalf under their own security and privacy terms, and their servers may be located outside Bangladesh.',
      ],
    },
    {
      id: 'job-applications',
      title: 'Job applications and CVs',
      blocks: [
        'Your CV and application details are used only to assess your application and are shared only with the people involved in hiring. We keep applications for up to 12 months so we can consider you for future roles, unless you ask us to delete them sooner.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        'The public website does not set analytics or advertising cookies. The only cookie we use is an essential session cookie for our admin area. See our [Cookie Policy](/cookie-policy) for details.',
      ],
    },
    {
      id: 'sharing',
      title: 'When we share information',
      blocks: [
        'We share personal information only with the service providers listed above, when you ask us to (for example, to introduce you to a partner), or when the law requires it.',
      ],
    },
    {
      id: 'retention-and-security',
      title: 'Retention and security',
      blocks: [
        'We keep inquiry and partner data for as long as needed to respond and maintain our business records, and job applications for up to 12 months. Data is encrypted in transit, and access is limited to team members who need it.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      blocks: [
        `You can ask to see, correct or delete the personal information we hold about you, or withdraw a job application, at any time by emailing ${mail}. We will reply within 30 days.`,
      ],
    },
    {
      id: 'children',
      title: 'Children',
      blocks: [
        'This website is meant for businesses and job seekers. We do not knowingly collect information from children under 16.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: [
        'We may update this policy when our services or the law change. The "Last updated" date at the top shows the latest version.',
      ],
    },
    contactSection(),
  ],
};

export const termsAndConditions: LegalDoc = {
  slug: 'terms-and-conditions',
  title: 'Terms and',
  accent: 'Conditions',
  description:
    'The terms that apply when you use the ShafaCode website and when you work with us on a project.',
  updated: '2026-11-29',
  intro: `These terms apply to your use of ${legalCompany.website}, operated by ${legalCompany.name}, ${legalCompany.location}. By using the website you agree to them. If you do not agree, please do not use the website.`,
  sections: [
    {
      id: 'project-agreements',
      title: 'Project work',
      blocks: [
        'Client projects are governed by the written proposal or agreement we sign with each client. If that agreement and these terms disagree, the project agreement takes precedence.',
      ],
    },
    {
      id: 'using-the-website',
      title: 'Using the website',
      blocks: [
        'You may browse and share our content to evaluate our services. You agree not to:',
        {
          list: [
            'attempt to break or bypass the security of the website or our admin area;',
            'submit false, misleading or harmful information, or files containing malware, through our forms;',
            'use automated tools to send spam or overload the website.',
          ],
        },
      ],
    },
    {
      id: 'estimates-and-pricing',
      title: 'Estimates and pricing',
      blocks: [
        'Prices, packages and estimates shown on the website are starting points, not binding offers. A project starts only after we both accept a written, itemised quote.',
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      blocks: [
        `Website content, design, text and code belong to ${legalCompany.name} unless stated otherwise. For client projects, ownership of code, designs and accounts transfers to the client as set out in the project agreement, usually once payment is complete. Portfolio items are shown with our clients' permission.`,
      ],
    },
    {
      id: 'partner-program',
      title: 'Partner program',
      blocks: [
        'Commissions for referrals through our [partner program](/affiliate) are paid only for projects that are signed and paid, at the rate we confirm in writing for each referral.',
      ],
    },
    {
      id: 'careers',
      title: 'Job applications',
      blocks: [
        'Submitting an application through our [careers page](/careers) does not create an offer or contract of employment. How we handle your application is explained in our [Privacy Policy](/privacy-policy).',
      ],
    },
    {
      id: 'third-party-links',
      title: 'Third-party links and content',
      blocks: [
        'The website may link to or embed content from other services, such as YouTube videos or social profiles. We are not responsible for their content or practices.',
      ],
    },
    {
      id: 'liability',
      title: 'Disclaimer and liability',
      blocks: [
        'The website is provided "as is". We work to keep it accurate and available, but we do not guarantee that it will always be error free. To the extent the law allows, we are not liable for indirect or consequential losses arising from the use of the website.',
      ],
    },
    {
      id: 'governing-law',
      title: 'Governing law',
      blocks: [
        'These terms are governed by the laws of Bangladesh, and the courts of Bangladesh have jurisdiction over any dispute about them.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      blocks: [
        'We may update these terms from time to time. The "Last updated" date at the top shows the latest version.',
      ],
    },
    contactSection(),
  ],
};

export const cookiePolicy: LegalDoc = {
  slug: 'cookie-policy',
  title: 'Cookie',
  accent: 'Policy',
  description:
    'Which cookies the ShafaCode website uses (only one essential cookie) and how to control them.',
  updated: '2026-11-29',
  intro: `This page explains how ${legalCompany.website} uses cookies. In short: we use only one essential cookie, and only in our admin area. We do not use analytics, advertising or tracking cookies.`,
  sections: [
    {
      id: 'what-cookies-are',
      title: 'What cookies are',
      blocks: [
        'Cookies are small text files that a website stores in your browser. They can keep you signed in, remember preferences or, on many sites, track visits.',
      ],
    },
    {
      id: 'cookies-we-use',
      title: 'Cookies we use',
      blocks: [
        '**Essential only.** When a ShafaCode team member signs in to the admin area, we set one session cookie (`admin_auth`) that keeps them signed in for up to 24 hours. It is marked HttpOnly, is not used for tracking, and is never set for regular visitors.',
        'Because this cookie is strictly necessary for the admin area to work, it does not require consent.',
      ],
    },
    {
      id: 'what-we-do-not-use',
      title: 'What we do not use',
      blocks: [
        'We do not use analytics cookies, advertising cookies, social media pixels or cross-site tracking. If we ever add them, we will update this page and ask for your consent first.',
      ],
    },
    {
      id: 'third-party-content',
      title: 'Third-party content',
      blocks: [
        'Some pages embed videos from YouTube (for example, on our [partner program](/affiliate) page). These videos are served by YouTube, which may set its own cookies when the video player loads, under Google\'s privacy policy. We do not control those cookies.',
      ],
    },
    {
      id: 'managing-cookies',
      title: 'Managing cookies',
      blocks: [
        'You can view, block or delete cookies in your browser settings. Blocking cookies does not affect the public website; it only prevents signing in to the admin area.',
        'For how we handle personal information more generally, see our [Privacy Policy](/privacy-policy).',
      ],
    },
    contactSection(),
  ],
};

export const legalDocs = [privacyPolicy, termsAndConditions, cookiePolicy];
