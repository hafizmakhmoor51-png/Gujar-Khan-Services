export const CATEGORIES = [
  { id: 'mistri', en: 'Mistri', ur: 'مستری' },
  { id: 'electrician', en: 'Electrician', ur: 'الیکٹریشن' },
  { id: 'plumber', en: 'Plumber', ur: 'پلمبر' },
  { id: 'painter', en: 'Painter', ur: 'پینٹر' },
  { id: 'quran-teacher', en: 'Quran Teacher', ur: 'قرآن ٹیچر' },
  { id: 'tutor', en: 'Tutor', ur: 'ٹیوٹر' },
];

export const AREAS = [
  { id: 'gujar-khan-city', en: 'Gujar Khan City', ur: 'گوجر خان شہر' },
  { id: 'daultala', en: 'Daultala', ur: 'دولتالا' },
  { id: 'jatli', en: 'Jatli', ur: 'جتلی' },
  { id: 'bewal', en: 'Bewal', ur: 'بیول' },
  { id: 'villages', en: 'Villages', ur: 'دیہات' },
];

export interface ServiceProvider {
  id: string;
  name: string;
  category: string;
  phone: string;
  area: string;
  experience: string;
  description: string;
  isFeatured: boolean;
  createdAt: number;
}
