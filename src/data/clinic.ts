export interface TreatmentItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  aasandhaRate: string;
  selfPayRate: string;
  duration: string;
}

export interface ClinicDoctor {
  name: string;
  role: string;
  license: string;
  focus: string;
}

export interface PatientLetter {
  id: string;
  author: string;
  treatment: string;
  quote: string;
  when: string;
}

export interface ClinicSpace {
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ClinicFaq {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'Emerald Dental Care',
  shortName: 'EMERALD',
  slogan: 'Smile Without Boundaries',
  addressLine1: 'Lot No. 11157, 5 Goalhi, Chanbeylee Magu',
  addressLine2: 'Hulhumalé Phase 1, 23000 Malé, Maldives',
  landmark: 'Near Rehendhi School · Wheelchair-accessible ramp entrance',
  phonePrimary: '+960 938-0007',
  phoneSecondary: '+960 938-0006',
  whatsappDigits: '9609380007',
  email: 'emeralddentalcare22@gmail.com',
  instagram: 'https://www.instagram.com/emeralddentalcare_mv',
  instagramHandle: '@emeralddentalcare_mv',
  hemsReg: 'HF-22/ALP/PVT/644',
  hemsLicense: 'PVT-ASC-22-265-00',
  ownerEntity: 'Goodhope Investments PVT LTD (C02752022)',
  hoursWeekday: 'Sat to Thu · 09:00 to 23:00',
  hoursFriday: 'Friday · 15:00 to 23:00',
};

export const HERO_MOSAIC = [
  {
    image: '/images/reception-marble-emerald-wall-d98c79.jpg',
    alt: 'Emerald Dental Care backlit marble reception counter and curved 3D emerald feature wall',
  },
  {
    image: '/images/mint-dental-chair-operatory-065e75.jpg',
    alt: 'Modern mint-green dental chair and treatment unit inside Emerald Dental Care Hulhumalé',
  },
  {
    image: '/images/dentist-reviewing-xray-bbb66c.jpg',
    alt: 'Licensed dentist reviewing a digital dental radiograph on treatment workstation',
  },
  {
    image: '/images/patient-waiting-lounge-18c419.jpg',
    alt: 'Calm cushioned patient waiting lounge with indoor greenery and cove lighting',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'consult',
    name: 'Dental Check-up & Consultation',
    category: 'Preventive',
    summary: 'Full oral examination, digital assessment, and clear written treatment plan with no surprises.',
    aasandhaRate: '0 MVR (Free for Aasandha)',
    selfPayRate: 'Included in cleaning packs',
    duration: '20 min',
  },
  {
    id: 'cleaning',
    name: 'Scaling & Polishing Pack',
    category: 'Preventive',
    summary: 'Ultrasonic plaque and tartar removal, stain polishing, and consultation for a cleaner, healthier bite.',
    aasandhaRate: '550 MVR full pack',
    selfPayRate: '550 MVR full pack',
    duration: '40 min',
  },
  {
    id: 'fillings',
    name: 'Composite Tooth Fillings',
    category: 'Restorative',
    summary: 'Tooth-colored composite restorations matched cleanly to natural enamel for cavities or chipped molars.',
    aasandhaRate: 'From 180 MVR',
    selfPayRate: 'Assessed on exam',
    duration: '35 min',
  },
  {
    id: 'whitening',
    name: 'In-Clinic Teeth Whitening',
    category: 'Cosmetic',
    summary: 'Clinician-supervised brightening package designed for noticeable lift with enamel sensitivity protection.',
    aasandhaRate: '2,900 MVR package',
    selfPayRate: '2,900 MVR package',
    duration: '60 min',
  },
  {
    id: 'braces',
    name: 'Orthodontic Braces & Invisalign',
    category: 'Orthodontics',
    summary: 'Metal braces, dentofacial orthopedics, and clear aligners with transparent phased pricing.',
    aasandhaRate: 'Braces from 3,500 MVR',
    selfPayRate: 'Braces from 3,500 MVR',
    duration: '45 min consult',
  },
  {
    id: 'root-canal',
    name: 'One-Day Root Canal & Crowns',
    category: 'Endodontics',
    summary: 'Essential package with consultation, digital X-rays, root canal therapy, temporary filling, and follow-up.',
    aasandhaRate: 'Aasandha eligible + co-pay',
    selfPayRate: 'Custom quote after X-ray',
    duration: '60 to 90 min',
  },
  {
    id: 'surgery',
    name: 'Wisdom Tooth & Oral Surgery',
    category: 'Oral Surgery',
    summary: 'Routine and surgical extractions performed gently with our licensed Oral & Maxillofacial Surgeon.',
    aasandhaRate: 'Aasandha eligible',
    selfPayRate: 'Quoted after X-ray',
    duration: '45 min',
  },
  {
    id: 'implants',
    name: 'Dental Implants, Bridges & Veneers',
    category: 'Prosthodontics',
    summary: 'Long-term tooth replacement, flexible or standard dentures, composite veneers, and smile makeovers.',
    aasandhaRate: 'Custom phased plan',
    selfPayRate: 'Custom phased plan',
    duration: '45 min consult',
  },
];

export const CLINIC_SPACES: ClinicSpace[] = [
  {
    title: 'Marble reception and verified licensing',
    caption: 'Every Ministry of Health registration and practitioner license is displayed openly behind reception. Walk straight in via our street-level ramp.',
    image: '/images/reception-licenses-lobby-46b0bc.jpg',
    alt: 'Reception lobby with framed Ministry of Health licenses and glass treatment partitions',
  },
  {
    title: 'Glass-partitioned sterile operatories',
    caption: 'Dedicated clinical suites equipped with mint ergonomic units, overhead LED lamps, and chairside digital X-ray monitors.',
    image: '/images/treatment-corridor-emerald-wall-a3cf6e.jpg',
    alt: 'Clinic corridor with glass-partitioned treatment rooms and curved emerald wall',
  },
  {
    title: 'Calm family waiting lounge',
    caption: 'Quiet seating, water dispenser, and kid-friendly welcome before paediatric check-ups or evening appointments.',
    image: '/images/waiting-lounge-frosted-door-8d7791.jpg',
    alt: 'Waiting lounge looking toward the frosted glass entrance bearing the Emerald Dental Care emblem',
  },
];

export const CLINIC_DOCTORS: ClinicDoctor[] = [
  {
    name: 'Dr. Nihadha Puthan Maliyekkal',
    role: 'Oral & Maxillofacial Surgeon',
    license: 'HEMS PL03652',
    focus: 'Surgical wisdom tooth removals, oral surgery, and complex extractions.',
  },
  {
    name: 'Dr. Midhun Lal Sulochana Raveedran',
    role: 'Dental Surgeon',
    license: 'HEMS PL04798',
    focus: 'Thorough preventive check-ups, restorative care, and patient-first treatment explanations.',
  },
  {
    name: 'Dr. Umer Yakoob Punnapala',
    role: 'Dental Surgeon',
    license: 'HEMS PL04170',
    focus: 'General, restorative, and family dentistry trusted by long-term Hulhumalé patients.',
  },
  {
    name: 'Dr. Sree Visakh Sreekumaran',
    role: 'Dental Surgeon',
    license: 'HEMS PL02756',
    focus: 'Restorative fillings, scaling, and comprehensive clinical care.',
  },
  {
    name: 'Dr. Amen Fatima Siddiqie',
    role: 'Dental Surgeon',
    license: 'HEMS PL04425',
    focus: 'Cosmetic smile care, paediatric visits, and conservative dentistry.',
  },
  {
    name: 'Dr. Majidha Ali & Dr. Shaama Ibrahim',
    role: 'Licensed Dental Surgeons',
    license: 'HEMS PL02347 · PL03540',
    focus: 'Maldivian clinical dental care across preventive, cosmetic, and family appointments.',
  },
];

export const PATIENT_LETTERS: PatientLetter[] = [
  {
    id: 'mimi',
    author: 'mimi um',
    treatment: 'Wisdom tooth removal · Google Maps 5/5',
    when: 'Recent patient',
    quote: 'I had my wisdom tooth removed here, and I am really glad I chose this clinic. I was so nervous about the whole experience, but my dentist was super friendly and made me feel comfortable. I also received emotional support, which meant a lot to me because I was quite scared. Thank you for being so patient and supportive throughout the process.',
  },
  {
    id: 'tony',
    author: 'Tony Da Costa',
    treatment: 'Invisalign treatment · Google Maps 5/5',
    when: 'Verified patient',
    quote: 'I gave them my trust for my Invisalign treatment, and I have not been disappointed. They are all super professional, lovely staff and doctors, super easy to get in touch. And on top of that they gave me a way better price than all the other places I checked.',
  },
  {
    id: 'elizabet',
    author: 'Elizabet Reni MK',
    treatment: 'Cleaning & composite filling · Google Maps 5/5',
    when: 'Verified patient',
    quote: 'I visited for teeth cleaning and a composite filling, and the entire process was smooth and comfortable. The dentist was professional, gentle, and explained every step clearly. The clinic was clean and modern, and my composite filling looks very natural.',
  },
  {
    id: 'rich',
    author: 'Rich David',
    treatment: 'Late-night holiday cleaning · Google Maps 5/5',
    when: 'Visiting traveler',
    quote: 'Thank you for an incredible late night last minute teeth clean. I wanted to scale and polish and deep clean on the last night of my holiday and they delivered and squeezed me in. So excited to be returning for my full whitening.',
  },
  {
    id: 'lug',
    author: 'Lug Ge',
    treatment: 'Family check-up with Dr. Midhun · Google Maps 5/5',
    when: 'Returning family',
    quote: 'Dr. Midhun was very kind and extremely experienced, taking the time to explain everything thoroughly. The teeth cleaning was done at a very reasonable price. I was so impressed that I brought my wife in later for her check-up and cleaning.',
  },
];

export const CLINIC_FAQS: ClinicFaq[] = [
  {
    question: 'Do you accept Aasandha and private insurance?',
    answer: 'Yes. Emerald Dental Care accepts Aasandha (with free consultations for Aasandha holders and fillings starting from 180 MVR under Aasandha terms) alongside major local insurance plans. Bring your ID card and our reception confirms exact co-payments before any procedure begins.',
  },
  {
    question: 'Can I book an appointment after work or on Friday?',
    answer: 'Yes. We stay open every Saturday through Thursday from 09:00 until 23:00 (11:00 PM), and every Friday from 15:00 until 23:00, making evening cleanings, family visits, and urgent toothache relief easy without taking leave.',
  },
  {
    question: 'I am visiting Maldives and broke a filling — can I get a quick slot?',
    answer: 'Yes. Because we are located in Hulhumalé Phase 1 just minutes from Velana International Airport and open until 23:00 daily, travelers regularly book same-day molar repairs, emergency extractions, or pre-flight scaling and polishing via WhatsApp.',
  },
  {
    question: 'Is the clinic accessible for wheelchairs and strollers?',
    answer: 'Yes. Our ground-floor entrance on 5 Goalhi, Chanbeylee Magu (near Rehendhi School) has a wide wheelchair-accessible ramp, step-free waiting lounge, and on-site patient restroom.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash (MVR), credit and debit cards, contactless NFC mobile payments, Aasandha coverage, and eligible private medical insurance.',
  },
  {
    question: 'Do you treat young children and nervous first-time patients?',
    answer: 'Yes. Paediatric dentistry is one of our core specialties, and our team explains every step gently before starting so children and anxious adults stay calm throughout their visit.',
  },
];
