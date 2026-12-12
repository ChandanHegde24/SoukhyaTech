// Product (I-ES) Static Data & Specifications

export const productContent = {
  name: 'intelligent earth pit monitoring system',
  displayName: 'Intelligent Earth Pit Monitoring System (I-ES)',
  tagline: 'Securing Assets, Protecting People, Driving Efficiency...',
  description:
    'SOUKHYA developed the Intelligent Earth Pit Monitoring System (I-ES) to monitor and maintain the effectiveness of grounding (earthing) systems in electrical installations. Grounding systems are crucial for safety because they offer a channel for fault currents and protect equipment. I-ES systems ensure that the grounding system operates continuously in real time and offer resistance, current, and voltage parameters.',
  benefitsIntro: 'Functions include the ability to:',
  benefits: [
    'I-ES has a data actuation and a monitoring system that helps in monitoring and identifying the fault, in advance, for rectification action required to be performed.',
    'Acting as an early warning system 24x7',
    'Increase the operating life of the electrical system as a whole',
    'The system is specially designed with state-of-art intelligence to manage end to end life of Earth Pits',
    'Lowers downtime, costs for replacements caused due to earthing faults/leakages',
    'Alerts -- immediate attention / rectification',
    'Improve the safety of personnel & electrical assets',
  ],
};

export const intelligenceFlowStages = [
  {
    number: '01',
    id: 'monitoring',
    label: '24x7 Monitoring',
    color: 'var(--green)',
    title: '24x7 Monitoring',
    description:
      'I-ES connects directly to electrical earthing infrastructure to provide non-stop, automated telemetry across installations without requiring intermittent manual testing.',
  },
  {
    number: '02',
    id: 'analysis',
    label: 'Parameters',
    color: 'var(--brand-blue)',
    title: 'Resistance, Current & Voltage Monitoring',
    description:
      'Continuously measures and evaluates critical earthing parameters in real time — tracking earth resistance values, leakage currents, and voltage potential fluctuations.',
  },
  {
    number: '03',
    id: 'identification',
    label: 'Earth Pit Monitoring',
    color: 'var(--brand-indigo)',
    title: 'Real-Time Earth Pit Monitoring',
    description:
      'Diagnostic intelligence evaluates parameter trends to identify grounding degradation, soil resistance shifts, and leakage spikes well before they become critical hazards.',
  },
  {
    number: '04',
    id: 'alerts',
    label: 'Fault Detection & Alerts',
    color: 'var(--orange)',
    title: 'Early Fault Detection & Alerts',
    description:
      'Automated multi-channel alerts notify engineering teams the moment thresholds are breached, pinpointing exact Earth Pit locations requiring attention.',
  },
  {
    number: '05',
    id: 'safety',
    label: 'Asset Protection',
    color: 'var(--cyan-accent)',
    title: 'Safer Operations & Asset Longevity',
    description:
      'Supports timely rectification to manage the end-to-end lifecycle of Earth Pits, drastically reducing unplanned downtime, replacement costs, and hazard risks for personnel and electrical assets.',
  },
];

export const soukhyaVisionContent = {
  id: 'soukhya-vision',
  name: 'Soukhya Vision',
  tagline: 'Turn Video into Actionable Intelligence.',
  category: 'AI-Based Video Intelligence Platform for Safer, Smarter and More Efficient Operations',
  attributes: ['Real-time', 'AI-Powered', 'Scalable', 'Secure', 'Multi-Site'],
  heroDescription:
    'Soukhya Vision by Soukhya Tech is a next-generation AI-powered video intelligence solution that transforms video data into real-time insights, automation and actionable intelligence across cities, campuses, factories, universities, and malls.',
  overviewTitle: 'Overview',
  overviewDescription:
    'Soukhya Vision delivers advanced video analytics and intelligent incident detection, enabling organizations to enhance safety, security, operational efficiency and business insights across diverse environments.',
  capabilities: [
    {
      id: 'realtime-analytics',
      title: 'Real-Time Video Analytics',
      description: 'AI-based detection, classification and alerts.',
      icon: 'camera',
    },
    {
      id: 'incident-detection',
      title: 'Event & Incident Detection',
      description: 'Intrusion, loitering, perimeter breach and restricted area access.',
      icon: 'alert',
    },
    {
      id: 'people-crowd',
      title: 'People & Crowd Analytics',
      description: 'Counting, density, flow, queue and abnormal behavior.',
      icon: 'crowd',
    },
    {
      id: 'vehicle-intelligence',
      title: 'Vehicle Intelligence',
      description:
        'Detection and classification of cars, trucks, buses and two-wheelers; ANPR/number plate recognition and traffic analytics.',
      icon: 'vehicle',
    },
    {
      id: 'operational-insights',
      title: 'Operational Insights',
      description: 'Heatmaps, movement patterns, congestion and prediction.',
      icon: 'insights',
    },
    {
      id: 'safety-compliance',
      title: 'Safety & Compliance',
      description: 'PPE detection, unsafe behavior and hazard alerts.',
      icon: 'safety',
    },
    {
      id: 'centralized-management',
      title: 'Centralized Management',
      description: 'Multi-site VMS integration, dashboards and role-based access.',
      icon: 'management',
    },
  ],
  environments: [
    {
      id: 'cities',
      title: 'Cities',
      description: 'Safe, efficient and intelligent urban operations.',
      icon: 'city',
    },
    {
      id: 'campuses',
      title: 'Campuses',
      description: 'Secure and connected campus environments.',
      icon: 'campus',
    },
    {
      id: 'factories',
      title: 'Factories & Industries',
      description: 'Safety, compliance and asset protection.',
      icon: 'factory',
    },
    {
      id: 'universities',
      title: 'Universities',
      description: 'Campus safety, people analytics and facility security.',
      icon: 'university',
    },
    {
      id: 'malls',
      title: 'Malls',
      description: 'Visitor analytics, queue management and loss prevention.',
      icon: 'mall',
    },
  ],
  architecture: [
    {
      id: 'cameras',
      title: 'Cameras',
      subtitle: 'IP / CCTV',
      icon: 'camera',
    },
    {
      id: 'edge-ai',
      title: 'Edge AI',
      subtitle: 'Real-time Analytics',
      icon: 'edge',
    },
    {
      id: 'central-platform',
      title: 'Central Platform',
      subtitle: 'VMS + AI Analytics',
      icon: 'platform',
    },
    {
      id: 'intelligent-dashboard',
      title: 'Intelligent Dashboard',
      subtitle: 'Alerts, Insights, Reports',
      icon: 'dashboard',
    },
  ],
  benefits: [
    {
      id: 'safety-security',
      title: 'Enhanced Safety & Security',
      icon: 'shield',
    },
    {
      id: 'operational-efficiency',
      title: 'Operational Efficiency',
      icon: 'efficiency',
    },
    {
      id: 'predictive-insights',
      title: 'Predictive Insights',
      icon: 'chart',
    },
    {
      id: 'reduced-cost',
      title: 'Reduced Operational Cost',
      icon: 'cost',
    },
    {
      id: 'scalable-future',
      title: 'Scalable & Future-Ready',
      icon: 'scale',
    },
    {
      id: 'sustainability',
      title: 'Support for Sustainability Goals',
      icon: 'sustainability',
    },
  ],
  cta: {
    heading: 'Bring Video Intelligence to Your Operations.',
    buttonLabel: 'Enquire About Soukhya Vision',
    buttonTo: '/contact',
  },
};

export const featuredProductHighlights = [
  {
    id: 'ies',
    name: 'Intelligent Earth-Pit Monitoring System (I-ES)',
    taglineBase: 'Securing Assets, Protecting People, Driving Efficiency',
    to: '/product#ies',
    accent: 'blue',
  },
  {
    id: 'soukhya-vision',
    name: 'Soukhya Vision',
    taglineBase: 'Transforming Video into Intelligence, Enhancing Safety, Driving Operational Excellence',
    to: '/product#soukhya-vision',
    accent: 'cyan',
  },
];


