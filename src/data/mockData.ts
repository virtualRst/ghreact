// Centralized mock data and helpers replacing legacy PHP/MySQL sources.
// Point this to the public asset host (production URL of the PHP site).
let siteUrl = 'https://ghconsulting.in';
export const setSiteUrl = (url: string) => {
  siteUrl = url || siteUrl;
};
export const asset = (path: string) => `${siteUrl}${path}`;

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Closures', to: '/closures' },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
];

export const hero = {
  video: '/images/split.mp4',
};

export const aboutInfo = {
  title: 'GreenHill Consulting LLP',
  subtitle: 'Your Trusted Partner in Executive Search and Mid-to-Senior Level Talent Acquisition',
  description:
    "We provide customized talent acquisition solutions that align with our clients' unique needs. Leveraging our deep industry expertise and global network, we identify and connect top-tier professionals across sectors including financial services, pharmaceuticals, healthcare, industrials, infrastructure, and business advisory.",
  image: '/images/about/1_Our-Journey.png',
  stats: {
    clients: 50,
    years: 9,
    candidates: 250000,
  },
};

export type Sector = { id: string; name: string; icon: string };
export const popularSectors: Sector[] = [
  { id: '12', name: 'Advisory', icon: '12_icons8-advisor-64.png' },
  { id: '18', name: 'Asset Management', icon: '18_icons8-growing-money-48.png' },
  { id: '13', name: 'Banking / NBFC', icon: '13_icons8-bank-60.png' },
  { id: '16', name: 'Capital Markets', icon: '16_icons8-increase-64.png' },
  { id: '15', name: 'Corporate Finance / Investment Banking', icon: '15_icons8-refund-50.png' },
  { id: '1', name: 'Healthcare', icon: '1_icons8-doctors-folder-50.png' },
  { id: '2', name: 'Industrial', icon: '2_icons8-industrial-48.png' },
  { id: '5', name: 'Infrastructure', icon: '5_icons8-bridge-64.png' },
  { id: '11', name: 'Market Infrastructure Institution', icon: '11_icons8-commodity-50 (1).png' },
  { id: '3', name: 'Oil, Gas & Metals', icon: '3_icons8-oil-platform-50.png' },
  { id: '7', name: 'Real Estate', icon: '7_icons8-real-estate-50.png' },
  { id: '14', name: 'Wealth Management', icon: '14_icons8-money-bag-won-48.png' },
];

export const sectorOptions: Sector[] = [
  { id: '12', name: 'Advisory', icon: '' },
  { id: '10', name: 'Agri', icon: '' },
  { id: '18', name: 'Asset Management', icon: '' },
  { id: '13', name: 'Banking / NBFC', icon: '' },
  { id: '16', name: 'Capital Markets', icon: '' },
  { id: '4', name: 'Consumer', icon: '' },
  { id: '15', name: 'Corporate Finance / Investment Banking', icon: '' },
  { id: '9', name: 'Education & Training', icon: '' },
  { id: '1', name: 'Healthcare', icon: '' },
  { id: '2', name: 'Industrial', icon: '' },
  { id: '5', name: 'Infrastructure', icon: '' },
  { id: '17', name: 'Insurance', icon: '' },
  { id: '11', name: 'Market Infrastruture Institution', icon: '' },
  { id: '6', name: 'Media & Entertainment', icon: '' },
  { id: '3', name: 'Oil, Gas & Metals', icon: '' },
  { id: '19', name: 'Other Financial Services', icon: '' },
  { id: '7', name: 'Real Estate', icon: '' },
  { id: '8', name: 'Technology', icon: '' },
  { id: '14', name: 'Wealth Management', icon: '' },
];

export const locationOptions = [
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Delhi',
  'Chennai',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'Gurugram',
  'Work from home',
];

export const subsectorBySector: Record<string, string[]> = {
  '12': ['Corporate Strategy', 'Regulatory Advisory'],
  '18': ['Portfolio Operations', 'Risk'],
  '13': ['Retail Banking', 'Corporate Banking'],
  '16': ['Equity', 'Debt Markets'],
  '1': ['Pharma', 'Healthcare Delivery'],
  '2': ['Manufacturing', 'Automotive'],
  '5': ['Roads', 'Energy'],
  '14': ['Private Banking', 'Family Office'],
};

export type Job = {
  id: string;
  code: string;
  title: string;
  company: string;
  qualification: string;
  experience: string;
  location: string;
  postedAgo: string;
  sectorId: string;
  tags?: string[];
  new?: boolean;
};

export const jobs: Job[] = [
  {
    id: '569',
    code: '0569',
    title: 'Investment Analyst',
    company: 'Leading Wealth Management Business',
    qualification: 'CFA, CA',
    experience: '5 to 8 years',
    location: 'Mumbai',
    postedAgo: '3 hours ago',
    sectorId: '14',
    tags: ['Investment', 'Wealth'],
    new: true,
  },
  {
    id: '566',
    code: '0566',
    title: 'Audit and Assurance',
    company: 'Reputed Tax, Assurance & Advisory Firm',
    qualification: 'CA',
    experience: '12 to 20 years',
    location: 'Mumbai',
    postedAgo: '5 hours ago',
    sectorId: '15',
    tags: ['Finance', 'Audit'],
    new: true,
  },
  {
    id: '565',
    code: '0565',
    title: 'Wealth Management',
    company: 'Leading Wealth Management Business',
    qualification: 'MBA, CA',
    experience: '15+ years',
    location: 'Mumbai',
    postedAgo: '3 days ago',
    sectorId: '14',
    tags: ['Wealth', 'Management'],
    new: true,
  },
  {
    id: '564',
    code: '0564',
    title: 'Risk & Compliance',
    company: 'Infrastructure Asset Management Company',
    qualification: 'CA',
    experience: '4 to 5 years',
    location: 'Mumbai',
    postedAgo: '3 days ago',
    sectorId: '5',
    tags: ['Risk'],
  },
  {
    id: '563',
    code: '0563',
    title: 'Medical Manager',
    company: 'Advanced Cell & Gene Therapy Company',
    qualification: 'Medicine, MBBS, MBA',
    experience: '2 to 4 years',
    location: 'Mumbai',
    postedAgo: '3 days ago',
    sectorId: '1',
    tags: ['Healthcare'],
  },
];

export type Closure = {
  id: string;
  position: string;
  role: string;
  company: string;
  date: string;
  location: string;
  sectorId: string;
};

export const closures: Closure[] = [
  {
    id: '1',
    position: 'Vice President',
    role: 'Senior Relationship Manager',
    company: 'Leading Wealth Management Business',
    date: 'Dec 2025',
    location: 'Delhi',
    sectorId: '14',
  },
  {
    id: '2',
    position: 'Senior Manager',
    role: 'Corporate Communications',
    company: 'Infrastructure Company',
    date: 'Nov 2025',
    location: 'Mumbai',
    sectorId: '5',
  },
  {
    id: '3',
    position: 'Manager',
    role: 'Finance & Accounts',
    company: 'Food & Beverage Manufacturing Company',
    date: 'Nov 2025',
    location: 'Mumbai',
    sectorId: '4',
  },
  {
    id: '4',
    position: 'AVP',
    role: 'Treasury Front Office',
    company: 'Reputed NBFC',
    date: 'Sep 2025',
    location: 'Mumbai',
    sectorId: '13',
  },
  {
    id: '5',
    position: 'Relationship Manager',
    role: 'Banking Sales',
    company: 'Asset Management Company',
    date: 'Jul 2025',
    location: 'Chennai',
    sectorId: '13',
  },
];

export type Insight = {
  id: string;
  title: string;
  date: string;
  views: number;
  sectors: string[];
  description: string;
  image: string;
};

export const insights: Insight[] = [
  {
    id: '17',
    title: 'Crafting a BFSI Career in Digital India',
    date: '24-Apr-2025',
    views: 430,
    sectors: ['Advisory'],
    description:
      'The BFSI sector is seeing a significant increase in demand for qualified workers. If you want to build a career in this industry, here are some essentials.',
    image: '17_Article_4138.png',
  },
  {
    id: '16',
    title: "You're Not Prepared For These 5 Interview Trends",
    date: '24-Apr-2025',
    views: 448,
    sectors: ['Advisory'],
    description:
      'Interview trends keep changing. Stay up-to-date with the latest interview patterns of 2025 if you want to stay competitive.',
    image: '16_Article_5217.png',
  },
  {
    id: '15',
    title: 'Bank Employees Are in High Demand',
    date: '24-Apr-2025',
    views: 429,
    sectors: ['Advisory'],
    description:
      'The BFSI industry seeks potential workers with relevant skills to keep up with exponential growth. Find out what this means for your career.',
    image: '15_Article_1266.png',
  },
];

export const contactInfo = {
  address: 'Zenia, 4th Floor, Hiranandani Estate, Thane - 400607',
  email: 'connect@ghconsulting.in',
  phonePrimary: '+91 00000 00000',
  socials: {
    facebook: 'https://www.facebook.com/greenhill.consulting.llp.in/',
    youtube: 'https://www.youtube.com/@GreenhillConsultingLLP/about',
    linkedin: 'https://in.linkedin.com/company/greenhill-consulting-llp',
    instagram: 'https://www.instagram.com/greenhill.consulting.llp/',
  },
};

export const footerCopy = '© 2023 - 2026 GreenHill Consulting LLP. All Rights Reserved.';
export const footerTopSectors = ['14', '7', '5', '2', '1', '16'];
export const footerInfoLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-condition' },
  { label: 'Disclaimer', to: '/disclaimer' },
];
export const footerAboutText =
  'At Greenhill Consulting, we help you build executive teams that drive your organization forward. Let us start a conversation about how we can support your growth and long-term success. Stay connected with us, and let us achieve exceptional results together.';

export const contentFallback = {
  siteUrl,
  navLinks,
  hero,
  aboutInfo,
  popularSectors,
  sectorOptions,
  locationOptions,
  subsectorBySector,
  jobs,
  closures,
  insights,
  contactInfo,
  footerCopy,
  footerTopSectors,
  footerInfoLinks,
  footerAboutText,
};
