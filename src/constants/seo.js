import { contactInfo, socialLinks } from '../data/contact';
import { companyProfile } from '../data/company';

export const SITE_URL = companyProfile.siteUrl;
export const SITE_NAME = companyProfile.name;
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;

export const PAGE_METADATA = {
  '/': {
    pageTitle: 'Home',
    breadcrumbLabel: 'Home',
    description:
      'Soukhya Tech delivers IoT and IIoT platforms, Intelligent Earth-Pit Monitoring System (I-ES), Soukhya Vision AI video intelligence, managed IT, cybersecurity, and cloud services.',
    keywords:
      'Soukhya Tech, IoT solutions, IIoT, I-ES earth-pit monitoring, Soukhya Vision, video intelligence platform, managed IT services, cybersecurity, Bangalore',
    type: 'WebPage',
  },
  '/services': {
    pageTitle: 'Services',
    breadcrumbLabel: 'Services',
    description:
      'Explore Soukhya Tech managed IT services: IT audit and advisory, managed security (SOC), network monitoring, multi-cloud lifecycle management, and remote monitoring.',
    keywords:
      'IT audit and advisory, managed security services, SOC monitoring, managed network services, managed cloud services, remote monitoring and management',
    type: 'CollectionPage',
  },
  '/solutions': {
    pageTitle: 'Solutions',
    breadcrumbLabel: 'Solutions',
    description:
      'Custom IoT and IIoT solutions for connected industries, responsive smart systems, and durable data center infrastructure engineered by Soukhya Tech.',
    keywords:
      'custom IoT solutions, IIoT engineering, smart systems, edge computing, data center solutions, connected industries',
    type: 'CollectionPage',
  },
  '/product': {
    pageTitle: 'Product',
    breadcrumbLabel: 'Product',
    description:
      'Discover Soukhya Tech products: Intelligent Earth-Pit Monitoring System (I-ES) for 24x7 electrical grounding safety and Soukhya Vision AI-based video intelligence platform.',
    keywords:
      'Intelligent Earth-Pit Monitoring System, I-ES, earth pit resistance monitoring, Soukhya Vision, AI video intelligence platform, video analytics',
    type: 'CollectionPage',
  },
  '/about': {
    pageTitle: 'About',
    breadcrumbLabel: 'About',
    description:
      'Learn how Soukhya Tech unites IoT devices, edge telemetry, decision intelligence, and enterprise IT operations for measurable digital transformation.',
    keywords:
      'about Soukhya Tech, IoT mission, IIoT vision, connected future, industrial engineering Bangalore',
    type: 'AboutPage',
  },
  '/contact': {
    pageTitle: 'Contact',
    breadcrumbLabel: 'Contact',
    description:
      'Contact Soukhya Tech in Bangalore for I-ES earth-pit monitoring, Soukhya Vision video intelligence, custom IoT engineering, and managed IT services.',
    keywords:
      'contact Soukhya Tech, Bangalore IoT company, I-ES enquiry, Soukhya Vision enquiry, managed IT consultation',
    type: 'ContactPage',
  },
};

const VERIFIED_SERVICES = [
  'IT Audit & Advisory',
  'Managed Security Services',
  'Managed Network Services',
  'Managed Cloud Services',
  'Remote Monitoring and Management',
];

const VERIFIED_SOLUTIONS = [
  'Custom IoT Solutions for Connected Industries',
  'Smart Systems',
  'Data Center Solutions',
];

export function buildStructuredDataGraph(normalizedPath, metadata, fullTitle, canonicalUrl) {
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const graph = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      image: DEFAULT_SOCIAL_IMAGE,
      email: contactInfo.email,
      telephone: contactInfo.phone,
      sameAs: Object.values(socialLinks),
      address: {
        '@type': 'PostalAddress',
        streetAddress: contactInfo.companyLocation.street,
        addressLocality: 'Bangalore',
        postalCode: '560098',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: contactInfo.phone,
        contactType: 'sales',
        email: contactInfo.email,
        areaServed: 'IN',
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': orgId },
    },
    {
      '@type': metadata.type || 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: fullTitle,
      description: metadata.description,
      url: canonicalUrl,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
    },
  ];

  // BreadcrumbList for sub-routes
  if (normalizedPath !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: metadata.breadcrumbLabel || metadata.pageTitle,
          item: canonicalUrl,
        },
      ],
    });
  }

  // Verified Product schemas strictly on /product
  if (normalizedPath === '/product') {
    graph.push(
      {
        '@type': 'Product',
        '@id': `${SITE_URL}/product#ies`,
        name: 'Intelligent Earth-Pit Monitoring System (I-ES)',
        category: 'Electrical Grounding Monitoring System',
        description:
          '24x7 monitoring system for electrical grounding installations that tracks earth pit resistance, current, and voltage parameters and provides early warnings and alerts.',
        brand: { '@type': 'Brand', name: SITE_NAME },
        manufacturer: { '@id': orgId },
        url: `${SITE_URL}/product#ies`,
      },
      {
        '@type': 'Product',
        '@id': `${SITE_URL}/product#soukhya-vision`,
        name: 'Soukhya Vision',
        category: 'AI-Based Video Intelligence Platform',
        description:
          'AI-powered video intelligence solution delivering real-time video analytics, event and incident detection, people and crowd analytics, vehicle intelligence, operational insights, safety compliance, and centralized management.',
        brand: { '@type': 'Brand', name: SITE_NAME },
        manufacturer: { '@id': orgId },
        url: `${SITE_URL}/product#soukhya-vision`,
      }
    );
  }

  // Verified Service schemas on /services and /solutions
  if (normalizedPath === '/services') {
    VERIFIED_SERVICES.forEach((serviceName) => {
      graph.push({
        '@type': 'Service',
        name: serviceName,
        provider: { '@id': orgId },
        serviceType: serviceName,
        url: `${SITE_URL}/services`,
      });
    });
  }

  if (normalizedPath === '/solutions') {
    VERIFIED_SOLUTIONS.forEach((solutionName) => {
      graph.push({
        '@type': 'Service',
        name: solutionName,
        provider: { '@id': orgId },
        serviceType: solutionName,
        url: `${SITE_URL}/solutions`,
      });
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
