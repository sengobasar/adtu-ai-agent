export interface NavItem {
  label: string;
  href?: string;
  action?: 'call' | 'chat';
  icon?: string;
}

export interface NavDropdownSection {
  label: string;
  items: NavItem[];
}

export const UTILITY_LINKS: NavItem[] = [
  { label: 'Library', href: '#campus-notices' },
  { label: 'Jobs', href: '#how-it-works' },
  { label: 'Alumni', href: '#reliability' },
];

export const getStaffPortalItems = (isAdmin?: boolean): NavItem[] => [
  { label: 'Staff & Faculty Portal', href: 'https://adtu-ai-agent-production.up.railway.app', icon: 'badge' },
  ...(isAdmin ? [{ label: 'Admin Dashboard', href: '/admin', icon: 'dashboard' }] : []),
  { label: 'Knowledge Base Verification', href: '#how-it-works', icon: 'verified' },
];

export const STUDENT_PORTAL_ITEMS: NavItem[] = [
  { label: 'Ask Campus AI Assistant', action: 'chat', icon: 'forum' },
  { label: 'Call Campus AI Advisor', action: 'call', icon: 'phone_in_talk' },
  { label: 'Campus Notices & Circulars', href: '#campus-notices', icon: 'campaign' },
  { label: 'Student Portal Login', href: 'https://adtu-ai-agent-production.up.railway.app', icon: 'login' },
  { label: 'New Student Registration', href: '/register', icon: 'person_add' },
];

export const NAV_DROPDOWNS: Record<string, NavDropdownSection> = {
  about: {
    label: 'About AdtU',
    items: [
      { label: 'University Overview & Heritage', href: '#hero' },
      { label: 'Leadership & Administration', href: '#reliability' },
      { label: 'Recognitions & UGC Approvals', href: '#reliability' },
      { label: 'Vision, Mission & Core Values', href: '#how-it-works' },
      { label: 'How Campus AI Works', href: '#how-it-works' },
    ],
  },
  academics: {
    label: 'Academics',
    items: [
      { label: 'Faculties & Degree Programmes', href: '#product-demo' },
      { label: 'Academic Regulations & Ordinances', href: '#how-it-works' },
      { label: 'Academic Calendar 2026-27', href: '#campus-notices' },
      { label: 'Examination & Evaluation System', href: '#campus-notices' },
    ],
  },
  admissions: {
    label: 'Admissions',
    items: [
      { label: 'Admissions 2026-27 Guidelines', href: '/chat?q=admission%20guidelines' },
      { label: 'Eligibility & Selection Criteria', href: '/chat?q=eligibility%20criteria' },
      { label: 'Fee Structure & Scholarships', href: '/chat?q=fees%20and%20scholarships' },
      { label: 'Apply Online Registration', href: '/register' },
    ],
  },
  research: {
    label: 'Research',
    items: [
      { label: 'Research Centres & Laboratories', href: '#reliability' },
      { label: 'Innovation & Patents Office', href: '#how-it-works' },
      { label: 'PhD Programmes & Regulations', href: '/chat?q=phd%20regulations' },
      { label: 'Publications & Academic Output', href: '#campus-notices' },
    ],
  },
  campus: {
    label: 'Campus Life',
    items: [
      { label: 'Campus Notices & Bulletins', href: '#campus-notices' },
      { label: 'Call Campus AI Voice Agent', action: 'call' },
      { label: 'University Central Library', href: '#campus-notices' },
      { label: 'Student Hostels & Facilities', href: '/chat?q=hostel%20facilities' },
    ],
  },
};
