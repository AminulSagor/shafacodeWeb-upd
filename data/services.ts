/**
 * ShafaCode services (Figma "Old Design", section "Services page").
 * Slugs are fixed: the footer and the Home "What We Can Build" cards link to
 * them through `serviceHref(slug)`.
 */

export type ServiceSlug =
  | 'custom-software-development'
  | 'web-application-development'
  | 'mobile-app-development'
  | 'saas-development'
  | 'ui-ux-design'
  | 'wordpress-development'
  | 'iot-embedded-systems';

/** Icon keys, mapped to lucide icons in `components/services/service-icon.tsx`. */
export type ServiceIconName =
  | 'code'
  | 'globe'
  | 'smartphone'
  | 'layers'
  | 'palette'
  | 'layout-template'
  | 'cpu';

export type Service = {
  slug: ServiceSlug;
  /** Two digit index shown next to the service tag ("01"). */
  number: string;
  title: string;
  /** One or two sentences for cards and meta descriptions. */
  short: string;
  icon: ServiceIconName;
  detail: {
    heading: string;
    description: string;
    whatWeBuild: string[];
    bestFor: string[];
    techStack: string[];
    cta: string;
  };
};

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    number: '01',
    title: 'Custom Software Development',
    short:
      'Internal tools, CRMs, dashboards and automation systems built around the way your business works.',
    icon: 'code',
    detail: {
      heading: 'Custom Software Built Around Your Business Workflow',
      description:
        'We design and develop internal tools, CRMs, dashboards, automation systems, and custom workflows that help businesses operate faster and more efficiently.',
      whatWeBuild: [
        'CRM systems',
        'Admin dashboards',
        'Business automation tools',
        'Internal management systems',
        'Custom workflow platforms',
      ],
      bestFor: ['SMEs', 'Growing businesses', 'Service companies', 'Operations teams'],
      techStack: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST API'],
      cta: 'Discuss Custom Software',
    },
  },
  {
    slug: 'web-application-development',
    number: '02',
    title: 'Web Application Development',
    short:
      'Fast, responsive and secure web applications for portals, booking systems, dashboards and SaaS platforms.',
    icon: 'globe',
    detail: {
      heading: 'Scalable Web Applications for Modern Businesses',
      description:
        'We build fast, responsive, and secure web applications for portals, booking systems, dashboards, SaaS platforms, and business operations.',
      whatWeBuild: [
        'Client portals',
        'Booking platforms',
        'Admin panels',
        'Business websites',
        'Web dashboards',
      ],
      bestFor: ['Startups', 'SaaS founders', 'Agencies', 'Service businesses'],
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'Firebase', 'API Integration'],
      cta: 'Build a Web App',
    },
  },
  {
    slug: 'mobile-app-development',
    number: '03',
    title: 'Mobile App Development',
    short:
      'Mobile apps with clean UI, smooth user flows, reliable performance and a launch-ready structure.',
    icon: 'smartphone',
    detail: {
      heading: 'Mobile Apps Designed for Real Users',
      description:
        'We create mobile apps with clean UI, smooth user flows, reliable performance, API integration, and launch-ready structure.',
      whatWeBuild: [
        'Android apps',
        'Flutter apps',
        'Customer apps',
        'Service apps',
        'App dashboards',
      ],
      bestFor: ['Startups', 'Local businesses', 'Service providers', 'Digital platforms'],
      techStack: ['Flutter', 'Firebase', 'REST API', 'Google Play', 'Android'],
      cta: 'Start an App Project',
    },
  },
  {
    slug: 'saas-development',
    number: '04',
    title: 'SaaS Development',
    short:
      'SaaS platforms with user roles, subscriptions, dashboards, billing flows and a scalable architecture.',
    icon: 'layers',
    detail: {
      heading: 'Launch Your SaaS Product With a Scalable Foundation',
      description:
        'We help businesses build SaaS platforms with user roles, subscriptions, dashboards, billing flows, admin systems, and scalable product architecture.',
      whatWeBuild: [
        'SaaS dashboards',
        'Subscription systems',
        'Multi-user platforms',
        'Admin control panels',
        'Role-based systems',
      ],
      bestFor: ['SaaS founders', 'Product teams', 'Startups', 'Subscription businesses'],
      techStack: ['Next.js', 'Node.js', 'Stripe', 'PostgreSQL', 'Cloud Deployment'],
      cta: 'Plan Your SaaS',
    },
  },
  {
    slug: 'ui-ux-design',
    number: '05',
    title: 'UI/UX Design',
    short:
      'User flows, wireframes, Figma prototypes and design systems that improve usability and build trust.',
    icon: 'palette',
    detail: {
      heading: 'UI/UX Design That Makes Products Easier to Use',
      description:
        'We create user flows, wireframes, Figma prototypes, design systems, and polished interfaces that improve usability and build trust.',
      whatWeBuild: [
        'Product wireframes',
        'Website UI design',
        'Mobile app UI design',
        'Design systems',
        'Clickable prototypes',
      ],
      bestFor: ['Startups', 'Apps', 'SaaS products', 'Websites', 'Redesign projects'],
      techStack: ['Figma', 'Prototyping', 'Design System', 'UX Research', 'Branding'],
      cta: 'Design Your Product',
    },
  },
  {
    slug: 'wordpress-development',
    number: '06',
    title: 'WordPress Development',
    short:
      'Fast, responsive, SEO-friendly WordPress websites that are easy for your team to manage.',
    icon: 'layout-template',
    detail: {
      heading: 'Professional WordPress Websites That Are Easy to Manage',
      description:
        'We design and develop fast, responsive, SEO-friendly WordPress websites for businesses that need a professional online presence with easy content management.',
      whatWeBuild: [
        'Business websites',
        'Portfolio & Corporate websites',
        'Landing pages & Blogs',
        'WooCommerce stores',
        'Custom WordPress themes',
      ],
      bestFor: ['Small businesses', 'Personal brands', 'Agencies', 'eCommerce'],
      techStack: ['WordPress', 'WooCommerce', 'Elementor', 'PHP', 'SEO'],
      cta: 'Build a WordPress Website',
    },
  },
  {
    slug: 'iot-embedded-systems',
    number: '07',
    title: 'IoT & Embedded Systems',
    short:
      'IoT systems that connect devices, sensors, firmware and gateways to dashboards for monitoring and automation.',
    icon: 'cpu',
    detail: {
      heading: 'IoT Solutions That Connect Devices, Data, and Dashboards',
      description:
        'We build IoT systems using devices, sensors, firmware, gateways, data communication, and dashboards for monitoring and automation.',
      whatWeBuild: [
        'ESP32 systems',
        'Raspberry Pi solutions',
        'Sensor dashboards',
        'IoT monitoring panels',
        'MQTT/HTTP data systems',
      ],
      bestFor: [
        'Automation projects',
        'Hardware startups',
        'Monitoring systems',
        'Smart devices',
      ],
      techStack: ['ESP32', 'Raspberry Pi', 'MQTT', 'HTTP', 'IoT Dashboard'],
      cta: 'Discuss IoT Project',
    },
  },
];

export const serviceHref = (slug: ServiceSlug | string) => `/services/${slug}`;

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
