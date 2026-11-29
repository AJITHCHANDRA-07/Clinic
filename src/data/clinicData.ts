export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  highlights: string[];
  featured?: boolean;
}

export interface LaserItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  wavelengthOrTech: string;
  indications: string[];
  accentColor: string;
}

export const CLINIC_INFO = {
  name: "Dr. Vivek’s Skin & Hair Clinic",
  tagline: "Advanced Dermatology · Lasers · Aesthetics",
  doctor: {
    name: "Dr. Kallem Vivek Reddy",
    credentials: ["MBBS", "MD (Dermatology)", "Consultant Dermatologist", "Laser Specialist"],
    bio: "Consultant Dermatologist and laser specialist, leading Dr. Vivek’s Skin & Hair Clinic on Sagar X Road, LB Nagar, Hyderabad.",
    image: "/images/doctor-portrait.jpg",
  },
  address: {
    line1: "Opp. Akshara International School,",
    line2: "Sagar X Road, LB Nagar,",
    city: "Hyderabad – 500 079, Telangana",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Dr+Vivek+Skin+and+Hair+Clinic+LB+Nagar+Hyderabad",
  },
  contact: {
    phoneDisplay: "6281683517",
    phoneHref: "tel:+916281683517",
    whatsappNumber: "916281683517",
    email: "kallem.vivek@gmail.com",
  },
  timings: {
    weekdays: "Monday – Saturday",
    weekdayHours: "10:00 am – 1:30 pm · 5:30 pm – 8:30 pm",
    sunday: "Sunday",
    sundayHours: "11:30 am – 1:30 pm, with prior appointment",
  },
  clinicImage: "/images/clinic-interior.jpg",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "medical-dermatology",
    title: "Medical Dermatology",
    subtitle: "Diagnosis and treatment of skin conditions by a qualified dermatologist.",
    description:
      "Evidence-based clinical diagnosis and personalized medical management for acne, eczema, psoriasis, fungal infections, vitiligo, and chronic skin disorders.",
    image: "/images/service-medical.jpg",
    badge: "Clinical Care",
    highlights: ["Acne & Rosacea", "Eczema & Psoriasis", "Pigmentary Disorders", "Pediatric Skin Care"],
    featured: true,
  },
  {
    id: "hair-disorders",
    title: "Hair Disorders",
    subtitle: "Evaluation and care for hair concerns, with microneedling support.",
    description:
      "Comprehensive trichological evaluation for hair thinning, pattern hair loss, alopecia areata, and dandruff, supported by targeted medical therapy and Dermapen 4 microneedling.",
    image: "/images/service-hair.jpg",
    badge: "Trichology",
    highlights: ["Hair Loss Evaluation", "Scalp Health", "Microneedling Support", "Targeted Regimens"],
    featured: true,
  },
  {
    id: "laser-treatments",
    title: "Laser Treatments",
    subtitle: "Three laser platforms for pigmentation, scars and hair reduction.",
    description:
      "Dermatologist-calibrated laser sessions using Q-Switched Nd:YAG, Fractional CO₂, and Diode platforms tailored safely to Indian skin tones.",
    image: "/images/service-laser.jpg",
    badge: "3 Platforms",
    highlights: ["Pigmentation & Tattoos", "Acne Scar Resurfacing", "Diode Hair Reduction"],
  },
  {
    id: "cosmetic-dermatology",
    title: "Cosmetic Dermatology",
    subtitle: "Rejuvenation treatments to refresh how your skin looks.",
    description:
      "Refined aesthetic procedures including medical chemical peels, skin brightening protocols, pore refinement, and texture renewal guided by a dermatologist.",
    image: "/images/service-cosmetic.jpg",
    badge: "Aesthetics",
    highlights: ["Skin Rejuvenation", "Tone & Texture Renewal", "Medical Peels"],
  },
  {
    id: "skin-surgery",
    title: "Skin Surgery",
    subtitle: "Minor surgical procedures performed in the clinic.",
    description:
      "Sterile, in-clinic minor dermatological procedures including mole, cyst, wart, and skin tag removal with minimal downtime and careful cosmetic closure.",
    image: "/images/service-surgery.jpg",
    badge: "In-Clinic",
    highlights: ["Mole & Tag Removal", "Cyst Excision", "Biopsy & Cryotherapy"],
  },
];

export const LASERS: LaserItem[] = [
  {
    id: "q-switched-ndyag",
    name: "Q-Switched Nd:YAG Laser",
    subtitle: "Pigmentation, tattoos and rejuvenation.",
    description:
      "Delivers ultra-short nanosecond pulses that selectively target melanin and tattoo ink particles without harming surrounding skin tissue.",
    image: "/images/laser-ndyag.jpg",
    wavelengthOrTech: "1064nm / 532nm Nanosecond",
    indications: ["Melasma & Sun Spots", "Tattoo Removal", "Laser Toning"],
    accentColor: "#14b8a6",
  },
  {
    id: "fractional-co2",
    name: "Fractional CO₂ Laser",
    subtitle: "Acne scars, rejuvenation and skin resurfacing.",
    description:
      "Creates precise microscopic thermal zones to stimulate deep collagen remodeling, smoothing depressed acne scars and uneven skin texture.",
    image: "/images/laser-co2.jpg",
    wavelengthOrTech: "10,600nm Ablative Fractional",
    indications: ["Atrophic Acne Scars", "Skin Resurfacing", "Fine Lines & Texture"],
    accentColor: "#e2a890",
  },
  {
    id: "diode-laser",
    name: "Diode Laser Hair Reduction",
    subtitle: "Safe, effective and long-lasting hair reduction.",
    description:
      "Sapphire-cooled diode technology targets hair follicles selectively for comfortable, progressive, and long-lasting hair reduction across skin types.",
    image: "/images/laser-diode.jpg",
    wavelengthOrTech: "808nm Cooled Diode",
    indications: ["Facial & Body Hair", "Ingrown Hair Relief", "All-Season Comfort"],
    accentColor: "#38bdf8",
  },
  {
    id: "dermapen-4",
    name: "Dermapen 4 Microneedling",
    subtitle: "Acne scars, pores, rejuvenation and hair.",
    description:
      "Automated digital micro-channeling stimulates natural growth factors and collagen synthesis for scars, enlarged pores, and scalp revitalization.",
    image: "/images/laser-dermapen.jpg",
    wavelengthOrTech: "16-Needle Digital Micro-Channeling",
    indications: ["Acne Scars & Pores", "Skin Rejuvenation", "Hair Growth Support"],
    accentColor: "#f472b6",
  },
];

export const VISIT_STEPS = [
  {
    step: "01",
    title: "Consultation",
    description: "The doctor examines your skin or hair and listens to your concerns.",
  },
  {
    step: "02",
    title: "Treatment Plan",
    description: "Medical, laser or cosmetic options are explained clearly with expected timelines.",
  },
  {
    step: "03",
    title: "Treatment",
    description: "Procedures are done in the clinic with the device suited to your skin type.",
  },
  {
    step: "04",
    title: "Follow-up",
    description: "Review visits track progress and adjust your care for lasting results.",
  },
] as const;

export const FAQS = [
  {
    question: "Which conditions does the clinic treat?",
    answer:
      "Medical dermatology, hair disorders, cosmetic dermatology and skin surgery, plus three dedicated laser platforms and Dermapen 4 microneedling.",
  },
  {
    question: "Which treatment helps acne scars?",
    answer:
      "Fractional CO₂ laser and Dermapen 4 microneedling are used for acne scars. Dr. Kallem Vivek Reddy advises the right protocol after examining your skin.",
  },
  {
    question: "Do you offer laser hair reduction?",
    answer:
      "Yes, with a sapphire-cooled Diode laser for safe, effective, and long-lasting hair reduction tailored to your skin and hair type.",
  },
  {
    question: "Can pigmentation or tattoos be treated?",
    answer:
      "The Q-Switched Nd:YAG laser is used for stubborn pigmentation, melasma toning, tattoos, and skin rejuvenation.",
  },
  {
    question: "What are the clinic timings?",
    answer:
      "Monday to Saturday, 10:00 am – 1:30 pm and 5:30 pm – 8:30 pm. Sunday, 11:30 am – 1:30 pm with prior appointment.",
  },
] as const;
