import { contactInfo, socialLinks } from '../data/contact';
import { companyProfile } from '../data/company';

export const SITE_URL = companyProfile.siteUrl;
export const SITE_NAME = companyProfile.name;
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;

export const PAGE_METADATA = {
  '/': {
    pageTitle: 'Home',
    seoTitle: 'Soukhya Tech | IoT, IIoT, I-ES, Soukhya Vision & Managed IT',
    breadcrumbLabel: 'Home',
    description:
      'Soukhya Tech delivers IoT and IIoT solutions, Intelligent Earth-Pit Monitoring System (I-ES), Soukhya Vision AI video analytics, Digital Intelligence, cloud, and managed IT services.',
    keywords:
      'Soukhya Tech, IoT, IIoT, Intelligent Earth-Pit Monitoring System, I-ES, Soukhya Vision, AI Video Analytics, Digital Intelligence, Cloud Services, Managed IT Services',
    type: 'WebPage',
  },
  '/services': {
    pageTitle: 'Services',
    seoTitle: 'Managed IT, Security, Network & Cloud Services | Soukhya Tech',
    breadcrumbLabel: 'Services',
    description:
      'Enterprise managed IT services by Soukhya Tech: IT audit and advisory, managed security (SOC), network operations, cloud services, and 24/7 remote monitoring.',
    keywords:
      'Managed IT Services, Cloud Services, IT Audit and Advisory, Managed Security Services, Managed Network Services, Remote Monitoring, Digital Operation Center, Soukhya Tech',
    type: 'CollectionPage',
  },
  '/solutions': {
    pageTitle: 'Solutions',
    seoTitle: 'Custom IoT, IIoT & Smart Systems Solutions | Soukhya Tech',
    breadcrumbLabel: 'Solutions',
    description:
      'Custom IoT and IIoT engineering for connected industries, intelligent smart systems, digital intelligence workflows, and data center solutions by Soukhya Tech.',
    keywords:
      'IoT Solutions, IIoT Engineering, Digital Intelligence, Smart Systems, Connected Industries, Edge Gateways, Data Center Solutions, Soukhya Tech',
    type: 'CollectionPage',
  },
  '/product': {
    pageTitle: 'Product',
    seoTitle: 'I-ES Earth-Pit Monitoring & Soukhya Vision AI | Soukhya Tech',
    breadcrumbLabel: 'Product',
    description:
      'Explore Soukhya Tech products: Intelligent Earth-Pit Monitoring System (I-ES) for 24x7 grounding safety and Soukhya Vision for real-time AI video analytics.',
    keywords:
      'Intelligent Earth-Pit Monitoring System, I-ES, Soukhya Vision, AI Video Analytics, Video Intelligence Platform, Earth Pit Monitoring, Soukhya Tech',
    type: 'CollectionPage',
  },
  '/about': {
    pageTitle: 'About',
    seoTitle: 'About Soukhya Tech | IoT & Digital Operations Engineering',
    breadcrumbLabel: 'About',
    description:
      'Discover how Soukhya Tech unites IoT devices, edge telemetry, Digital Intelligence, and managed IT operations to build safer, smarter enterprises.',
    keywords:
      'About Soukhya Tech, IoT Engineering, IIoT, Digital Intelligence, Managed IT Services, Connected Infrastructure, Bangalore',
    type: 'AboutPage',
  },
  '/contact': {
    pageTitle: 'Contact',
    seoTitle: 'Contact Soukhya Tech | IoT, I-ES & Soukhya Vision Enquiry',
    breadcrumbLabel: 'Contact',
    description:
      'Contact Soukhya Tech in Bangalore for Intelligent Earth-Pit Monitoring System (I-ES), Soukhya Vision AI video analytics, IoT solutions, cloud, and managed IT services.',
    keywords:
      'Contact Soukhya Tech, I-ES Enquiry, Soukhya Vision Enquiry, IoT Solutions Bangalore, Cloud Services, Managed IT Services',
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
      description:
        'Soukhya Tech delivers IoT and IIoT engineering, Intelligent Earth-Pit Monitoring System (I-ES), Soukhya Vision AI video analytics, Digital Intelligence, cloud services, and managed IT operations.',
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
      inLanguage: 'en-US',
      publisher: { '@id': orgId },
    },
    {
      '@type': metadata.type || 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: fullTitle,
      description: metadata.description,
      url: canonicalUrl,
      inLanguage: 'en-US',
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: DEFAULT_SOCIAL_IMAGE,
      },
      ...(normalizedPath !== '/' ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {}),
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
        image: DEFAULT_SOCIAL_IMAGE,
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
        image: DEFAULT_SOCIAL_IMAGE,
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
