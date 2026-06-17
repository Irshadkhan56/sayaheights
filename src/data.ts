// Mock data for Saya Heights MVP Presentation

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PropertyItem {
  id: string;
  category: 'apartment' | 'shop' | 'clinic' | 'office';
  title: string;
  subTitle: string;
  size: string; // e.g., "750 Sq. Ft."
  rooms?: string;
  price: string; // e.g., "Rs. 8,500,000"
  bookingAmount: string; // e.g., "Rs. 850,000"
  monthlyInstallment: string; // e.g., "Rs. 120,000"
  features: string[];
  image: string;
}

export interface PaymentPlanScheme {
  category: string;
  totalPrice: string;
  downPaymentPercent: string;
  downPaymentAmount: string;
  installmentsCount: string;
  monthlyAmount: string;
  balloonPaymentPercent?: string;
  possessionPercent: string;
  durationMonths: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  distance: string; // e.g., "1 Min walk"
  highway: string; // e.g., "Opposite" or "Main Road"
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  category: 'exterior' | 'interior' | 'clinic' | 'commercial' | 'progress';
  title: string;
  image: string;
}

export interface BenefitItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProgressMilestone {
  id: string;
  phase: string;
  completion: number; // 0 - 100
  status: 'Completed' | 'In Progress' | 'Upcoming';
  expectedDate: string;
  details: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const highlightsData: HighlightItem[] = [
  {
    id: 'h1',
    title: 'Prime Location',
    description: 'Strategically located directly opposite Islamia College in Danish Abad on main University Road, giving unparalleled foot-traffic and premium address prestige.',
    iconName: 'MapPin',
  },
  {
    id: 'h2',
    title: 'Easy Installment Plan',
    description: 'Super investor-friendly payment schedule spread over 48 flexible monthly installments. Lock your unit now with a small down payment.',
    iconName: 'CalendarDays',
  },
  {
    id: 'h3',
    title: 'Modern Architecture',
    description: 'Designed by class-leading architects with stunning glass facades, fast elevators, centralized ventilation, and robust structural safety.',
    iconName: 'Building2',
  },
  {
    id: 'h4',
    title: 'Commercial Investment',
    description: 'High rental ROI on luxury ground and lower-ground retail spaces targeting thousands of daily students, faculty, and resident doctors.',
    iconName: 'TrendingUp',
  },
  {
    id: 'h5',
    title: 'Residential Living',
    description: 'Premium, fully-ventilated apartments with standalone private terraces, high-end finishing, secure cards, and breathtaking views of Peshawar University.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'h6',
    title: 'Professional Medical Suites',
    description: 'Dedicated clinical chambers for physicians and testing labs directly opposite Khyber Teaching Hospital (KTH) — a ready-made high demand layout.',
    iconName: 'Stethoscope',
  },
];

export const propertiesData: PropertyItem[] = [
  {
    id: 'apt-1',
    category: 'apartment',
    title: 'Luxury 1-Bedroom Apartment',
    subTitle: 'Modern Bachelor & Couple Living',
    size: '650 Sq. Ft.',
    rooms: '1 Bed, 1 Bath, Lounge, Kitchen & Terrace',
    price: 'Rs. 7,800,000',
    bookingAmount: 'Rs. 780,000',
    monthlyInstallment: 'Rs. 95,000',
    features: ['Private Balcony facing Islamia College', 'Centralized gas connection', 'Smart locking system', 'Tile flooring'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'apt-2',
    category: 'apartment',
    title: 'Exclusive 2-Bedroom Apartment',
    subTitle: 'Perfect for High-Yield Executive Rentals',
    size: '1,150 Sq. Ft.',
    rooms: '2 Bed, 2 Bath, TV Lounge, Kitchen & Balcony',
    price: 'Rs. 13,200,000',
    bookingAmount: 'Rs. 1,320,000',
    monthlyInstallment: 'Rs. 165,000',
    features: ['Corner unit with double ventilation', 'American open-kitchen layout', 'Dedicated basement parking bay', 'Fitted oak closets'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'apt-3',
    category: 'apartment',
    title: 'Grand 3-Bedroom Family Suite',
    subTitle: 'Premium Luxury & Spacious Living',
    size: '1,650 Sq. Ft.',
    rooms: '3 Bed, 3 Bath, TV Lounge, Store Room, Kitchen & 2 Terraces',
    price: 'Rs. 18,900,000',
    bookingAmount: 'Rs. 1,890,000',
    monthlyInstallment: 'Rs. 235,000',
    features: ['Panoramic views of university grounds', 'Separate laundry area', 'Dual-entry safety access', 'Premium imported marble baths'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'shop-1',
    category: 'shop',
    title: 'Executive Ground Floor Shop',
    subTitle: 'Premium Commercial Retailing Hub',
    size: '380 Sq. Ft.',
    price: 'Rs. 15,200,000',
    bookingAmount: 'Rs. 2,280,000',
    monthlyInstallment: 'Rs. 195,000',
    features: ['Main University Road facing frontage', 'Direct visibility from central plaza', 'Ideal for franchise & luxury brands', 'Independent electronic shutters'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'shop-2',
    category: 'shop',
    title: 'Mezzanine Level Corporate Outlet',
    subTitle: 'Modern Business or Fast Food Joint',
    size: '420 Sq. Ft.',
    price: 'Rs. 12,600,000',
    bookingAmount: 'Rs. 1,890,000',
    monthlyInstallment: 'Rs. 160,000',
    features: ['Wide walking corridor & escalator access', 'Pre-installed high-load power meters', 'Dedicated restaurant layout ready', 'Smoke detector & sprinklers'],
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'clinic-1',
    category: 'clinic',
    title: 'Premium Doctor’s Clinic Suite',
    subTitle: 'Ready-Made Specialized Consultation Chamber',
    size: '500 Sq. Ft.',
    price: 'Rs. 9,500,000',
    bookingAmount: 'Rs. 1,425,000',
    monthlyInstallment: 'Rs. 120,000',
    features: ['Designated doctor chambers & waiting lounge', 'Water supply plumbing pre-installed', 'Wheelchair accessible elevators nearby', 'Direct link opposite Khyber Teaching Hospital'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'office-1',
    category: 'office',
    title: 'Tech-Forward Office Space',
    subTitle: 'Modern Workspace for IT & Consultants',
    size: '750 Sq. Ft.',
    price: 'Rs. 11,250,000',
    bookingAmount: 'Rs. 1,687,500',
    monthlyInstallment: 'Rs. 140,000',
    features: ['High-speed fiber internet channels', 'Backup generator connection pre-routed', 'Separate staff pantry & washrooms', 'Splendid view of Danish Abad'],
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
  },
];

export const paymentPlansData: PaymentPlanScheme[] = [
  {
    category: 'Residential Apartments',
    totalPrice: 'Rs. 7,800,000 - 18,900,000',
    downPaymentPercent: '10%',
    downPaymentAmount: 'Rs. 780,000+',
    installmentsCount: '48 Months',
    monthlyAmount: 'Rs. 95,000 - 235,000',
    balloonPaymentPercent: '15% (8-Monthly / Annual)',
    possessionPercent: '10%',
    durationMonths: '48 Months (4 Years)',
  },
  {
    category: 'Commercial Shops',
    totalPrice: 'Rs. 12,600,000 - 15,200,000',
    downPaymentPercent: '15%',
    downPaymentAmount: 'Rs. 1,890,000+',
    installmentsCount: '48 Months',
    monthlyAmount: 'Rs. 160,000 - 195,000',
    balloonPaymentPercent: '10% (Annual)',
    possessionPercent: '15%',
    durationMonths: '48 Months (4 Years)',
  },
  {
    category: 'Clinical Chambers',
    totalPrice: 'Rs. 9,500,000 (Average)',
    downPaymentPercent: '15%',
    downPaymentAmount: 'Rs. 1,425,000',
    installmentsCount: '48 Months',
    monthlyAmount: 'Rs. 120,000',
    balloonPaymentPercent: '10%',
    possessionPercent: '15%',
    durationMonths: '48 Months (4 Years)',
  },
  {
    category: 'Office Spaces',
    totalPrice: 'Rs. 11,250,000 (Average)',
    downPaymentPercent: '15%',
    downPaymentAmount: 'Rs. 1,687,500',
    installmentsCount: '48 Months',
    monthlyAmount: 'Rs. 140,000',
    balloonPaymentPercent: '10%',
    possessionPercent: '15%',
    durationMonths: '48 Months (4 Years)',
  },
];

export const landmarksData: LandmarkItem[] = [
  {
    id: 'lm1',
    name: 'Islamia College Peshawar',
    distance: 'Opposite (30 seconds walk)',
    highway: 'Main Jamrud / University Rd',
    description: 'The historic and most prestigious educational institution of Peshawar, providing massive foot-traffic and elevated brand equity.',
    iconName: 'GraduationCap',
  },
  {
    id: 'lm2',
    name: 'University of Peshawar',
    distance: '3 Minutes drive',
    highway: 'Main Campus Road',
    description: 'A major university hub housing over 40,000 students, faculty members, and researchers, creating persistent hostel and apartment rental demands.',
    iconName: 'School',
  },
  {
    id: 'lm3',
    name: 'Khyber Teaching Hospital (KTH)',
    distance: '2 Minutes drive / 5 Min walk',
    highway: 'Adjacent',
    description: 'One of Peshawars largest public teaching hospitals, which drives constant demand for pharmacies, dental/medical chambers, labs, and apartments for medical staff.',
    iconName: 'Stethoscope',
  },
  {
    id: 'lm4',
    name: 'Saddar Business District',
    distance: '8 Minutes drive',
    highway: 'Straight route from University Rd',
    description: 'Main commercial & banking center of Peshawar, guaranteeing easy connections for executives and investors.',
    iconName: 'Compass',
  },
  {
    id: 'lm5',
    name: 'Peshawar BRT Station',
    distance: '1 Minute walk',
    highway: 'Direct Bridge Access',
    description: 'Peshawar’s public rapid transit system, allowing easy, direct access for commuters, employees, and visitors to Saya Heights.',
    iconName: 'Bus',
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    category: 'exterior',
    title: 'Grand Glass Facade & Architecture',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'g2',
    category: 'interior',
    title: 'Luxury Apartment Lounge Design',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'g3',
    category: 'clinic',
    title: 'Dedicated Medical Consulting Area',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'g4',
    category: 'commercial',
    title: 'Lower Ground & Plaza Retails',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'g5',
    category: 'interior',
    title: 'Premium Master Bedroom Concept',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'g6',
    category: 'progress',
    title: 'Substructure Civil Work Progress',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
  },
];

export const benefitsData: BenefitItem[] = [
  {
    id: 'b1',
    metric: '9 - 11%',
    title: 'Projected Annual Rental Yield',
    description: 'High rental liquidity due to immediate proximity to universities, hospitals, and transit hubs.',
    iconName: 'LineChart',
  },
  {
    id: 'b2',
    metric: '100% Secure',
    title: 'Approved NOC & Legal Clearances',
    description: 'Worry-free investment with verified approvals, LDA/PDA compliant architectural blueprints.',
    iconName: 'FileCheck',
  },
  {
    id: 'b3',
    metric: '35%+',
    title: 'Expected Capital Appreciations',
    description: 'Peshawar’s property values along Main University Road consistently outperform alternative districts.',
    iconName: 'TrendingUp',
  },
  {
    id: 'b4',
    metric: '4 Years',
    title: 'Super Flexible Installment Plan',
    description: 'Allows local and Overseas Pakistanis to fund their equity milestones gradually with easy cashflows.',
    iconName: 'ShieldAlert',
  },
  {
    id: 'b5',
    metric: '25,000+',
    title: 'Daily Foot Traffic Opportunity',
    description: 'Perfect for commercial shops, pharmacies, dental clinics, business offices, and brand outlets.',
    iconName: 'Users',
  },
];

export const progressData: ProgressMilestone[] = [
  {
    id: 'pm1',
    phase: 'Geotechnical Soil Boring & Site Excavation',
    completion: 100,
    status: 'Completed',
    expectedDate: 'October 2025',
    details: 'Completed complete earth excavation, deep pile drilling, and dynamic chemical soil stabilization.',
  },
  {
    id: 'pm2',
    phase: 'Main Dual-level Basements & Foundation Raft',
    completion: 100,
    status: 'Completed',
    expectedDate: 'February 2026',
    details: 'Reinforced concrete foundation raft and waterproofing layers for basement storage & car parking.',
  },
  {
    id: 'pm3',
    phase: 'Commercial Lower Ground & Ground Structure',
    completion: 75,
    status: 'In Progress',
    expectedDate: 'December 2026',
    details: 'Pillar framing and core casting for retail outlets and double height hallways are on-going daily.',
  },
  {
    id: 'pm4',
    phase: 'Clinic Chambers & Primary Office Slab Block',
    completion: 15,
    status: 'In Progress',
    expectedDate: 'June 2027',
    details: 'Pre-construction layout of utilities pipelines and secondary emergency access routes underway.',
  },
  {
    id: 'pm5',
    phase: 'Residential Slabs & External Building Glass Finishes',
    completion: 0,
    status: 'Upcoming',
    expectedDate: 'April 2028',
    details: 'Facade curtain-wall insulation and premium floor level tilings scheduled for final delivery stages.',
  },
  {
    id: 'pm6',
    phase: 'Interior Premium Fitouts & Handover Ward',
    completion: 0,
    status: 'Upcoming',
    expectedDate: 'December 2028',
    details: 'Final NOC handover process, smart utility meters validation, and keys delivery festival.',
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Dr. Tariq Zaman Jan',
    role: 'Senior Consultant, Khyber Teaching Hospital (KTH)',
    comment: 'Buying a clinic suite right across KTH was the best career decision for me. The foot traffic is massive, and having dedicated patient elevators makes it premium.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Saeed Afridi',
    role: 'Overseas Pakistani Investor (Riyadh, Saudi Arabia)',
    comment: 'The installment plan is highly manageable for Overseas Pakistanis, and the customer support team keeps sending me high-definition site progress videos of the foundation build.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Kamran Shah',
    role: 'Owner, Shah Tech Solutions',
    comment: 'Saya Heights offices offer an amazing professional environment with steady fiber connectivity and continuous generator power, which is critical for IT businesses in Peshawar.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Mariam Ali',
    role: 'Resident & Mother of Two',
    comment: 'Living right opposite Islamia College means our children can walk to some of the best colleges in KPK. The round-the-clock state security gives me deep peace of mind.',
    rating: 4.8,
  },
];

export const faqData: FaqItem[] = [
  {
    id: 'faq1',
    question: 'How do I book a unit in Saya Heights?',
    answer: 'The booking process is simple and transparent. You can secure a premium residential apartment, clinical chamber, or shop space with a down payment (10% to 15% of the total amount). Simply submit your CNIC/Passport, photographs, and the booking amount.',
  },
  {
    id: 'faq2',
    question: 'What is the duration of the payment plans?',
    answer: 'We offer an easy 4-year (48 monthly installments) payment structure. For maximum convenience, there are also small annual or bi-annual key milestone payments designed to line up with your financial cycles.',
  },
  {
    id: 'faq3',
    question: 'Is the project legally cleared and approved?',
    answer: 'Yes, Saya Heights is a fully NOC-approved project with clear titles. All developer documentations are available for legal inspection. Site visits can be organized immediately to inspect progress.',
  },
  {
    id: 'faq4',
    question: 'Why is the location opposite Islamia College considered premium?',
    answer: 'It sits at the core of Peshawars university hub on main Jamrud/University Road, surrounded by Peshawar University, KTH, BRT transit, and affluent residential areas like Danish Abad. This location ensures extremely high resale values and high rental demands.',
  },
  {
    id: 'faq5',
    question: 'Are there backup electricity and security arrangements?',
    answer: 'Absolutely. Saya Heights includes an executive standby generator system to guarantee zero power-cuts for commercial shops, clinics, and smart apartments. The site is monitored 24/7 by CCTV security guards and electronic card gates.',
  },
];
