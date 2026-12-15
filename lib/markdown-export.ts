import {
  LIFE_FOCUS_AREA_LABELS,
  type DailyLogData,
  type LifeFocusArea,
  type ReciprocityCue,
  type WeeklyReviewPlan,
} from './workbook-types';
import type { AnalyticsSummary } from './analytics';

function fieldOrBlank(value: string, placeholder = '_Not entered_'): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : placeholder;
}

function scoreOrBlank(value: number | ''): string {
  return typeof value === 'number' ? `${value} / 10` : '_Not entered_';
}

function escapeTableCell(value: string): string {
  return value.trim().replace(/\|/g, '\\|').replace(/\r?\n/g, '<br />');
}

export function formatReciprocityCueLabel(cue: ReciprocityCue): string {
  switch (cue) {
    case 'N/A':
      return 'N/A';
    case 'Green':
      return 'Green — Engaged';
    case 'Yellow':
      return 'Yellow — Neutral/Polite';
    case 'Red':
      return 'Red — Boundary/Exit';
    default:
      return '_Not entered_';
  }
}

export function formatFocusAreaLabel(area: LifeFocusArea | ''): string {
  return area ? LIFE_FOCUS_AREA_LABELS[area] : '_Not entered_';
}

export function formatDailyLogToMarkdown(data: DailyLogData): string {
  const dateLabel = data.header.date.trim() || 'YYYY-MM-DD';
  const focusAreasText =
    data.morningRoutine.activeFocusAreas.length > 0
      ? data.morningRoutine.activeFocusAreas
          .map((area) => LIFE_FOCUS_AREA_LABELS[area])
          .join(', ')
      : '_Not entered_';
  const primarySkillsText =
    data.morningRoutine.primarySkills.length > 0
      ? data.morningRoutine.primarySkills.join(', ')
      : '_Not entered_';

  const lines: string[] = [
    `# Daily Practice & Progressive Tier Log — ${dateLabel}`,
    '',
    '## Weekly Accountabilities',
    '',
    fieldOrBlank(data.weeklyAccountabilities),
    '',
    '## Daily Header & Bandwidth Check-In',
    '',
    `- **Date:** ${fieldOrBlank(data.header.date, 'YYYY-MM-DD')}`,
    '- **Sleep, Digestive & Nutrition State:**',
    `  - **Hours Slept:** ${fieldOrBlank(data.header.hoursSlept)}`,
    `  - **Digestive Comfort (1–10):** ${scoreOrBlank(data.header.digestiveComfortScore)}`,
  ];

  if (data.header.legacyDigestiveNotes?.trim()) {
    lines.push(
      `  - **Legacy Digestive Notes:** ${data.header.legacyDigestiveNotes.trim()}`
    );
  }

  lines.push(
    `  - **Overall Energy (1–10):** ${scoreOrBlank(data.header.overallEnergy)}`,
    `  - **Yesterday's Eating Cut-Off Time:** ${fieldOrBlank(data.header.yesterdayEatingCutoffTime)}`,
    `  - **Yesterday's Foods Eaten:** ${fieldOrBlank(data.header.yesterdayFoods)}`,
    '- **Workload Cap & Schedule Anchors:**',
    `  - [${data.workload.startTimeMet ? 'x' : ' '}] **Start Time:** ${fieldOrBlank(data.workload.startTime)}`,
    `  - [${data.workload.lunchStartTimeMet ? 'x' : ' '}] **Lunch Start Time:** ${fieldOrBlank(data.workload.lunchStartTime)}`,
    `  - [${data.workload.lunchEndTimeMet ? 'x' : ' '}] **Lunch End Time:** ${fieldOrBlank(data.workload.lunchEndTime)}`,
    `  - [${data.workload.hardStopTimeMet ? 'x' : ' '}] **Hard Stop Time:** ${fieldOrBlank(data.workload.hardStopTime)}`,
    `  - [${data.workload.exerciseTimeMet ? 'x' : ' '}] **Exercise Time:** ${fieldOrBlank(data.workload.exerciseTime)}`,
    `  - **Schedule & Cutoff Adherence Notes:** ${fieldOrBlank(data.workload.adherenceNotes)}`,
    '',
    '## Part A: Morning Micro-Routine Intentions & Boundaries',
    '',
    `- **Daily Phone Use (Hours):** ${typeof data.morningRoutine.phoneUseHours === 'number' ? `${data.morningRoutine.phoneUseHours} hrs` : '_Not entered_'}`,
    `1. **Active Focus Areas Today:** ${focusAreasText}`,
    `2. **Primary Micro-Skills Focus Today:** ${primarySkillsText}`,
    '3. **Target Interactions:**',
    `   - **Conflict Resolution:** ${fieldOrBlank(data.morningRoutine.targetInteractions.conflict)}`,
    `   - **Personal & Social Connections:** ${fieldOrBlank(data.morningRoutine.targetInteractions.personal)}`,
    `   - **Client & Business Relationships:** ${fieldOrBlank(data.morningRoutine.targetInteractions.business)}`,
    '4. **Boundaries to Maintain Today:**',
    `   - [${data.morningRoutine.boundaries.conflictPauseAndVoice ? 'x' : ' '}] **Conflict Resolution Boundary:** Pause 3s on jaw tightness; move sensitive/nuanced topics off text to voice or in-person.`,
    `   - [${data.morningRoutine.boundaries.personalOpenExit ? 'x' : ' '}] **Personal & Social Boundary:** Lead with other-focused curiosity & names; offer an open exit and honor Yellow/Red cues.`,
    `   - [${data.morningRoutine.boundaries.businessValueAndFloor ? 'x' : ' '}] **Client & Business Boundary:** Calm, downward-inflecting peer pace; lead with empathy while holding pricing & scope boundaries.`,
    `   - [${data.morningRoutine.boundaries.somaticCutoffAndPace ? 'x' : ' '}] **Somatic Bandwidth Boundary:** Honor meal/exercise anchors, hard work stop, and evening eating cutoff.`,
    `   - **Custom Boundary Note:** ${fieldOrBlank(data.morningRoutine.boundaries.customBoundaryNote)}`,
    '',
    '## Part B: Daily Progressive Practice Across All Four Tiers',
    ''
  );

  const tierConfigs: Array<{
    heading: string;
    opportunityLabel: string;
    entry: DailyLogData['tiers']['tier1'];
  }> = [
    {
      heading: '### Tier 1: Solo Rehearsal (Written or Spoken Practice)',
      opportunityLabel: 'Planned Opportunity / Exercise',
      entry: data.tiers.tier1,
    },
    {
      heading: '### Tier 2: Low-Stakes (Everyday Interactions)',
      opportunityLabel: 'Planned Opportunity',
      entry: data.tiers.tier2,
    },
    {
      heading: '### Tier 3: Trusted Circle (Friends, Family, Colleagues & Peers)',
      opportunityLabel: 'Planned Opportunity',
      entry: data.tiers.tier3,
    },
    {
      heading:
        '### Tier 4: High-Stakes (Conflict, High-Interest Connection, or Pricing Negotiation)',
      opportunityLabel: 'Planned or Unplanned Opportunity',
      entry: data.tiers.tier4,
    },
  ];

  for (const tier of tierConfigs) {
    const skillsText =
      tier.entry.targetSkills.length > 0
        ? tier.entry.targetSkills.join(', ')
        : '_Not entered_';
    lines.push(
      tier.heading,
      '',
      `- **Focus Area:** ${formatFocusAreaLabel(tier.entry.focusArea)}`,
      `- **Target Micro-Skills:** ${skillsText}`,
      `- **${tier.opportunityLabel}:** ${fieldOrBlank(tier.entry.plannedOpportunity)}`,
      `- **Desired Outcome / Goal:** ${fieldOrBlank(tier.entry.desiredOutcome)}`,
      `- **Post-Interaction Reflection & Outcome Evaluation:** ${fieldOrBlank(tier.entry.reflection)}`,
      `- **Cue Read (Reciprocity Calibration):** ${formatReciprocityCueLabel(tier.entry.cueRead)}`,
      `- **Safety & Exit Check:** ${fieldOrBlank(tier.entry.safetyExitCheck)}`,
      ''
    );
  }

  lines.push(
    '## Part C: Evening Debrief — 5 Areas of Unhelpful Thinking',
    '',
    `- **1. The Trigger (Pure Observation — what happened?):** ${fieldOrBlank(data.eveningDebrief.trigger)}`,
    `- **2. My Thoughts (What story or evaluation did my mind create?):** ${fieldOrBlank(data.eveningDebrief.thoughts)}`,
    `- **3. My Emotions (What feelings came up underneath?):** ${fieldOrBlank(data.eveningDebrief.emotions)}`,
    `- **4. Physical Sensations (Where did I feel it in my body?):** ${fieldOrBlank(data.eveningDebrief.physicalSensations)}`,
    `- **5. My Behavior, Unmet Need & Constructive Alternative (How did I respond, and what unmet need was I trying to meet?):** ${fieldOrBlank(data.eveningDebrief.behaviorAndNeeds)}`,
    `- **One Quiet Win From Today:** ${fieldOrBlank(data.eveningDebrief.quietWin)}`,
    `- **One Positive Connection Win:** ${fieldOrBlank(data.eveningDebrief.positiveConnectionWin)}`,
    ''
  );

  return lines.join('\n');
}

export function formatWeeklyAnalyticsReportToMarkdown(
  summary: AnalyticsSummary,
  dateRangeLabel: string,
  review: WeeklyReviewPlan
): string {
  const weekLabel = review.weekOf.trim() || 'YYYY-MM-DD';
  const prioritySkillsText =
    review.prioritySkillsNextWeek.length > 0
      ? review.prioritySkillsNextWeek.join(', ')
      : '_Not entered_';

  const lines: string[] = [
    `# Weekly Analytics & 5-Minute Review Report — Week Of ${weekLabel}`,
    '',
    `- **Analysis Window:** ${dateRangeLabel} (${summary.totalLogs} daily log${summary.totalLogs === 1 ? '' : 's'})`,
    `- **Logged Date Span:** ${summary.dateStart && summary.dateEnd ? `${summary.dateStart} to ${summary.dateEnd}` : '_No dated logs_'}`,
    '',
    '## Part 1: Somatic, Nutrition & Communication Analytics',
    '',
    `- **Average Sleep:** ${summary.avgSleepHours !== null ? `${summary.avgSleepHours} hrs` : '_N/A_'}`,
    `- **Average Digestive Comfort:** ${summary.avgDigestiveComfort !== null ? `${summary.avgDigestiveComfort} / 10` : '_N/A_'}`,
    `- **Average Energy:** ${summary.avgEnergy !== null ? `${summary.avgEnergy} / 10` : '_N/A_'}`,
    `- **Average Phone Use:** ${summary.avgPhoneUseHours !== null ? `${summary.avgPhoneUseHours} hrs/day (${summary.phoneUseLoggedDays} days logged)` : '_N/A_'}`,
    `- **Schedule Anchor Adherence:** ${summary.scheduleAdherenceRate !== null ? `${summary.scheduleAdherenceRate}% (${summary.scheduleMetTotal}/${summary.scheduleTrackedTotal} anchors met)` : '_N/A_'}`,
    `- **Total Tier Practice Reps Logged:** ${summary.totalTierReps}`,
    '',
    '### Weekly Phone Use Breakdown',
    '',
    '| Week (Mon–Sun) | Avg Phone Use (hrs/day) | Logged Days |',
    '| --- | --- | --- |',
    ...(summary.weeklyPhoneUse.length > 0
      ? summary.weeklyPhoneUse.map(
          (w) =>
            `| ${w.weekStart} to ${w.weekEnd} | ${w.avgPhoneUseHours} | ${w.loggedDays} |`
        )
      : ['| _No phone use logged_ | — | 0 |']),
    '',
    '### Eating Cut-Off & Food Correlation',
    '',
    `- **Automated Insight:** ${summary.cutoffComparison.insightText}`,
    '',
    '| Date | Yesterday Eating Cut-Off | Yesterday Foods | GI (1–10) | Sleep (hrs) | Energy (1–10) | Phone (hrs) | Schedule Met |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ];

  if (summary.trendPoints.length === 0) {
    lines.push('| _No logs_ | — | — | — | — | — | — | — |');
  } else {
    for (const pt of summary.trendPoints) {
      const giDisplay =
        pt.digestiveComfortScore !== null
          ? `${pt.digestiveComfortScore}/10`
          : pt.legacyDigestiveNotes
            ? escapeTableCell(pt.legacyDigestiveNotes)
            : '—';
      const foodsDisplay = pt.yesterdayFoods
        ? escapeTableCell(pt.yesterdayFoods)
        : '—';
      lines.push(
        `| ${pt.date} | ${pt.yesterdayEatingCutoffTime || '—'} | ${foodsDisplay} | ${giDisplay} | ${pt.hoursSlept !== null ? pt.hoursSlept : '—'} | ${pt.overallEnergy !== null ? `${pt.overallEnergy}/10` : '—'} | ${pt.phoneUseHours !== null ? pt.phoneUseHours : '—'} | ${pt.scheduleTrackedCount > 0 ? `${pt.scheduleMetCount}/${pt.scheduleTrackedCount}` : '—'} |`
      );
    }
  }

  lines.push(
    '',
    '### Micro-Skill Usage & Focus Distribution',
    '',
    '| Micro-Skill | Total Reps | Morning Focus | Tier Practice |',
    '| --- | --- | --- | --- |',
    ...summary.skillUsage.map(
      (s) => `| ${s.skill} | ${s.count} | ${s.morningCount} | ${s.tierCount} |`
    ),
    '',
    `- **Focus Area Reps:** Conflict Resolution (${summary.focusAreaDistribution.conflict}) · Personal & Social (${summary.focusAreaDistribution.personal}) · Client & Business (${summary.focusAreaDistribution.business})`,
    `- **Reciprocity Cues:** Green (${summary.cueBreakdown.Green}) · Yellow (${summary.cueBreakdown.Yellow}) · Red (${summary.cueBreakdown.Red}) · N/A (${summary.cueBreakdown.NA})`,
    '',
    '### 60-Second Wins & Triggers Digest',
    '',
    '- **Quiet Wins:**',
    ...(summary.digest.quietWins.length > 0
      ? summary.digest.quietWins.map((w) => `  - **${w.date}:** ${w.text}`)
      : ['  - _None logged in this range_']),
    '- **Positive Connection Wins:**',
    ...(summary.digest.connectionWins.length > 0
      ? summary.digest.connectionWins.map((w) => `  - **${w.date}:** ${w.text}`)
      : ['  - _None logged in this range_']),
    '- **Evening Triggers:**',
    ...(summary.digest.triggers.length > 0
      ? summary.digest.triggers.map(
          (t) =>
            `  - **${t.date}:** ${t.trigger || '_No trigger summary_'}${t.emotions ? ` _(Emotions: ${t.emotions})_` : ''}`
        )
      : ['  - _None logged in this range_']),
    '',
    '## Part 2: 5-Minute Weekly Reflection & Accountabilities Plan',
    '',
    `- **Week Of:** ${fieldOrBlank(review.weekOf, 'YYYY-MM-DD')}`,
    `- **Somatic, Nutrition & Schedule Takeaway (~1 min):** ${fieldOrBlank(review.somaticNutritionTakeaway)}`,
    `- **Communication Wins & Friction Patterns (~2 mins):** ${fieldOrBlank(review.communicationWinsAndFriction)}`,
    `- **Priority Micro-Skills for Next Week:** ${prioritySkillsText}`,
    `- **Next Week's Core Accountabilities (~2 mins):** ${fieldOrBlank(review.coreAccountabilities)}`,
    ''
  );

  return lines.join('\n');
}

export function calculateDailyProgress(data: DailyLogData): {
  completedFields: number;
  totalFields: number;
} {
  const filledStrings = [
    data.header.hoursSlept,
    data.header.yesterdayEatingCutoffTime,
    data.header.yesterdayFoods,
    data.workload.startTime,
    data.workload.lunchStartTime,
    data.workload.lunchEndTime,
    data.workload.hardStopTime,
    data.workload.exerciseTime,
    data.eveningDebrief.trigger,
    data.eveningDebrief.thoughts,
    data.eveningDebrief.emotions,
    data.eveningDebrief.physicalSensations,
    data.eveningDebrief.behaviorAndNeeds,
    data.eveningDebrief.quietWin,
    data.eveningDebrief.positiveConnectionWin,
  ].filter((v) => v.trim().length > 0).length;

  const filledScores =
    (typeof data.header.digestiveComfortScore === 'number' ? 1 : 0) +
    (typeof data.header.overallEnergy === 'number' ? 1 : 0) +
    (typeof data.morningRoutine.phoneUseHours === 'number' ? 1 : 0);

  const hasMorningFocus =
    data.morningRoutine.activeFocusAreas.length > 0 ? 1 : 0;
  const hasMorningSkills = data.morningRoutine.primarySkills.length > 0 ? 1 : 0;
  const hasMorningTarget =
    data.morningRoutine.targetInteractions.conflict.trim().length > 0 ||
    data.morningRoutine.targetInteractions.personal.trim().length > 0 ||
    data.morningRoutine.targetInteractions.business.trim().length > 0
      ? 1
      : 0;

  const anyBoundary =
    data.morningRoutine.boundaries.conflictPauseAndVoice ||
    data.morningRoutine.boundaries.personalOpenExit ||
    data.morningRoutine.boundaries.businessValueAndFloor ||
    data.morningRoutine.boundaries.somaticCutoffAndPace ||
    data.morningRoutine.boundaries.customBoundaryNote.trim().length > 0
      ? 1
      : 0;

  const tierEntries = [
    data.tiers.tier1,
    data.tiers.tier2,
    data.tiers.tier3,
    data.tiers.tier4,
  ];
  const tierPlansCount = tierEntries.filter(
    (t) =>
      t.plannedOpportunity.trim().length > 0 || t.targetSkills.length > 0
  ).length;
  const tierReflectionsCount = tierEntries.filter(
    (t) =>
      t.reflection.trim().length > 0 ||
      (t.cueRead !== '' && t.cueRead !== 'N/A') ||
      t.safetyExitCheck.trim().length > 0
  ).length;

  const totalFields = 15 + 3 + 4 + tierEntries.length * 2;
  const completedFields =
    filledStrings +
    filledScores +
    hasMorningFocus +
    hasMorningSkills +
    hasMorningTarget +
    anyBoundary +
    tierPlansCount +
    tierReflectionsCount;

  return {
    completedFields,
    totalFields,
  };
}

export function downloadMarkdownFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
