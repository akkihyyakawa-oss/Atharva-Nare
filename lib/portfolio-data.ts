export type ProjectCategory =
  | 'All'
  | 'Website Development'
  | 'AI Video Creation'
  | 'Digital Marketing'
  | 'Product Ranking & Affiliate Marketing'
  | 'Creative Content';

export type CertificateCategory =
  | 'All'
  | 'Climate & Leadership'
  | 'Listed on Resume';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  longDescription: string;
  tools: string[];
  image?: string;
  imageAlt?: string;
  url?: string;
  urlLabel?: string;
  channelHandle?: string;
  year: string;
  featured?: boolean;
  editorialLabel: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<CertificateCategory, 'All'>;
  issuer: string;
  issuedDate: string;
  verificationCode?: string;
  previewImage?: string;
  previewAlt?: string;
  pdfPath?: string;
  description: string;
  availableAsFile: boolean;
}

export interface SkillItem {
  id: string;
  title: string;
  stage: string;
  summary: string;
  focusAreas: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  institution?: string;
  detail: string;
}

export const PROFILE = {
  brandName: 'ATHARVA.',
  studioName: 'Atharva AI Studio',
  firstName: 'Atharva',
  fullName: 'Atharva Nare',
  age: 20,
  dob: '06 September 2006',
  educationShort: 'B.Com (Third Year)',
  location: 'Maharashtra, India',
  cityRegion: 'Dombivli (East), Maharashtra, India',
  headline: 'Creative Digital Enthusiast',
  subheadline: 'Creative Digital Enthusiast | AI Content Creator | Website Developer',
  heroHeadline: 'Turning Ideas Into Digital Experiences.',
  heroIntro:
    "I'm Atharva, a B.Com student and creative digital enthusiast from Maharashtra, India. I'm passionate about exploring the possibilities of AI, website development, digital marketing and creative content creation. I enjoy transforming ideas into digital experiences and continuously learning new technologies.",
  aboutHeading: 'Behind The Creativity.',
  aboutParagraphs: [
    "I'm a curious learner with an interest in technology, creativity and online business. My journey includes exploring website development, AI-powered video creation, digital marketing, affiliate marketing and CPA marketing.",
    'I believe in learning through practical projects, experimenting with new ideas and improving my skills with every experience.',
  ],
  email: 'usualatharva@gmail.com',
  phone: '+91 9324868149',
  languages: ['Hindi', 'Marathi', 'English'],
  strengths: ['Discipline', 'Consistency'],
  softSkills: ['Problem Solving', 'Critical Thinking'],
  hobbies: ['Chess', 'Gaming'],
  resumePdf: '/assets/certificates/atharva-nare-resume.pdf',
  portraitImage: '/assets/processed/atharva-portrait.jpg',
  outdoorImage: '/assets/processed/atharva-outdoor.jpg',
  productHuntScreenshot: '/assets/processed/product-hunt-profile.jpg',
  personalSocials: {
    instagram: {
      label: 'Instagram',
      handle: '@atharva.696',
      url: 'https://www.instagram.com/atharva.696?evlk=dXUwaTQ3dGhjNzRq',
    },
    facebook: {
      label: 'Facebook',
      handle: 'Atharva (Personal)',
      url: 'https://www.facebook.com/share/1DTxXY9Sy2/',
    },
  },
  studioSocials: {
    instagram: {
      label: 'Instagram',
      handle: '@darkblackai696',
      url: 'https://www.instagram.com/darkblackai696?dmpr=eDkxNjVhdDd2NXg4',
    },
    youtube: {
      label: 'YouTube',
      handle: '@atharvacreates1',
      url: 'https://youtube.com/@atharvacreates1?si=UmqQ_nXiXvtDrcbs',
    },
    facebook: {
      label: 'Facebook',
      handle: 'Atharva AI Studio',
      url: 'https://www.facebook.com/share/1EMzqpX2iR/',
    },
  },
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Website Development',
  'AI Video Creation',
  'Digital Marketing',
  'Product Ranking & Affiliate Marketing',
  'Creative Content',
];

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Climate & Leadership',
  'Listed on Resume',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aditi-makeover',
    title: 'Aditi Makeover',
    category: 'Website Development',
    shortDescription:
      'Editorial bridal and event makeup studio website featuring service showcases, portfolio navigation, and booking enquiries.',
    longDescription:
      'A responsive web showcase built for Aditi Makeover, highlighting bridal, engagement, and celebration makeup services with warm editorial typography, clear service navigation, and direct date-enquiry actions.',
    tools: ['React', 'Tailwind CSS', 'Responsive UI', 'Vercel'],
    image: '/assets/projects/aditi-makeover.jpg',
    imageAlt: 'Live screenshot of the Aditi Makeover bridal makeup studio website',
    url: 'https://aditi-makeover.vercel.app',
    urlLabel: 'Visit Live Website',
    year: '2026',
    featured: true,
    editorialLabel: 'Live Web Deployment',
  },
  {
    id: 'aatish-baji-fireworks',
    title: 'Aatish Baji Fireworks',
    category: 'Website Development',
    shortDescription:
      'Dark-luxury festive showcase for aerial skyshots, wedding cold pyro, and green celebration fireworks with collection browsing.',
    longDescription:
      'A high-contrast black and gold celebration catalog built for Aatish Baji Fireworks, structured around collection discovery, safety compliance details, gallery previews, and direct inquiry flows.',
    tools: ['React', 'TypeScript', 'Motion UI', 'Vercel'],
    image: '/assets/projects/fireworks-shop.jpg',
    imageAlt: 'Live screenshot of the Aatish Baji Fireworks website',
    url: 'https://fireworks-mocha-ten.vercel.app/',
    urlLabel: 'Visit Live Website',
    year: '2026',
    featured: true,
    editorialLabel: 'Live Web Deployment',
  },
  {
    id: 'the-sprinkler-india',
    title: 'The Sprinkler India',
    category: 'Website Development',
    shortDescription:
      'Agricultural irrigation website with a complete product catalog and an interactive Maharashtra farm system advisor.',
    longDescription:
      'Built for an irrigation business serving Maharashtra and Goa, this multi-page site presents drip and sprinkler systems, filtration hardware, FAQs, and an interactive planner that tailors system suggestions by crop, acreage, soil profile, and water source.',
    tools: ['Next.js', 'Tailwind CSS', 'Interactive Planner', 'Vercel'],
    image: '/assets/projects/sprinkler-india.jpg',
    imageAlt: 'Live screenshot of The Sprinkler India agricultural irrigation website',
    url: 'https://sprinkler-india.vercel.app/',
    urlLabel: 'Visit Live Website',
    year: '2026',
    featured: true,
    editorialLabel: 'Live Web Deployment',
  },
  {
    id: 'product-hunt-affiliate',
    title: 'Product Hunt Curation & Ranking',
    category: 'Product Ranking & Affiliate Marketing',
    shortDescription:
      'Practical product discovery and forum listings covering AI tools and wellness products, including 3 hunted listings.',
    longDescription:
      'Documented directly from Atharva Nare’s Product Hunt profile (#8056755), featuring early-stage product write-ups and forum posts such as Appaplex (AI Prompt Generator), Medicinal Garden Kit, and Photokit AI Photo Editor, alongside Tastemaker and Gone Streaking badges.',
    tools: ['Product Hunt', 'Affiliate Marketing', 'Product Positioning', 'Copywriting'],
    image: '/assets/processed/product-hunt-profile.jpg',
    imageAlt: 'Screenshot of Atharva Nare Product Hunt profile showing 3 hunted items and forum posts',
    year: '2024–2026',
    featured: true,
    editorialLabel: 'Verified Profile Screenshot',
  },
  {
    id: 'atharva-creates-youtube',
    title: 'Atharva Creates — AI Video Channel',
    category: 'AI Video Creation',
    shortDescription:
      'AI-assisted short-form and video experiments published under the Atharva AI Studio YouTube channel.',
    longDescription:
      'A dedicated channel for testing AI video workflows, creative editing techniques, visual storytelling, and prompt-driven production concepts published publicly on YouTube.',
    tools: ['AI Video Tools', 'Prompt Engineering', 'Video Editing', 'YouTube'],
    url: 'https://youtube.com/@atharvacreates1?si=UmqQ_nXiXvtDrcbs',
    urlLabel: 'Open YouTube Channel',
    channelHandle: '@atharvacreates1',
    year: '2026',
    editorialLabel: 'Atharva AI Studio',
  },
  {
    id: 'darkblackai-instagram',
    title: 'DarkBlackAI — Visual Content Feed',
    category: 'Creative Content',
    shortDescription:
      'AI visual posts, creative reels, and digital art concepts curated under the @darkblackai696 studio profile.',
    longDescription:
      'Creative content channel separate from Atharva’s personal Instagram, focused purely on AI-generated visual storytelling, experimental compositions, and social publishing consistency.',
    tools: ['AI Generation', 'Visual Design', 'Social Content', 'Instagram'],
    url: 'https://www.instagram.com/darkblackai696?dmpr=eDkxNjVhdDd2NXg4',
    urlLabel: 'Open Studio Instagram',
    channelHandle: '@darkblackai696',
    year: '2026',
    editorialLabel: 'Atharva AI Studio',
  },
  {
    id: 'studio-facebook-page',
    title: 'Atharva AI Studio — Facebook Posts',
    category: 'Digital Marketing',
    shortDescription:
      'Content distribution and audience reach experiments shared through the dedicated Atharva AI Studio Facebook page.',
    longDescription:
      'Dedicated studio page used to share AI content posts, practice organic reach strategies, and test digital marketing messaging separately from personal social profiles.',
    tools: ['Digital Marketing', 'Content Distribution', 'Audience Testing', 'Facebook'],
    url: 'https://www.facebook.com/share/1EMzqpX2iR/',
    urlLabel: 'Open Studio Facebook',
    channelHandle: 'Atharva AI Studio',
    year: '2026',
    editorialLabel: 'Atharva AI Studio',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'climate-water-management',
    title: 'Youth Leadership for Climate Action: Climate Change & Water Management',
    subtitle: 'हवामान बदल आणि जलव्यवस्थापन · महा युवा जल संवर्धक',
    category: 'Climate & Leadership',
    issuer: 'LiFE · Govt. of Maharashtra · CEE · ACWADAM · UNICEF Maharashtra',
    issuedDate: '25 August 2024',
    verificationCode: 'QROVDOYN',
    previewImage: '/assets/certificates/climate-water-management.jpg',
    previewAlt:
      'Official certificate issued to Atharva Nare for Youth Leadership for Climate Action: Climate Change and Water Management',
    pdfPath: '/assets/certificates/climate-water-management.pdf',
    description:
      'Official online course completion certificate issued to Atharva Nare under the Maha Yuva Jal Samvardhak programme, signed by leadership from CEE, ACWADAM, UNICEF Maharashtra, and Government of Maharashtra departments.',
    availableAsFile: true,
  },
  {
    id: 'biocultural-diversity-climate',
    title: 'Youth Leadership for Climate Action: Biocultural Diversity Conservation',
    subtitle: 'जैवसांस्कृतिक विविधता संवर्धन आणि हवामान बदल · महा युवा जल संवर्धक',
    category: 'Climate & Leadership',
    issuer: 'LiFE · Govt. of Maharashtra · CEE · ACWADAM · UNICEF Maharashtra',
    issuedDate: '25 August 2024',
    verificationCode: '1PSBNHGY',
    previewImage: '/assets/certificates/biocultural-diversity-climate.jpg',
    previewAlt:
      'Official certificate issued to Atharva Nare for Youth Leadership for Climate Action: Biocultural Diversity Conservation and Climate Change',
    pdfPath: '/assets/certificates/biocultural-diversity-climate.pdf',
    description:
      'Official online course completion certificate issued to Atharva Nare recognizing completion of the Biocultural Diversity Conservation and Climate Change module.',
    availableAsFile: true,
  },
  {
    id: 'digital-marketing-resume',
    title: 'Digital Marketing Certification',
    category: 'Listed on Resume',
    issuer: 'Declared on Atharva Nare Resume (PDF upload pending)',
    issuedDate: 'Listed in CV',
    description:
      'Mentioned under Certifications on Atharva Nare’s uploaded resume. No separate issuer certificate file has been uploaded yet, so details are kept intentionally accurate without invented dates or organizations.',
    availableAsFile: false,
  },
  {
    id: 'ai-tools-resume',
    title: 'AI Tools Certification',
    category: 'Listed on Resume',
    issuer: 'Declared on Atharva Nare Resume (PDF upload pending)',
    issuedDate: 'Listed in CV',
    description:
      'Mentioned under Certifications on Atharva Nare’s uploaded resume. No separate issuer certificate file has been uploaded yet, so details remain strictly authentic.',
    availableAsFile: false,
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    stage: 'Practical Projects',
    summary:
      'Building clean, mobile-friendly websites for small businesses and personal brands—from editorial layouts to interactive planning tools deployed on Vercel.',
    focusAreas: ['Responsive layouts', 'Modern UI structure', 'Vercel deployment', 'Portfolio & business sites'],
  },
  {
    id: 'ai-video',
    title: 'AI Video Creation',
    stage: 'Active Exploration',
    summary:
      'Experimenting with prompt-guided video workflows and creative editing to produce visual stories published through Atharva AI Studio.',
    focusAreas: ['Prompt engineering', 'Visual pacing', 'Short-form formats', 'YouTube publishing'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    stage: 'Foundational Knowledge',
    summary:
      'Studying how content, search visibility, and clear positioning connect real products and services with online audiences.',
    focusAreas: ['Organic content strategy', 'Audience clarity', 'Platform presentation', 'Campaign learning'],
  },
  {
    id: 'affiliate-marketing',
    title: 'Affiliate Marketing',
    stage: 'Hands-on Learning',
    summary:
      'Curating and introducing digital tools and consumer products through clear write-ups, including early product submissions on Product Hunt.',
    focusAreas: ['Product write-ups', 'Value framing', 'Discovery platforms', 'Consistent posting'],
  },
  {
    id: 'cpa-marketing',
    title: 'CPA Marketing',
    stage: 'Exploring',
    summary:
      'Learning performance-based marketing fundamentals, offer selection, and user intent without cutting corners.',
    focusAreas: ['Conversion paths', 'Landing page clarity', 'Offer evaluation', 'Traffic fundamentals'],
  },
  {
    id: 'creative-content',
    title: 'Creative Content Creation',
    stage: 'Active Practice',
    summary:
      'Combining visual curiosity, concise messaging, and emerging AI tools to turn raw ideas into publishable digital content.',
    focusAreas: ['Concept ideation', 'Visual consistency', 'Social storytelling', 'Iterative improvement'],
  },
];

export const LEARNING_TIMELINE: TimelineEntry[] = [
  {
    period: '2022',
    title: 'Secondary School Certificate (SSC)',
    institution: 'Swami Vivekanand Vidhyamandir School · Maharashtra State Board',
    detail: 'Completed secondary education, building core academic discipline and curiosity around technology.',
  },
  {
    period: '2024',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'S.K. Patil Junior College · Maharashtra State Board',
    detail: 'Completed junior college studies while beginning independent exploration of digital tools and online product platforms.',
  },
  {
    period: 'Aug 2024',
    title: 'Youth Leadership for Climate Action Certifications',
    institution: 'Govt. of Maharashtra · CEE · ACWADAM · UNICEF Maharashtra',
    detail: 'Completed two certified online courses covering climate change, water management, and biocultural diversity conservation.',
  },
  {
    period: '2024 – 2026',
    title: 'Affiliate Marketing, Product Discovery & Live Websites',
    institution: 'Independent Practice · Product Hunt & Vercel',
    detail: 'Published product forum posts on Product Hunt (#8056755) and launched live business websites including Aditi Makeover, Aatish Baji Fireworks, and The Sprinkler India.',
  },
  {
    period: 'Present',
    title: 'Third Year B.Com & Atharva AI Studio',
    institution: 'Eknath B. Madhavi High School and Sr. College · Maharashtra',
    detail: 'Pursuing T.Y. B.Com while actively expanding skills in AI video creation, prompt engineering, and AI agent development.',
  },
];

export const FUTURE_GOALS = [
  {
    index: '01',
    title: 'Deepen AI Agent Development',
    description:
      'Move beyond everyday AI tools into building practical, reliable AI-assisted workflows and agent systems that solve real problems.',
  },
  {
    index: '02',
    title: 'Grow Atharva AI Studio',
    description:
      'Develop a consistent, recognizable body of visual storytelling and AI-powered creative work across YouTube, Instagram, and Facebook.',
  },
  {
    index: '03',
    title: 'Craft Higher-Impact Websites',
    description:
      'Continue refining design taste, performance on everyday smartphones, and front-end engineering craft through real client and personal projects.',
  },
  {
    index: '04',
    title: 'Build Sustainable Online Business Skills',
    description:
      'Combine commerce fundamentals from B.Com with honest digital marketing, affiliate curation, and practical experimentation.',
  },
];
