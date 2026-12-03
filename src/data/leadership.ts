export interface PortfolioHighlight {
  iconKey: "megaphone" | "layers" | "chart" | "settings" | "compass";
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface PortfolioSocialLink {
  key: "linkedin" | "github" | "website" | "email";
  label: "LinkedIn" | "GitHub" | "Website" | "Official Website" | "Email";
  handle: string;
  href: string | null;
}

export interface LeadershipMember {
  slug: "apin" | "ashwin" | "aswani" | "mareson" | "kahled";
  name: string;
  designationPrefix: string;
  designationHighlight: string;
  designation: string;
  roleTitle: string;
  association: "Founder" | "Co-Founder";
  initials: string;
  organization: string;
  idCode: string;
  headline: string;
  biography: readonly string[];
  expertise: readonly string[];
  contributions: readonly string[];
  leadershipFocus: string;
  responsibilities: readonly string[];
  photoPlaceholder: string;
  photoUrl: string | null;
  isCutout?: boolean;
  credentialsPlaceholder: string;
  highlights: readonly [
    PortfolioHighlight,
    PortfolioHighlight,
    PortfolioHighlight,
  ];
  socialLinks: readonly [
    PortfolioSocialLink,
    PortfolioSocialLink,
    PortfolioSocialLink,
    PortfolioSocialLink,
  ];
  instagram?: {
    qrImageUrl: string | null;
    username: string | null;
    profileUrl: string | null;
    qrPlaceholder: string;
  };
}

export const COMPANY_CONTEXT = {
  name: "QuenoXa Global Technologies",
  shortServices:
    "AI Solutions · Software Development · Internships · Digital Services",
  positioning:
    "A technology-focused organization working to connect innovation, practical technology development, professional learning and business solutions.",
  businessAreas: [
    "Artificial Intelligence and Machine Learning solutions",
    "Software and Web Application Development",
    "Technology Consulting and Digital Solutions",
    "Professional Internship Programs",
    "Technical Training and Industry-Oriented Projects",
    "Freelance and Technology Services",
  ] as const,
};

function defaultSocialLinks(): LeadershipMember["socialLinks"] {
  return [
    {
      key: "linkedin",
      label: "LinkedIn",
      handle: "[Placeholder — LinkedIn pending]",
      href: null,
    },
    {
      key: "github",
      label: "GitHub",
      handle: "[Placeholder — GitHub pending]",
      href: null,
    },
    {
      key: "website",
      label: "Official Website",
      handle: "[Placeholder — Website pending]",
      href: null,
    },
    {
      key: "email",
      label: "Email",
      handle: "[Placeholder — Email pending]",
      href: null,
    },
  ];
}

export const LEADERSHIP_MEMBERS: readonly LeadershipMember[] = [
  {
    slug: "ashwin",
    name: "Ashwin S",
    designationPrefix: "Founder &",
    designationHighlight: "CEO",
    designation: "Founder & CEO",
    roleTitle: "Chief Executive Officer",
    association: "Founder",
    initials: "AS",
    organization: COMPANY_CONTEXT.name,
    idCode: "QX-ID-02",
    headline: "Building the Vision Behind QUENOXA.",
    biography: [
      "Ashwin S is the Founder and Chief Executive Officer of QuenoXa Global Technologies. He leads the organization's overall vision, strategic direction and business development, focusing on building a technology-driven organization that delivers practical digital solutions and creates opportunities for emerging talent.",
      "His leadership focuses on organizational growth, strategic planning, business operations at the executive level, innovation and long-term company development.",
    ],
    expertise: [
      "Corporate Vision & Strategy",
      "Business Development",
      "Organizational Leadership",
      "Strategic Planning",
      "Technology Business Management",
      "Innovation & Growth",
    ],
    contributions: [
      "Establishing the company's strategic direction.",
      "Driving business development initiatives.",
      "Aligning company services with market opportunities.",
      "Building organizational structure and leadership coordination.",
      "Supporting the development of technology-driven business initiatives.",
    ],
    leadershipFocus: "Vision, Strategy & Organizational Growth.",
    responsibilities: [
      "Executive leadership and long-term corporate strategy",
      "Alignment of AI, software, consulting, and training divisions",
      "Organizational governance and co-founder coordination",
    ],
    photoPlaceholder: "[Placeholder — Executive Portrait Pending]",
    photoUrl: "/images/leadership/ashwin-portrait.png",
    isCutout: true,
    credentialsPlaceholder:
      "[Placeholder — Verified academic credentials and executive milestones pending.]",
    highlights: [
      {
        iconKey: "compass",
        title: "Corporate Vision",
        description:
          "Establishing long-term strategic direction across QUENOXA's technology and learning divisions.",
        isPlaceholder: false,
      },
      {
        iconKey: "layers",
        title: "Business Strategy",
        description:
          "Aligning AI, software, and consulting services with market opportunities.",
        isPlaceholder: false,
      },
      {
        iconKey: "chart",
        title: "Executive Leadership",
        description:
          "Building organizational structure, governance, and co-founder coordination.",
        isPlaceholder: false,
      },
    ],
    socialLinks: [
      {
        key: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/ashwinshaiju",
        href: "https://linkedin.com/in/ashwinshaiju",
      },
      {
        key: "github",
        label: "GitHub",
        handle: "github.com/Ashwin-876",
        href: "https://github.com/Ashwin-876",
      },
      {
        key: "website",
        label: "Official Website",
        handle: "ashwinportfolio.dev",
        href: "https://ashwinportfolio.dev/",
      },
      {
        key: "email",
        label: "Email",
        handle: "ashwinshaijuu@gmail.com",
        href: "mailto:ashwinshaijuu@gmail.com",
      },
    ],
    instagram: {
      qrImageUrl: "/images/qr/ashwin-instagram-qr.jpg",
      username: "@ASHWIN_876_",
      profileUrl: "https://www.instagram.com/ashwin_876_/",
      qrPlaceholder: "[Placeholder — Official Instagram QR Pending]",
    },
  },
  {
    slug: "apin",
    name: "Apin Suresh",
    designationPrefix: "Co-Founder &",
    designationHighlight: "CMO",
    designation: "Co-Founder & CMO",
    roleTitle: "Chief Marketing Officer",
    association: "Co-Founder",
    initials: "AS",
    organization: COMPANY_CONTEXT.name,
    idCode: "QX-ID-01",
    headline: "Building the QUENOXA Brand and Market Presence.",
    biography: [
      "Apin Suresh serves as Co-Founder and Chief Marketing Officer of QuenoXa Global Technologies. He focuses on the company's brand identity, marketing direction, market positioning and audience engagement.",
      "His role involves developing marketing strategies, coordinating promotional initiatives, strengthening brand communication and identifying opportunities to expand QUENOXA's visibility across relevant audiences and markets.",
    ],
    expertise: [
      "Marketing Strategy",
      "Brand Development",
      "Digital Marketing",
      "Market Positioning",
      "Campaign Planning",
      "Audience Engagement",
    ],
    contributions: [
      "Developing brand communication strategies.",
      "Supporting marketing and promotional campaigns.",
      "Strengthening the company's market presence.",
      "Coordinating marketing initiatives for technology services and internship programs.",
      "Supporting customer and audience acquisition strategies.",
    ],
    leadershipFocus: "Brand Strategy, Marketing & Market Expansion.",
    responsibilities: [
      "Corporate brand identity and market positioning",
      "Marketing direction for technology services and internship programs",
      "Audience engagement and promotional campaign coordination",
    ],
    photoPlaceholder: "[Placeholder — Executive Portrait Pending]",
    photoUrl: "/images/leadership/apin-portrait.png",
    isCutout: true,
    credentialsPlaceholder:
      "[Placeholder — Verified academic credentials and executive milestones pending.]",
    highlights: [
      {
        iconKey: "megaphone",
        title: "Marketing Strategy",
        description:
          "Planning and executing marketing initiatives aligned with QUENOXA's business objectives.",
        isPlaceholder: false,
      },
      {
        iconKey: "layers",
        title: "Brand Development",
        description:
          "Building a strong and consistent brand identity for QUENOXA.",
        isPlaceholder: false,
      },
      {
        iconKey: "chart",
        title: "Market Expansion",
        description:
          "Identifying opportunities to strengthen market presence and reach relevant audiences.",
        isPlaceholder: false,
      },
    ],
    socialLinks: defaultSocialLinks(),
    instagram: {
      qrImageUrl: "/images/qr/apin-instagram-qr.jpg",
      username: "@_APIN_SU.RESH_",
      profileUrl: "https://www.instagram.com/_apin_su.resh_/",
      qrPlaceholder: "[Placeholder — Official Instagram QR Pending]",
    },
  },
  {
    slug: "aswani",
    name: "Aswani C",
    designationPrefix: "Co-Founder &",
    designationHighlight: "CTO",
    designation: "Co-Founder & CTO",
    roleTitle: "Chief Technology Officer",
    association: "Co-Founder",
    initials: "AC",
    organization: COMPANY_CONTEXT.name,
    idCode: "QX-ID-03",
    headline: "Driving Technology, Engineering and Innovation.",
    biography: [
      "Aswani C serves as Co-Founder and Chief Technology Officer of QuenoXa Global Technologies. He leads the technical direction of the organization, focusing on software engineering, technology architecture, product development and technical innovation.",
      "His responsibilities include guiding engineering decisions, evaluating technologies, supporting AI and software development initiatives, and ensuring that technology solutions align with business objectives.",
    ],
    expertise: [
      "Technology Strategy",
      "Software Architecture",
      "AI & Machine Learning",
      "Full-Stack Development",
      "Technical Project Management",
      "Product Engineering",
    ],
    contributions: [
      "Defining technical architecture and development direction.",
      "Guiding software and application development initiatives.",
      "Supporting AI and machine learning solutions.",
      "Evaluating emerging technologies and engineering approaches.",
      "Maintaining technical development standards.",
    ],
    leadershipFocus: "Technology, Engineering & Product Innovation.",
    responsibilities: [
      "Technical architecture and engineering standards",
      "AI/ML, software, and web application development oversight",
      "Technology evaluation and industry-oriented project mentorship",
    ],
    photoPlaceholder: "[Placeholder — Executive Portrait Pending]",
    photoUrl: "/images/leadership/aswani-portrait.png",
    isCutout: true,
    credentialsPlaceholder:
      "[Placeholder — Verified academic credentials and executive milestones pending.]",
    highlights: [
      {
        iconKey: "settings",
        title: "Technical Architecture",
        description:
          "Defining scalable software architecture and engineering development direction.",
        isPlaceholder: false,
      },
      {
        iconKey: "layers",
        title: "AI & Engineering",
        description:
          "Guiding AI, machine learning, and full-stack application initiatives.",
        isPlaceholder: false,
      },
      {
        iconKey: "chart",
        title: "Product Innovation",
        description:
          "Evaluating emerging technologies and maintaining technical standards.",
        isPlaceholder: false,
      },
    ],
    socialLinks: [
      {
        key: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/aswanic",
        href: "https://www.linkedin.com/in/aswanic",
      },
      {
        key: "github",
        label: "GitHub",
        handle: "github.com/aswanichandrakumar",
        href: "https://github.com/aswanichandrakumar",
      },
      {
        key: "website",
        label: "Website",
        handle: "aswaniportfolio.dev",
        href: "https://aswaniportfolio.dev/",
      },
      {
        key: "email",
        label: "Email",
        handle: "aswanichandrakumar@gmail.com",
        href: "mailto:aswanichandrakumar@gmail.com",
      },
    ],
    instagram: {
      qrImageUrl: "/images/qr/aswani-instagram-qr.jpg",
      username: "@_ASH_XX_NI_611",
      profileUrl: "https://www.instagram.com/_ash_xx_ni_611/",
      qrPlaceholder: "[Placeholder — Official Instagram QR Pending]",
    },
  },
  {
    slug: "mareson",
    name: "MARESON K",
    designationPrefix: "Co-Founder &",
    designationHighlight: "CBO",
    designation: "Co-Founder & CBO",
    roleTitle: "Chief Business Officer",
    association: "Co-Founder",
    initials: "MK",
    organization: COMPANY_CONTEXT.name,
    idCode: "QX-ID-04",
    headline: "Turning Business Opportunities into Growth.",
    biography: [
      "Mareson K serves as Co-Founder and Chief Business Officer of QuenoXa Global Technologies. He focuses on business strategy, commercial development, strategic partnerships and identifying opportunities for sustainable business expansion.",
      "His role involves supporting business planning, developing professional relationships, evaluating market opportunities and aligning commercial initiatives with the organization's overall objectives.",
    ],
    expertise: [
      "Business Development",
      "Commercial Strategy",
      "Strategic Partnerships",
      "Market Research",
      "Opportunity Identification",
      "Business Growth Planning",
    ],
    contributions: [
      "Identifying new business opportunities.",
      "Supporting strategic partnership development.",
      "Contributing to commercial planning.",
      "Evaluating potential markets and service opportunities.",
      "Supporting business expansion initiatives.",
    ],
    leadershipFocus: "Business Development, Partnerships & Commercial Growth.",
    responsibilities: [
      "Commercial planning and business growth strategy",
      "Strategic partnership development and professional relationships",
      "Market evaluation for consulting, training, and technology services",
    ],
    photoPlaceholder: "[Placeholder — Executive Portrait Pending]",
    photoUrl: "/images/leadership/mareson-portrait.png",
    isCutout: true,
    credentialsPlaceholder:
      "[Placeholder — Verified academic credentials and executive milestones pending.]",
    highlights: [
      {
        iconKey: "compass",
        title: "Commercial Strategy",
        description:
          "Structuring commercial planning and sustainable business growth initiatives.",
        isPlaceholder: false,
      },
      {
        iconKey: "layers",
        title: "Strategic Partnerships",
        description:
          "Building professional relationships and strategic partner ecosystems.",
        isPlaceholder: false,
      },
      {
        iconKey: "chart",
        title: "Market Opportunity",
        description:
          "Evaluating potential markets and service opportunities for QUENOXA.",
        isPlaceholder: false,
      },
    ],
    socialLinks: defaultSocialLinks(),
    instagram: {
      qrImageUrl: "/images/qr/mareson-instagram-qr.jpg",
      username: "@_.M_A_A_R_I_",
      profileUrl: "https://www.instagram.com/_.m_a_a_r_i_/",
      qrPlaceholder: "[Placeholder — Official Instagram QR Pending]",
    },
  },
  {
    slug: "kahled",
    name: "KAHLED M",
    designationPrefix: "Co-Founder &",
    designationHighlight: "COO",
    designation: "Co-Founder & COO",
    roleTitle: "Chief Operating Officer",
    association: "Co-Founder",
    initials: "KM",
    organization: COMPANY_CONTEXT.name,
    idCode: "QX-ID-05",
    headline: "Turning Strategy into Operational Excellence.",
    biography: [
      "Kahled M serves as Co-Founder and Chief Operating Officer of QuenoXa Global Technologies. He focuses on the organization's operational direction, execution planning, internal coordination and workflow efficiency.",
      "His responsibilities include supporting operational planning, coordinating teams, improving internal processes and ensuring that organizational activities are aligned with company objectives and delivery priorities.",
    ],
    expertise: [
      "Operations Management",
      "Workflow Optimization",
      "Team Coordination",
      "Project Execution",
      "Process Management",
      "Organizational Efficiency",
    ],
    contributions: [
      "Coordinating day-to-day operational activities.",
      "Supporting project execution and delivery planning.",
      "Improving workflow and process coordination.",
      "Facilitating communication between functional teams.",
      "Supporting operational efficiency and organizational development.",
    ],
    leadershipFocus: "Operations, Execution & Organizational Efficiency.",
    responsibilities: [
      "Day-to-day operational planning and workflow optimization",
      "Cross-team coordination and project delivery alignment",
      "Process management across services and training programs",
    ],
    photoPlaceholder: "[Placeholder — Executive Portrait Pending]",
    photoUrl: "/images/leadership/kahled-portrait.png",
    isCutout: true,
    credentialsPlaceholder:
      "[Placeholder — Verified academic credentials and executive milestones pending.]",
    highlights: [
      {
        iconKey: "settings",
        title: "Operations Management",
        description:
          "Coordinating day-to-day operational activities and internal processes.",
        isPlaceholder: false,
      },
      {
        iconKey: "layers",
        title: "Delivery Planning",
        description:
          "Supporting project execution, workflows, and delivery priorities.",
        isPlaceholder: false,
      },
      {
        iconKey: "chart",
        title: "Team Efficiency",
        description:
          "Facilitating cross-functional coordination and organizational growth.",
        isPlaceholder: false,
      },
    ],
    socialLinks: defaultSocialLinks(),
    instagram: {
      qrImageUrl: "/images/qr/kahled-instagram-qr.jpg",
      username: "@_KAHLED_786_",
      profileUrl: "https://www.instagram.com/_kahled_786_/",
      qrPlaceholder: "[Placeholder — Official Instagram QR Pending]",
    },
  },
] as const;

export function getMemberBySlug(slug: string): LeadershipMember | undefined {
  return LEADERSHIP_MEMBERS.find(
    (member) => member.slug === slug.toLowerCase()
  );
}
