export type MelatyPage = 'home' | 'about' | 'services' | 'case-studies' | 'blog' | 'contact';

export interface MelatyService {
  slug: string;
  title: string;
  description: string;
  fullSummary: string;
  image: string;
  row: 1 | 2;
  sessionLength: string;
  approach: string[];
}

export interface MelatyStep {
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface MelatyTestimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  avatar: string;
}

export interface MelatyFaq {
  question: string;
  answer: string;
}

export const MELATY_IMAGES = {
  heroBg: '/src/assets/images/melaty_hero_therapy_1796129623486.jpg',
  aboutPortrait: '/src/assets/images/melaty_about_counselor_1796129624487.jpg',
  socialProofThumb: '/src/assets/images/clinic_osorno_space_1795921207958.jpg',
  griefCard: '/src/assets/images/melaty_service_grief_1796129625634.jpg',
  careerCard: '/src/assets/images/melaty_service_career_1796129626487.jpg',
  stressCard: '/src/assets/images/melaty_service_stress_1796129626681.jpg',
  traumaCard: '/src/assets/images/clinic_osorno_space_1795921207958.jpg',
  ctaBg: '/src/assets/images/melaty_cta_session_1796129627089.jpg',
  avatar1: '/src/assets/images/melaty_about_counselor_1796129624487.jpg',
  avatar2: '/src/assets/images/melaty_service_career_1796129626487.jpg',
  avatar3: '/src/assets/images/psychologist_portrait_1795921206519.jpg',
};

export const MELATY_NAV_ITEMS: { id: MelatyPage; label: string; previewImage: string }[] = [
  { id: 'home', label: 'Home', previewImage: MELATY_IMAGES.heroBg },
  { id: 'about', label: 'About', previewImage: MELATY_IMAGES.aboutPortrait },
  { id: 'services', label: 'Services', previewImage: MELATY_IMAGES.griefCard },
  { id: 'case-studies', label: 'Case Studies', previewImage: MELATY_IMAGES.careerCard },
  { id: 'contact', label: 'Contact', previewImage: MELATY_IMAGES.ctaBg },
  { id: 'blog', label: 'Blog', previewImage: MELATY_IMAGES.stressCard },
];

export const MELATY_SERVICES: MelatyService[] = [
  {
    slug: 'grief-loss-counseling',
    title: 'Grief & loss counseling',
    description:
      'Compassionate support to help you process loss, honor your emotions, and begin healing at your own pace.',
    fullSummary:
      'Grief does not follow a linear timeline. Our sessions create a steady, non-judgmental space to navigate bereavement, major life transitions, and quiet moments of sadness while gradually rebuilding daily rhythm.',
    image: MELATY_IMAGES.griefCard,
    row: 1,
    sessionLength: '50 minutes · In-person & Online',
    approach: [
      'Gentle narrative processing at your own emotional pace',
      'Grounding rituals for difficult anniversaries and milestones',
      'Support for rebuilding meaning without rushing closure',
    ],
  },
  {
    slug: 'workplace-career-stress-support',
    title: 'Career stress support',
    description:
      'Guidance to navigate workplace pressures, set healthy boundaries, and restore balance in your professional life.',
    fullSummary:
      'Chronic burnout, imposter feelings, and blurred work-life boundaries slowly erode clarity. Together we unpack workplace stressors and build practical communication and recovery habits.',
    image: MELATY_IMAGES.careerCard,
    row: 1,
    sessionLength: '50 minutes · In-person & Online',
    approach: [
      'Boundary-setting scripts for leadership and team dynamics',
      'Burnout recovery routines and nervous-system decompression',
      'Values alignment during career transitions',
    ],
  },
  {
    slug: 'anxiety-mood-stress-management',
    title: 'Stress management',
    description:
      'Practical tools and strategies to reduce overwhelm, build resilience, and find calm in your daily routine.',
    fullSummary:
      'When worry feels constant, small everyday decisions become exhausting. Evidence-based cognitive and somatic tools help quiet racing thoughts and restore steadiness.',
    image: MELATY_IMAGES.stressCard,
    row: 2,
    sessionLength: '50 minutes · In-person & Online',
    approach: [
      'Cognitive reframing for persistent worry loops',
      'Breath and somatic regulation techniques for daily spikes',
      'Structured weekly check-ins with clear takeaways',
    ],
  },
  {
    slug: 'trauma-recovery',
    title: 'Trauma recovery',
    description:
      'A safe space to work through past experiences, rebuild trust in yourself, and move forward with strength.',
    fullSummary:
      'Healing from overwhelming past events begins with safety and pacing. We prioritize emotional regulation and self-trust before gently revisiting difficult memories.',
    image: MELATY_IMAGES.traumaCard,
    row: 2,
    sessionLength: '50–60 minutes · In-person & Online',
    approach: [
      'Phase-oriented trauma-informed care focused on safety first',
      'Recognizing and soothing nervous-system triggers',
      'Reclaiming agency, boundaries, and self-compassion',
    ],
  },
];

export const MELATY_STEPS: MelatyStep[] = [
  {
    number: '01',
    title: 'Book & quick intake',
    description: 'Choose a time and answer a few brief questions (5 minutes).',
    image: MELATY_IMAGES.heroBg,
  },
  {
    number: '02',
    title: 'First session',
    description: 'Meet your therapist, share goals, and feel out the fit.',
    image: MELATY_IMAGES.ctaBg,
  },
  {
    number: '03',
    title: 'Personalized plan',
    description: 'Agree on next steps, frequency',
    image: MELATY_IMAGES.stressCard,
  },
];

export const MELATY_TESTIMONIALS_ROW_1: MelatyTestimonial[] = [
  {
    id: 'hannah',
    quote:
      '“Coaching helped me see patterns I didn’t notice before. I’ve built stronger habits, feel more grounded, and finally trust myself to handle challenges calmly.”',
    author: 'Hannah Morales',
    location: 'New York',
    avatar: MELATY_IMAGES.avatar1,
  },
  {
    id: 'joana',
    quote:
      '“I used to feel overwhelmed by everything. Now I approach each day with clarity and confidence, knowing I have the tools to manage my emotions better.”',
    author: 'Joana Shelby',
    location: 'New York',
    avatar: MELATY_IMAGES.avatar2,
  },
  {
    id: 'sarah',
    quote:
      '“Opening up wasn’t easy at first, but having a safe space changed everything. I’ve gained perspective, self-compassion, and a renewed sense of purpose.”',
    author: 'Sarah Cukit',
    location: 'New York',
    avatar: MELATY_IMAGES.griefCard,
  },
];

export const MELATY_TESTIMONIALS_ROW_2: MelatyTestimonial[] = [
  {
    id: 'alvaro',
    quote:
      '“Each session helped me reconnect with myself. I’ve become more mindful, more patient, and finally feel like I’m living instead of just getting by.”',
    author: 'Alvaro Surle',
    location: 'New York',
    avatar: MELATY_IMAGES.avatar3,
  },
  {
    id: 'thomas',
    quote:
      '“I’ve let go of so much guilt and pressure. With consistent support, I’ve discovered a calmer version of myself and a more positive outlook on life.”',
    author: 'Thomas Mullet',
    location: 'New York',
    avatar: MELATY_IMAGES.careerCard,
  },
  {
    id: 'julio',
    quote:
      '“Talking through my struggles made me realize I wasn’t alone. I’ve learned to set boundaries, communicate better, and take care of my mental health daily.”',
    author: 'Julio Alvares',
    location: 'New York',
    avatar: MELATY_IMAGES.aboutPortrait,
  },
];

export const MELATY_FAQS: MelatyFaq[] = [
  {
    question: 'How do I know if therapy is right for me?',
    answer:
      'If you’re feeling overwhelmed, stuck, or simply want support in navigating life’s challenges, therapy can help. It provides a safe space to explore your thoughts, emotions, and goals with the guidance of a professional.',
  },
  {
    question: 'What can I expect in my first session?',
    answer:
      'Your first session is all about getting to know you. We’ll talk about what brought you here, your goals, and how we can best support you. There’s no pressure — it’s a comfortable starting point for your journey.',
  },
  {
    question: 'How long does therapy usually last?',
    answer:
      'The length of therapy varies for each person. Some people benefit from a few sessions, while others prefer longer-term support. Together, we’ll find a pace and plan that feels right for you.',
  },
  {
    question: 'Is everything I share confidential?',
    answer:
      'Yes. Your privacy is our priority. Everything you share in therapy is kept confidential, except in very rare situations where safety is a concern — and we’ll always explain these boundaries clearly.',
  },
  {
    question: 'Do you offer online sessions?',
    answer:
      'Yes, we provide both in-person and online therapy sessions. This flexibility allows you to choose the setting where you feel most comfortable and supported.',
  },
];

export const MELATY_CASE_STUDIES = [
  {
    title: 'Restoring calm after chronic workplace burnout',
    category: 'Career Stress · 12 Weeks',
    summary:
      'A senior product lead experiencing daily panic and insomnia rebuilt healthy work boundaries, nervous-system recovery habits, and restful sleep within three months.',
    image: MELATY_IMAGES.careerCard,
  },
  {
    title: 'Navigating bereavement with gentle structure',
    category: 'Grief & Loss · 16 Weeks',
    summary:
      'Structured narrative grief counseling helped a client honor personal loss without isolation, gradually reconnecting with community and creative work.',
    image: MELATY_IMAGES.griefCard,
  },
  {
    title: 'Building emotional safety in trauma recovery',
    category: 'Trauma Recovery · 20 Weeks',
    summary:
      'Phase-based grounding and somatic awareness enabled steady reduction in hypervigilance and renewed confidence in close relationships.',
    image: MELATY_IMAGES.traumaCard,
  },
];

export const MELATY_BLOG_POSTS = [
  {
    title: 'Five gentle ways to recognize nervous-system overwhelm early',
    date: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Before burnout peaks, our body offers quiet signals—shallow breathing, irritability, and decision fatigue. Here is how to notice them kindly.',
    image: MELATY_IMAGES.stressCard,
  },
  {
    title: 'What actually happens in your very first therapy session?',
    date: 'October 2026',
    readTime: '5 min read',
    excerpt:
      'Walking into a first conversation can feel intimidating. We demystify intake questions, pacing, and how you know when a therapist is the right fit.',
    image: MELATY_IMAGES.heroBg,
  },
  {
    title: 'Setting boundaries at work without feeling guilty',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'Healthy boundaries are not walls—they are clear agreements that protect both your focus and your relationships.',
    image: MELATY_IMAGES.careerCard,
  },
];
