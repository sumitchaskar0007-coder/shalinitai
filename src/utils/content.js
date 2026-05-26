/** Bilingual site content — Marathi (mr) + English (en) */

import { PUNE_IMAGES } from './puneImages';

export const SITE = {
  leaderName: { en: 'Shalini Tai Gujar', mr: 'शालिनी ताई गुजर' },
  leaderTitle: { en: 'Nagarsevak', mr: 'नगरसेवक' },
  siteTitle: {
    en: 'Shalini Tai Gujar — Ward Civic Portal',
    mr: 'शालिनी ताई गुजर — नागरिक सेवा पोर्टल',
  },
  orgShort: { en: 'Ward Office', mr: 'प्रभाग कार्यालय' },
  orgFull: {
    en: 'Pimpri Chinchwad Ward Office',
    mr: 'पिंपरी चिंचवड प्रभाग कार्यालय',
  },
  officeHours: {
    en: 'Monday – Saturday: 10:00 AM – 6:00 PM',
    mr: 'सोमवार – शनिवार: सकाळी १०:०० – सायं. ६:००',
  },
};

export const UI_LABELS = {
  importantNotices: { en: 'Important Notices', mr: 'महत्त्वाच्या सूचना' },
  registerComplaint: { en: 'Register Complaint', mr: 'तक्रार नोंदणी' },
  services: { en: 'Services', mr: 'सेवा' },
  contact: { en: 'Contact', mr: 'संपर्क' },
  developmentWorks: { en: 'Development Works', mr: 'विकास कामे' },
  citizenServices: { en: 'Citizen Services', mr: 'नागरिक सेवा' },
  viewProjects: { en: 'View Development Works', mr: 'विकास कामे पहा' },
  contactUs: { en: 'Contact Us', mr: 'संपर्क साधा' },
  readMore: { en: 'Read more', mr: 'अधिक वाचा' },
  applyOnline: { en: 'Apply Online', mr: 'ऑनलाइन अर्ज करा' },
};

export const HERO_SLIDES = [
  {
    title: {
      en: 'Always Ready to Serve the People',
      mr: 'जनतेच्या सेवेसाठी सदैव तत्पर',
    },
    subtitle: {
      en: 'Shalini Tai Gujar — Dedicated to building a smart, clean, and developed ward with modern civic services.',
      mr: 'शालिनी ताई गुजर — स्मार्ट, स्वच्छ आणि विकसित प्रभाग घडवण्यासाठी आणि आधुनिक नागरी सेवा पुरवण्यासाठी कटिबद्ध.',
    },
    image: PUNE_IMAGES.hero[0].url,
    ctas: [
      {
        label: { en: 'Register Complaint', mr: 'तक्रार नोंदणी करा' },
        link: '/complaints',
        variant: 'primary',
      },
      {
        label: { en: 'View Development Works', mr: 'विकास कामे पहा' },
        link: '/projects',
        variant: 'outline',
      },
      {
        label: { en: 'Contact Us', mr: 'संपर्क साधा' },
        link: '/contact',
        variant: 'outline',
      },
    ],
  },
  {
    title: { en: 'Citizen Services at Your Fingertips', mr: 'नागरिक सेवा आपल्या हाताखाली' },
    subtitle: {
      en: 'Property tax, water bill, certificates, and complaints — all in one digital portal.',
      mr: 'मालमत्ता कर, पाणी बिल, प्रमाणपत्रे आणि तक्रारी — एकाच डिजिटल पोर्टलवर.',
    },
    cta: { en: 'Explore Services', mr: 'सेवा पहा' },
    link: '/services',
    image: PUNE_IMAGES.hero[1].url,
  },
  {
    title: { en: 'Transparent Ward Governance', mr: 'पारदर्शक प्रभाग प्रशासन' },
    subtitle: {
      en: 'Track development projects, public notices, and ward updates in real time.',
      mr: 'विकास प्रकल्प, सार्वजनिक सूचना आणि प्रभाग अपडेट्स वेळोवेळी पहा.',
    },
    cta: { en: 'Latest News', mr: 'ताज्या बातम्या' },
    link: '/news',
    image: PUNE_IMAGES.hero[2].url,
  },
];

export const QUICK_SERVICES = [
  {
    id: 'property-tax',
    title: { en: 'Property Tax Payment', mr: 'मालमत्ता कर भरणा' },
    description: { en: 'Pay property tax online', mr: 'मालमत्ता कर ऑनलाइन भरा' },
    icon: '🏠',
    link: '/services',
  },
  {
    id: 'water-bill',
    title: { en: 'Water Bill Payment', mr: 'पाणी बिल भरणा' },
    description: { en: 'Pay water charges online', mr: 'पाणी शुल्क ऑनलाइन भरा' },
    icon: '💧',
    link: '/services',
  },
  {
    id: 'birth-cert',
    title: { en: 'Birth Certificate', mr: 'जन्म प्रमाणपत्र' },
    description: { en: 'Apply for birth certificate', mr: 'जन्म प्रमाणपत्रासाठी अर्ज' },
    icon: '👶',
    link: '/citizens',
  },
  {
    id: 'death-cert',
    title: { en: 'Death Certificate', mr: 'मृत्यू प्रमाणपत्र' },
    description: { en: 'Apply for death certificate', mr: 'मृत्यू प्रमाणपत्रासाठी अर्ज' },
    icon: '📄',
    link: '/citizens',
  },
  {
    id: 'complaint',
    title: { en: 'Complaint Registration', mr: 'तक्रार नोंदणी' },
    description: { en: 'Register and track complaints', mr: 'तक्रार नोंदवा आणि ट्रॅक करा' },
    icon: '📋',
    link: '/complaints',
  },
  {
    id: 'notices',
    title: { en: 'Public Notices', mr: 'सार्वजनिक सूचना' },
    description: { en: 'View official announcements', mr: 'अधिकृत घोषणा पहा' },
    icon: '📢',
    link: '/news',
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 1,
    title: {
      en: 'Water supply will be closed tomorrow (maintenance)',
      mr: 'उद्या पाणीपुरवठा बंद राहील (देखभाल)',
    },
    date: '2025-05-22',
    type: { en: 'Notice', mr: 'सूचना' },
  },
  {
    id: 2,
    title: { en: 'New road development work started', mr: 'नवीन रस्ता विकास काम सुरू' },
    date: '2025-05-20',
    type: { en: 'Development', mr: 'विकास' },
  },
  {
    id: 3,
    title: { en: 'Health camp organized in the ward', mr: 'आरोग्य शिबिर आयोजित' },
    date: '2025-05-18',
    type: { en: 'Health', mr: 'आरोग्य' },
  },
  {
    id: 4,
    title: { en: 'Cleanliness drive — citizen participation welcome', mr: 'स्वच्छता मोहीम — नागरिक सहभागाचे स्वागत' },
    date: '2025-05-15',
    type: { en: 'Campaign', mr: 'मोहीम' },
  },
];

export const HOME_ABOUT = {
  title: { en: 'About Shalini Tai Gujar', mr: 'शालिनी ताई गुजर यांच्याबद्दल' },
  content: {
    en: 'Shalini Tai Gujar is a committed Nagarsevak working towards improving infrastructure, public services, and quality of life for citizens. With a focus on transparency and community welfare, the office ensures quick redressal of civic issues.',
    mr: 'शालिनी ताई गुजर ह्या एक समर्पित नगरसेवक आहेत ज्या पायाभूत सुविधा, सार्वजनिक सेवा आणि नागरिकांच्या जीवनाची गुणवत्ता सुधारण्यासाठी कार्यरत आहेत. पारदर्शकता आणि समुदाय कल्याणावर भर देत प्रभाग कार्यालय नागरी समस्यांचे जलद निराकरण सुनिश्चित करते.',
  },
};

export const ABOUT_PAGE = {
  title: { en: 'About Shalini Tai Gujar', mr: 'शालिनी ताई गुजर यांच्याबद्दल' },
  subtitle: {
    en: 'Committed leadership for ward development and citizen welfare',
    mr: 'प्रभाग विकास आणि नागरिक कल्याणासाठी समर्पित नेतृत्व',
  },
  intro: {
    en: 'Shalini Tai Gujar is a respected public leader dedicated to the development of the ward. With a strong focus on citizen welfare, she actively works on improving infrastructure, sanitation, water supply, and public services.',
    mr: 'शालिनी ताई गुजर ह्या प्रभागाच्या विकासासाठी समर्पित एक आदरणीय सार्वजनिक नेता आहेत. नागरिक कल्याणावर भर देत त्या पायाभूत सुविधा, स्वच्छता, पाणीपुरवठा आणि सार्वजनिक सेवा सुधारण्यासाठी सक्रियपणे कार्य करतात.',
  },
  vision: {
    title: { en: 'Vision', mr: 'दृष्टी' },
    items: [
      { en: 'Smart and digital ward', mr: 'स्मार्ट आणि डिजिटल प्रभाग' },
      { en: 'Clean and green environment', mr: 'स्वच्छ आणि हरित वातावरण' },
      { en: 'Transparent governance', mr: 'पारदर्शक प्रशासन' },
    ],
  },
  mission: {
    title: { en: 'Mission', mr: 'ध्येय' },
    items: [
      { en: 'Quick resolution of citizen issues', mr: 'नागरिकांच्या समस्यांचे जलद निराकरण' },
      { en: 'Better civic services for all', mr: 'सर्वांसाठी उत्तम नागरी सेवा' },
      { en: 'Active community engagement', mr: 'सक्रिय समुदाय सहभाग' },
    ],
  },
};

export const CORPORATION_PAGE = {
  title: { en: 'Municipal Corporation Information', mr: 'महानगरपालिका माहिती' },
  subtitle: {
    en: 'Urban governance, infrastructure, and essential citizen services',
    mr: 'शहरी प्रशासन, पायाभूत सुविधा आणि आवश्यक नागरिक सेवा',
  },
  intro: {
    en: 'The municipal corporation is responsible for urban governance, infrastructure development, and providing essential services to citizens. Our ward office works in coordination with corporation departments for effective service delivery.',
    mr: 'महानगरपालिका शहरी प्रशासन, पायाभूत सुविधा विकास आणि नागरिकांना आवश्यक सेवा पुरवण्यासाठी जबाबदार आहे. आमचे प्रभाग कार्यालय प्रभावी सेवा वितरणासाठी महापालिकेच्या विभागांशी समन्वय साधते.',
  },
  departments: [
    {
      name: { en: 'Water Supply Department', mr: 'पाणीपुरवठा विभाग' },
      icon: '💧',
    },
    {
      name: { en: 'Road Development Department', mr: 'रस्ते विकास विभाग' },
      icon: '🛣️',
    },
    {
      name: { en: 'Health Department', mr: 'आरोग्य विभाग' },
      icon: '🏥',
    },
    {
      name: { en: 'Sanitation Department', mr: 'स्वच्छता विभाग' },
      icon: '🧹',
    },
    {
      name: { en: 'Taxation Department', mr: 'कर विभाग' },
      icon: '📊',
    },
    {
      name: { en: 'Town Planning', mr: 'नगर नियोजन' },
      icon: '🗺️',
    },
  ],
};

export const CITIZENS_PAGE = {
  title: { en: 'Citizen Services', mr: 'नागरिक सेवा' },
  subtitle: {
    en: 'Certificates, payments, complaints, and health services for residents',
    mr: 'प्रमाणपत्रे, भरणा, तक्रारी आणि आरोग्य सेवा',
  },
  services: [
    { title: { en: 'Birth Certificate', mr: 'जन्म प्रमाणपत्र' }, icon: '👶', path: '/services' },
    { title: { en: 'Death Certificate', mr: 'मृत्यू प्रमाणपत्र' }, icon: '📄', path: '/services' },
    { title: { en: 'Property Tax Payment', mr: 'मालमत्ता कर भरणा' }, icon: '🏠', path: '/services' },
    { title: { en: 'Water Bill Payment', mr: 'पाणी बिल भरणा' }, icon: '💧', path: '/services' },
    { title: { en: 'Complaint Registration', mr: 'तक्रार नोंदणी' }, icon: '📋', path: '/complaints' },
    { title: { en: 'Health Services', mr: 'आरोग्य सेवा' }, icon: '🏥', path: '/contact' },
  ],
};

export const BUSINESS_PAGE = {
  title: { en: 'Business Services', mr: 'व्यवसाय सेवा' },
  subtitle: {
    en: 'Licenses, permits, tenders, and approvals for businesses',
    mr: 'परवाने, मंजुरी, निविदा आणि व्यवसायांसाठी मान्यता',
  },
  intro: {
    en: 'We provide essential services for businesses including licenses, permits, and approvals to support local economic growth.',
    mr: 'स्थानिक आर्थिक विकासास समर्थन देण्यासाठी परवाने, मंजुरी आणि मान्यता यासह व्यवसायांसाठी आवश्यक सेवा पुरवतो.',
  },
  services: [
    {
      title: { en: 'Trade License', mr: 'व्यापार परवाना' },
      desc: {
        en: 'Apply for new or renewal of trade license',
        mr: 'नवीन किंवा नूतनीकरण व्यापार परवान्यासाठी अर्ज',
      },
      icon: '🏪',
    },
    {
      title: { en: 'Shop Registration', mr: 'दुकान नोंदणी' },
      desc: {
        en: 'Register under Shop & Establishment Act',
        mr: 'दुकान व आस्थापना कायद्याअंतर्गत नोंदणी',
      },
      icon: '📋',
    },
    {
      title: { en: 'Tender Information', mr: 'निविदा माहिती' },
      desc: { en: 'View open tenders and contracts', mr: 'खुल्या निविदा आणि करार पहा' },
      icon: '📑',
    },
    {
      title: { en: 'Business Permissions', mr: 'व्यवसाय परवानग्या' },
      desc: { en: 'Building and fire safety approvals', mr: 'इमारत आणि अग्निसुरक्षा मंजुरी' },
      icon: '🏗️',
    },
  ],
};

export const SERVICES_PAGE = {
  title: { en: 'All Civic Services', mr: 'सर्व नागरी सेवा' },
  subtitle: {
    en: 'Complete list of online and offline municipal services',
    mr: 'ऑनलाइन आणि ऑफलाइन महापालिका सेवांची संपूर्ण यादी',
  },
  list: [
    { name: { en: 'Property Tax Payment', mr: 'मालमत्ता कर भरणा' }, status: 'active' },
    { name: { en: 'Water Tax Payment', mr: 'पाणी कर भरणा' }, status: 'active' },
    { name: { en: 'Garbage Collection', mr: 'कचरा संकलन' }, status: 'active' },
    { name: { en: 'Streetlight Maintenance', mr: 'रस्त्यावरील दिवे देखभाल' }, status: 'active' },
    { name: { en: 'Drainage Services', mr: 'गटार सेवा' }, status: 'active' },
    { name: { en: 'Health Services', mr: 'आरोग्य सेवा' }, status: 'active' },
  ],
};

export const COMPLAINT_PAGE = {
  title: { en: 'Register Complaint', mr: 'तक्रार नोंदणी करा' },
  subtitle: {
    en: 'Register civic grievances and track resolution status online',
    mr: 'नागरी तक्रारी ऑनलाइन नोंदवा आणि निराकरण स्थिती ट्रॅक करा',
  },
  formLabels: {
    name: { en: 'Full Name', mr: 'पूर्ण नाव' },
    mobile: { en: 'Mobile Number', mr: 'मोबाइल नंबर' },
    category: { en: 'Complaint Category', mr: 'तक्रारीचा प्रकार' },
    description: { en: 'Description', mr: 'वर्णन' },
    image: { en: 'Upload Image', mr: 'प्रतिमा अपलोड करा' },
    submit: { en: 'Submit Complaint', mr: 'तक्रार सादर करा' },
  },
  statuses: [
    { value: 'pending', label: { en: 'Pending', mr: 'प्रलंबित' } },
    { value: 'in_progress', label: { en: 'In Progress', mr: 'प्रगतीपथावर' } },
    { value: 'resolved', label: { en: 'Resolved', mr: 'निराकरण झाले' } },
  ],
};

export const COMPLAINT_CATEGORIES = [
  { value: 'water', label: { en: 'Water Problem', mr: 'पाणी समस्या' } },
  { value: 'roads', label: { en: 'Road Damage', mr: 'रस्ता खराब' } },
  { value: 'garbage', label: { en: 'Garbage Issue', mr: 'कचरा समस्या' } },
  { value: 'streetlight', label: { en: 'Street Light Issue', mr: 'रस्त्यावरील दिवा समस्या' } },
  { value: 'health', label: { en: 'Health Issue', mr: 'आरोग्य समस्या' } },
  { value: 'other', label: { en: 'Other', mr: 'इतर' } },
];

export const PROJECTS_PAGE = {
  title: { en: 'Development Projects', mr: 'विकास प्रकल्प' },
  subtitle: {
    en: 'Ongoing and completed ward development initiatives',
    mr: 'चालू आणि पूर्ण झालेले प्रभाग विकास उपक्रम',
  },
  ongoingTitle: { en: 'Ongoing Projects', mr: 'चालू प्रकल्प' },
  completedTitle: { en: 'Completed Projects', mr: 'पूर्ण झालेले प्रकल्प' },
};

export const PROJECTS = [
  {
    id: 1,
    title: { en: 'Road Construction', mr: 'रस्ता बांधकाम' },
    category: { en: 'Infrastructure', mr: 'पायाभूत सुविधा' },
    status: 'Ongoing',
    statusMr: 'चालू',
    year: 2025,
    image: PUNE_IMAGES.projects[0],
  },
  {
    id: 2,
    title: { en: 'Water Pipeline Upgrade', mr: 'पाणी पाइपलाइन सुधारणा' },
    category: { en: 'Water Supply', mr: 'पाणीपुरवठा' },
    status: 'Ongoing',
    statusMr: 'चालू',
    year: 2025,
    image: PUNE_IMAGES.projects[1],
  },
  {
    id: 3,
    title: { en: 'Drainage System Improvement', mr: 'गटार व्यवस्था सुधारणा' },
    category: { en: 'Sanitation', mr: 'स्वच्छता' },
    status: 'Ongoing',
    statusMr: 'चालू',
    year: 2025,
    image: PUNE_IMAGES.projects[2],
  },
  {
    id: 4,
    title: { en: 'Street Lighting', mr: 'रस्त्यावरील प्रकाश व्यवस्था' },
    category: { en: 'Infrastructure', mr: 'पायाभूत सुविधा' },
    status: 'Completed',
    statusMr: 'पूर्ण',
    year: 2024,
    image: PUNE_IMAGES.projects[3],
  },
  {
    id: 5,
    title: { en: 'Park Development', mr: 'उद्यान विकास' },
    category: { en: 'Environment', mr: 'पर्यावरण' },
    status: 'Completed',
    statusMr: 'पूर्ण',
    year: 2024,
    image: PUNE_IMAGES.projects[4],
  },
  {
    id: 6,
    title: { en: 'Road Repair', mr: 'रस्ता दुरुस्ती' },
    category: { en: 'Infrastructure', mr: 'पायाभूत सुविधा' },
    status: 'Completed',
    statusMr: 'पूर्ण',
    year: 2024,
    image: PUNE_IMAGES.projects[5],
  },
];

export const NEWS_PAGE = {
  title: { en: 'News & Updates', mr: 'बातम्या आणि अपडेट' },
  subtitle: {
    en: 'Government schemes, ward updates, announcements, and events',
    mr: 'शासकीय योजना, प्रभाग अपडेट, घोषणा आणि कार्यक्रम',
  },
};

export const NEWS_ITEMS = [
  {
    id: 1,
    title: {
      en: 'New government schemes launched for citizens',
      mr: 'नागरिकांसाठी नवीन शासकीय योजना सुरू',
    },
    date: '2025-05-20',
    category: { en: 'Schemes', mr: 'योजना' },
    excerpt: {
      en: 'Eligible citizens can apply for housing and health benefits through the ward office.',
      mr: 'पात्र नागरिक प्रभाग कार्यालयातून गृहनिर्माण आणि आरोग्य लाभासाठी अर्ज करू शकतात.',
    },
  },
  {
    id: 2,
    title: {
      en: 'Ward development updates — May 2025',
      mr: 'प्रभाग विकास अपडेट — मे २०२५',
    },
    date: '2025-05-18',
    category: { en: 'Development', mr: 'विकास' },
    excerpt: {
      en: 'Road and water pipeline projects progressing as per schedule.',
      mr: 'रस्ता आणि पाणी पाइपलाइन प्रकल्प वेळापत्रकानुसार प्रगतीपथावर.',
    },
  },
  {
    id: 3,
    title: {
      en: 'Public announcement: Health camp this weekend',
      mr: 'सार्वजनिक घोषणा: या आठवड्यात आरोग्य शिबिर',
    },
    date: '2025-05-15',
    category: { en: 'Announcement', mr: 'घोषणा' },
    excerpt: {
      en: 'Free health check-up camp for all ward residents on Saturday.',
      mr: 'शनिवारी सर्व प्रभाग रहिवाशांसाठी मोफत आरोग्य तपासणी शिबिर.',
    },
  },
  {
    id: 4,
    title: {
      en: 'Cleanliness campaign — join us',
      mr: 'स्वच्छता मोहीम — सहभागी व्हा',
    },
    date: '2025-05-10',
    category: { en: 'Events', mr: 'कार्यक्रम' },
    excerpt: {
      en: 'Community cleanliness drive across all sectors. Volunteers welcome.',
      mr: 'सर्व सेक्टरमध्ये समुदाय स्वच्छता मोहीम. स्वयंसेवकांचे स्वागत.',
    },
  },
];

export const GALLERY_PAGE = {
  title: { en: 'Photo Gallery', mr: 'छायाचित्र गॅलरी' },
  subtitle: {
    en: 'Pune city, heritage sites, and ward development',
    mr: 'पुणे शहर, वारसा स्थळे आणि प्रभाग विकास',
  },
  categories: [
    { en: 'Pune', mr: 'पुणे' },
    { en: 'Heritage', mr: 'वारसा' },
    { en: 'Development', mr: 'विकास' },
    { en: 'Environment', mr: 'पर्यावरण' },
  ],
};

export const GALLERY_ITEMS = PUNE_IMAGES.gallery.map((item) => ({
  id: item.id,
  title: item.title,
  category: item.category,
  image: item.url,
}));

export { PUNE_IMAGES };

export const CONTACT_PAGE = {
  title: { en: 'Contact Us', mr: 'संपर्क साधा' },
  subtitle: {
    en: 'Reach the ward office for services, complaints, and inquiries',
    mr: 'सेवा, तक्रारी आणि चौकशीसाठी प्रभाग कार्यालयाशी संपर्क करा',
  },
  form: {
    name: { en: 'Name', mr: 'नाव' },
    email: { en: 'Email', mr: 'ईमेल' },
    message: { en: 'Message', mr: 'संदेश' },
    send: { en: 'Send Message', mr: 'संदेश पाठवा' },
  },
};

export const CHATBOT = {
  title: { en: 'Digital Assistant', mr: 'डिजिटल सहाय्यक' },
  subtitle: { en: 'How can we help you?', mr: 'आम्ही कशी मदत करू?' },
  options: [
    { id: 'info', icon: 'ℹ️', label: { en: 'Get Information', mr: 'माहिती मिळवा' } },
    { id: 'register', icon: '📝', label: { en: 'Register Complaint', mr: 'तक्रार नोंदणी करा' } },
    { id: 'status', icon: '📋', label: { en: 'Check Complaint Status', mr: 'तक्रार स्थिती तपासा' } },
    { id: 'contact', icon: '📞', label: { en: 'Contact Office', mr: 'कार्यालयाशी संपर्क' } },
  ],
};

export const LEADER_PROFILE = {
  name: { en: 'Shalini Tai Gujar', mr: 'शालिनी ताई गुजर' },
  role: { en: 'Nagarsevak', mr: 'नगरसेवक' },
  bio: {
    en: 'Dedicated to transparent governance, infrastructure development, and responsive citizen services for the ward.',
    mr: 'प्रभागासाठी पारदर्शक प्रशासन, पायाभूत विकास आणि प्रतिसाद देणाऱ्या नागरिक सेवांसाठी समर्पित.',
  },
  image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
};

export const TEAM_MEMBERS = [
  {
    name: { en: 'Office Administration', mr: 'कार्यालय प्रशासन' },
    role: { en: 'Citizen Service Desk', mr: 'नागरिक सेवा कक्ष' },
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: { en: 'Engineering Section', mr: 'अभियांत्रिकी विभाग' },
    role: { en: 'Road & Infrastructure', mr: 'रस्ते व पायाभूत सुविधा' },
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: { en: 'Health & Sanitation', mr: 'आरोग्य व स्वच्छता' },
    role: { en: 'Public Health Unit', mr: 'सार्वजनिक आरोग्य विभाग' },
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
  },
];

export const ADMIN_CONTENT = {
  title: { en: 'Admin Dashboard', mr: 'प्रशासन डॅशबोर्ड' },
  stats: [
    { label: { en: 'Total Complaints', mr: 'एकूण तक्रारी' }, key: 'total' },
    { label: { en: 'Pending Complaints', mr: 'प्रलंबित तक्रारी' }, key: 'pending' },
    { label: { en: 'Resolved Complaints', mr: 'निराकरण झालेल्या तक्रारी' }, key: 'resolved' },
  ],
  sections: [
    { label: { en: 'Manage Complaints', mr: 'तक्रारी व्यवस्थापन' } },
    { label: { en: 'Manage News', mr: 'बातम्या व्यवस्थापन' } },
    { label: { en: 'Manage Projects', mr: 'प्रकल्प व्यवस्थापन' } },
    { label: { en: 'Upload Gallery', mr: 'गॅलरी अपलोड' } },
  ],
};
