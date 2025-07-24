export interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  education: string;
  profession: string;
  religiosity: string;
  hijab?: boolean;
  prayer: string;
  image: string;
  bio: string;
  verified: boolean;
  lastActive: string;
}

export interface Language {
  code: 'en' | 'ur' | 'ar';
  name: string;
  flag: string;
}

export interface Translation {
  [key: string]: {
    en: string;
    ur: string;
    ar: string;
  };
}

export interface IslamicContent {
  id: string;
  type: 'verse' | 'hadith';
  arabic: string;
  translation: {
    en: string;
    ur: string;
    ar: string;
  };
  reference: string;
}

export interface SuccessStory {
  id: string;
  coupleNames: string;
  story: string;
  image: string;
  date: string;
}