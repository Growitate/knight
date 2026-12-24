/**
 * Knight Lifestyle — Centralised Content & Configuration (3-Page Architecture)
 * Pages:
 *   1. Home     (/)
 *   2. Services (/services)
 *   3. Contact  (/contact)
 *
 * Edit all website copy, links, contact details, and image paths in this single file.
 */

export const LINKEDIN_URL = 'https://www.linkedin.com/in/akshay-gupta-kl';

export const content = {
  seo: {
    siteUrl: 'https://www.knightlifestyle.net/',
    ogImage: '/og-card.png',
    home: {
      title: 'Knight Lifestyle — Akshay Gupta | CEO, Knight Lifestyle · Mumbai',
      description:
        'Knight Lifestyle, led by CEO Akshay Gupta. Trusted Representation, Consultancy & Global Sourcing Partnerships.',
    },
    services: {
      title: 'Services — Knight Lifestyle | Trusted Representation, Consultancy & Global Sourcing Partnership',
      description:
        'Explore Knight Lifestyle services: Trusted Representation, Consultancy, and Global Sourcing Partnership.',
    },
    contact: {
      title: 'Contact — Knight Lifestyle | Enquire now',
      description:
        'Connect directly with CEO Akshay Gupta and Knight Lifestyle for Trusted Representation, Consultancy, and Global Sourcing Partnership.',
    },
  },

  brand: {
    name: 'Knight Lifestyle',
    wordmark: 'KNIGHT LIFESTYLE',
    founderName: 'Akshay Gupta',
    logoSrc: '/assets/knight-logo-emblem.png',
    logoDarkSrc: '/assets/knight-logo-emblem-dark.png',
    logoAlt: 'Knight Lifestyle logo',
    logoPlaceholderLabel: 'Logo',
  },

  nav: {
    links: [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'services', label: 'Services', href: '/services' },
      { id: 'contact', label: 'Contact', href: '/contact' },
    ],
    cta: {
      label: 'Enquire now',
      href: '/contact',
    },
    mobileMenuLabel: 'Menu',
    mobileCloseLabel: 'Close',
  },

  // =========================================================================
  // PAGE 1: HOME (/)
  // =========================================================================
  hero: {
    eyebrow: '',
    title: 'Knight Lifestyle',
    subtitle: 'Trusted Representation, Consultancy & Global Sourcing Partnerships.',
    primaryCta: {
      label: 'Enquire now',
      href: '/contact',
    },
    secondaryCta: {
      label: 'Explore services',
      href: '/services',
    },
    visual: {
      src: '/assets/hero-still-life.jpg',
      alt: 'Sculptural brass chess knight on travertine stone beside draped ivory fabric',
      placeholderTitle: 'Brand visual',
      placeholderMeta: 'Knight Lifestyle · Supply hero image in content.js',
    },
    focusHeading: 'Core services',
    focusAreas: [
      {
        title: 'Trusted Representation',
        description: 'Discreet principal-level representation aligning terms and outcomes.',
        href: '/services#trusted-representation',
      },
      {
        title: 'Consultancy',
        description: 'Direct counsel on strategy, positioning, and partnership structure.',
        href: '/services#consultancy',
      },
      {
        title: 'Global Sourcing Partnership',
        description: 'Connecting principals with dependable international supply partners.',
        href: '/services#global-sourcing-partnership',
      },
    ],
  },

  founder: {
    eyebrow: '',
    name: 'Akshay Gupta',
    role: 'CEO',
    portrait: {
      src: '/images/ceo-akshay-gupta.jpg',
      alt: 'Akshay Gupta, CEO',
      placeholderTitle: 'Editorial portrait placeholder',
      placeholderMeta: 'Akshay Gupta · Recommended 4:5 portrait (supply path in content.js)',
    },
    bio: [
      'Based in Mumbai, Akshay Gupta leads Knight Lifestyle as CEO, working directly with domestic and international principals since 2016. His focus rests on discreet, accountable engagement where clarity and personal credibility matter most.',
      'Through Knight Lifestyle, he delivers Trusted Representation, Consultancy, and Global Sourcing Partnerships—bridging decision-makers, guiding commercial positioning, and building dependable long-term supply relationships.',
    ],
    linkedIn: {
      label: 'Connect with Akshay Gupta on LinkedIn',
      shortLabel: 'LinkedIn profile',
      url: LINKEDIN_URL,
    },
  },

  representation: {
    eyebrow: 'Representation',
    heading: 'Direct alignment between principals.',
    summary:
      'Every engagement moves principals through one accountable point of trust.',
    knightDiagram: {
      caption: 'The representation path',
      notation: 'Buyers → Knight Lifestyle ← Sellers',
      nodes: {
        buyers: {
          title: 'Buyers',
          note: 'Qualified demand & clear briefs',
        },
        founder: {
          title: 'Knight Lifestyle',
          note: '',
        },
        sellers: {
          title: 'Sellers',
          note: 'Verified pricing, quality and delivery',
        },
      },
    },
    allServicesLink: {
      label: 'View services',
      href: '/services',
    },
  },

  homeCtaBand: {
    eyebrow: 'Next step',
    heading: 'Ready to discuss Trusted Representation, Consultancy or a Global Sourcing Partnership?',
    summary: 'Review our three core services or reach out directly to begin a confidential conversation.',
    primaryCta: {
      label: 'Enquire now',
      href: '/contact',
    },
    secondaryCta: {
      label: 'View services',
      href: '/services',
    },
  },

  // =========================================================================
  // PAGE 2: SERVICES (/services)
  // =========================================================================
  servicesPage: {
    hero: {
      eyebrow: 'Services',
      heading: 'Trusted Representation, Consultancy & Global Sourcing Partnership.',
      summary:
        'We deliver Trusted Representation, Consultancy, and Global Sourcing Partnership directly at principal level—with discretion, clarity, and accountable follow-through.',
      image: {
        src: '/images/global-network-map.jpg',
        alt: 'Knight Lifestyle global network map connecting Mumbai base hub to partner cities worldwide',
      },
      cta: {
        label: 'Enquire now',
        href: '/contact',
      },
    },

    coreSection: {
      eyebrow: 'What we offer',
      heading: 'Our services',
      summary:
        'Three focused engagements tailored to your commercial objective and delivered directly at principal level.',
      items: [
        {
          id: 'trusted-representation',
          index: '01',
          title: 'Trusted Representation',
          enquiryValue: 'Trusted Representation',
          description:
            'Representing your interests discreetly at principal level—aligning terms, counterparties, and accountable outcomes.',
          deliverables: [
            'Counterparty identification & commercial vetting',
            'Principal-level representation in key discussions',
            'Accountable follow-through from introduction to closure',
          ],
          ctaLabel: 'Enquire now',
        },
        {
          id: 'consultancy',
          index: '02',
          title: 'Consultancy',
          enquiryValue: 'Consultancy',
          description:
            'Direct counsel on deal positioning, counterparty selection, commercial strategy, and partnership structure.',
          deliverables: [
            'Deal positioning & commercial strategy review',
            'Counterparty risk & fit assessment',
            'Commercial structure & partnership guidance',
          ],
          ctaLabel: 'Enquire now',
        },
        {
          id: 'global-sourcing-partnership',
          index: '03',
          title: 'Global Sourcing Partnership',
          enquiryValue: 'Global Sourcing Partnership',
          description:
            'Connecting you with dependable global supply partners, aligned on quality benchmarks and long-term continuity.',
          deliverables: [
            'Supplier & export partner discovery',
            'Sampling, volume, and quality alignment',
            'Long-term bilateral sourcing relationship structuring',
          ],
          ctaLabel: 'Enquire now',
        },
      ],
    },

    processSection: {
      eyebrow: 'How we engage',
      heading: 'Brief to follow-up, in five clear steps.',
      steps: [
        {
          step: '01',
          title: 'Brief',
          description:
            'We capture your commercial objective, scope, and priorities through to culmination at principal level.',
        },
        {
          step: '02',
          title: 'Qualification',
          description:
            'We verify suitability, capability and alignment across prospective counterparties.',
        },
        {
          step: '03',
          title: 'Alignment',
          description:
            'We bring both sides together to agreed expectations, terms and direction.',
        },
        {
          step: '04',
          title: 'Execution',
          description:
            'We coordinate actively through discussions and milestones to keep progress moving as per agreed timelines.',
        },
        {
          step: '05',
          title: 'Follow-up',
          description:
            'We remain accountable after closure to protect outcomes and long-term continuity.',
        },
      ],
    },

    ctaBand: {
      eyebrow: 'Knight Lifestyle',
      heading: 'Ready to discuss a specific service?',
      summary: 'Please send your inquiry to Knight Lifestyle and open a conversation with Akshay Gupta on WhatsApp.',
      primaryCta: {
        label: 'Enquire now',
        href: '/contact',
      },
    },
  },

  // =========================================================================
  // PAGE 3: CONTACT (/contact)
  // =========================================================================
  contact: {
    eyebrow: 'Direct enquiry',
    heading: "Let's talk business.",
    summary:
      'Share the outline of your requirement by WhatsApp directly with your details.',
    channelsHeading: 'Direct channels',
    dossierRole: 'Akshay Gupta · CEO',
    locationLabel: 'Mumbai, India · Domestic & international engagements',
    details: {
      phone: '+91 98209 97949',
      email: 'akshay@knightlifestyle.net',
      linkedInUrl: LINKEDIN_URL,
      linkedInLabel: 'linkedin.com/in/akshay-gupta-kl',
      whatsappUrl: 'https://wa.me/AkshayGupta1301',
      whatsappNumber: '919820997949',
      whatsappDisplay: '+91 98209 97949',
    },
    form: {
      fields: {
        name: {
          label: 'Name',
          placeholder: 'Your full name',
          requiredError: 'Please enter your name.',
        },
        company: {
          label: 'Company',
          optionalTag: 'Optional',
          placeholder: 'Company or organisation',
        },
        email: {
          label: 'Email',
          placeholder: 'name@company.com',
          requiredError: 'Please enter a valid business email address.',
        },
        phone: {
          label: 'Phone',
          placeholder: '+91 12345 67890',
          requiredError: 'Please enter a valid 10-digit number or +91 number.',
        },
        enquiryType: {
          label: 'Enquiry type',
          placeholder: 'Select a service',
          requiredError: 'Please choose an enquiry type.',
          options: [
            'Trusted Representation',
            'Consultancy',
            'Global Sourcing Partnership',
            'Other',
          ],
        },
        message: {
          label: 'Message',
          placeholder: 'Briefly describe the service or requirement you would like to discuss.',
          requiredError: 'Please add a short outline of your enquiry.',
        },
      },
      submitLabel: 'Continue on WhatsApp',
      privacyNote: 'Your details are used only to respond to your enquiry.',
      whatsappGreeting: 'Hello Akshay, I am reaching out via Knight Lifestyle.',
      successHeading: 'Enquiry prepared for WhatsApp.',
      successBody:
        'If WhatsApp did not open automatically in a new tab, use the link below or copy your formatted message.',
      openWhatsappAgainLabel: 'Open WhatsApp',
      copyMessageLabel: 'Copy message',
      copiedLabel: 'Copied',
    },
    mobileStickyBar: {
      label: 'Message on WhatsApp',
      sublabel: 'Direct business enquiry',
      prefillText: 'Hello Akshay, I visited Knight Lifestyle and would like to discuss a business enquiry.',
    },
  },

  footer: {
    tagline: 'Trusted Representation, Consultancy & Global Sourcing Partnerships.',
    copyright: `© ${new Date().getFullYear()} Knight Lifestyle. All rights reserved.`,
  },
};
