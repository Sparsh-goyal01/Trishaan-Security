/**
 * Trishaan Security — Central Content & Brand Configuration
 * Single source of truth for company facts, brand copy, navigation links, and service definitions.
 *
 * OWNER GUIDANCE:
 * - Enter verified business details below when they become available.
 * - Missing/null values are automatically hidden from the public website.
 * - Do NOT enter unverified placeholders like 'hello@example.com' or fake phone numbers.
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  summary: string;
  badge: string;
  iconName: "assessments" | "awareness" | "consulting" | "protection";
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: "sme" | "manufacturing" | "industrial" | "education" | "healthcare" | "professional";
}

export interface CorePrinciple {
  id: string;
  title: string;
  quote: string;
  description: string;
}

export interface ApproachStep {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  reviewerName: string;
  initials: string;
  role: string;
  organization: string;
  rating: 1 | 2 | 3 | 4 | 5;
  service: string;
  comment: string;
  dateLabel: string;
}

export interface ContactChannelConfig {
  /** Official public business email (e.g. 'contact@trishaansecurity.com'). Set to null until verified. */
  email: string | null;

  /** Official phone number formatted for human reading (e.g. '+1 (555) 019-2834'). Set to null until verified. */
  phone: string | null;

  /** WhatsApp business number in international format, digits only (e.g. '15550192834'). Set to null until verified. */
  whatsapp: string | null;

  /** Physical office address line (e.g. 'Suite 400, Innovation Tower'). Set to null until verified. */
  officeAddress: string | null;

  /** City, Region / State, Country (e.g. 'Austin, Texas, United States'). Set to null until verified. */
  cityRegion: string | null;

  /** Operating hours (e.g. 'Monday - Friday, 9:00 AM - 6:00 PM EST'). Set to null until verified. */
  businessHours: string | null;

  /** Official LinkedIn organization URL. Set to null until verified. */
  linkedinUrl: string | null;

  /** Official Twitter / X profile URL. Set to null until verified. */
  twitterUrl: string | null;

  /** Official Instagram profile URL. Set to null until verified. */
  instagramUrl: string | null;

  /** Official GitHub organization URL. Set to null until verified. */
  githubUrl?: string | null;

  /** Privacy policy URL (e.g. '/privacy' or external link). Set to null until a verified legal notice exists. */
  privacyPolicyUrl: string | null;

  /** Official registered legal entity name (e.g. 'Trishaan Security LLC'). Set to null until confirmed. */
  legalBusinessName: string | null;

  /** Form backend endpoint URL (from environment or provider). If null, form operates in transparent demo mode. */
  formEndpointUrl: string | null;
}

export interface SiteConfiguration {
  company: {
    name: string;
    tagline: string;
    subheading: string;
    statusBadge: string;
  };
  contact: ContactChannelConfig;
  navigation: {
    items: NavItem[];
    cta: {
      label: string;
      href: string;
    };
  };
  coreMessaging: {
    heroEyebrow: string;
    heroHeadline: string;
    heroHeadlineGradient: string;
    heroSubheading: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    quotes: string[];
    valuePillars: CorePrinciple[];
  };
  services: ServiceItem[];
  audiences: IndustryItem[];
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
    steps: ApproachStep[];
  };
  closingCta: {
    eyebrow: string;
    headline: string;
    subheading: string;
    buttonLabel: string;
    buttonHref: string;
  };
  contactSection: {
    eyebrow: string;
    headline: string;
    description: string;
    notice: string;
    scopeDisclaimer: string;
  };
  labels: {
    floatingTags: string[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ReviewItem[];
  };
}

export const siteConfig: SiteConfiguration = {
  company: {
    name: "Trishaan Security",
    tagline: "Practical, real-world security solutions",
    subheading: "Clear protection without complicated jargon. Practical security assessments, awareness training, consulting, and digital protection for organizations of every size.",
    statusBadge: "CYBERSECURITY, MADE PRACTICAL",
  },

  contact: {
    // --------------------------------------------------------------------------
    // OFFICIAL CONTACT CHANNELS
    // Set these values when verified official contact details are provided.
    // When left as null, the site gracefully hides the respective channel UI.
    // --------------------------------------------------------------------------
    email: "trishaansecurity@gmail.com",
    phone: "+91 8769312344",
    whatsapp: "918769312344",
    officeAddress: "Near Maharana Pratap circle",
    cityRegion: "Kishangarh, Ajmer, Rajasthan",
    businessHours: null,
    linkedinUrl: null,
    twitterUrl: null,
    instagramUrl: "https://www.instagram.com/trishaansecurity",
    privacyPolicyUrl: null,
    legalBusinessName: null,

    // Backend Form Endpoint: Can be populated via VITE_CONTACT_FORM_ENDPOINT in .env
    formEndpointUrl: (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CONTACT_FORM_ENDPOINT || null,
  },

  navigation: {
    items: [
      { id: "services", label: "Services", href: "#services", description: "Assessments, Awareness, Consulting & Protection" },
      { id: "industries", label: "Industries", href: "#industries", description: "SMEs, Manufacturing, Healthcare & Education" },
      { id: "approach", label: "Approach", href: "#approach", description: "Our 4-step security methodology" },
      { id: "contact", label: "Contact", href: "#contact", description: "Discuss your security needs" },
    ],
    cta: {
      label: "Let's Talk",
      href: "#contact",
    },
  },

  coreMessaging: {
    heroEyebrow: "CYBERSECURITY, MADE PRACTICAL",
    heroHeadline: "Protect what moves you ",
    heroHeadlineGradient: "forward.",
    heroSubheading: "Trishaan Security helps organizations understand risk and strengthen their digital security through practical assessments, awareness, consulting, and protection.",
    heroPrimaryCta: "Discuss Your Security",
    heroSecondaryCta: "Explore Services",
    quotes: [
      "Security starts with understanding.",
      "Every organization has something worth protecting.",
    ],
    valuePillars: [
      {
        id: "practical-security",
        title: "Practical Security Solutions",
        quote: "Real-world, operational protection.",
        description: "Effective protection tailored to real-world needs and day-to-day operations.",
      },
      {
        id: "clear-guidance",
        title: "Clear, Understandable Guidance",
        quote: "Straightforward answers without jargon.",
        description: "Straightforward explanations that make complex security topics easier to act on.",
      },
      {
        id: "accessible-scale",
        title: "Security for Every Business",
        quote: "Proportionate to your actual risks.",
        description: "Security planning should reflect each organization’s size, needs, and risk profile.",
      },
    ],
  },

  services: [
    {
      id: "security-assessments",
      title: "Security Assessments",
      shortDescription: "Systematically identify vulnerabilities and risk gaps across your digital environment.",
      summary: "Systematically identify vulnerabilities, weaknesses, and security gaps across relevant systems, applications, networks, and infrastructure.",
      badge: "Vulnerability Discovery",
      iconName: "assessments",
    },
    {
      id: "cybersecurity-awareness",
      title: "Cybersecurity Awareness",
      shortDescription: "Practical staff training to recognize phishing, social engineering, and common digital threats.",
      summary: "Practical training to help employees recognize phishing, social engineering, suspicious activity, and common digital threats.",
      badge: "Human Resilience",
      iconName: "awareness",
    },
    {
      id: "security-consulting",
      title: "Security Consulting",
      shortDescription: "Tailored roadmaps and practical guidance to strengthen security posture and meet compliance.",
      summary: "Practical guidance and tailored roadmaps to help organizations improve security and work toward relevant compliance requirements.",
      badge: "Strategic Advisory",
      iconName: "consulting",
    },
    {
      id: "digital-security",
      title: "Digital Security",
      shortDescription: "Protection for systems, cloud environments, and core data against disruption.",
      summary: "Help organizations protect systems, data, cloud environments, and operations against unauthorized access, data leaks, and disruption.",
      badge: "System Defense",
      iconName: "protection",
    },
  ],

  audiences: [
    {
      id: "businesses-smes",
      title: "Businesses & SMEs",
      description: "Pragmatic digital security designed to safeguard growing operations without corporate overhead.",
      iconName: "sme",
    },
    {
      id: "industries-manufacturing",
      title: "Industries & Manufacturing",
      description: "Protecting operational continuity, connected equipment, and vital production environments.",
      iconName: "manufacturing",
    },
    {
      id: "marble-industrial",
      title: "Marble & Industrial Businesses",
      description: "Targeted protection for industrial facilities, supply chains, administrative data, and business records.",
      iconName: "industrial",
    },
    {
      id: "schools-colleges",
      title: "Schools & Colleges",
      description: "Safeguarding institutional networks, student privacy, digital databases, and administrative portals.",
      iconName: "education",
    },
    {
      id: "healthcare",
      title: "Healthcare Organizations",
      description: "Keeping patient confidentiality, medical records, and digital care infrastructure resilient and secure.",
      iconName: "healthcare",
    },
    {
      id: "professional-services",
      title: "Professional Services",
      description: "Securing confidential client communications, proprietary files, financial records, and digital assets.",
      iconName: "professional",
    },
  ],

  approach: {
    eyebrow: "HOW WE WORK",
    title: "A Pragmatic Approach to Security",
    description: "Our proposed service delivery model focuses on clarity, measurable risk reduction, and practical business enablement.",
    disclaimer: "Proposed service delivery roadmap; tailored during initial stakeholder discovery.",
    steps: [
      {
        stepNumber: "01",
        title: "Understand",
        tagline: "Context & Priorities",
        description: "Learn about the organization, its environment, operational workflows, and core business priorities.",
      },
      {
        stepNumber: "02",
        title: "Assess",
        tagline: "Exposure & Gaps",
        description: "Identify relevant risks, gaps, and improvement opportunities across systems, policies, and human factors.",
      },
      {
        stepNumber: "03",
        title: "Prioritize",
        tagline: "Clarity Over Complexity",
        description: "Explain findings in plain language and help plan realistic, high-impact next steps suited to your capacity.",
      },
      {
        stepNumber: "04",
        title: "Improve",
        tagline: "Resilience & Awareness",
        description: "Support practical security improvements, ongoing employee awareness, and sustained operational defenses.",
      },
    ],
  },

  closingCta: {
    eyebrow: "GET STARTED WITH TRISHAAN",
    headline: "Every organization has something worth protecting.",
    subheading: "Whether you need a baseline security assessment, team cybersecurity awareness, or targeted advisory, we're ready to help you navigate security with confidence.",
    buttonLabel: "Discuss Your Security",
    buttonHref: "#contact",
  },

  contactSection: {
    eyebrow: "GET IN TOUCH",
    headline: "Let’s make your next move more secure.",
    description: "Tell us a little about your organization and what you want to protect. The Trishaan Security team can use this information to understand your needs and discuss possible next steps.",
    notice: "Notice: This inquiry form is currently operating in demonstration mode. In production, submissions will connect to Trishaan Security's verified backend endpoint.",
    scopeDisclaimer: "Please do not submit passwords, API keys, credentials, or sensitive incident evidence through this general inquiry form.",
  },

  labels: {
    floatingTags: [
      "Risk Visibility",
      "Security Readiness",
      "Digital Resilience",
    ],
  },

  reviews: {
    eyebrow: "CLIENT FEEDBACK ",
    title: "Client Perspectives",
    subtitle: "Illustrative feedback across assessments, awareness training, and practical cyber consulting.",
    items: [
      {
        id: "rev-rajeshwari",
        reviewerName: "Vikram Rathore",
        initials: "VR",
        role: "Operations Director",
        organization: "Rajeshwari Marbles & Granites",
        rating: 5,
        service: "Digital Security",
        comment:
          "Trishaan Security explained our office network and billing system risks in plain language without overwhelming technical jargon. Their step-by-step backup and access hardening gave our team real peace of mind.",
        dateLabel: "2 weeks ago",
      },
      {
        id: "rev-academy",
        reviewerName: "Dr. Sunita Sharma",
        initials: "SS",
        role: "Principal",
        organization: "Vidya Bharti Senior Secondary School",
        rating: 5,
        service: "Cybersecurity Awareness",
        comment:
          "The phishing and social-engineering awareness session was engaging and directly relevant for our teachers and office staff. Everyone left knowing how to spot fake payment links and suspicious emails.",
        dateLabel: "1 month ago",
      },
      {
        id: "rev-aravalli",
        reviewerName: "Manish Agarwal",
        initials: "MA",
        role: "Plant IT Coordinator",
        organization: "Aravalli Precision Components",
        rating: 4,
        service: "Security Assessments",
        comment:
          "Very thorough baseline vulnerability review and practical remediation checklist. Coordinating the follow-up walkthrough took a few extra days around our factory shift schedule, but the final guidance was spot-on.",
        dateLabel: "1 month ago",
      },
      {
        id: "rev-mehta",
        reviewerName: "CA Rohit Mehta",
        initials: "RM",
        role: "Managing Partner",
        organization: "Mehta & Associates",
        rating: 5,
        service: "Security Consulting",
        comment:
          "We needed practical client-data protection without enterprise overhead. They helped prioritize MFA, device encryption, and document-sharing controls in a clear, realistic roadmap.",
        dateLabel: "2 months ago",
      },
      {
        id: "rev-diagnostic",
        reviewerName: "Neha Kulkarni",
        initials: "NK",
        role: "Clinic Administrator",
        organization: "Suryodaya Diagnostic Centre",
        rating: 3,
        service: "Security Consulting",
        comment:
          "Polite team and sensible baseline security recommendations. We wished ready-to-use policy templates were included upfront, though they did walk us through customizing the core policies on a call.",
        dateLabel: "2 months ago",
      },
      {
        id: "rev-navrang",
        reviewerName: "Harshvardhan Jain",
        initials: "HJ",
        role: "Founder",
        organization: "Navrang Textiles Pvt. Ltd.",
        rating: 5,
        service: "Cybersecurity Awareness",
        comment:
          "After a near-miss vendor invoice spoofing attempt, Trishaan helped us tighten email authentication and train our accounts staff on verification checks. Fast, grounded, and practical.",
        dateLabel: "3 months ago",
      },
      {
        id: "rev-logistics",
        reviewerName: "Deepak Choudhary",
        initials: "DC",
        role: "Operations Lead",
        organization: "Kishangarh Freight & Logistics",
        rating: 4,
        service: "Security Assessments",
        comment:
          "Identified several overlooked gaps in our shared office Wi-Fi and router setup. Two sections of the initial write-up felt slightly technical at first, but their team translated everything into a clear action list.",
        dateLabel: "3 months ago",
      },
    ],
  },
};
