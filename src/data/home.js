// Centralized Home Page Content: Hero Slides & Core Offering Cards
import earthPitImg from '../assets/images/IES product.webp';
import digitalIntelImg from '../assets/images/digital-intelligence.webp';
import docImg from '../assets/images/digital operating center.webp';
import soukhyaVisionImg from '../assets/images/soukhya-vision.webp';
import soukhyaVisionImg720 from '../assets/images/soukhya-vision-720.webp';

export const heroSlides = [
  {
    id: '01',
    title: 'Intelligent\nEarth-Pit Monitoring\nSystem (IES)',
    badge: 'I-ES Platform',
    ctaText: 'Know More',
    ctaLink: '/product',
    secondaryCtaText: 'Contact Us',
    secondaryCtaLink: '/contact',
    tagline: 'Securing Assets, Protecting People, Driving Efficiency...',
    imageType: 'product',
  },
  {
    id: '02',
    title: 'VISIBILITY\nCONTROL\nEFFICIENCY',
    badge: 'Digital Intelligence',
    ctaText: 'Know More',
    ctaLink: '/services',
    secondaryCtaText: 'Our Solutions',
    secondaryCtaLink: '/solutions',
    tagline: 'Faster Better Reliable IT & Connected Infrastructure',
    imageType: 'network',
  },
];

// Core 4 Home Offering Cards (Strict Approved Order)
export const homeOfferings = [
  {
    id: 'earth-pit-monitoring',
    iconType: 'activity',
    title: 'Earth Pit Monitoring System',
    description:
      'SOUKHYA developed the Intelligent Earth Pit Monitoring System (I-ES) to monitor and maintain the effectiveness of grounding (earthing) systems in electrical installations.',
    link: '/product',
    image: earthPitImg,
    imageAlt: 'Earth Pit Monitoring System showing precision electrical grounding and telemetry sensor unit',
  },
  {
    id: 'soukhya-vision',
    iconType: 'scan-eye',
    title: 'Soukhya Vision',
    description:
      'An AI-based video intelligence platform that transforms video data into actionable insights through real-time video analytics and intelligent incident detection, helping improve safety, security and operational efficiency.',
    link: '/product#soukhya-vision',
    image: soukhyaVisionImg,
    imageSrcSet: `${soukhyaVisionImg720} 720w, ${soukhyaVisionImg} 1344w`,
    imageSizes: '(max-width: 719px) 100vw, (max-width: 1179px) 50vw, 340px',
    imageAlt: 'Soukhya Vision AI video intelligence platform showing smart CCTV detection and real-time analytics',
  },
  {
    id: 'digital-intelligence',
    iconType: 'brain-circuit',
    title: 'Digital Intelligence',
    description:
      'Simple connectivity to actionable intelligence enables organizations to enhance operational efficiency, improve safety, reduce downtime, and achieve measurable digital transformation.',
    link: '/services',
    image: digitalIntelImg,
    imageAlt: 'Digital Intelligence operational analytics interface showing real-time IoT telemetry',
  },
  {
    id: 'digital-operation-center',
    iconType: 'monitor-cog',
    title: 'Digital Operation Center',
    description:
      'An integrated platform to manage hybrid infrastructure environments and public cloud resources, helping organizations maintain better visibility and control over their IT infrastructure.',
    link: '/services',
    image: docImg,
    imageAlt: 'Digital Operation Center enterprise hybrid infrastructure monitoring console',
  },
];
