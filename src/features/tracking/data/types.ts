export interface DailyLog {
  id: string;
  date: Date;
  symptoms: string[];
  mood: string;
  temperature?: string;
  discharge?: string;
  libido: number;
  sleep: number;
}

export interface CycleData {
  id: string;
  startDate: Date;
  endDate?: Date;
  length: number;
  phase: CyclePhase;
}

export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';

export interface Mood {
  id: string;
  label: string;
  icon: string;
}

export interface Symptom {
  id: string;
  label: string;
  icon: string;
}
