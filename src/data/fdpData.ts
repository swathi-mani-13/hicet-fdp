export interface TopicItem {
  number: string;
  title: string;
  domain: string;
}

export interface TimelineDay {
  day: string;
  date: string;
  weekday: string;
  time: string;
  mode: string;
  focusLabel: string;
}

export interface CommitteeMember {
  role: string;
  name: string;
  designation: string;
  affiliation: string;
}

export const PROGRAMME_INFO = {
  institution: 'Hindusthan College of Engineering and Technology',
  institutionShort: 'HICET',
  institutionStatus: 'An Autonomous Institution',
  location: 'Coimbatore, Tamil Nadu',
  trustName: 'Hindusthan Educational and Charitable Trust',
  department: 'Department of Artificial Intelligence and Machine Learning',
  sponsorWording: 'AICTE ATAL Sponsored',
  levelTitle: 'One-Week National Level Online Faculty Development Program',
  programmeTitle: 'Emerging Cyber Threats & Intelligent Security Solutions',
  dates: '14–19 December 2026',
  time: '6:00 PM – 9:00 PM',
  registrationFee: 'Free Registration',
  mode: 'Online Mode',
  campusImage: '/assets/hicet-campus.jpg',
  logoImage: '/assets/hicet-logo.png',
  aicteLogoImage: '/assets/aicte-logo.png',
} as const;

export const ACCREDITATIONS = [
  { badge: '25+ Years', detail: 'Academic Excellence (Since 2000)' },
  { badge: 'AICTE', detail: 'Approved Institution' },
  { badge: 'NIRF', detail: 'Engineering (201–300)' },
  { badge: 'NBA', detail: '15 Accredited Programmes (Tier I)' },
  { badge: 'NAAC A++', detail: 'CGPA Score: 3.60' },
  { badge: 'ATAL', detail: 'AICTE Training & Learning Academy' },
] as const;

export interface InstitutionalLogoItem {
  id: string;
  label: string;
  detail: string;
  logoImage: string;
  alt: string;
}

export const INSTITUTIONAL_LOGOS: InstitutionalLogoItem[] = [
  {
    id: 'hicet-25-years',
    label: '25+ Years',
    detail: 'Academic Excellence (Since 2000)',
    logoImage: '/assets/hicet-25-years.png',
    alt: 'HICET 25+ Years Academic Excellence (Since 2000) Official Emblem',
  },
  {
    id: 'nirf',
    label: 'NIRF',
    detail: 'Engineering (201–300)',
    logoImage: '/assets/nirf.png',
    alt: 'NIRF Engineering (201–300) Official Recognition Logo',
  },
  {
    id: 'nba',
    label: 'NBA',
    detail: '15 Accredited Programmes (Tier I)',
    logoImage: '/assets/nba.png',
    alt: 'NBA 15 Accredited Programmes Under Tier I Category Official Logo',
  },
  {
    id: 'naac',
    label: 'NAAC A++',
    detail: 'CGPA Score: 3.60',
    logoImage: '/assets/naac.png',
    alt: 'NAAC A++ Accreditation CGPA Score 3.60 Official Seal',
  },
  {
    id: 'atal',
    label: 'ATAL',
    detail: 'AICTE Training & Learning Academy',
    logoImage: '/assets/atal.png',
    alt: 'AICTE Training & Learning (ATAL) Academy Official Logo',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About the Programme',
  heading: 'Advancing Cyber Defense Through Intelligent Systems',
  introduction:
    'Hosted by the Department of Artificial Intelligence and Machine Learning at Hindusthan College of Engineering and Technology (An Autonomous Institution), Coimbatore, this One-Week National Level Online Faculty Development Program is AICTE ATAL Sponsored and dedicated to equipping faculty members and researchers with contemporary perspectives on evolving cyber threats and AI-driven security architectures.',
  purpose:
    'As enterprise networks, cloud infrastructures, edge devices, and AI systems face increasingly sophisticated adversaries—from ransomware and advanced persistent threats to adversarial machine learning—academic leaders and educators require rigorous grounding in both threat intelligence and intelligent defense paradigms.',
  objectives: [
    'Examine the emerging cyber threat landscape, advanced persistent threats, ransomware, and modern attack methodologies.',
    'Explore AI, machine learning, deep learning, and generative AI / large language model applications in cyber threat detection and anomaly analysis.',
    'Address adversarial AI vulnerabilities, Zero Trust architectures, and security challenges across cloud, IoT, and edge computing environments.',
    'Strengthen practical capability through ethical hacking, vulnerability assessment, penetration testing, digital forensics, malware analysis, and hands-on security tools.',
  ],
} as const;

export const PRINCIPAL_MESSAGE = {
  eyebrow: "Principal's Message",
  name: 'Dr. J. Jaya',
  designation: 'Principal / HICET',
  institution: 'Hindusthan College of Engineering and Technology, Coimbatore',
  roleInFdp: 'Patron',
  portraitImage: '/assets/principal.png',
  quote: "Don't just aim to be successful. Aim to make a difference.",
  body: 'At Hindusthan College of Engineering and Technology, we remain committed to academic excellence, interdisciplinary research, and purposeful innovation. Through this AICTE ATAL Sponsored online faculty development initiative, the Department of Artificial Intelligence and Machine Learning brings together educators and researchers to engage critically with emerging cyber threats and intelligent security solutions that safeguard our digital future.',
} as const;

/**
 * All 13 official topics verified directly from the uploaded Official FDP Poster
 * ("ONLINE FDP TOPICS").
 */
export const FDP_TOPICS: TopicItem[] = [
  {
    number: '01',
    title: 'Emerging Cyber Threat Landscape: Trends, Threats and Challenges',
    domain: 'Threat Foundations',
  },
  {
    number: '02',
    title: 'Advanced Persistent Threats, Ransomware and Modern Cyber Attack Techniques',
    domain: 'Adversary Tactics',
  },
  {
    number: '03',
    title: 'Cyber Threat Intelligence and Advanced Threat Hunting',
    domain: 'Threat Intelligence',
  },
  {
    number: '04',
    title: 'Artificial Intelligence and Machine Learning for Cyber Threat Detection',
    domain: 'AI Detection',
  },
  {
    number: '05',
    title: 'Deep Learning and Intelligent Anomaly Detection for Cyber Security',
    domain: 'Deep Learning',
  },
  {
    number: '06',
    title: 'Generative AI and Large Language Models in Cyber Security',
    domain: 'GenAI & LLMs',
  },
  {
    number: '07',
    title: 'Adversarial AI: Attacks, Vulnerabilities and Robust AI Defense',
    domain: 'AI Robustness',
  },
  {
    number: '08',
    title: 'Zero Trust Architecture and Next-Generation Cyber Defense',
    domain: 'Defense Architecture',
  },
  {
    number: '09',
    title: 'Cloud, IoT and Edge Computing Security: Emerging Challenges',
    domain: 'Distributed Systems',
  },
  {
    number: '10',
    title: 'Ethical Hacking, Vulnerability Assessment and Penetration Testing',
    domain: 'Offensive Security',
  },
  {
    number: '11',
    title: 'Digital Forensics, Malware Analysis and Cyber Incident Response',
    domain: 'Forensics & Response',
  },
  {
    number: '12',
    title: 'Practical Cyber Security: Security Tools, Case Studies and Hands-on Exercises',
    domain: 'Applied Practice',
  },
  {
    number: '13',
    title: 'Future of Cyber Security: Cyber Resilience, Research Trends and Emerging Technologies',
    domain: 'Research Horizon',
  },
];

/**
 * Verified six-day schedule span from the official poster: 14–19 December 2026, 6:00 PM – 9:00 PM.
 * Individual session titles and speakers are intentionally not invented.
 */
export const PROGRAMME_TIMELINE: TimelineDay[] = [
  {
    day: 'Day 01',
    date: '14 December 2026',
    weekday: 'Monday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 1 — Official Poster Dates',
  },
  {
    day: 'Day 02',
    date: '15 December 2026',
    weekday: 'Tuesday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 2 — Official Poster Dates',
  },
  {
    day: 'Day 03',
    date: '16 December 2026',
    weekday: 'Wednesday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 3 — Official Poster Dates',
  },
  {
    day: 'Day 04',
    date: '17 December 2026',
    weekday: 'Thursday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 4 — Official Poster Dates',
  },
  {
    day: 'Day 05',
    date: '18 December 2026',
    weekday: 'Friday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 5 — Official Poster Dates',
  },
  {
    day: 'Day 06',
    date: '19 December 2026',
    weekday: 'Saturday',
    time: '6:00 PM – 9:00 PM',
    mode: 'Online Session',
    focusLabel: 'Programme Schedule Day 6 — Official Poster Dates',
  },
];

export const ORGANISING_COMMITTEE: CommitteeMember[] = [
  {
    role: 'Patron',
    name: 'Dr. J. Jaya',
    designation: 'Principal / HICET',
    affiliation: 'Hindusthan College of Engineering and Technology',
  },
  {
    role: 'HOD',
    name: 'Dr. R. Vidhya',
    designation: 'Head of Department',
    affiliation: 'Department of Artificial Intelligence and Machine Learning',
  },
  {
    role: 'Coordinator',
    name: 'Dr. Satheesh Kumar D',
    designation: 'Associate Professor / AIML',
    affiliation: 'Department of Artificial Intelligence and Machine Learning',
  },
  {
    role: 'Co-Coordinator',
    name: 'Ms. V. Devi',
    designation: 'Assistant Professor / AIML',
    affiliation: 'Department of Artificial Intelligence and Machine Learning',
  },
];

export const CONTACT_DETAILS = {
  phoneDisplay: '+91 97891 08148',
  phoneHref: 'tel:+919789108148',
  email: 'satheeshkumar.aiml@hicet.ac.in',
  emailHref: 'mailto:satheeshkumar.aiml@hicet.ac.in',
  atalUrl: 'https://atalacademy.aicte.gov.in/login',
  atalLabel: 'ATAL Academy (AICTE)',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'principal', label: "Principal's Message" },
  { id: 'topics', label: 'Topics' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'committee', label: 'Committee' },
  { id: 'registration', label: 'Registration' },
] as const;
