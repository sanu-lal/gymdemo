import { Dumbbell, HeartPulse, Trophy, Salad, Users, Clock, Flame, Activity } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Membership', href: '#membership' },
  { name: 'Contact', href: '#contact' },
];

export const FEATURES = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    description: 'Access to state-of-the-art training gear and machines tailored for all fitness levels.',
  },
  {
    icon: Users,
    title: 'Expert Coaches',
    description: 'Learn from certified professionals dedicated to helping you achieve your personal best.',
  },
  {
    icon: Salad,
    title: 'Nutrition Plans',
    description: 'Customized dietary guidance to fuel your workouts and maximize your results.',
  },
  {
    icon: HeartPulse,
    title: 'Cardio Zone',
    description: 'Expansive area dedicated to cardiovascular health with top-tier treadmills and bikes.',
  },
];

export const TRAINERS = [
  {
    name: 'Marcus Vance',
    specialty: 'Head Strength Coach',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop',
    socials: ['instagram', 'twitter'],
  },
  {
    name: 'Sarah Chen',
    specialty: 'Yoga & Flexibility',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop',
    socials: ['instagram'],
  },
  {
    name: 'David Reynolds',
    specialty: 'HIIT & Conditioning',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1000&auto=format&fit=crop',
    socials: ['twitter', 'youtube'],
  },
];

export const PRICING = [
  {
    name: 'Basic',
    price: '29',
    period: 'mo',
    features: ['Access to gym equipment', 'Locker room access', 'Free WiFi', '1 Group class per month'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '59',
    period: 'mo',
    features: ['Unlimited gym access', 'All group classes', '1 PT session per month', 'Nutrition consultation', 'Sauna access'],
    popular: true,
  },
  {
    name: 'Elite',
    price: '99',
    period: 'mo',
    features: ['24/7 VIP access', 'Unlimited PT sessions', 'Custom diet plan', 'Free massage monthly', 'Bring a guest'],
    popular: false,
  },
];

export const FAQ = [
  {
    question: 'What are your opening hours?',
    answer: 'We are open 24/7 for Pro and Elite members. Basic members have access from 5:00 AM to 11:00 PM daily.',
  },
  {
    question: 'Do you offer personal training?',
    answer: 'Yes, we have certified personal trainers available. Pro and Elite plans include sessions, or they can be purchased separately.',
  },
  {
    question: 'Is there a contract or joining fee?',
    answer: 'No long-term contracts. All memberships are month-to-month. There is a small one-time initiation fee of $20.',
  },
  {
    question: 'Can I freeze my membership?',
    answer: 'Yes, memberships can be frozen for up to 3 months per year for medical reasons or extended travel.',
  },
];

export const GALLERY = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1000&auto=format&fit=crop',
];
