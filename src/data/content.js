import {
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  ChartNoAxesCombined,
  CheckCircle2,
  CircleDollarSign,
  FileSearch,
  Filter,
  GraduationCap,
  Handshake,
  Layers3,
  MessageSquareText,
  Network,
  Radar,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  WandSparkles
} from 'lucide-react';

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Jobs', path: '/jobs' },
  { label: 'Companies', path: '/companies' },
  { label: 'Candidates', path: '/candidates' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' }
];

export const stats = [
  { value: '5000+', label: 'Registered Candidates' },
  { value: '120+', label: 'Hiring Partners' },
  { value: '350+', label: 'Successful Placements' },
  { value: '24hr', label: 'Candidate Screening' }
];

export const candidates = [
  {
    name: 'Arjun K',
    role: 'Frontend Developer',
    experience: '3 Years',
    skills: ['React', 'Next', 'UI'],
    match: 94,
    status: 'Available',
    image: 'AK'
  },
  {
    name: 'Mira S',
    role: 'Product Designer',
    experience: '5 Years',
    skills: ['Figma', 'UX', 'Design Systems'],
    match: 88,
    status: '2 weeks',
    image: 'MS'
  },
  {
    name: 'Dev P',
    role: 'Data Analyst',
    experience: '4 Years',
    skills: ['SQL', 'Python', 'BI'],
    match: 91,
    status: 'Available',
    image: 'DP'
  },
  {
    name: 'Sara N',
    role: 'HR Generalist',
    experience: '6 Years',
    skills: ['Payroll', 'Hiring', 'Compliance'],
    match: 86,
    status: 'Remote',
    image: 'SN'
  }
];

export const companies = [
  { name: 'OrbitPay', industry: 'Fintech', open: 12, status: 'Actively hiring', logo: 'OP' },
  { name: 'Cloudlane', industry: 'SaaS', open: 8, status: 'Shortlist ready', logo: 'CL' },
  { name: 'Medicore', industry: 'Healthtech', open: 15, status: 'Screening', logo: 'MD' },
  { name: 'RetailGrid', industry: 'Commerce', open: 6, status: 'Interviewing', logo: 'RG' }
];

export const jobs = [
  { title: 'React Developer', category: 'IT', location: 'Bengaluru', experience: '2-4 Years', salary: '8-14 LPA', skills: ['React', 'TypeScript', 'REST'], type: 'Hybrid' },
  { title: 'Growth Marketer', category: 'Marketing', location: 'Mumbai', experience: '3-5 Years', salary: '9-16 LPA', skills: ['Ads', 'CRO', 'Analytics'], type: 'Full-time' },
  { title: 'Enterprise Sales Lead', category: 'Sales', location: 'Delhi NCR', experience: '5+ Years', salary: '14-24 LPA', skills: ['B2B', 'CRM', 'Negotiation'], type: 'On-site' },
  { title: 'UI Designer', category: 'Design', location: 'Remote', experience: '2-4 Years', salary: '7-13 LPA', skills: ['Figma', 'Prototyping', 'UX'], type: 'Remote' },
  { title: 'Finance Analyst', category: 'Finance', location: 'Pune', experience: '2+ Years', salary: '6-10 LPA', skills: ['Excel', 'Forecasting', 'MIS'], type: 'Full-time' }
];

export const services = [
  { icon: SearchCheck, title: 'Recruitment Solutions', text: 'Role calibration, sourcing, screening, and hiring support for fast-moving teams.' },
  { icon: FileSearch, title: 'Resume Screening', text: 'Structured resume validation with skills, experience, salary, and intent checks.' },
  { icon: Target, title: 'Skill-Based Matching', text: 'Candidate recommendations ranked by capability, availability, and role fit.' },
  { icon: GraduationCap, title: 'Internship Hiring', text: 'Early-career pipelines for companies hiring freshers, interns, and trainees.' },
  { icon: MessageSquareText, title: 'HR Consultancy', text: 'Practical guidance on hiring process, role design, and talent market positioning.' },
  { icon: UsersRound, title: 'Bulk Hiring', text: 'High-volume hiring operations with screening batches, trackers, and status reports.' },
  { icon: CalendarClock, title: 'Interview Coordination', text: 'Scheduling, reminders, candidate preparation, and feedback loops handled cleanly.' },
  { icon: Handshake, title: 'Career Guidance', text: 'Profile positioning, interview preparation, and role recommendations for candidates.' }
];

export const workflow = [
  { title: 'Company Posts Vacancy', icon: BriefcaseBusiness },
  { title: 'Candidates Apply', icon: UsersRound },
  { title: 'AI + Manual Screening', icon: WandSparkles },
  { title: 'Shortlisting', icon: BadgeCheck },
  { title: 'Interview Scheduling', icon: CalendarClock },
  { title: 'Final Hiring', icon: CheckCircle2 }
];

export const categories = ['IT', 'Marketing', 'Sales', 'Design', 'Finance'];

export const dashboardWidgets = [
  { label: 'Candidate Match Rate', value: '91%', icon: Radar, trend: '+12% this month' },
  { label: 'Interview Pipeline', value: '42', icon: Layers3, trend: '16 final rounds' },
  { label: 'Screening Queue', value: '128', icon: Filter, trend: '24hr SLA' },
  { label: 'Hiring Velocity', value: '2.8x', icon: ChartNoAxesCombined, trend: 'vs manual process' }
];

export const testimonials = [
  {
    name: 'Rhea Menon',
    role: 'HR Lead, Cloudlane',
    quote: 'Nexora turned our scattered applications into a focused shortlist. The dashboard made every hiring stage easy to track.',
    stars: 5
  },
  {
    name: 'Vikram Shah',
    role: 'Founder, OrbitPay',
    quote: 'We hired two senior engineers without drowning in resumes. The screened profiles were genuinely relevant.',
    stars: 5
  },
  {
    name: 'Anika Bose',
    role: 'Placed Candidate',
    quote: 'The team matched me with a role that fit my experience and salary expectations. It felt guided, not random.',
    stars: 5
  }
];

export const faqs = [
  ['How does the recruitment process work?', 'Companies submit vacancies, candidates register, and our team screens, matches, shortlists, and coordinates interviews.'],
  ['Are candidates verified?', 'Yes. Profiles are reviewed for skills, experience, availability, salary range, and communication readiness.'],
  ['How fast is hiring completed?', 'Initial screened shortlists can be shared within 24-48 hours depending on role complexity.'],
  ['Is registration free?', 'Candidate registration can be kept free while company hiring plans are handled through consultancy agreements.'],
  ['Do you support remote jobs?', 'Yes. Jobs can be filtered by remote, hybrid, and on-site work modes.'],
  ['How do companies receive shortlisted profiles?', 'Companies receive curated profiles with match context, skills, experience, availability, and recruiter notes.']
];

export const trustPillars = [
  { icon: ShieldCheck, title: 'Verified Profiles', text: 'Candidates are reviewed before recommendations reach companies.' },
  { icon: BarChart3, title: 'Live Hiring Insights', text: 'Pipeline status, match rates, and funnel movement stay visible.' },
  { icon: Network, title: 'Consultancy Layer', text: 'Technology supports the process while humans protect hiring quality.' },
  { icon: CircleDollarSign, title: 'Salary Fit Signals', text: 'Shortlists account for compensation alignment from the beginning.' }
];

export const brandLogos = ['OrbitPay', 'Cloudlane', 'Medicore', 'RetailGrid', 'NorthArc', 'PixelForge', 'Finora', 'HubbleHR'];
