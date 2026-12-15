import test from 'node:test';
import assert from 'node:assert/strict';
import {
  coercePhoneUseHours,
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
  computeTrailing7DayPhoneUse,
  filterLogsByDateRange,
  mergeAndDeduplicateDailyLogs,
} from './analytics';

test('coercePhoneUseHours validates 0-24 numeric and text inputs cleanly', () => {
  assert.equal(coercePhoneUseHours(0), 0);
  assert.equal(coercePhoneUseHours('0 hrs'), 0);
  assert.equal(coercePhoneUseHours(2.5), 2.5);
  assert.equal(coercePhoneUseHours('2.75 hrs'), 2.75);
  assert.equal(coercePhoneUseHours('4.5 hours'), 4.5);
  assert.equal(coercePhoneUseHours(24), 24);
  assert.equal(coercePhoneUseHours(''), '');
  assert.equal(coercePhoneUseHours('_Not entered_'), '');
  assert.equal(coercePhoneUseHours(-0.5), '');
  assert.equal(coercePhoneUseHours(25), '');
  assert.equal(coercePhoneUseHours('abc'), '');
});

test('V4 daily log with phoneUseHours serializes and round-trips completely via parseWorkbookMarkdown', () => {
  const daily = createDefaultDailyLog('2026-12-09');
  daily.weeklyAccountabilities =
    '8:00 PM eating cutoff 5/7 nights; hold pricing & scope boundaries; 2 open-exit invitations.';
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
  daily.workload.adherenceNotes =
    'Wrapped afternoon tasks 15 mins late; evening workout felt restorative.';

  daily.morningRoutine.phoneUseHours = 2.75;
  daily.morningRoutine.activeFocusAreas = ['personal', 'business'];
  daily.morningRoutine.primarySkills = [
    'Somatic & Tone Catching',
    'Warm Presence & Genuine Curiosity',
    'Grounded Confidence',
  ];
  daily.morningRoutine.targetInteractions = {
    conflict: 'Pause before replying to an abrupt message',
    personal: 'Warm check-in with a neighbor or friend',
    business: 'Scope and rate review call with a prospective client',
  };
  daily.morningRoutine.boundaries = {
    conflictPauseAndVoice: true,
    personalOpenExit: true,
    businessValueAndFloor: true,
    somaticCutoffAndPace: false,
    customBoundaryNote: 'Keep phone out of deep-work workspace.',
  };

  daily.tiers.tier1.focusArea = 'business';
  daily.tiers.tier1.targetSkills = [
    'Early Vulnerable Expression',
    'Grounded Confidence',
  ];
  daily.tiers.tier1.plannedOpportunity =
    'Rehearse scope boundary + collaborative How question aloud';
  daily.tiers.tier1.desiredOutcome = 'Sound calm and peer-to-peer';
  daily.tiers.tier1.reflection =
    'Downward-inflecting cadence felt natural on the second run.';
  daily.tiers.tier1.cueRead = 'N/A';
  daily.tiers.tier1.safetyExitCheck = 'Unhurried breathing throughout';

  daily.tiers.tier3.focusArea = 'personal';
  daily.tiers.tier3.targetSkills = ['Observation-Based Appreciation'];
  daily.tiers.tier3.plannedOpportunity =
    'Share specific appreciation for a colleague’s well-structured brief';
  daily.tiers.tier3.desiredOutcome = 'Zero-hook warm exchange';
  daily.tiers.tier3.reflection = 'Landed with a genuine smile and relaxed chat.';
  daily.tiers.tier3.cueRead = 'Green';
  daily.tiers.tier3.safetyExitCheck = 'Ended cleanly before rushing out';

  daily.eveningDebrief = {
    trigger: 'Client asked for a 20% fee reduction at 4:45 PM',
    thoughts: 'They do not value the work or think the quote is padded',
    emotions: 'Guarded, tense',
    physicalSensations: 'Tightness in jaw and shoulders',
    behaviorAndNeeds:
      'Paused 3 seconds, slowed vocal cadence, named their budget concern, honored need for fairness and clarity.',
    quietWin: 'Held hard stop before dinner prep.',
    positiveConnectionWin:
      'Asked colleague about their upcoming project timeline before diving into logistics.',
  };

  const md = formatDailyLogToMarkdown(daily);
  assert.match(md, /- \*\*Daily Phone Use \(Hours\):\*\* 2\.75 hrs/);
  const parsed = parseWorkbookMarkdown(md);

  assert.equal(parsed.kind, 'daily');
  assert.deepEqual(parsed.data, daily);

  // Verify explicit 0 hours and blank '' round-trip distinctly
  const zeroPhone = createDefaultDailyLog('2026-12-10');
  zeroPhone.morningRoutine.phoneUseHours = 0;
  const zeroParsed = parseWorkbookMarkdown(formatDailyLogToMarkdown(zeroPhone));
  assert.equal(zeroParsed.data.morningRoutine.phoneUseHours, 0);

  const blankPhone = createDefaultDailyLog('2026-12-11');
  blankPhone.morningRoutine.phoneUseHours = '';
  const blankParsed = parseWorkbookMarkdown(formatDailyLogToMarkdown(blankPhone));
  assert.equal(blankParsed.data.morningRoutine.phoneUseHours, '');
});

test('parseDailyLogFromMarkdown imports V1 legacy format cleanly with phoneUseHours defaulting to blank', () => {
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

- **Planned Opportunity / Exercise:** Rehearse structured observation and request script
- **Target Micro-Skill:** Early Vulnerable Expression
- **Desired Outcome / Goal:** Calm delivery
- **Post-Practice Reflection & Outcome Evaluation:** Felt steady on the third try.

## Part C: Evening Debrief — 5 Areas of Unhelpful Thinking

- **1. The Trigger (Pure Observation — what happened?):** Short text from project manager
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
  assert.equal(parsed.morningRoutine.phoneUseHours, '');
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

test('parseDailyLogFromMarkdown imports V2 and V3 formats cleanly', () => {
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

  const parsedV2 = parseDailyLogFromMarkdown(v2Markdown);
  assert.equal(parsedV2.header.date, '2026-12-03');
  assert.equal(parsedV2.header.overallEnergy, 9);
  assert.equal(parsedV2.morningRoutine.phoneUseHours, '');
  assert.equal(parsedV2.morningRoutine.boundaries.personalOpenExit, true);
  assert.deepEqual(parsedV2.tiers.tier2.targetSkills, [
    'Observation-Based Appreciation',
  ]);
  assert.equal(parsedV2.tiers.tier2.cueRead, 'Green');
  assert.equal(parsedV2.tiers.tier2.safetyExitCheck, 'Left zero pressure');
  assert.equal(
    parsedV2.eveningDebrief.positiveConnectionWin,
    'Asked barista about weekend trail run'
  );

  // V3 format (without Daily Phone Use line)
  const v3Markdown = `# Daily Practice & Progressive Tier Log — 2026-12-06

## Daily Header & Bandwidth Check-In

- **Date:** 2026-12-06
- **Sleep, Digestive & Nutrition State:**
  - **Hours Slept:** 7.5
  - **Digestive Comfort (1–10):** 8 / 10
  - **Overall Energy (1–10):** 8 / 10
  - **Yesterday's Eating Cut-Off Time:** 19:45
  - **Yesterday's Foods Eaten:** Soup and sourdough

## Part A: Morning Micro-Routine Intentions & Boundaries

1. **Active Focus Areas Today:** Conflict Resolution, Personal & Social Connections
2. **Primary Micro-Skills Focus Today:** Somatic & Tone Catching
`;

  const parsedV3 = parseDailyLogFromMarkdown(v3Markdown);
  assert.equal(parsedV3.header.date, '2026-12-06');
  assert.equal(parsedV3.header.digestiveComfortScore, 8);
  assert.equal(parsedV3.morningRoutine.phoneUseHours, '');
  assert.deepEqual(parsedV3.morningRoutine.activeFocusAreas, [
    'conflict',
    'personal',
  ]);
});

test('normalizeDailyLog migrates legacy V1/V2/V3 localStorage shapes safely', () => {
  const legacyRaw = {
    date: '2026-11-26',
    hoursSlept: '7.0',
    digestiveComfort: 'Relaxed stomach',
    overallEnergy: '6',
    phoneUseHours: '1.5',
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
      behaviorAndAlternative: 'Used clear observation and request',
      quietWin: 'Hard stop at 5pm',
    },
  };

  const migrated = normalizeDailyLog(legacyRaw);

  assert.equal(migrated.header.date, '2026-11-26');
  assert.equal(migrated.header.digestiveComfortScore, '');
  assert.equal(migrated.header.legacyDigestiveNotes, 'Relaxed stomach');
  assert.equal(migrated.header.overallEnergy, 6);
  assert.equal(migrated.morningRoutine.phoneUseHours, 1.5);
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
  assert.equal(
    migrated.eveningDebrief.behaviorAndNeeds,
    'Used clear observation and request'
  );

  // V3 stored object without phoneUseHours defaults to ''
  const v3Stored = {
    header: { date: '2026-12-05', hoursSlept: '7', digestiveComfortScore: 7 },
    morningRoutine: { activeFocusAreas: ['business'] },
  };
  const migratedV3 = normalizeDailyLog(v3Stored);
  assert.equal(migratedV3.morningRoutine.phoneUseHours, '');
});

test('calculateDailyProgress counts empty vs populated V4 logs including 0 phone hours', () => {
  const empty = createDefaultDailyLog('2026-12-09');
  assert.equal(calculateDailyProgress(empty).totalFields, 30);
  assert.equal(calculateDailyProgress(empty).completedFields, 0);

  empty.header.hoursSlept = '8';
  empty.header.digestiveComfortScore = 8;
  empty.morningRoutine.phoneUseHours = 0;
  empty.morningRoutine.activeFocusAreas = ['business'];
  empty.morningRoutine.primarySkills = ['Grounded Confidence'];
  empty.tiers.tier2.targetSkills = ['Warm Presence & Genuine Curiosity'];
  empty.tiers.tier2.cueRead = 'Green';

  assert.equal(calculateDailyProgress(empty).completedFields, 7);
});

test('computeTrailing7DayPhoneUse merges current log with history and respects trailing 7-day window', () => {
  const hist1 = createDefaultDailyLog('2026-11-30');
  hist1.morningRoutine.phoneUseHours = 6; // outside 7d window ending 2026-12-10
  const hist2 = createDefaultDailyLog('2026-12-05');
  hist2.morningRoutine.phoneUseHours = 2;
  const hist3 = createDefaultDailyLog('2026-12-08');
  hist3.morningRoutine.phoneUseHours = ''; // unlogged day ignored
  const histOverride = createDefaultDailyLog('2026-12-10');
  histOverride.morningRoutine.phoneUseHours = 5; // overridden by currentDailyLog

  const current = createDefaultDailyLog('2026-12-10');
  current.morningRoutine.phoneUseHours = 0; // explicit 0 counts

  const trailing = computeTrailing7DayPhoneUse(
    [hist1, hist2, hist3, histOverride],
    current
  );
  assert.equal(trailing.loggedDays, 2);
  assert.equal(trailing.avgPhoneUseHours, 1);
});

test('analytics engine computes KPIs, phone-use weekly breakdown, eating cut-off comparison, skill usage, and date filters cleanly', () => {
  const day1 = createDefaultDailyLog('2026-12-01'); // Week 2026-11-30 to 2026-12-06
  day1.header.hoursSlept = '8';
  day1.header.digestiveComfortScore = 9;
  day1.header.overallEnergy = 8;
  day1.header.yesterdayEatingCutoffTime = '19:15';
  day1.header.yesterdayFoods = 'Grilled chicken, rice, veggies';
  day1.morningRoutine.phoneUseHours = 2;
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

  const day2 = createDefaultDailyLog('2026-12-04'); // Same Mon-Sun week: avg (2 + 4)/2 = 3
  day2.morningRoutine.phoneUseHours = 4;

  const day3 = createDefaultDailyLog('2026-12-08'); // Next week 2026-12-07 to 2026-12-13
  day3.header.hoursSlept = '6';
  day3.header.digestiveComfortScore = 5;
  day3.header.overallEnergy = 6;
  day3.header.yesterdayEatingCutoffTime = '21:45';
  day3.header.yesterdayFoods = 'Late takeout burger & fries';
  day3.morningRoutine.phoneUseHours = 0; // explicit 0 logged
  day3.workload.startTime = '08:00';
  day3.workload.startTimeMet = true;
  day3.workload.hardStopTime = '17:00';
  day3.workload.hardStopTimeMet = false;
  day3.morningRoutine.activeFocusAreas = ['conflict', 'personal'];
  day3.morningRoutine.primarySkills = ['Somatic & Tone Catching'];
  day3.tiers.tier2.focusArea = 'personal';
  day3.tiers.tier2.targetSkills = ['Warm Presence & Genuine Curiosity'];
  day3.tiers.tier2.cueRead = 'Yellow';
  day3.eveningDebrief.positiveConnectionWin = 'Warm coffee chat';

  const day4 = createDefaultDailyLog('2026-12-09'); // Unlogged phone day
  day4.morningRoutine.phoneUseHours = '';

  const merged = mergeAndDeduplicateDailyLogs([day3, day4], [day2, day1]);
  assert.equal(merged.length, 4);
  assert.equal(merged[0].header.date, '2026-12-01');

  const last7 = filterLogsByDateRange(merged, '7d');
  assert.equal(last7.length, 3);
  assert.equal(last7[0].header.date, '2026-12-04');

  const allSummary = computeAnalyticsSummary(merged);
  assert.equal(allSummary.totalLogs, 4);
  assert.equal(allSummary.avgSleepHours, 7);
  assert.equal(allSummary.avgDigestiveComfort, 7);
  assert.equal(allSummary.avgEnergy, 7);
  assert.equal(allSummary.avgPhoneUseHours, 2); // (2 + 4 + 0) / 3 = 2
  assert.equal(allSummary.phoneUseLoggedDays, 3);
  assert.deepEqual(allSummary.weeklyPhoneUse, [
    {
      weekStart: '2026-11-30',
      weekEnd: '2026-12-06',
      avgPhoneUseHours: 3,
      loggedDays: 2,
    },
    {
      weekStart: '2026-12-07',
      weekEnd: '2026-12-13',
      avgPhoneUseHours: 0,
      loggedDays: 1,
    },
  ]);
  assert.equal(allSummary.trendPoints[0].phoneUseHours, 2);
  assert.equal(allSummary.trendPoints[2].phoneUseHours, 0);
  assert.equal(allSummary.trendPoints[3].phoneUseHours, null);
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
  review.somaticNutritionTakeaway =
    'Early eating cutoffs boosted morning GI by +4 points.';
  review.prioritySkillsNextWeek = allSummary.leastPracticedSkills.map(
    (s) => s.skill
  );
  review.coreAccountabilities = '8:00 PM eating cutoff 6/7 nights.';

  const reportMd = formatWeeklyAnalyticsReportToMarkdown(
    allSummary,
    'All Logged Days',
    review
  );
  assert.match(
    reportMd,
    /# Weekly Analytics & 5-Minute Review Report — Week Of 2026-12-07/
  );
  assert.match(reportMd, /- \*\*Average Phone Use:\*\* 2 hrs\/day \(3 days logged\)/);
  assert.match(reportMd, /### Weekly Phone Use Breakdown/);
  assert.match(reportMd, /\| 2026-11-30 to 2026-12-06 \| 3 \| 2 \|/);
  assert.match(reportMd, /\| 2026-12-07 to 2026-12-13 \| 0 \| 1 \|/);
  assert.match(reportMd, /\| Phone \(hrs\) \| Schedule Met \|/);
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
