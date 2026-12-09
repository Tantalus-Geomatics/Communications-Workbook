import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultDailyLog,
  createDefaultWeeklyReviewPlan,
  normalizeDailyLog,
  normalizeWeeklyReviewPlan,
} from './workbook-types';
import {
  calculateDailyProgress,
  formatDailyLogToMarkdown,
  formatWeeklyAnalyticsReportToMarkdown,
} from './markdown-export';
import {
  MarkdownImportError,
  parseDailyLogFromMarkdown,
  parseWorkbookMarkdown,
} from './markdown-import';
import {
  computeAnalyticsSummary,
  filterLogsByDateRange,
  mergeAndDeduplicateDailyLogs,
} from './analytics';

test('V3 daily log serializes and round-trips completely via parseWorkbookMarkdown', () => {
  const daily = createDefaultDailyLog('2026-12-09');
  daily.weeklyAccountabilities =
    '8:00 PM eating cutoff 5/7 nights; hold $195 topo rates; 2 open-exit social invites.';
  daily.header.hoursSlept = '7.5';
  daily.header.digestiveComfortScore = 8;
  daily.header.overallEnergy = 8;
  daily.header.yesterdayEatingCutoffTime = '19:30';
  daily.header.yesterdayFoods = 'Salmon bowl, steamed greens, herbal tea';

  daily.workload.startTime = '08:00';
  daily.workload.startTimeMet = true;
  daily.workload.lunchStartTime = '12:15';
  daily.workload.lunchStartTimeMet = true;
  daily.workload.lunchEndTime = '13:00';
  daily.workload.lunchEndTimeMet = true;
  daily.workload.hardStopTime = '17:30';
  daily.workload.hardStopTimeMet = false;
  daily.workload.exerciseTime = '18:00';
  daily.workload.exerciseTimeMet = true;
  daily.workload.adherenceNotes = 'Wrapped drafting 15 mins late; gym felt restorative.';

  daily.morningRoutine.activeFocusAreas = ['personal', 'business'];
  daily.morningRoutine.primarySkills = [
    'Somatic & Tone Catching',
    'Warm Presence & Genuine Curiosity',
    'Grounded Confidence',
  ];
  daily.morningRoutine.targetInteractions = {
    conflict: 'Pause before replying to abrupt email',
    personal: 'Woodshop warm opener with fellow builder',
    business: 'Topo pricing call with custom home builder',
  };
  daily.morningRoutine.boundaries = {
    conflictPauseAndVoice: true,
    personalOpenExit: true,
    businessValueAndFloor: true,
    somaticCutoffAndPace: false,
    customBoundaryNote: 'Keep phone out of woodshop bench area.',
  };

  daily.tiers.tier1.focusArea = 'business';
  daily.tiers.tier1.targetSkills = [
    'Early Vulnerable Expression',
    'Grounded Confidence',
  ];
  daily.tiers.tier1.plannedOpportunity = 'Script topo floor + Voss How question aloud';
  daily.tiers.tier1.desiredOutcome = 'Sound calm and peer-to-peer';
  daily.tiers.tier1.reflection = 'FM DJ cadence felt natural on second run.';
  daily.tiers.tier1.cueRead = 'N/A';
  daily.tiers.tier1.safetyExitCheck = 'Unhurried breathing throughout';

  daily.tiers.tier3.focusArea = 'personal';
  daily.tiers.tier3.targetSkills = ['Observation-Based Appreciation'];
  daily.tiers.tier3.plannedOpportunity = 'Compliment salvaged van wood rolling pins';
  daily.tiers.tier3.desiredOutcome = 'Zero-hook warm exchange';
  daily.tiers.tier3.reflection = 'Landed with a genuine smile and follow-up chat.';
  daily.tiers.tier3.cueRead = 'Green';
  daily.tiers.tier3.safetyExitCheck = 'Ended cleanly before rushing out';

  daily.eveningDebrief = {
    trigger: 'Client asked for a 20% topo fee cut at 4:45 PM',
    thoughts: 'They think my pricing is padded',
    emotions: 'Guarded, tense',
    physicalSensations: 'Tightness in jaw and shoulders',
    behaviorAndNeeds:
      'Paused 3 seconds, used FM DJ Voice + Label, honored need for fairness and clarity.',
    quietWin: 'Held hard stop before dinner prep.',
    positiveConnectionWin: 'Asked builder about 2027 pipeline before quoting.',
  };

  const md = formatDailyLogToMarkdown(daily);
  const parsed = parseWorkbookMarkdown(md);

  assert.equal(parsed.kind, 'daily');
  assert.deepEqual(parsed.data, daily);
});

test('parseDailyLogFromMarkdown imports V1 legacy format (prose GI, plain times, single skill) cleanly', () => {
  const v1Markdown = `# Daily Practice & Progressive Tier Log — 2026-11-24

## Daily Header & Bandwidth Check-In

- **Date:** 2026-11-24
- **Sleep & Physical State:**
  - **Hours Slept:** 7
  - **Digestive Comfort:** Settled after light breakfast, mild afternoon tension
  - **Overall Energy (1–10):** 7 / 10
- **Workload Cap:**
  - **Start Time:** 08:30
  - **Lunch Start Time:** 12:30
  - **Lunch End Time:** 13:15
  - **Hard Stop Time:** 17:30
  - **Exercise Time:** 18:15

## Part A: Morning Micro-Routine Intentions & Boundaries

1. **Primary Micro-Skill Focus Today:** Empathy Before Education
2. **Specific Target Interaction:** Afternoon check-in with contractor
3. **Boundaries to Maintain Today:**
   - [x] **Digital / Texting Boundary:** Keep texts strictly logistical and warm
   - [ ] **Pacing / Bandwidth Boundary:** Protect meal breaks
   - [x] **Relational / Space Boundary:** Take 3 deep breaths before answering

## Part B: Daily Progressive Practice Across All Four Tiers

### Tier 1: Solo Rehearsal (Written or Spoken Practice)

- **Planned Opportunity / Exercise:** Rehearse OFNR script
- **Target Micro-Skill:** Early Vulnerable Expression
- **Desired Outcome / Goal:** Calm delivery
- **Post-Practice Reflection & Outcome Evaluation:** Felt steady on the third try.

## Part C: Evening Debrief — 5 Areas of Unhelpful Thinking

- **1. The Trigger (Pure Observation — what happened?):** Short text from PM
- **2. My Thoughts (What story or evaluation did my mind create?):** They are annoyed with my schedule
- **3. My Emotions (What feelings came up underneath?):** Anxious, pressured
- **4. Physical Sensations (Where did I feel it in my body?):** Shallow breathing
- **5. My Behavior & Constructive Alternative (How did I respond, and what unmet need was I trying to meet?):** Called instead of texting; needed predictability.
- **One Quiet Win From Today:** Switched to voice call smoothly.
`;

  const parsed = parseDailyLogFromMarkdown(v1Markdown);

  assert.equal(parsed.header.date, '2026-11-24');
  assert.equal(parsed.header.hoursSlept, '7');
  assert.equal(parsed.header.digestiveComfortScore, '');
  assert.equal(
    parsed.header.legacyDigestiveNotes,
    'Settled after light breakfast, mild afternoon tension'
  );
  assert.equal(parsed.header.overallEnergy, 7);
  assert.equal(parsed.workload.startTime, '08:30');
  assert.equal(parsed.workload.startTimeMet, false);
  assert.deepEqual(parsed.morningRoutine.primarySkills, [
    'Empathy Before Education',
  ]);
  assert.equal(
    parsed.morningRoutine.targetInteractions.personal,
    'Afternoon check-in with contractor'
  );
  assert.equal(parsed.morningRoutine.boundaries.conflictPauseAndVoice, true);
  assert.equal(parsed.morningRoutine.boundaries.somaticCutoffAndPace, false);
  assert.equal(
    parsed.morningRoutine.boundaries.customBoundaryNote,
    'Take 3 deep breaths before answering'
  );
  assert.deepEqual(parsed.tiers.tier1.targetSkills, [
    'Early Vulnerable Expression',
  ]);
  assert.equal(
    parsed.tiers.tier1.reflection,
    'Felt steady on the third try.'
  );
  assert.equal(
    parsed.eveningDebrief.behaviorAndNeeds,
    'Called instead of texting; needed predictability.'
  );
  assert.equal(
    parsed.eveningDebrief.quietWin,
    'Switched to voice call smoothly.'
  );
});

test('parseDailyLogFromMarkdown imports V2 format with Pillar 2 cues, open-exit boundary, and connection win', () => {
  const v2Markdown = `# Daily Practice & Progressive Tier Log — 2026-12-03

## Daily Header & Bandwidth Check-In

- **Date:** 2026-12-03
- **Sleep & Physical State:**
  - **Hours Slept:** 8
  - **Digestive Comfort:** 9/10 calm stomach
  - **Overall Energy (1–10):** 9 / 10

## Part A: Morning Micro-Routine Intentions & Boundaries

1. **Primary Micro-Skill Focus Today:** Warm Presence & Genuine Curiosity
2. **Specific Target Interaction:** Gym class warm chat
3. **Boundaries to Maintain Today:**
   - [x] **Open-Exit / Zero-Obligation Boundary:** Leave easy exit

### Tier 2: Low-Stakes (Everyday Interactions)

- **Planned Opportunity:** Greet front desk by name
- **Target Micro-Skill:** Observation-Based Appreciation
- **Desired Outcome / Goal:** Genuine moment
- **Post-Interaction Reflection & Outcome Evaluation:** Smiled and got warm response
- **Cue Read (Reciprocity Calibration):** Green — Engaged
- **Safety & Exit Check:** Left zero pressure

## Part C: Evening Debrief — 5 Areas of Unhelpful Thinking

- **One Quiet Win From Today:** Unclenched jaw on morning drive
- **One Positive Connection Win:** Asked barista about weekend trail run
`;

  const parsed = parseDailyLogFromMarkdown(v2Markdown);

  assert.equal(parsed.header.date, '2026-12-03');
  assert.equal(parsed.header.overallEnergy, 9);
  assert.equal(parsed.morningRoutine.boundaries.personalOpenExit, true);
  assert.deepEqual(parsed.tiers.tier2.targetSkills, [
    'Observation-Based Appreciation',
  ]);
  assert.equal(parsed.tiers.tier2.cueRead, 'Green');
  assert.equal(parsed.tiers.tier2.safetyExitCheck, 'Left zero pressure');
  assert.equal(
    parsed.eveningDebrief.positiveConnectionWin,
    'Asked barista about weekend trail run'
  );
});

test('normalizeDailyLog migrates legacy V1/V2 flat localStorage shapes safely', () => {
  const legacyRaw = {
    date: '2026-11-26',
    hoursSlept: '7.0',
    digestiveComfort: 'Relaxed stomach',
    overallEnergy: '6',
    startTime: '08:00',
    hardStopTime: '17:00',
    primaryMicroSkillFocus: 'Somatic & Tone Catching',
    specificTargetInteraction: 'Weekly family call',
    boundaries: {
      digitalTexting: true,
      pacingBandwidth: true,
      relationalSpaceChecked: true,
      relationalSpaceNote: 'Protect evening wind-down',
      openExitZeroObligation: true,
    },
    tiers: {
      tier1: {
        plannedOpportunity: 'Script request',
        targetMicroSkill: 'Grounded Confidence',
        desiredOutcome: 'Steady voice',
        postReflection: 'Good tone',
        cueRead: 'Yellow',
        safetyExitCheck: 'Paused smoothly',
      },
    },
    eveningDebrief: {
      behaviorAndAlternative: 'Used OFNR cleanly',
      quietWin: 'Hard stop at 5pm',
    },
  };

  const migrated = normalizeDailyLog(legacyRaw);

  assert.equal(migrated.header.date, '2026-11-26');
  assert.equal(migrated.header.digestiveComfortScore, '');
  assert.equal(migrated.header.legacyDigestiveNotes, 'Relaxed stomach');
  assert.equal(migrated.header.overallEnergy, 6);
  assert.equal(migrated.workload.startTime, '08:00');
  assert.equal(migrated.workload.hardStopTime, '17:00');
  assert.deepEqual(migrated.morningRoutine.primarySkills, [
    'Somatic & Tone Catching',
  ]);
  assert.equal(
    migrated.morningRoutine.targetInteractions.personal,
    'Weekly family call'
  );
  assert.equal(migrated.morningRoutine.boundaries.conflictPauseAndVoice, true);
  assert.equal(migrated.morningRoutine.boundaries.somaticCutoffAndPace, true);
  assert.equal(migrated.morningRoutine.boundaries.personalOpenExit, true);
  assert.equal(
    migrated.morningRoutine.boundaries.customBoundaryNote,
    'Protect evening wind-down'
  );
  assert.deepEqual(migrated.tiers.tier1.targetSkills, ['Grounded Confidence']);
  assert.equal(migrated.tiers.tier1.reflection, 'Good tone');
  assert.equal(migrated.tiers.tier1.cueRead, 'Yellow');
  assert.equal(migrated.eveningDebrief.behaviorAndNeeds, 'Used OFNR cleanly');
});

test('calculateDailyProgress counts empty vs populated V3 logs accurately', () => {
  const empty = createDefaultDailyLog('2026-12-09');
  assert.equal(calculateDailyProgress(empty).completedFields, 0);

  empty.header.hoursSlept = '8';
  empty.header.digestiveComfortScore = 8;
  empty.morningRoutine.activeFocusAreas = ['business'];
  empty.morningRoutine.primarySkills = ['Grounded Confidence'];
  empty.tiers.tier2.targetSkills = ['Warm Presence & Genuine Curiosity'];
  empty.tiers.tier2.cueRead = 'Green';

  assert.equal(calculateDailyProgress(empty).completedFields, 6);
});

test('analytics engine computes KPIs, eating cut-off comparison, skill usage, and date filters cleanly', () => {
  const day1 = createDefaultDailyLog('2026-12-01');
  day1.header.hoursSlept = '8';
  day1.header.digestiveComfortScore = 9;
  day1.header.overallEnergy = 8;
  day1.header.yesterdayEatingCutoffTime = '19:15';
  day1.header.yesterdayFoods = 'Grilled chicken, rice, veggies';
  day1.workload.startTime = '08:00';
  day1.workload.startTimeMet = true;
  day1.workload.hardStopTime = '17:00';
  day1.workload.hardStopTimeMet = true;
  day1.morningRoutine.activeFocusAreas = ['business'];
  day1.morningRoutine.primarySkills = ['Somatic & Tone Catching'];
  day1.tiers.tier1.focusArea = 'business';
  day1.tiers.tier1.targetSkills = ['Grounded Confidence'];
  day1.tiers.tier1.cueRead = 'Green';
  day1.eveningDebrief.quietWin = 'Clean pricing call';

  const day2 = createDefaultDailyLog('2026-12-08');
  day2.header.hoursSlept = '6';
  day2.header.digestiveComfortScore = 5;
  day2.header.overallEnergy = 6;
  day2.header.yesterdayEatingCutoffTime = '21:45';
  day2.header.yesterdayFoods = 'Late takeout burger & fries';
  day2.workload.startTime = '08:00';
  day2.workload.startTimeMet = true;
  day2.workload.hardStopTime = '17:00';
  day2.workload.hardStopTimeMet = false;
  day2.morningRoutine.activeFocusAreas = ['conflict', 'personal'];
  day2.morningRoutine.primarySkills = ['Somatic & Tone Catching'];
  day2.tiers.tier2.focusArea = 'personal';
  day2.tiers.tier2.targetSkills = ['Warm Presence & Genuine Curiosity'];
  day2.tiers.tier2.cueRead = 'Yellow';
  day2.eveningDebrief.positiveConnectionWin = 'Warm coffee chat';

  const merged = mergeAndDeduplicateDailyLogs([day2], [day1]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].header.date, '2026-12-01');

  const last7 = filterLogsByDateRange(merged, '7d');
  assert.equal(last7.length, 1);
  assert.equal(last7[0].header.date, '2026-12-08');

  const allSummary = computeAnalyticsSummary(merged);
  assert.equal(allSummary.totalLogs, 2);
  assert.equal(allSummary.avgSleepHours, 7);
  assert.equal(allSummary.avgDigestiveComfort, 7);
  assert.equal(allSummary.avgEnergy, 7);
  assert.equal(allSummary.scheduleAdherenceRate, 75);
  assert.equal(allSummary.totalTierReps, 2);
  assert.equal(allSummary.cutoffComparison.earlyOrOnTime.avgGI, 9);
  assert.equal(allSummary.cutoffComparison.late.avgGI, 5);
  assert.match(allSummary.cutoffComparison.insightText, /\+4 points higher/);
  assert.equal(allSummary.skillUsage[0].skill, 'Somatic & Tone Catching');
  assert.equal(allSummary.skillUsage[0].count, 2);
  assert.equal(allSummary.cueBreakdown.Green, 1);
  assert.equal(allSummary.cueBreakdown.Yellow, 1);

  const review = normalizeWeeklyReviewPlan(
    createDefaultWeeklyReviewPlan('2026-12-07')
  );
  review.somaticNutritionTakeaway = 'Early eating cutoffs boosted morning GI by +4 points.';
  review.prioritySkillsNextWeek = allSummary.leastPracticedSkills.map((s) => s.skill);
  review.coreAccountabilities = '8:00 PM eating cutoff 6/7 nights.';

  const reportMd = formatWeeklyAnalyticsReportToMarkdown(
    allSummary,
    'All Logged Days',
    review
  );
  assert.match(reportMd, /# Weekly Analytics & 5-Minute Review Report — Week Of 2026-12-07/);
  assert.match(reportMd, /\+4 points higher/);
  assert.match(reportMd, /Late takeout burger & fries/);
  assert.match(reportMd, /8:00 PM eating cutoff 6\/7 nights\./);
});

test('parseWorkbookMarkdown throws MarkdownImportError for invalid files', () => {
  assert.throws(
    () => parseWorkbookMarkdown('# Random Unrelated Document\n\nJust notes.'),
    MarkdownImportError
  );
});
