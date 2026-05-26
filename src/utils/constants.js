import {
  SITE,
  HERO_SLIDES,
  QUICK_SERVICES,
  ANNOUNCEMENTS,
  COMPLAINT_CATEGORIES,
  PROJECTS,
  NEWS_ITEMS,
  GALLERY_ITEMS,
  LEADER_PROFILE,
  TEAM_MEMBERS,
} from './content';

export const COLORS = {
  primary: '#0b1c2c',
  accent: '#f4b400',
  surface: '#f5f5f5',
};

export { SITE, HERO_SLIDES, QUICK_SERVICES, ANNOUNCEMENTS, COMPLAINT_CATEGORIES };
export { PROJECTS, NEWS_ITEMS, GALLERY_ITEMS, LEADER_PROFILE, TEAM_MEMBERS };

/** @deprecated use QUICK_SERVICES */
export const SERVICES = QUICK_SERVICES;

export const OFFICIALS = [
  {
    name: LEADER_PROFILE.name.en,
    nameMr: LEADER_PROFILE.name.mr,
    role: LEADER_PROFILE.role,
    image: LEADER_PROFILE.image,
    featured: true,
  },
  ...TEAM_MEMBERS.map((m) => ({
    name: m.name.en,
    nameMr: m.name.mr,
    role: m.role,
    image: m.image,
  })),
];

export const NAV_ITEMS = [
  { label: { en: 'Home', mr: 'मुख्यपृष्ठ' }, path: '/' },
  {
    label: { en: 'About', mr: 'आमच्याबद्दल' },
    path: '/about',
    children: [
      { label: { en: 'Profile', mr: 'प्रोफाइल' }, path: '/about' },
      { label: { en: 'Vision & Mission', mr: 'दृष्टी व ध्येय' }, path: '/about#vision' },
    ],
  },
  {
    label: { en: 'Corporation', mr: 'महापालिका' },
    path: '/corporation',
    children: [
      { label: { en: 'Departments', mr: 'विभाग' }, path: '/corporation' },
      { label: { en: 'Information', mr: 'माहिती' }, path: '/corporation#info' },
    ],
  },
  {
    label: { en: 'Citizens', mr: 'नागरिक' },
    path: '/citizens',
    children: [
      { label: { en: 'Services', mr: 'सेवा' }, path: '/citizens' },
      { label: { en: 'Certificates', mr: 'प्रमाणपत्रे' }, path: '/services' },
      { label: { en: 'Complaints', mr: 'तक्रारी' }, path: '/complaints' },
    ],
  },
  { label: { en: 'Business', mr: 'व्यवसाय' }, path: '/business' },
  { label: { en: 'Services', mr: 'सेवा' }, path: '/services' },
  { label: { en: 'Projects', mr: 'विकास कामे' }, path: '/projects' },
  { label: { en: 'News', mr: 'बातम्या' }, path: '/news' },
  { label: { en: 'Gallery', mr: 'गॅलरी' }, path: '/gallery' },
  { label: { en: 'Contact', mr: 'संपर्क' }, path: '/contact' },
];
