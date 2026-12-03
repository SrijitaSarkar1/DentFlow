export type InquiryStatus = 'all' | 'new' | 'followup' | 'booked';

export interface PatientInquiry {
  id: string;
  patientName: string;
  phoneMasked: string;
  treatment: string;
  source: string;
  receivedAt: string;
  status: Exclude<InquiryStatus, 'all'>;
  statusLabel: string;
  followUpStep: string;
  appointmentSlot?: string;
  estimatedValue: string;
  messages: {
    sender: 'patient' | 'dentflow';
    text: string;
    time: string;
  }[];
}

export interface DashboardSnapshot {
  newInquiries: string;
  newInquiriesDelta: string;
  followUpStatus: string;
  followUpSubtext: string;
  appointmentsBooked: string;
  appointmentsDelta: string;
  conversionRate: string;
  conversionDelta: string;
}

export const DASHBOARD_METRICS: Record<'week' | 'month', DashboardSnapshot> = {
  week: {
    newInquiries: '42',
    newInquiriesDelta: '+18% vs last week',
    followUpStatus: '96% Active',
    followUpSubtext: '14 automated sequences running',
    appointmentsBooked: '19',
    appointmentsDelta: '+6 bookings from follow-ups',
    conversionRate: '45.2%',
    conversionDelta: 'Avg reply in 8 seconds',
  },
  month: {
    newInquiries: '164',
    newInquiriesDelta: '+24% vs last month',
    followUpStatus: '94% Active',
    followUpSubtext: '48 patients in 3-day nurture',
    appointmentsBooked: '71',
    appointmentsDelta: '+23 bookings from follow-ups',
    conversionRate: '43.3%',
    conversionDelta: 'Avg reply in 9 seconds',
  },
};

export const PATIENT_INQUIRIES: PatientInquiry[] = [
  {
    id: 'inq-1',
    patientName: 'Aarav Mehta',
    phoneMasked: '+91 98*** 41209',
    treatment: 'Clear Aligners Consultation',
    source: 'Google Search · WhatsApp',
    receivedAt: '10:14 AM',
    status: 'booked',
    statusLabel: 'Booked',
    followUpStep: 'Reminder queued (24h prior)',
    appointmentSlot: 'Tomorrow, 11:30 AM',
    estimatedValue: '₹65,000',
    messages: [
      {
        sender: 'patient',
        text: 'Hi, how much do clear aligners cost and do you have slots this week?',
        time: '10:14 AM',
      },
      {
        sender: 'dentflow',
        text: 'Hello Aarav! Clear aligner plans at SmileCraft start from ₹48,000 with 0% EMI options. Would you like a 15-min digital scan consultation with Dr. Priya tomorrow at 11:30 AM or 4:00 PM?',
        time: '10:14 AM',
      },
      {
        sender: 'patient',
        text: '11:30 AM tomorrow works well.',
        time: '10:16 AM',
      },
      {
        sender: 'dentflow',
        text: 'Confirmed for tomorrow at 11:30 AM. We have shared the clinic location and will send a quick reminder 2 hours before your visit.',
        time: '10:16 AM',
      },
    ],
  },
  {
    id: 'inq-2',
    patientName: 'Neha Kulkarni',
    phoneMasked: '+91 97*** 88310',
    treatment: 'Single-Sitting Root Canal',
    source: 'Instagram Ad · WhatsApp',
    receivedAt: 'Yesterday, 9:42 PM',
    status: 'followup',
    statusLabel: 'Follow-Up Active',
    followUpStep: 'Step 2 of 3 · 24h check-in sent',
    estimatedValue: '₹8,500',
    messages: [
      {
        sender: 'patient',
        text: 'Is painless root canal available? Having mild toothache since evening.',
        time: '9:42 PM',
      },
      {
        sender: 'dentflow',
        text: 'Hi Neha, yes — we offer single-sitting rotary endodontics under local anaesthesia so the procedure is comfortable. Our morning emergency slot opens at 9:30 AM. Should I reserve it for you?',
        time: '9:42 PM',
      },
      {
        sender: 'dentflow',
        text: 'Quick check-in from SmileCraft Dental — are you still experiencing discomfort? We kept a 3:00 PM consultation open today if you would like the doctor to evaluate it.',
        time: '10:00 AM',
      },
    ],
  },
  {
    id: 'inq-3',
    patientName: 'Vikram Singhania',
    phoneMasked: '+91 99*** 20451',
    treatment: 'Dental Implant Assessment',
    source: 'Website Widget · WhatsApp',
    receivedAt: '11:02 AM',
    status: 'new',
    statusLabel: 'New Inquiry',
    followUpStep: 'Instant reply sent · Awaiting slot pick',
    estimatedValue: '₹38,000',
    messages: [
      {
        sender: 'patient',
        text: 'Looking for single molar implant options and recovery timeline.',
        time: '11:02 AM',
      },
      {
        sender: 'dentflow',
        text: 'Hi Vikram! Our titanium implant consultations include a CBCT scan review and transparent treatment plan. Most patients resume normal meals within 48 hours. Which day this week works for an evaluation?',
        time: '11:02 AM',
      },
    ],
  },
  {
    id: 'inq-4',
    patientName: 'Sanya Kapoor',
    phoneMasked: '+91 96*** 71904',
    treatment: 'Teeth Whitening & Scaling',
    source: 'Referral · WhatsApp',
    receivedAt: 'Yesterday, 4:18 PM',
    status: 'booked',
    statusLabel: 'Booked',
    followUpStep: '24h reminder confirmed by patient',
    appointmentSlot: 'Thu, 5:15 PM',
    estimatedValue: '₹7,200',
    messages: [
      {
        sender: 'patient',
        text: 'Want to book laser whitening before Saturday.',
        time: '4:18 PM',
      },
      {
        sender: 'dentflow',
        text: 'Hi Sanya! In-clinic whitening takes 45 minutes with zero sensitivity gel. We have Thursday at 5:15 PM or Friday at 12:00 PM available. Which do you prefer?',
        time: '4:18 PM',
      },
      {
        sender: 'patient',
        text: 'Thursday 5:15 PM please.',
        time: '4:24 PM',
      },
      {
        sender: 'dentflow',
        text: 'Your Thursday 5:15 PM whitening session is booked. Reply RESCHEDULE anytime if your plans shift.',
        time: '4:24 PM',
      },
    ],
  },
];

export const PAIN_POINTS = [
  {
    title: 'Missed WhatsApp inquiries',
    detail: 'Patients message after clinic hours or while receptionists are assisting walk-ins, then book with the first clinic that replies.',
    metric: '62% of inquiries go cold after 30 mins',
  },
  {
    title: 'Forgotten follow-ups',
    detail: 'High-value consultations like implants and aligners rarely book on the first message, yet busy desks forget to check back.',
    metric: '40% of warm leads never receive a 2nd touch',
  },
  {
    title: 'Repetitive patient questions',
    detail: 'Front-desk teams spend hours daily typing the same answers on consultation fees, timings, parking, and painless root canals.',
    metric: '1.8 hrs/day spent on repetitive replies',
  },
  {
    title: 'No-show appointments',
    detail: 'Booked chairs sit empty when patients forget morning slots or lack an effortless way to confirm or reschedule over WhatsApp.',
    metric: 'Up to 18% empty chair time weekly',
  },
  {
    title: 'Lost revenue opportunities',
    detail: 'Every unreturned message represents missed treatment plans, lower chair utilization, and wasted ad spend on Google or Instagram.',
    metric: '₹1.2L+ monthly leakage in average clinics',
  },
];

export const TREATMENT_REPLY_PREVIEWS = [
  {
    id: 'implants',
    label: 'Dental Implants',
    patientMsg: 'Hi, what is the cost for a single tooth implant and how many visits does it take?',
    botReply:
      'Hello! Single titanium implant packages at our clinic start from ₹28,000 including crown options. Most cases take 2 short visits after an initial CBCT evaluation. Would you like to book a 20-minute specialist consult this week?',
    outcome: 'Answered in 6 seconds · Offered consultation slots',
  },
  {
    id: 'aligners',
    label: 'Clear Aligners',
    patientMsg: 'Do you do invisible braces? Are EMI plans available?',
    botReply:
      'Yes! We provide custom clear aligners starting at ₹4,200/month with 0% EMI. Our digital 3D scan shows your projected smile outcome on the first visit. Can I reserve a scan slot for you tomorrow?',
    outcome: 'Answered in 5 seconds · Pre-qualified EMI inquiry',
  },
  {
    id: 'rct',
    label: 'Root Canal',
    patientMsg: 'Having severe tooth pain right now. Can I get an urgent slot today?',
    botReply:
      'We are sorry you are in pain. Dr. Deshmukh reserves two urgent slots daily at 12:30 PM and 5:45 PM for painless single-sitting root canal evaluations. Which time can we hold for you?',
    outcome: 'Answered in 4 seconds · Prioritized urgent care',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Patient sends WhatsApp inquiry',
    summary: 'A prospective patient clicks your Google listing, Instagram ad, or website WhatsApp button at any hour.',
    previewLabel: 'Incoming WhatsApp · 9:18 PM',
    previewContent: '"Hi, do you have Saturday appointments for teeth cleaning and whitening?"',
    clinicImpact: 'Zero missed after-hours or peak-hour leads',
  },
  {
    step: '02',
    title: 'DentFlow replies instantly and collects details',
    summary: 'Within seconds, DentFlow sends a warm, clinic-branded answer with treatment context and asks for their preferred slot.',
    previewLabel: 'Instant Automated Reply · 9:18 PM',
    previewContent: '"Hi Riya! Yes, we are open Saturdays 9 AM – 7 PM. Scaling & whitening packages take 50 mins. Would 11:00 AM or 3:30 PM work better?"',
    clinicImpact: 'First-responder advantage before competitors reply',
  },
  {
    step: '03',
    title: 'Automated follow-up sequence starts',
    summary: 'If the patient gets distracted and does not reply immediately, DentFlow sends polite, non-pushy check-ins at 4h and 24h.',
    previewLabel: 'Scheduled Follow-Up · Next Day 10:00 AM',
    previewContent: '"Good morning Riya — checking in to see if you would still like us to hold a Saturday whitening slot for you?"',
    clinicImpact: 'Recovers 35–40% of silent inquiries automatically',
  },
  {
    step: '04',
    title: 'Patient books appointment',
    summary: 'The patient confirms a time right inside WhatsApp. Your front desk sees the booked lead clearly in the Lead Tracking Dashboard.',
    previewLabel: 'Appointment Confirmed · 10:12 AM',
    previewContent: 'Booked: Riya Verma · Saturday, 11:00 AM · Teeth Whitening & Scaling',
    clinicImpact: 'Higher chair occupancy with zero manual chasing',
  },
  {
    step: '05',
    title: 'Appointment reminders are sent automatically',
    summary: 'Timely WhatsApp reminders go out 24 hours and 2 hours before the visit with clinic directions and one-tap reschedule.',
    previewLabel: '24-Hour Reminder · Friday 11:00 AM',
    previewContent: '"Reminder: Your dental visit is tomorrow at 11:00 AM. Reply YES to confirm or RESCHEDULE if needed."',
    clinicImpact: 'Cuts appointment no-shows by up to 68%',
  },
];

export const CLINIC_BENEFITS = [
  {
    title: 'Faster response times',
    description: 'Respond to every WhatsApp message in under 10 seconds—even at 10 PM or during busy afternoon procedures.',
  },
  {
    title: 'More booked consultations',
    description: 'Structured 3-day follow-ups turn price-shopping inquiries into confirmed implant, aligner, and general checkup visits.',
  },
  {
    title: 'Reduced missed inquiries',
    description: 'Every message from Google, Instagram, or referrals is captured, logged, and answered without relying on memory.',
  },
  {
    title: 'Better patient experience',
    description: 'Patients get immediate clarity, transparent expectations, and polite reminders in the app they already use daily.',
  },
  {
    title: 'Less administrative work',
    description: 'Free your front-desk coordinators from copy-pasting FAQs and manual reminder calls so they can focus on in-clinic care.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dr. Priya Sharma',
    role: 'Clinical Director',
    clinic: 'SmileCraft Dental Studio, Bengaluru',
    image: '/src/assets/images/doctor_ananya_sharma_1796310396311.jpg',
    initials: 'PS',
    before: 'Before DentFlow, evening WhatsApp leads waited until 10 AM the next day—and half never replied.',
    outcome: '+38% booked aligner consultations in 60 days',
    quote:
      'DentFlow answers patient questions in seconds while our front desk is with walk-ins. Our consultation bookings jumped within the first month without adding any extra staff.',
  },
  {
    name: 'Dr. Rohan Deshmukh',
    role: 'Founder & Implantologist',
    clinic: 'PearlCare Dental Clinic, Pune',
    image: '/src/assets/images/doctor_rohan_deshmukh_1796310396230.jpg',
    initials: 'RD',
    before: 'Our coordinator spent two hours daily calling patients for next-day confirmations and still had 4–5 no-shows weekly.',
    outcome: '68% reduction in appointment no-shows',
    quote:
      'Automated 24-hour and 2-hour WhatsApp reminders transformed our schedule reliability. Patients actually confirm or reschedule in one tap, keeping our chairs full.',
  },
  {
    name: 'Dr. Meera Krishnan',
    role: 'Lead Orthodontist',
    clinic: 'Align & Bright Dental, Chennai',
    image: '/src/assets/images/doctor_meera_krishnan_1796310397224.jpg',
    initials: 'MK',
    before: 'We ran local ads for implants and braces, but follow-ups slipped through spreadsheets whenever the clinic got busy.',
    outcome: '22 recovered patient bookings per month',
    quote:
      'The automated 3-day follow-up sequence pays for DentFlow many times over. Leads that used to go quiet after asking about pricing now consistently book their scan.',
  },
];

export interface PricingTier {
  id: 'starter' | 'pro' | 'custom';
  name: string;
  audience: string;
  price: string;
  period: string;
  description: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For single-chair dental clinics',
    price: '₹999',
    period: '/month',
    description: 'Automate instant WhatsApp replies and basic appointment reminders without front-desk overhead.',
    ctaLabel: 'Start with Starter',
    features: [
      'Up to 300 patient inquiries / month',
      'Instant 24/7 WhatsApp FAQ replies',
      '24-hour automated appointment reminders',
      '1 clinic WhatsApp Business number',
      'Standard dental message templates',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For growing multi-chair practices',
    price: '₹2,999',
    period: '/month',
    description: 'Full automated follow-up sequences and conversion tracking to maximize chair utilization.',
    highlighted: true,
    ctaLabel: 'Book Pro Demo',
    features: [
      'Unlimited patient inquiries & conversations',
      'Multi-step automated follow-up sequences',
      '24h + 2h reminders with one-tap reschedule',
      'Full Lead Tracking & Conversion Dashboard',
      'Custom treatment flows (Implants, Aligners, RCT)',
      'Priority WhatsApp onboarding support',
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    audience: 'For multi-branch dental chains',
    price: 'Contact Us',
    period: '',
    description: 'Tailored automation, multi-location routing, and custom practice management integrations.',
    ctaLabel: 'Contact Sales',
    features: [
      'Multiple clinic branches & unified reporting',
      'Dedicated Official WhatsApp Business API setup',
      'Custom PMS / calendar integration workflows',
      'Role-based access for front-desk & doctors',
      'Dedicated onboarding & account manager',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Does DentFlow work with WhatsApp Business?',
    answer:
      'Yes. DentFlow integrates cleanly with your clinic’s WhatsApp Business number using official Meta-approved messaging workflows so your patients chat with the exact clinic number they already know and trust.',
  },
  {
    question: 'Can messages be customized?',
    answer:
      'Completely. You can tailor every instant reply, treatment price range, clinic timings, follow-up interval, and reminder tone so every message sounds naturally like your clinic’s own patient coordinator.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'Most clinics go live in under 30 minutes. During your onboarding call, we configure your top 10 patient FAQs, connect your WhatsApp Business number, and activate your follow-up and reminder schedules.',
  },
  {
    question: 'Is it suitable for small clinics?',
    answer:
      'Yes—single-chair and two-chair clinics often see the biggest immediate impact because the doctor or single receptionist cannot answer WhatsApp messages while treating patients. Our Starter plan at ₹999/month is built specifically for smaller clinics.',
  },
];
