
export type TrainingArea =
  | "BOLZWERK"
  | "HEIMVORTEIL";

export type Exercise = {
  id: string;
  name: string;
  area: TrainingArea;
  description: string;
  instructions: string;
  sets?: number;
  repetitions?: number;
  durationMinutes?: number;
  isPhysioApproved: boolean;
  isActive: boolean;
  notes?: string;
  createdAt: string;
};

export type TrainingEntry = {
  id: string;
  exerciseId: string;
  exerciseName: string;
  date: string;
  sets?: number;
  repetitions?: number;
  weightKg?: number;
  durationMinutes?: number;
  notes?: string;
  symptoms?: string;
};

export type WorkMeasure = {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
};

export type WorkSession = {
  id: string;
  startedAt: string;
  endedAt?: string;
  breakMinutes: number;
  notes?: string;
};

export type ReminderSettings = {
  enabled: boolean;
  intervalMinutes: number;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  selectedMeasureIds: string[];
};

export type AppSettings = {
  jokesEnabled: boolean;
  darkMode: boolean;
  reminders: ReminderSettings;
};

