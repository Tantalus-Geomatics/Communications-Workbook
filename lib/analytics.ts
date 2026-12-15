import {
  ALL_MICRO_SKILL_NAMES,
  getTodayIsoDate,
  type AnalyticsDateRange,
  type DailyLogData,
  type LifeFocusArea,
  type MicroSkillName,
} from './workbook-types';

export interface DailyTrendPoint {
  date: string;
  hoursSlept: number | null;
  digestiveComfortScore: number | null;
  overallEnergy: number | null;
  phoneUseHours: number | null;
  yesterdayEatingCutoffTime: string;
  eatingCutoffMinutes: number | null;
  yesterdayFoods: string;
  legacyDigestiveNotes: string;
  scheduleMetCount: number;
  scheduleTrackedCount: number;
}

export interface WeeklyPhoneUseStat {
  weekStart: string;
  weekEnd: string;
  avgPhoneUseHours: number;
  loggedDays: number;
}

export interface CutoffBucketStats {
  count: number;
  avgGI: number | null;
  avgEnergy: number | null;
  avgSleep: number | null;
}

export interface SkillUsageStat {
  skill: MicroSkillName;
  count: number;
  morningCount: number;
  tierCount: number;
}

export interface AnalyticsSummary {
  totalLogs: number;
  dateStart: string;
  dateEnd: string;
  avgSleepHours: number | null;
  avgDigestiveComfort: number | null;
  avgEnergy: number | null;
  avgPhoneUseHours: number | null;
  phoneUseLoggedDays: number;
  weeklyPhoneUse: WeeklyPhoneUseStat[];
  scheduleAdherenceRate: number | null;
  scheduleMetTotal: number;
  scheduleTrackedTotal: number;
  totalTierReps: number;
  trendPoints: DailyTrendPoint[];
  cutoffComparison: {
    earlyOrOnTime: CutoffBucketStats; // <= 20:00
    late: CutoffBucketStats; // > 20:00
    insightText: string;
  };
  skillUsage: SkillUsageStat[];
  topSkills: SkillUsageStat[];
  leastPracticedSkills: SkillUsageStat[];
  focusAreaDistribution: Record<LifeFocusArea, number>;
  cueBreakdown: {
    Green: number;
    Yellow: number;
    Red: number;
    NA: number;
  };
  digest: {
    quietWins: Array<{ date: string; text: string }>;
    connectionWins: Array<{ date: string; text: string }>;
    triggers: Array<{
      date: string;
      trigger: string;
      thoughts: string;
      emotions: string;
      physicalSensations: string;
    }>;
  };
}

export function parseNumericHours(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const parsed = Number.parseFloat(match[1]);
  if (!Number.isFinite(parsed) || parsed < 0 || parsed > 24) return null;
  return parsed;
}

export function parseTimeToMinutes(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (!match) return null;
  let hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function computeAverage(nums: number[]): number | null {
  if (nums.length === 0) return null;
  const sum = nums.reduce((acc, n) => acc + n, 0);
  return roundOneDecimal(sum / nums.length);
}

function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10) - 1;
  const day = Number.parseInt(match[3], 10);
  const dt = new Date(Date.UTC(year, month, day + deltaDays));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMondayIsoDate(isoDate: string): string | null {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10) - 1;
  const day = Number.parseInt(match[3], 10);
  const dt = new Date(Date.UTC(year, month, day));
  const dayOfWeek = dt.getUTCDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  return shiftIsoDate(isoDate, diffToMonday);
}

export function sortDailyLogsChronologically(logs: DailyLogData[]): DailyLogData[] {
  return [...logs].sort((a, b) => a.header.date.localeCompare(b.header.date));
}

export function mergeAndDeduplicateDailyLogs(
  existing: DailyLogData[],
  incoming: DailyLogData[]
): DailyLogData[] {
  const byDate = new Map<string, DailyLogData>();
  for (const log of existing) {
    const key = log.header.date.trim() || `undated-${byDate.size}`;
    byDate.set(key, log);
  }
  for (const log of incoming) {
    const key = log.header.date.trim() || `undated-${byDate.size}`;
    byDate.set(key, log);
  }
  return sortDailyLogsChronologically(Array.from(byDate.values()));
}

export function filterLogsByDateRange(
  logs: DailyLogData[],
  range: AnalyticsDateRange,
  anchorDateOverride?: string
): DailyLogData[] {
  const sorted = sortDailyLogsChronologically(logs);
  if (range === 'all' || sorted.length === 0) {
    return sorted;
  }

  const datedLogs = sorted.filter((l) => /^\d{4}-\d{2}-\d{2}$/.test(l.header.date));
  if (datedLogs.length === 0) {
    return sorted;
  }

  const latestLogDate = datedLogs[datedLogs.length - 1].header.date;
  const anchor = anchorDateOverride || latestLogDate || getTodayIsoDate();
  const daysBack = range === '7d' ? 6 : range === '14d' ? 13 : 29;
  const cutoffIso = shiftIsoDate(anchor, -daysBack);

  return sorted.filter((log) => {
    const d = log.header.date.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
    return d >= cutoffIso && d <= anchor;
  });
}

export function computeTrailing7DayPhoneUse(
  historyLogs: DailyLogData[],
  currentDailyLog: DailyLogData
): { avgPhoneUseHours: number | null; loggedDays: number } {
  const currentDate = currentDailyLog.header.date.trim();
  const validCurrentDate = /^\d{4}-\d{2}-\d{2}$/.test(currentDate)
    ? currentDate
    : undefined;

  const merged = mergeAndDeduplicateDailyLogs(historyLogs, [currentDailyLog]);
  const windowLogs = filterLogsByDateRange(merged, '7d', validCurrentDate);

  const phoneVals: number[] = [];
  for (const log of windowLogs) {
    const val = log.morningRoutine.phoneUseHours;
    if (typeof val === 'number' && Number.isFinite(val)) {
      phoneVals.push(val);
    }
  }

  return {
    avgPhoneUseHours: computeAverage(phoneVals),
    loggedDays: phoneVals.length,
  };
}

export function computeAnalyticsSummary(logs: DailyLogData[]): AnalyticsSummary {
  const sorted = sortDailyLogsChronologically(logs);

  const sleepVals: number[] = [];
  const giVals: number[] = [];
  const energyVals: number[] = [];
  const phoneVals: number[] = [];
  const phoneByWeek = new Map<string, number[]>();

  let scheduleMetTotal = 0;
  let scheduleTrackedTotal = 0;
  let totalTierReps = 0;

  const earlyGI: number[] = [];
  const earlyEnergy: number[] = [];
  const earlySleep: number[] = [];
  let earlyCount = 0;

  const lateGI: number[] = [];
  const lateEnergy: number[] = [];
  const lateSleep: number[] = [];
  let lateCount = 0;

  const morningSkillCounts = new Map<MicroSkillName, number>();
  const tierSkillCounts = new Map<MicroSkillName, number>();
  for (const skill of ALL_MICRO_SKILL_NAMES) {
    morningSkillCounts.set(skill, 0);
    tierSkillCounts.set(skill, 0);
  }

  const focusAreaDistribution: Record<LifeFocusArea, number> = {
    conflict: 0,
    personal: 0,
    business: 0,
  };

  const cueBreakdown = {
    Green: 0,
    Yellow: 0,
    Red: 0,
    NA: 0,
  };

  const quietWins: Array<{ date: string; text: string }> = [];
  const connectionWins: Array<{ date: string; text: string }> = [];
  const triggers: Array<{
    date: string;
    trigger: string;
    thoughts: string;
    emotions: string;
    physicalSensations: string;
  }> = [];

  const trendPoints: DailyTrendPoint[] = [];

  for (const log of sorted) {
    const rawDate = log.header.date.trim();
    const dateLabel = rawDate || 'Undated';
    const sleepNum = parseNumericHours(log.header.hoursSlept);
    const giNum =
      typeof log.header.digestiveComfortScore === 'number'
        ? log.header.digestiveComfortScore
        : null;
    const energyNum =
      typeof log.header.overallEnergy === 'number'
        ? log.header.overallEnergy
        : null;
    const phoneNum =
      typeof log.morningRoutine.phoneUseHours === 'number' &&
      Number.isFinite(log.morningRoutine.phoneUseHours)
        ? log.morningRoutine.phoneUseHours
        : null;

    if (sleepNum !== null) sleepVals.push(sleepNum);
    if (giNum !== null) giVals.push(giNum);
    if (energyNum !== null) energyVals.push(energyNum);
    if (phoneNum !== null) {
      phoneVals.push(phoneNum);
      const mondayIso = getMondayIsoDate(rawDate);
      if (mondayIso) {
        const existingWeek = phoneByWeek.get(mondayIso) ?? [];
        existingWeek.push(phoneNum);
        phoneByWeek.set(mondayIso, existingWeek);
      }
    }

    const anchors = [
      { time: log.workload.startTime, met: log.workload.startTimeMet },
      { time: log.workload.lunchStartTime, met: log.workload.lunchStartTimeMet },
      { time: log.workload.lunchEndTime, met: log.workload.lunchEndTimeMet },
      { time: log.workload.hardStopTime, met: log.workload.hardStopTimeMet },
      { time: log.workload.exerciseTime, met: log.workload.exerciseTimeMet },
    ];

    let dayMet = 0;
    let dayTracked = 0;
    for (const anchor of anchors) {
      if (anchor.time.trim() || anchor.met) {
        dayTracked += 1;
        if (anchor.met) dayMet += 1;
      }
    }
    scheduleMetTotal += dayMet;
    scheduleTrackedTotal += dayTracked;

    const cutoffMinutes = parseTimeToMinutes(log.header.yesterdayEatingCutoffTime);
    if (cutoffMinutes !== null) {
      if (cutoffMinutes <= 20 * 60) {
        earlyCount += 1;
        if (giNum !== null) earlyGI.push(giNum);
        if (energyNum !== null) earlyEnergy.push(energyNum);
        if (sleepNum !== null) earlySleep.push(sleepNum);
      } else {
        lateCount += 1;
        if (giNum !== null) lateGI.push(giNum);
        if (energyNum !== null) lateEnergy.push(energyNum);
        if (sleepNum !== null) lateSleep.push(sleepNum);
      }
    }

    trendPoints.push({
      date: dateLabel,
      hoursSlept: sleepNum,
      digestiveComfortScore: giNum,
      overallEnergy: energyNum,
      phoneUseHours: phoneNum,
      yesterdayEatingCutoffTime: log.header.yesterdayEatingCutoffTime.trim(),
      eatingCutoffMinutes: cutoffMinutes,
      yesterdayFoods: log.header.yesterdayFoods.trim(),
      legacyDigestiveNotes: (log.header.legacyDigestiveNotes ?? '').trim(),
      scheduleMetCount: dayMet,
      scheduleTrackedCount: dayTracked,
    });

    for (const area of log.morningRoutine.activeFocusAreas) {
      focusAreaDistribution[area] += 1;
    }

    for (const skill of log.morningRoutine.primarySkills) {
      morningSkillCounts.set(skill, (morningSkillCounts.get(skill) ?? 0) + 1);
    }

    const tiers = [
      log.tiers.tier1,
      log.tiers.tier2,
      log.tiers.tier3,
      log.tiers.tier4,
    ];
    for (const tier of tiers) {
      const hasRep =
        tier.plannedOpportunity.trim().length > 0 ||
        tier.targetSkills.length > 0 ||
        tier.reflection.trim().length > 0;
      if (hasRep) {
        totalTierReps += 1;
      }

      if (tier.focusArea) {
        focusAreaDistribution[tier.focusArea] += 1;
      }

      for (const skill of tier.targetSkills) {
        tierSkillCounts.set(skill, (tierSkillCounts.get(skill) ?? 0) + 1);
      }

      if (tier.cueRead === 'Green') cueBreakdown.Green += 1;
      else if (tier.cueRead === 'Yellow') cueBreakdown.Yellow += 1;
      else if (tier.cueRead === 'Red') cueBreakdown.Red += 1;
      else if (tier.cueRead === 'N/A') cueBreakdown.NA += 1;
    }

    if (log.eveningDebrief.quietWin.trim()) {
      quietWins.push({
        date: dateLabel,
        text: log.eveningDebrief.quietWin.trim(),
      });
    }
    if (log.eveningDebrief.positiveConnectionWin.trim()) {
      connectionWins.push({
        date: dateLabel,
        text: log.eveningDebrief.positiveConnectionWin.trim(),
      });
    }
    if (
      log.eveningDebrief.trigger.trim() ||
      log.eveningDebrief.emotions.trim() ||
      log.eveningDebrief.physicalSensations.trim()
    ) {
      triggers.push({
        date: dateLabel,
        trigger: log.eveningDebrief.trigger.trim(),
        thoughts: log.eveningDebrief.thoughts.trim(),
        emotions: log.eveningDebrief.emotions.trim(),
        physicalSensations: log.eveningDebrief.physicalSensations.trim(),
      });
    }
  }

  const weeklyPhoneUse: WeeklyPhoneUseStat[] = Array.from(phoneByWeek.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([weekStart, vals]) => ({
      weekStart,
      weekEnd: shiftIsoDate(weekStart, 6),
      avgPhoneUseHours: computeAverage(vals) ?? 0,
      loggedDays: vals.length,
    }));

  const earlyStats: CutoffBucketStats = {
    count: earlyCount,
    avgGI: computeAverage(earlyGI),
    avgEnergy: computeAverage(earlyEnergy),
    avgSleep: computeAverage(earlySleep),
  };

  const lateStats: CutoffBucketStats = {
    count: lateCount,
    avgGI: computeAverage(lateGI),
    avgEnergy: computeAverage(lateEnergy),
    avgSleep: computeAverage(lateSleep),
  };

  let insightText =
    'Log yesterday’s eating cut-off time and 1–10 GI comfort across multiple days to compare <= 8:00 PM vs. > 8:00 PM patterns.';
  if (earlyCount > 0 && lateCount > 0 && earlyStats.avgGI !== null && lateStats.avgGI !== null) {
    const diff = roundOneDecimal(earlyStats.avgGI - lateStats.avgGI);
    const direction =
      diff > 0
        ? `+${diff} points higher`
        : diff < 0
          ? `${Math.abs(diff)} points lower`
          : 'equal';
    insightText = `On days with eating cut off by 8:00 PM (${earlyCount} day${earlyCount === 1 ? '' : 's'}), average GI comfort was ${earlyStats.avgGI}/10 (${direction} than >8:00 PM days at ${lateStats.avgGI}/10).`;
  } else if (earlyCount > 0 && lateCount === 0) {
    insightText = `All ${earlyCount} tracked cut-off day${earlyCount === 1 ? '' : 's'} finished eating by 8:00 PM (avg GI: ${earlyStats.avgGI ?? 'N/A'}/10, avg Energy: ${earlyStats.avgEnergy ?? 'N/A'}/10).`;
  } else if (lateCount > 0 && earlyCount === 0) {
    insightText = `All ${lateCount} tracked cut-off day${lateCount === 1 ? '' : 's'} had eating past 8:00 PM (avg GI: ${lateStats.avgGI ?? 'N/A'}/10, avg Energy: ${lateStats.avgEnergy ?? 'N/A'}/10).`;
  }

  const skillUsage: SkillUsageStat[] = ALL_MICRO_SKILL_NAMES.map((skill) => {
    const morningCount = morningSkillCounts.get(skill) ?? 0;
    const tierCount = tierSkillCounts.get(skill) ?? 0;
    return {
      skill,
      count: morningCount + tierCount,
      morningCount,
      tierCount,
    };
  }).sort((a, b) => b.count - a.count);

  const topSkills = skillUsage.filter((s) => s.count > 0).slice(0, 3);
  const leastPracticedSkills = [...skillUsage]
    .sort((a, b) => a.count - b.count)
    .slice(0, 3);

  const dated = sorted.filter((l) => l.header.date.trim().length > 0);
  const dateStart = dated.length > 0 ? dated[0].header.date : '';
  const dateEnd = dated.length > 0 ? dated[dated.length - 1].header.date : '';

  const scheduleAdherenceRate =
    scheduleTrackedTotal > 0
      ? Math.round((scheduleMetTotal / scheduleTrackedTotal) * 100)
      : null;

  return {
    totalLogs: sorted.length,
    dateStart,
    dateEnd,
    avgSleepHours: computeAverage(sleepVals),
    avgDigestiveComfort: computeAverage(giVals),
    avgEnergy: computeAverage(energyVals),
    avgPhoneUseHours: computeAverage(phoneVals),
    phoneUseLoggedDays: phoneVals.length,
    weeklyPhoneUse,
    scheduleAdherenceRate,
    scheduleMetTotal,
    scheduleTrackedTotal,
    totalTierReps,
    trendPoints,
    cutoffComparison: {
      earlyOrOnTime: earlyStats,
      late: lateStats,
      insightText,
    },
    skillUsage,
    topSkills,
    leastPracticedSkills,
    focusAreaDistribution,
    cueBreakdown,
    digest: {
      quietWins,
      connectionWins,
      triggers,
    },
  };
}
