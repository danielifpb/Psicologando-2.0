export type Emotion = 'Tranquilo' | 'Feliz' | 'Ansioso' | 'Triste' | 'Irritado';

export type DiaryEntry = {
  id: string;
  title: string;
  date: string;
  emotion: Emotion;
  reflection: string;
  music?: string;
  photoUri?: string;
  videoUri?: string;
};

export type MedicationAlarm = {
  id: string;
  medication: string;
  time: string;
  enabled: boolean;
};

export type SupportMaterial = {
  id: string;
  title: string;
  kind: 'article' | 'podcast' | 'image';
  source: string;
  url: string;
};

export type Professional = {
  id: string;
  name: string;
  specialties: string[];
  city: string;
  state: string;
  registration?: string;
  profileUrl?: string;
};
