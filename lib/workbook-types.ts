export type WorkbookView = 'reference' | 'daily' | 'weekly';

export type LifeFocusArea = 'conflict' | 'personal' | 'business';

export type MicroSkillName =
  | 'Somatic & Tone Catching'
  | 'Observation Without Evaluation'
  | 'Empathy Before Education'
  | 'Early Vulnerable Expression'
  | 'Warm Presence & Genuine Curiosity'
  | 'Observation-Based Appreciation'
  | 'Playful Banter With an Open Exit'
  | 'Grounded Confidence';

export type ReciprocityCue = '' | 'N/A' | 'Green' | 'Yellow' | 'Red';

export interface FocusAreaExample {
  scenario: string;
  reactiveDefault: string;
  unifiedConstructive: string;
}

export interface TacticalMoveItem {
  title: string;
  summary: string;
}

export interface CommonPitfallItem {
  title: string;
  description: string;
}

export interface CoreMicroSkill {
  id: string;
  number: number;
  name: MicroSkillName;
  pillar: 'conflict' | 'connection';
  tagline: string;
  fullHeading: string;
  quickCue: string;
  corePrinciples: string[];
  tacticalMoves: TacticalMoveItem[];
  focusAreaExamples: Record<LifeFocusArea, FocusAreaExample[]>;
  howToApply: string[];
  commonPitfalls: CommonPitfallItem[];
}

export interface PreInteractionResetStep {
  step: string;
  checkFor: string;
  resetAction: string;
}

export interface PreInteractionReset {
  title: string;
  duration: string;
  lead: string;
  steps: PreInteractionResetStep[];
}

export interface RealTimeLoopStep {
  stepNumber: number;
  title: string;
  objective: string;
  action: string;
}

export interface CheatSheetPartAGroup {
  id: string;
  title: string;
  items: Array<{
    principle: string;
    note: string;
  }>;
}

export interface CheatSheetPartBMove {
  move: string;
  howAndWhen: string;
  genericStem: string;
}

export interface SafetyReciprocityCue {
  level: 'Green' | 'Yellow' | 'Red';
  subtitle: string;
  signals: string;
  meaning: string;
  action: string;
}

export interface PracticeTierInfo {
  id: 'tier1' | 'tier2' | 'tier3' | 'tier4';
  tierLabel: string;
  shortName: string;
  environment: string;
  conflictFocus: string;
  personalFocus: string;
  businessFocus: string;
  dailyTitle: string;
  dailyOpportunityLabel: string;
  dailyOpportunityPlaceholder: string;
  dailyReflectionPlaceholder: string;
}

export interface VocabularyGroup {
  category: string;
  note?: string;
  words: string[];
}

export interface FauxFeelingRow {
  fauxFeeling: string;
  trueFeelings: string;
  unmetNeeds: string;
}

export interface FeelingsAndNeedsVocabulary {
  heading: string;
  formula: string;
  feelingsMet: VocabularyGroup[];
  feelingsUnmet: VocabularyGroup[];
  fauxFeelingsIntro: string;
  fauxFeelingsTable: FauxFeelingRow[];
  universalNeedsIntro: string;
  universalNeeds: VocabularyGroup[];
}

export interface QuickReferenceData {
  preInteractionReset: PreInteractionReset;
  realTimeLoop: RealTimeLoopStep[];
  safetyReciprocityCues: SafetyReciprocityCue[];
  practiceTiers: PracticeTierInfo[];
  cheatSheetPartA: CheatSheetPartAGroup[];
  cheatSheetPartB: CheatSheetPartBMove[];
  feelingsAndNeeds: FeelingsAndNeedsVocabulary;
}

export interface DailyTierEntry {
  focusArea: LifeFocusArea | '';
  targetSkills: MicroSkillName[];
  plannedOpportunity: string;
  desiredOutcome: string;
  reflection: string;
  cueRead: ReciprocityCue;
  safetyExitCheck: string;
}

export interface DailyLogHeader {
  date: string;
  hoursSlept: string;
  digestiveComfortScore: number | '';
  legacyDigestiveNotes?: string;
  yesterdayEatingCutoffTime: string;
  yesterdayFoods: string;
  overallEnergy: number | '';
}

export interface DailyWorkloadAnchors {
  startTime: string;
  startTimeMet: boolean;
  lunchStartTime: string;
  lunchStartTimeMet: boolean;
  lunchEndTime: string;
  lunchEndTimeMet: boolean;
  hardStopTime: string;
  hardStopTimeMet: boolean;
  exerciseTime: string;
  exerciseTimeMet: boolean;
  adherenceNotes: string;
}

export interface DailyMorningRoutine {
  phoneUseHours: number | '';
  activeFocusAreas: LifeFocusArea[];
  primarySkills: MicroSkillName[];
  targetInteractions: {
    conflict: string;
    personal: string;
    business: string;
  };
  boundaries: {
    conflictPauseAndVoice: boolean;
    personalOpenExit: boolean;
    businessValueAndFloor: boolean;
    somaticCutoffAndPace: boolean;
    customBoundaryNote: string;
  };
}

export interface DailyEveningDebrief {
  trigger: string;
  thoughts: string;
  emotions: string;
  physicalSensations: string;
  behaviorAndNeeds: string;
  quietWin: string;
  positiveConnectionWin: string;
}

export interface DailyLogData {
  weeklyAccountabilities: string;
  header: DailyLogHeader;
  workload: DailyWorkloadAnchors;
  morningRoutine: DailyMorningRoutine;
  tiers: {
    tier1: DailyTierEntry;
    tier2: DailyTierEntry;
    tier3: DailyTierEntry;
    tier4: DailyTierEntry;
  };
  eveningDebrief: DailyEveningDebrief;
}

export interface WeeklyReviewPlan {
  weekOf: string;
  somaticNutritionTakeaway: string;
  communicationWinsAndFriction: string;
  prioritySkillsNextWeek: MicroSkillName[];
  coreAccountabilities: string;
}

export type AnalyticsDateRange = '7d' | '14d' | '30d' | 'all';

export const ALL_MICRO_SKILL_NAMES: MicroSkillName[] = [
  'Somatic & Tone Catching',
  'Observation Without Evaluation',
  'Empathy Before Education',
  'Early Vulnerable Expression',
  'Warm Presence & Genuine Curiosity',
  'Observation-Based Appreciation',
  'Playful Banter With an Open Exit',
  'Grounded Confidence',
];

export const VALID_SKILLS: ReadonlySet<string> = new Set(ALL_MICRO_SKILL_NAMES);

export const VALID_FOCUS_AREAS: ReadonlySet<string> = new Set<LifeFocusArea>([
  'conflict',
  'personal',
  'business',
]);

export const LIFE_FOCUS_AREA_LABELS: Record<LifeFocusArea, string> = {
  conflict: 'Conflict Resolution',
  personal: 'Personal & Social Connections',
  business: 'Client & Business Relationships',
};

export const LIFE_FOCUS_AREA_SHORT_LABELS: Record<LifeFocusArea, string> = {
  conflict: 'Conflict',
  personal: 'Personal & Social',
  business: 'Client & Business',
};

export function coerceSkill(value: unknown): MicroSkillName | '' {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (VALID_SKILLS.has(trimmed)) {
    return trimmed as MicroSkillName;
  }
  const normalized = trimmed.toLowerCase();
  if (
    normalized === 'grounded confidence (no shame spirals)' ||
    normalized.startsWith('skill 8:')
  ) {
    return 'Grounded Confidence';
  }
  if (normalized === 'somatic & tone catching (the circuit breaker)') {
    return 'Somatic & Tone Catching';
  }
  if (
    normalized === 'early, vulnerable expression (requests over demands)' ||
    normalized === 'early, vulnerable expression'
  ) {
    return 'Early Vulnerable Expression';
  }
  return '';
}

export function coerceSkillList(value: unknown): MicroSkillName[] {
  if (Array.isArray(value)) {
    const seen = new Set<MicroSkillName>();
    for (const item of value) {
      const coerced = coerceSkill(item);
      if (coerced) seen.add(coerced);
    }
    return Array.from(seen);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];
    const single = coerceSkill(trimmed);
    if (single) return [single];
    const parts = trimmed.split(/[,;]+/);
    const seen = new Set<MicroSkillName>();
    for (const part of parts) {
      const coerced = coerceSkill(part);
      if (coerced) seen.add(coerced);
    }
    return Array.from(seen);
  }
  return [];
}

export function coerceFocusArea(value: unknown): LifeFocusArea | '' {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().toLowerCase();
  if (VALID_FOCUS_AREAS.has(trimmed)) {
    return trimmed as LifeFocusArea;
  }
  if (trimmed.includes('conflict')) return 'conflict';
  if (trimmed.includes('personal') || trimmed.includes('social')) return 'personal';
  if (trimmed.includes('business') || trimmed.includes('client')) return 'business';
  return '';
}

export function coerceFocusAreaList(value: unknown): LifeFocusArea[] {
  if (Array.isArray(value)) {
    const seen = new Set<LifeFocusArea>();
    for (const item of value) {
      const coerced = coerceFocusArea(item);
      if (coerced) seen.add(coerced);
    }
    return Array.from(seen);
  }
  if (typeof value === 'string') {
    const parts = value.split(/[,;|]+/);
    const seen = new Set<LifeFocusArea>();
    for (const part of parts) {
      const coerced = coerceFocusArea(part);
      if (coerced) seen.add(coerced);
    }
    return Array.from(seen);
  }
  return [];
}

export function coerceScore1To10(value: unknown): number | '' {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return '';
    const rounded = Math.round(value);
    return rounded >= 1 && rounded <= 10 ? rounded : '';
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return '';
    const match = trimmed.match(/^(\d{1,2})(?:\s*\/\s*10)?$/);
    if (!match) return '';
    const num = Number.parseInt(match[1], 10);
    return num >= 1 && num <= 10 ? num : '';
  }
  return '';
}

export function coercePhoneUseHours(value: unknown): number | '' {
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || value < 0 || value > 24) return '';
    return Math.round(value * 100) / 100;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return '';
    const match = trimmed.match(/^(\d+(?:\.\d+)?)(?:\s*(?:hrs?|hours?))?$/i);
    if (!match) return '';
    const parsed = Number.parseFloat(match[1]);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 24) return '';
    return Math.round(parsed * 100) / 100;
  }
  return '';
}

export function coerceReciprocityCue(value: unknown): ReciprocityCue {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (trimmed === 'N/A' || /^N\/A$/i.test(trimmed)) return 'N/A';
  if (trimmed === 'Green' || /^Green\b/i.test(trimmed)) return 'Green';
  if (trimmed === 'Yellow' || /^Yellow\b/i.test(trimmed)) return 'Yellow';
  if (trimmed === 'Red' || /^Red\b/i.test(trimmed)) return 'Red';
  return '';
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getWeekStartIsoDate(): string {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const diffToSunday = now.getDate() - dayOfWeek;
  const sunday = new Date(now.getFullYear(), now.getMonth(), diffToSunday);
  const year = sunday.getFullYear();
  const month = String(sunday.getMonth() + 1).padStart(2, '0');
  const day = String(sunday.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createDefaultDailyTier(): DailyTierEntry {
  return {
    focusArea: '',
    targetSkills: [],
    plannedOpportunity: '',
    desiredOutcome: '',
    reflection: '',
    cueRead: '',
    safetyExitCheck: '',
  };
}

export function createDefaultDailyLog(dateStr = ''): DailyLogData {
  return {
    weeklyAccountabilities: '',
    header: {
      date: dateStr,
      hoursSlept: '',
      digestiveComfortScore: '',
      yesterdayEatingCutoffTime: '',
      yesterdayFoods: '',
      overallEnergy: '',
    },
    workload: {
      startTime: '',
      startTimeMet: false,
      lunchStartTime: '',
      lunchStartTimeMet: false,
      lunchEndTime: '',
      lunchEndTimeMet: false,
      hardStopTime: '',
      hardStopTimeMet: false,
      exerciseTime: '',
      exerciseTimeMet: false,
      adherenceNotes: '',
    },
    morningRoutine: {
      phoneUseHours: '',
      activeFocusAreas: [],
      primarySkills: [],
      targetInteractions: {
        conflict: '',
        personal: '',
        business: '',
      },
      boundaries: {
        conflictPauseAndVoice: false,
        personalOpenExit: false,
        businessValueAndFloor: false,
        somaticCutoffAndPace: false,
        customBoundaryNote: '',
      },
    },
    tiers: {
      tier1: createDefaultDailyTier(),
      tier2: createDefaultDailyTier(),
      tier3: createDefaultDailyTier(),
      tier4: createDefaultDailyTier(),
    },
    eveningDebrief: {
      trigger: '',
      thoughts: '',
      emotions: '',
      physicalSensations: '',
      behaviorAndNeeds: '',
      quietWin: '',
      positiveConnectionWin: '',
    },
  };
}

export function normalizeDailyLog(raw: unknown): DailyLogData {
  const base = createDefaultDailyLog('');
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  const rawHeader =
    obj.header && typeof obj.header === 'object'
      ? (obj.header as Record<string, unknown>)
      : null;

  const rawDigestiveLegacy =
    typeof obj.digestiveComfort === 'string' ? obj.digestiveComfort.trim() : '';
  const coercedScoreFromHeader = rawHeader
    ? coerceScore1To10(rawHeader.digestiveComfortScore)
    : coerceScore1To10(rawDigestiveLegacy);

  const legacyDigestiveNotes =
    rawHeader && typeof rawHeader.legacyDigestiveNotes === 'string'
      ? rawHeader.legacyDigestiveNotes
      : !rawHeader && rawDigestiveLegacy && coercedScoreFromHeader === ''
        ? rawDigestiveLegacy
        : undefined;

  const header: DailyLogHeader = {
    date:
      rawHeader && typeof rawHeader.date === 'string'
        ? rawHeader.date
        : typeof obj.date === 'string'
          ? obj.date
          : '',
    hoursSlept:
      rawHeader && typeof rawHeader.hoursSlept === 'string'
        ? rawHeader.hoursSlept
        : typeof obj.hoursSlept === 'string'
          ? obj.hoursSlept
          : '',
    digestiveComfortScore: coercedScoreFromHeader,
    ...(legacyDigestiveNotes ? { legacyDigestiveNotes } : {}),
    yesterdayEatingCutoffTime:
      rawHeader && typeof rawHeader.yesterdayEatingCutoffTime === 'string'
        ? rawHeader.yesterdayEatingCutoffTime
        : '',
    yesterdayFoods:
      rawHeader && typeof rawHeader.yesterdayFoods === 'string'
        ? rawHeader.yesterdayFoods
        : '',
    overallEnergy: rawHeader
      ? coerceScore1To10(rawHeader.overallEnergy)
      : coerceScore1To10(obj.overallEnergy),
  };

  const rawWorkload =
    obj.workload && typeof obj.workload === 'object'
      ? (obj.workload as Record<string, unknown>)
      : null;

  const workload: DailyWorkloadAnchors = {
    startTime:
      rawWorkload && typeof rawWorkload.startTime === 'string'
        ? rawWorkload.startTime
        : typeof obj.startTime === 'string'
          ? obj.startTime
          : '',
    startTimeMet: rawWorkload ? Boolean(rawWorkload.startTimeMet) : false,
    lunchStartTime:
      rawWorkload && typeof rawWorkload.lunchStartTime === 'string'
        ? rawWorkload.lunchStartTime
        : typeof obj.lunchStartTime === 'string'
          ? obj.lunchStartTime
          : '',
    lunchStartTimeMet: rawWorkload ? Boolean(rawWorkload.lunchStartTimeMet) : false,
    lunchEndTime:
      rawWorkload && typeof rawWorkload.lunchEndTime === 'string'
        ? rawWorkload.lunchEndTime
        : typeof obj.lunchEndTime === 'string'
          ? obj.lunchEndTime
          : '',
    lunchEndTimeMet: rawWorkload ? Boolean(rawWorkload.lunchEndTimeMet) : false,
    hardStopTime:
      rawWorkload && typeof rawWorkload.hardStopTime === 'string'
        ? rawWorkload.hardStopTime
        : typeof obj.hardStopTime === 'string'
          ? obj.hardStopTime
          : '',
    hardStopTimeMet: rawWorkload ? Boolean(rawWorkload.hardStopTimeMet) : false,
    exerciseTime:
      rawWorkload && typeof rawWorkload.exerciseTime === 'string'
        ? rawWorkload.exerciseTime
        : typeof obj.exerciseTime === 'string'
          ? obj.exerciseTime
          : '',
    exerciseTimeMet: rawWorkload ? Boolean(rawWorkload.exerciseTimeMet) : false,
    adherenceNotes:
      rawWorkload && typeof rawWorkload.adherenceNotes === 'string'
        ? rawWorkload.adherenceNotes
        : '',
  };

  const rawMorning =
    obj.morningRoutine && typeof obj.morningRoutine === 'object'
      ? (obj.morningRoutine as Record<string, unknown>)
      : null;

  const rawBoundaries =
    rawMorning && rawMorning.boundaries && typeof rawMorning.boundaries === 'object'
      ? (rawMorning.boundaries as Record<string, unknown>)
      : obj.boundaries && typeof obj.boundaries === 'object'
        ? (obj.boundaries as Record<string, unknown>)
        : null;

  const rawTargetInteractions =
    rawMorning &&
    rawMorning.targetInteractions &&
    typeof rawMorning.targetInteractions === 'object'
      ? (rawMorning.targetInteractions as Record<string, unknown>)
      : null;

  const legacyTargetInteraction =
    typeof obj.specificTargetInteraction === 'string' ? obj.specificTargetInteraction : '';

  const morningRoutine: DailyMorningRoutine = {
    phoneUseHours: rawMorning
      ? coercePhoneUseHours(rawMorning.phoneUseHours)
      : coercePhoneUseHours(obj.phoneUseHours),
    activeFocusAreas: rawMorning
      ? coerceFocusAreaList(rawMorning.activeFocusAreas)
      : [],
    primarySkills: rawMorning
      ? coerceSkillList(rawMorning.primarySkills)
      : coerceSkillList(obj.primaryMicroSkillFocus),
    targetInteractions: {
      conflict:
        rawTargetInteractions && typeof rawTargetInteractions.conflict === 'string'
          ? rawTargetInteractions.conflict
          : '',
      personal:
        rawTargetInteractions && typeof rawTargetInteractions.personal === 'string'
          ? rawTargetInteractions.personal
          : legacyTargetInteraction,
      business:
        rawTargetInteractions && typeof rawTargetInteractions.business === 'string'
          ? rawTargetInteractions.business
          : '',
    },
    boundaries: {
      conflictPauseAndVoice: rawBoundaries
        ? Boolean(
            rawBoundaries.conflictPauseAndVoice ?? rawBoundaries.digitalTexting
          )
        : false,
      personalOpenExit: rawBoundaries
        ? Boolean(
            rawBoundaries.personalOpenExit ?? rawBoundaries.openExitZeroObligation
          )
        : false,
      businessValueAndFloor: rawBoundaries
        ? Boolean(rawBoundaries.businessValueAndFloor)
        : false,
      somaticCutoffAndPace: rawBoundaries
        ? Boolean(
            rawBoundaries.somaticCutoffAndPace ?? rawBoundaries.pacingBandwidth
          )
        : false,
      customBoundaryNote: rawBoundaries
        ? typeof rawBoundaries.customBoundaryNote === 'string'
          ? rawBoundaries.customBoundaryNote
          : typeof rawBoundaries.relationalSpaceNote === 'string'
            ? rawBoundaries.relationalSpaceNote
            : ''
        : '',
    },
  };

  const rawTiers =
    obj.tiers && typeof obj.tiers === 'object'
      ? (obj.tiers as Record<string, unknown>)
      : {};

  const normalizeTier = (rawTier: unknown): DailyTierEntry => {
    if (!rawTier || typeof rawTier !== 'object') return createDefaultDailyTier();
    const t = rawTier as Record<string, unknown>;
    return {
      focusArea: coerceFocusArea(t.focusArea),
      targetSkills: coerceSkillList(t.targetSkills ?? t.targetMicroSkill),
      plannedOpportunity:
        typeof t.plannedOpportunity === 'string' ? t.plannedOpportunity : '',
      desiredOutcome: typeof t.desiredOutcome === 'string' ? t.desiredOutcome : '',
      reflection:
        typeof t.reflection === 'string'
          ? t.reflection
          : typeof t.postReflection === 'string'
            ? t.postReflection
            : '',
      cueRead: coerceReciprocityCue(t.cueRead),
      safetyExitCheck: typeof t.safetyExitCheck === 'string' ? t.safetyExitCheck : '',
    };
  };

  const rawDebrief =
    obj.eveningDebrief && typeof obj.eveningDebrief === 'object'
      ? (obj.eveningDebrief as Record<string, unknown>)
      : {};

  const eveningDebrief: DailyEveningDebrief = {
    trigger: typeof rawDebrief.trigger === 'string' ? rawDebrief.trigger : '',
    thoughts: typeof rawDebrief.thoughts === 'string' ? rawDebrief.thoughts : '',
    emotions: typeof rawDebrief.emotions === 'string' ? rawDebrief.emotions : '',
    physicalSensations:
      typeof rawDebrief.physicalSensations === 'string'
        ? rawDebrief.physicalSensations
        : '',
    behaviorAndNeeds:
      typeof rawDebrief.behaviorAndNeeds === 'string'
        ? rawDebrief.behaviorAndNeeds
        : typeof rawDebrief.behaviorAndAlternative === 'string'
          ? rawDebrief.behaviorAndAlternative
          : '',
    quietWin: typeof rawDebrief.quietWin === 'string' ? rawDebrief.quietWin : '',
    positiveConnectionWin:
      typeof rawDebrief.positiveConnectionWin === 'string'
        ? rawDebrief.positiveConnectionWin
        : '',
  };

  return {
    weeklyAccountabilities:
      typeof obj.weeklyAccountabilities === 'string' ? obj.weeklyAccountabilities : '',
    header,
    workload,
    morningRoutine,
    tiers: {
      tier1: normalizeTier(rawTiers.tier1),
      tier2: normalizeTier(rawTiers.tier2),
      tier3: normalizeTier(rawTiers.tier3),
      tier4: normalizeTier(rawTiers.tier4),
    },
    eveningDebrief,
  };
}

export function createDefaultWeeklyReviewPlan(weekOfStr = ''): WeeklyReviewPlan {
  return {
    weekOf: weekOfStr,
    somaticNutritionTakeaway: '',
    communicationWinsAndFriction: '',
    prioritySkillsNextWeek: [],
    coreAccountabilities: '',
  };
}

export function normalizeWeeklyReviewPlan(raw: unknown): WeeklyReviewPlan {
  const base = createDefaultWeeklyReviewPlan('');
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;
  return {
    weekOf: typeof obj.weekOf === 'string' ? obj.weekOf : '',
    somaticNutritionTakeaway:
      typeof obj.somaticNutritionTakeaway === 'string'
        ? obj.somaticNutritionTakeaway
        : '',
    communicationWinsAndFriction:
      typeof obj.communicationWinsAndFriction === 'string'
        ? obj.communicationWinsAndFriction
        : '',
    prioritySkillsNextWeek: coerceSkillList(obj.prioritySkillsNextWeek),
    coreAccountabilities:
      typeof obj.coreAccountabilities === 'string' ? obj.coreAccountabilities : '',
  };
}
