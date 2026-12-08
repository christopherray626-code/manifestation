export type Category = 'car' | 'money' | 'love' | 'home' | 'health' | 'career' | 'other';

export type Voice =
  | 'serene-female'
  | 'silk-female'
  | 'calm-female'
  | 'soft-female'
  | 'warm-female'
  | 'velvet-female'
  | 'deep-male'
  | 'narrator-male'
  | 'gentle-male'
  | 'steady-male'
  | 'my-voice';

export type Affirmation = {
  id: string;
  text: string;
  /** Written by the user rather than by the app. */
  mine: boolean;
  favorite: boolean;
  createdAt: number;
  /** File name of the user's own recording, if they've recorded it. */
  recording?: string;
};

export type TapeMode = 'spoken' | 'subliminal';
export type BackgroundSound = 'pad' | 'bowls' | 'hum' | 'space' | 'chimes' | 'ocean' | 'rain' | 'birds' | 'brown' | 'none';

export type Frequency =
  | 'hz-396'
  | 'hz-432'
  | 'hz-528'
  | 'hz-639'
  | 'hz-741'
  | 'hz-963'
  | 'beat-delta'
  | 'beat-theta'
  | 'beat-alpha';

export type PlayerPrefs = {
  mode: TapeMode;
  sound: BackgroundSound;
  /** A steady tone or binaural beat under everything. Missing in older saves, which means none. */
  frequency?: Frequency | 'none';
  frequencyVolume?: number;
  /** Timer extras: seconds of fade at the end, a sound when it ends, and a buzz on phones. */
  fadeSec?: number;
  endSound?: 'none' | 'bowls' | 'chimes';
  timerVibrate?: boolean;
  /** How fast the voice reads, 1 to 2. Missing in older saves, which means normal speed. */
  speed?: number;
  /** Spoken tapes: how many voices read at once (1 to 3). Missing means 1. */
  layers?: number;
  /** How many times each affirmation plays before the next (1 to 3). Missing means 3. */
  repeat?: number;
  /** Subliminals: how many copies of the tape overlap (3 to 20). Missing means 3. */
  subLayers?: number;
  /** The voice last picked (never 'my-voice'): ready-made tracks and mixes play in it, and new manifestations
   * start in it. Missing means the default voice. */
  voice?: Voice;
  /** 0-1 levels. */
  voiceVolume: number;
  soundVolume: number;
  /** Minutes until the tape fades out; 0 means play until stopped. */
  timer: number;
  favoritesOnly: boolean;
};

/**
 * How "today's affirmation" is picked for a goal.
 * every: how many days each affirmation stays before switching (0 = never switch).
 * pinnedId: the affirmation to start from (or keep, when every is 0).
 * anchor: the moment the current schedule started, so "for a month" counts from then.
 */
export type Rotation = {
  every: number;
  order: 'inOrder' | 'shuffle';
  favoritesOnly: boolean;
  pinnedId?: string;
  anchor: number;
};

export type Goal = {
  id: string;
  title: string;
  category: Category;
  details: string;
  feeling: string;
  voice: Voice;
  createdAt: number;
  affirmations: Affirmation[];
  rotation: Rotation;
};

/** A daily notification at a set time that opens today's affirmation or the tape. */
export type Reminder = {
  id: string;
  hour: number;
  minute: number;
  opens: 'affirmation' | 'tape';
  enabled: boolean;
};

export type Settings = {
  themeId: string;
  name: string;
  onboarded: boolean;
  defaultRotation: Pick<Rotation, 'every' | 'order' | 'favoritesOnly'>;
  player: PlayerPrefs;
  reminders: Reminder[];
  /** Local day numbers that counted for the streak (daily goal reached or a journal entry). */
  listenDays?: number[];
  /** How long you've listened today, for the daily goal. */
  listenToday?: { day: number; seconds: number };
  /** Minutes of listening that complete a day. Missing means 3. */
  dailyGoalMin?: number;
  /** The last streak milestone shown, so each is celebrated once. */
  celebrated?: number;
  /** What they picked in onboarding (track ids), for "Picked for you". */
  intentions?: string[];
  /** Small vibrations on taps and milestones. Missing means on. */
  haptics?: boolean;
  /** How many times the app has been opened, for affirmations that change on every open. */
  opens?: number;
  /** What the Listen tab last played, for "Continue listening" on Home. */
  lastPlayed?: { kind: 'goal' | 'track' | 'mix'; id: string };
  /** The font affirmations are shown in (a loaded font's name). Missing means the theme's own. */
  quoteFont?: string;
  /** Phones: keep playing alongside other apps (YouTube, games) instead of pausing. Missing means on. */
  mixWithOthers?: boolean;
  /** Shows the developer tools in Settings. */
  devMode?: boolean;
  /** Developer mode: your own wording for ready-made tracks, by track id. Used in place of the built-in lines. */
  trackEdits?: Record<string, TrackEdit>;
};

/** A ready-made track rewritten in developer mode. */
export type TrackEdit = { title?: string; lines: string[] };

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** A journal entry: a script (the day written as if it's already here) or a sign that it's arriving. */
export type JournalEntry = {
  id: string;
  kind: 'script' | 'sign';
  text: string;
  createdAt: number;
};

/** A saved mix: a name and its parts in order (see src/lib/mix.ts for the parts format). */
export type SavedMix = {
  id: string;
  name: string;
  parts: string;
  createdAt: number;
};

/** A photo on the vision board, optionally tied to one of their manifestations. */
export type BoardPhoto = {
  id: string;
  /** The saved photo's name (see src/lib/photos.ts). */
  file: string;
  caption: string;
  goalId?: string;
  createdAt: number;
};

/** The voice new manifestations and ready-made tracks start in (Brittney). */
export const DEFAULT_VOICE: Voice = 'serene-female';

export function makeAffirmation(text: string, mine: boolean): Affirmation {
  return { id: newId(), text, mine, favorite: false, createdAt: Date.now() };
}
