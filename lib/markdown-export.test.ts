import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultDailyLog,
  createDefaultWeeklyCalibration,
  normalizeDailyLog,
  normalizeWeeklyCalibration,
} from './workbook-types';
import {
  formatDailyLogToMarkdown,
  formatWeeklyCalibrationToMarkdown,
  calculateDailyProgress,
  calculateWeeklyProgress,
} from './markdown-export';
import {
  MarkdownImportError,
  parseDailyLogFromMarkdown,
  parseWeeklyCalibrationFromMarkdown,
  parseWorkbookMarkdown,
} from './markdown-import';

test('formatDailyLogToMarkdown renders split physical/schedule fields, Pillar 2 boundaries, cues, and wins cleanly', () => {
  const daily = createDefaultDailyLog('2026-11-22');
  daily.hoursSlept = '7.5';
  daily.digestiveComfort = 'Calm, settled after breakfast';
  daily.overallEnergy = '8';
  daily.startTime = '08:00';
  daily.lunchStartTime = '12:00';
  daily.lunchEndTime = '12:45';
  daily.hardStopTime = '17:30';
  daily.exerciseTime = '18:00';
  daily.primaryMicroSkillFocus = 'Warm Presence & Genuine Curiosity';
  daily.specificTargetInteraction = 'Afternoon coffee run & peer sync';
  daily.boundaries.digitalTexting = true;
  daily.boundaries.relationalSpaceChecked = true;
  daily.boundaries.relationalSpaceNote = 'Pause 5 seconds before replying to urgent texts';
  daily.boundaries.openExitZeroObligation = true;
  daily.tiers.tier1.plannedOpportunity = 'Rehearse observation-based compliment aloud';
  daily.tiers.tier1.targetMicroSkill = 'Observation-Based Appreciation';
  daily.tiers.tier1.postReflection = 'Felt natural and unhurried';
  daily.tiers.tier2.cueRead = 'Green';
  daily.tiers.tier2.safetyExitCheck = 'Kept pace relaxed with easy exit';
  daily.eveningDebrief.quietWin = 'Paused before replying to a blunt email';
  daily.eveningDebrief.positiveConnectionWin = 'Shared genuine appreciation with barista';

  const md = formatDailyLogToMarkdown(daily);

  assert.match(md, /# Daily Practice & Progressive Tier Log — 2026-11-22/);
  assert.match(md, /\*\*Hours Slept:\*\* 7\.5/);
  assert.match(md, /\*\*Digestive Comfort:\*\* Calm, settled after breakfast/);
  assert.match(md, /\*\*Overall Energy \(1–10\):\*\* 8 \/ 10/);
  assert.match(md, /\*\*Start Time:\*\* 08:00/);
  assert.match(md, /\*\*Primary Micro-Skill Focus Today:\*\* Warm Presence & Genuine Curiosity/);
  assert.match(md, /- \[x\] \*\*Digital \/ Texting Boundary:\*\*/);
  assert.match(md, /- \[ \] \*\*Pacing \/ Bandwidth Boundary:\*\*/);
  assert.match(md, /- \[x\] \*\*Relational \/ Space Boundary:\*\* Pause 5 seconds/);
  assert.match(md, /- \[x\] \*\*Open-Exit \/ Zero-Obligation Boundary:\*\*/);
  assert.match(md, /\*\*Cue Read \(Reciprocity Calibration\):\*\* Green — Engaged/);
  assert.match(md, /\*\*Safety & Exit Check:\*\* Kept pace relaxed with easy exit/);
  assert.match(md, /\*\*One Quiet Win From Today:\*\* Paused before replying/);
  assert.match(md, /\*\*One Positive Connection Win:\*\* Shared genuine appreciation/);
});

test('formatWeeklyCalibrationToMarkdown escapes pipes/newlines and renders Pillar 2 audit and dual-mode redo', () => {
  const weekly = createDefaultWeeklyCalibration('2026-11-22');
  weekly.primaryWeeklyTheme = 'Playful Banter With an Open Exit';
  weekly.tiers.tier3.plannedOpportunities = 'Line 1\nLine 2 | pipe';
  weekly.tiers.tier3.targetSkill = 'Empathy Before Education';
  weekly.tiers.tier3.outcomeAchieved = 'Yes';
  weekly.tiers.tier3.reflection = 'Waited for the exhale before explaining.';
  weekly.connectionAudit.easiestPositiveInteractions = 'Low-stakes barista banter';
  weekly.connectionAudit.anxietyVsRealityCheck = 'People smiled back warmly';
  weekly.connectionAudit.boundaryCueCalibration = 'Honored Yellow cue at gym cleanly';
  weekly.redo.mode = 'connection';
  weekly.redo.connectionSituation = 'Climbing gym warm-up';
  weekly.redo.whatHeldMeBack = 'Stayed in task mode';
  weekly.redo.observationAppreciation = 'Loved your focus on that crux';
  weekly.redo.playfulFollowUp = 'Looks like you have that sequence dialed';
  weekly.redo.cleanOpenExit = 'Enjoy the rest of your session!';

  const md = formatWeeklyCalibrationToMarkdown(weekly);

  assert.match(md, /# Weekly Practice & Calibration — Week Of 2026-11-22/);
  assert.match(md, /Line 1<br \/>Line 2 \\\| pipe/);
  assert.match(md, /\*\*Primary Weekly Micro-Skill Theme:\*\* Playful Banter With an Open Exit/);
  assert.match(md, /### Connection, Warmth & Safety Audit/);
  assert.match(md, /1\. \*\*Easiest Positive Interactions This Week:\*\* Low-stakes barista banter/);
  assert.match(md, /- \*\*Mode:\*\* Connection Rehearsal/);
  assert.match(md, /### Connection Rehearsal/);
  assert.match(md, /- \*\*Observation-Based Opener or Appreciation:\*\* Loved your focus/);
  assert.match(md, /- \*\*Clean, Open Exit \(If Yellow\/Red Cue\):\*\* Enjoy the rest of your session!/);
});

test('progress calculators count core and Pillar 2 fields accurately without crashing on empty states', () => {
  const emptyDaily = createDefaultDailyLog('2026-11-22');
  assert.equal(calculateDailyProgress(emptyDaily).completedFields, 0);

  emptyDaily.hoursSlept = '8';
  emptyDaily.boundaries.openExitZeroObligation = true;
  emptyDaily.tiers.tier2.cueRead = 'Green';
  emptyDaily.eveningDebrief.positiveConnectionWin = 'Warm laugh with friend';
  assert.equal(calculateDailyProgress(emptyDaily).completedFields, 4);

  const emptyWeekly = createDefaultWeeklyCalibration('2026-11-22');
  assert.equal(calculateWeeklyProgress(emptyWeekly).completedFields, 0);

  emptyWeekly.primaryWeeklyTheme = 'Grounded Confidence';
  emptyWeekly.connectionAudit.anxietyVsRealityCheck = 'Warm reception';
  emptyWeekly.redo.mode = 'connection';
  emptyWeekly.redo.cleanOpenExit = 'Have a great week!';
  assert.equal(calculateWeeklyProgress(emptyWeekly).completedFields, 3);
  assert.equal(calculateWeeklyProgress(emptyWeekly).totalFields, 25);
});

test('normalizers migrate V1/legacy or partial objects safely with Pillar 2 defaults', () => {
  const legacyDaily = normalizeDailyLog({
    date: '2026-11-20',
    tiers: {
      tier1: {
        plannedOpportunity: 'Legacy plan',
        targetMicroSkill: 'Not A Valid Skill' as unknown as '',
        desiredOutcome: '',
        postReflection: '',
      } as unknown as ReturnType<typeof createDefaultDailyLog>['tiers']['tier1'],
      tier2: {
        plannedOpportunity: '',
        targetMicroSkill: 'Empathy Before Education',
        desiredOutcome: '',
        postReflection: '',
      } as unknown as ReturnType<typeof createDefaultDailyLog>['tiers']['tier2'],
      tier3: {
        plannedOpportunity: '',
        targetMicroSkill: 'Grounded Confidence',
        desiredOutcome: '',
        postReflection: '',
      } as unknown as ReturnType<typeof createDefaultDailyLog>['tiers']['tier3'],
      tier4: {
        plannedOpportunity: '',
        targetMicroSkill: '',
        desiredOutcome: '',
        postReflection: '',
      } as unknown as ReturnType<typeof createDefaultDailyLog>['tiers']['tier4'],
    },
  });

  assert.equal(legacyDaily.date, '2026-11-20');
  assert.equal(legacyDaily.hoursSlept, '');
  assert.equal(legacyDaily.boundaries.openExitZeroObligation, false);
  assert.equal(legacyDaily.tiers.tier1.targetMicroSkill, '');
  assert.equal(legacyDaily.tiers.tier1.cueRead, '');
  assert.equal(legacyDaily.tiers.tier1.safetyExitCheck, '');
  assert.equal(legacyDaily.tiers.tier2.targetMicroSkill, 'Empathy Before Education');
  assert.equal(legacyDaily.tiers.tier3.targetMicroSkill, 'Grounded Confidence');
  assert.equal(legacyDaily.eveningDebrief.positiveConnectionWin, '');

  const legacyWeekly = normalizeWeeklyCalibration({
    weekOf: '2026-11-16',
    primaryWeeklyTheme: 'Bad Theme' as unknown as '',
  });
  assert.equal(legacyWeekly.weekOf, '2026-11-16');
  assert.equal(legacyWeekly.primaryWeeklyTheme, '');
  assert.equal(legacyWeekly.redo.mode, 'conflict');
  assert.equal(legacyWeekly.connectionAudit.easiestPositiveInteractions, '');
  assert.equal(legacyWeekly.redo.cleanOpenExit, '');
});

test('parseDailyLogFromMarkdown performs lossless V2 round-trip including multiline text and Pillar 2 fields', () => {
  const original = createDefaultDailyLog('2026-11-24');
  original.hoursSlept = '7.5';
  original.digestiveComfort = 'Calm morning\nLight tension after lunch';
  original.overallEnergy = '7';
  original.startTime = '08:30';
  original.lunchStartTime = '12:15';
  original.lunchEndTime = '13:00';
  original.hardStopTime = '17:30';
  original.exerciseTime = '18:15';
  original.primaryMicroSkillFocus = 'Observation-Based Appreciation';
  original.specificTargetInteraction = 'Weekly budget review\nWith project lead';
  original.boundaries.digitalTexting = true;
  original.boundaries.pacingBandwidth = true;
  original.boundaries.relationalSpaceChecked = false;
  original.boundaries.relationalSpaceNote = 'Pause before replying to Slack threads';
  original.boundaries.openExitZeroObligation = true;
  original.tiers.tier1.plannedOpportunity = 'Script opening line\nRead aloud twice';
  original.tiers.tier1.targetMicroSkill = 'Somatic & Tone Catching';
  original.tiers.tier1.desiredOutcome = 'Steady vocal pace';
  original.tiers.tier1.postReflection = 'Breath felt grounded';
  original.tiers.tier1.cueRead = 'N/A';
  original.tiers.tier1.safetyExitCheck = 'Practiced solo out loud';
  original.tiers.tier4.plannedOpportunity = 'Coffee chat invitation';
  original.tiers.tier4.targetMicroSkill = 'Playful Banter With an Open Exit';
  original.tiers.tier4.desiredOutcome = 'Warm invitation with zero pressure';
  original.tiers.tier4.postReflection = 'Left easy open exit cleanly';
  original.tiers.tier4.cueRead = 'Yellow';
  original.tiers.tier4.safetyExitCheck = 'Noticed brief answer\nWrapped up gracefully';
  original.eveningDebrief.trigger = 'Client asked for same-day change';
  original.eveningDebrief.thoughts = 'They do not respect my schedule';
  original.eveningDebrief.emotions = 'Anxious, tense';
  original.eveningDebrief.physicalSensations = 'Tight jaw and shoulders';
  original.eveningDebrief.behaviorAndAlternative =
    'Paused 5 seconds.\nOffered tomorrow at 10 AM instead.';
  original.eveningDebrief.quietWin = 'Did not fire off a defensive reply';
  original.eveningDebrief.positiveConnectionWin = 'Gave sincere compliment on design\nDropped hook cleanly';

  const md = formatDailyLogToMarkdown(original);
  const parsed = parseDailyLogFromMarkdown(md);

  assert.deepEqual(parsed, original);
});

test('parseWeeklyCalibrationFromMarkdown performs lossless V2 round-trip including dual-mode redo and connection audit', () => {
  const original = createDefaultWeeklyCalibration('2026-11-22');
  original.primaryWeeklyTheme = 'Grounded Confidence';
  original.tiers.tier1.plannedOpportunities = 'Complete 3 trigger logs\nReview notes | Sunday';
  original.tiers.tier1.targetSkill = 'Somatic & Tone Catching';
  original.tiers.tier1.desiredGoal = 'Catch jaw tension\nBefore speaking';
  original.tiers.tier1.outcomeAchieved = 'Yes';
  original.tiers.tier1.reflection = 'Caught tension early | twice';
  original.tiers.tier4.plannedOpportunities = 'Initiate playful banter at climbing gym';
  original.tiers.tier4.targetSkill = 'Playful Banter With an Open Exit';
  original.tiers.tier4.desiredGoal = 'One toss, one pause';
  original.tiers.tier4.outcomeAchieved = 'Partial';
  original.tiers.tier4.reflection = 'Kept tone light and respected Yellow cue';
  original.audit.recurringTriggers = 'Late afternoon fatigue\nLast-minute schedule shifts';
  original.audit.somaticBandwidthCorrelation = 'Lower patience when lunch was delayed';
  original.audit.unspokenDiscomforts = 'Need clearer handoff expectations';
  original.connectionAudit.easiestPositiveInteractions = 'Neighborhood coffee shop\nClimbing gym';
  original.connectionAudit.anxietyVsRealityCheck = 'Expected awkwardness, got warm smiles';
  original.connectionAudit.boundaryCueCalibration = 'Exited smoothly on first Yellow cue';
  original.redo.mode = 'connection';
  original.redo.context = 'Thursday afternoon status call';
  original.redo.actualResponse = 'Spoke quickly and defended the timeline';
  original.redo.observation = 'When you asked why the report was still pending';
  original.redo.feeling = 'I felt overwhelmed and tense';
  original.redo.need = 'because I need clarity and realistic pacing';
  original.redo.request = 'Would you be willing to review priorities together?';
  original.redo.connectionSituation = 'Bookstore browse on Saturday';
  original.redo.whatHeldMeBack = 'Worried I would interrupt';
  original.redo.observationAppreciation = 'Noticed you picked up that travel memoir\nGreat pick';
  original.redo.playfulFollowUp = 'Are you planning an adventure or armchair traveling?';
  original.redo.cleanOpenExit = 'Enjoy the rest of your weekend!';
  original.evaluation.steadinessMoment1 = 'Paused 5 seconds before replying to email';
  original.evaluation.steadinessMoment2 = 'Took full 45-minute lunch walk';
  original.evaluation.steadinessMoment3 = 'Smiled warmly and moved on after brief reply';
  original.evaluation.concreteAdjustment = 'Block 15-minute buffer before 4 PM calls';
  original.evaluation.selfEmpathyStatement = 'Honoring steadiness\nAnd sustainable care';

  const md = formatWeeklyCalibrationToMarkdown(original);
  const parsed = parseWeeklyCalibrationFromMarkdown(md);

  assert.deepEqual(parsed, original);
});

test('importers remain 100% backward-compatible with previously exported V1 Markdown files', () => {
  const v1DailyMarkdown = `# Daily Practice & Progressive Tier Log — 2026-11-20

## Daily Header & Bandwidth Check-In

- **Date:** 2026-11-20
- **Sleep & Physical State:**
  - **Hours Slept:** 7
  - **Digestive Comfort:** Settled
  - **Overall Energy (1–10):** 6 / 10
- **Workload Cap Today:**
  - **Start Time:** 08:30
  - **Lunch Start Time:** 12:00
  - **Lunch End Time:** 12:45
  - **Hard Stop Time:** 17:00
  - **Exercise Time:** 17:30

## Part A: Morning Micro-Routine Intentions & Boundaries

1. **Primary Micro-Skill Focus Today:** Empathy Before Education
2. **Specific Target Interaction:** Afternoon check-in
3. **Boundaries to Maintain Today:**
   - [x] **Digital / Texting Boundary:** Keep texts strictly logistical and warm; move any sensitive or nuanced topics to voice/in-person.
   - [ ] **Pacing / Bandwidth Boundary:** Protect meal breaks, exercise, and solo wind-down time without overcommitting.
   - [x] **Relational / Space Boundary:** Take 10 min walk before dinner

## Part B: Daily Progressive Practice Across All Four Tiers

### Tier 1: Solo Rehearsal (Written or Spoken Practice)

- **Planned Opportunity / Exercise:** Write out NVC observation
- **Target Micro-Skill:** Observation Without Evaluation
- **Desired Outcome / Goal:** Pure facts only
- **Post-Interaction Reflection & Outcome Evaluation:** Kept it factual

### Tier 4: High-Stakes / Friction (Feedback, Disagreement, or Emotional Activation)

- **Planned or Unplanned Opportunity:** Scope pushback
- **Target Micro-Skill:** Somatic & Tone Catching
- **Desired Outcome / Goal:** Slow breath before speaking
- **Post-Interaction Reflection & Outcome Evaluation:** Caught jaw tension

## Part C: Evening Debrief — 5 Areas of Unhelpful Thinking

- **1. The Trigger (Pure Observation — what happened?):** Late email
- **2. My Thoughts (What story or evaluation did my mind create?):** They ignore boundaries
- **3. My Emotions (What feelings came up underneath?):** Frustrated
- **4. Physical Sensations (Where did I feel it in my body?):** Tight chest
- **5. My Behavior & Constructive Alternative (How did I respond, and what unmet need was I trying to meet?):** Waited until morning
- **One Quiet Win From Today:** Protected evening rest
`;

  const parsedDaily = parseDailyLogFromMarkdown(v1DailyMarkdown);
  assert.equal(parsedDaily.date, '2026-11-20');
  assert.equal(parsedDaily.primaryMicroSkillFocus, 'Empathy Before Education');
  assert.equal(parsedDaily.boundaries.openExitZeroObligation, false);
  assert.equal(parsedDaily.tiers.tier1.cueRead, '');
  assert.equal(parsedDaily.tiers.tier4.postReflection, 'Caught jaw tension');
  assert.equal(parsedDaily.eveningDebrief.quietWin, 'Protected evening rest');
  assert.equal(parsedDaily.eveningDebrief.positiveConnectionWin, '');

  const v1WeeklyMarkdown = `# Weekly Practice & Calibration — Week Of 2026-11-16

## Weekly Header

- **Week Of:** 2026-11-16
- **Primary Weekly Micro-Skill Theme:** Early Vulnerable Expression

## Part A: Weekly Progressive Practice Opportunity Map & Completion Log

| Tier | Planned Weekly Opportunities | Target Micro-Skill & Desired Goal | Post-Interaction Reflection & Goal Achievement Evaluation |
| --- | --- | --- | --- |
| **Tier 1: Solo** | Practice requests | **Skill:** Early Vulnerable Expression<br />**Goal:** Stay non-demanding | **Outcome Achieved?** Yes<br />**Reflection:** Clear and calm |
| **Tier 2: Low-Stakes** | _Not entered_ | **Skill:** _Not entered_<br />**Goal:** _Not entered_ | **Outcome Achieved?** _Not entered_<br />**Reflection:** _Not entered_ |
| **Tier 3: Trusted Circle** | _Not entered_ | **Skill:** _Not entered_<br />**Goal:** _Not entered_ | **Outcome Achieved?** _Not entered_<br />**Reflection:** _Not entered_ |
| **Tier 4: High-Stakes** | _Not entered_ | **Skill:** _Not entered_<br />**Goal:** _Not entered_ | **Outcome Achieved?** _Not entered_<br />**Reflection:** _Not entered_ |

## Part B: Weekly Trigger & Bandwidth Audit

1. **Recurring Triggers:** Late lunches
2. **Somatic & Bandwidth Correlation:** Skipped breaks lowered patience
3. **Unspoken Discomforts Check:** Schedule buffer

## Part C: The Weekly Script "Redo"

- **Context:** Friday wrap-up
- **What I Actually Said or Did:** Snapped briefly
- **Constructive "Redo" Script:**
  - **1. Observation** *(When I saw/heard...)*: When the call ran 20m over
  - **2. Feeling** *(I felt...)*: I felt stretched thin
  - **3. Need** *(because I value/need...)*: because I need predictable rest
  - **4. Request** *(Would you be willing to...?)*: Can we cap Friday calls at 4 PM?

## Part D: Weekly Evaluation Without Shame

1. **Three Moments of Steadiness:**
   - 1. Took lunch away from desk
   - 2. Paused on Slack
   - 3. Owned my mistake calmly
2. **One Concrete Adjustment for Next Week:** Calendar buffer
3. **Self-Empathy Statement:** Doing steady work one day at a time
`;

  const parsedWeekly = parseWeeklyCalibrationFromMarkdown(v1WeeklyMarkdown);
  assert.equal(parsedWeekly.weekOf, '2026-11-16');
  assert.equal(parsedWeekly.primaryWeeklyTheme, 'Early Vulnerable Expression');
  assert.equal(parsedWeekly.tiers.tier1.outcomeAchieved, 'Yes');
  assert.equal(parsedWeekly.redo.mode, 'conflict');
  assert.equal(parsedWeekly.redo.request, 'Can we cap Friday calls at 4 PM?');
  assert.equal(parsedWeekly.connectionAudit.easiestPositiveInteractions, '');
  assert.equal(parsedWeekly.redo.cleanOpenExit, '');
});

test('parseWorkbookMarkdown auto-detects daily vs weekly and throws MarkdownImportError on unrecognized files', () => {
  const dailyMd = formatDailyLogToMarkdown(createDefaultDailyLog('2026-11-24'));
  const weeklyMd = formatWeeklyCalibrationToMarkdown(createDefaultWeeklyCalibration('2026-11-22'));

  assert.equal(parseWorkbookMarkdown(dailyMd).kind, 'daily');
  assert.equal(parseWorkbookMarkdown(weeklyMd).kind, 'weekly');

  assert.throws(
    () => parseWorkbookMarkdown('# Random Notes\n\nJust some unrelated text.'),
    MarkdownImportError
  );
});
