import {
  coerceFocusArea,
  coerceFocusAreaList,
  coercePhoneUseHours,
  coerceReciprocityCue,
  coerceScore1To10,
  coerceSkillList,
  createDefaultDailyLog,
  normalizeDailyLog,
  type DailyLogData,
} from './workbook-types';

export type ImportedWorkbookResult = {
  kind: 'daily';
  data: DailyLogData;
};

export class MarkdownImportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MarkdownImportError';
  }
}

function cleanFieldValue(
  raw: string,
  extraPlaceholders: string[] = []
): string {
  const trimmed = raw.trim();
  if (
    trimmed === '' ||
    trimmed === '_Not entered_' ||
    trimmed === '*Not entered*' ||
    extraPlaceholders.includes(trimmed)
  ) {
    return '';
  }
  return trimmed;
}

export function parseDailyLogFromMarkdown(markdown: string): DailyLogData {
  const normalizedNewlines = markdown.replace(/\r\n/g, '\n');
  if (
    !/Daily Practice & Progressive Tier Log/i.test(normalizedNewlines) &&
    !/Daily Header & Bandwidth Check-In/i.test(normalizedNewlines)
  ) {
    throw new MarkdownImportError(
      'This file does not appear to be an exported Daily Practice Log.'
    );
  }

  const result = createDefaultDailyLog('');
  const lines = normalizedNewlines.split('\n');

  type ActiveField = {
    get: () => string;
    set: (val: string) => void;
    extraPlaceholders?: string[];
  };

  let currentSection: string = '';
  let currentTier: keyof DailyLogData['tiers'] | null = null;
  let digestiveRawBuffer = '';
  const activeFieldRef: { current: ActiveField | null } = { current: null };

  const commitActiveField = () => {
    const active = activeFieldRef.current;
    if (!active) return;
    const cleaned = cleanFieldValue(active.get(), active.extraPlaceholders);
    active.set(cleaned);
    activeFieldRef.current = null;
  };

  const setSimpleField = (
    setter: (val: string) => void,
    getter: () => string,
    initialValue: string,
    extraPlaceholders: string[] = []
  ) => {
    commitActiveField();
    setter(initialValue);
    activeFieldRef.current = {
      get: getter,
      set: setter,
      extraPlaceholders,
    };
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Title date fallback
    const titleMatch = trimmed.match(
      /^#\s+Daily Practice & Progressive Tier Log\s+[—-]\s+(.+)$/i
    );
    if (titleMatch) {
      const candidate = cleanFieldValue(titleMatch[1], ['YYYY-MM-DD']);
      if (candidate && !result.header.date) {
        result.header.date = candidate;
      }
      continue;
    }

    // Section headings reset active field and tier
    if (/^##\s+/.test(trimmed)) {
      commitActiveField();
      currentTier = null;
      currentSection = trimmed.replace(/^##\s+/, '').trim().toLowerCase();

      if (currentSection.includes('weekly accountabilities')) {
        setSimpleField(
          (v) => {
            result.weeklyAccountabilities = v;
          },
          () => result.weeklyAccountabilities,
          ''
        );
      }
      continue;
    }

    if (/^###\s+Tier 1:/i.test(trimmed)) {
      commitActiveField();
      currentTier = 'tier1';
      continue;
    }
    if (/^###\s+Tier 2:/i.test(trimmed)) {
      commitActiveField();
      currentTier = 'tier2';
      continue;
    }
    if (/^###\s+Tier 3:/i.test(trimmed)) {
      commitActiveField();
      currentTier = 'tier3';
      continue;
    }
    if (/^###\s+Tier 4:/i.test(trimmed)) {
      commitActiveField();
      currentTier = 'tier4';
      continue;
    }

    // Daily Header & Bandwidth Check-In
    const dateMatch = line.match(/^\s*-\s+\*\*Date:\*\*\s*(.*)$/);
    if (dateMatch) {
      commitActiveField();
      result.header.date = cleanFieldValue(dateMatch[1], ['YYYY-MM-DD']);
      continue;
    }

    if (
      /^\s*-\s+\*\*(Sleep & Physical State|Sleep, Digestive & Nutrition State|Workload Cap Today|Workload Cap & Schedule Anchors):\*\*\s*$/.test(
        line
      )
    ) {
      commitActiveField();
      continue;
    }

    const hoursMatch = line.match(/^\s*-\s+\*\*Hours Slept:\*\*\s*(.*)$/);
    if (hoursMatch) {
      commitActiveField();
      result.header.hoursSlept = cleanFieldValue(hoursMatch[1]);
      continue;
    }

    // V3 numeric or V1/V2 prose Digestive Comfort
    const digestiveV3Match = line.match(
      /^\s*-\s+\*\*Digestive Comfort \(1–10\):\*\*\s*(.*)$/
    );
    const digestiveLegacyMatch = line.match(
      /^\s*-\s+\*\*Digestive Comfort:\*\*\s*(.*)$/
    );
    if (digestiveV3Match || digestiveLegacyMatch) {
      const rawVal = (digestiveV3Match ?? digestiveLegacyMatch)![1];
      setSimpleField(
        (v) => {
          digestiveRawBuffer = v;
          const cleaned = cleanFieldValue(v);
          const parsedScore = coerceScore1To10(cleaned);
          if (parsedScore !== '') {
            result.header.digestiveComfortScore = parsedScore;
            delete result.header.legacyDigestiveNotes;
          } else {
            result.header.digestiveComfortScore = '';
            if (cleaned) {
              result.header.legacyDigestiveNotes = cleaned;
            }
          }
        },
        () => digestiveRawBuffer,
        rawVal
      );
      continue;
    }

    const legacyDigestiveNotesMatch = line.match(
      /^\s*-\s+\*\*Legacy Digestive Notes:\*\*\s*(.*)$/
    );
    if (legacyDigestiveNotesMatch) {
      setSimpleField(
        (v) => {
          result.header.legacyDigestiveNotes = v || undefined;
        },
        () => result.header.legacyDigestiveNotes ?? '',
        legacyDigestiveNotesMatch[1]
      );
      continue;
    }

    const energyMatch = line.match(
      /^\s*-\s+\*\*Overall Energy \(1–10\):\*\*\s*(.*)$/
    );
    if (energyMatch) {
      commitActiveField();
      const rawEnergy = cleanFieldValue(energyMatch[1]);
      result.header.overallEnergy = coerceScore1To10(rawEnergy);
      continue;
    }

    const cutoffTimeMatch = line.match(
      /^\s*-\s+\*\*Yesterday's Eating Cut-Off Time:\*\*\s*(.*)$/
    );
    if (cutoffTimeMatch) {
      commitActiveField();
      result.header.yesterdayEatingCutoffTime = cleanFieldValue(cutoffTimeMatch[1]);
      continue;
    }

    const foodsMatch = line.match(
      /^\s*-\s+\*\*Yesterday's Foods Eaten:\*\*\s*(.*)$/
    );
    if (foodsMatch) {
      setSimpleField(
        (v) => {
          result.header.yesterdayFoods = v;
        },
        () => result.header.yesterdayFoods,
        foodsMatch[1]
      );
      continue;
    }

    // Schedule anchors (supports both V3 checkbox and V1/V2 plain bullet)
    const startTimeMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*Start Time:\*\*\s*(.*)$/
    );
    if (startTimeMatch) {
      commitActiveField();
      result.workload.startTimeMet =
        startTimeMatch[1]?.toLowerCase() === 'x' || false;
      result.workload.startTime = cleanFieldValue(startTimeMatch[2]);
      continue;
    }

    const lunchStartMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*Lunch Start Time:\*\*\s*(.*)$/
    );
    if (lunchStartMatch) {
      commitActiveField();
      result.workload.lunchStartTimeMet =
        lunchStartMatch[1]?.toLowerCase() === 'x' || false;
      result.workload.lunchStartTime = cleanFieldValue(lunchStartMatch[2]);
      continue;
    }

    const lunchEndMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*Lunch End Time:\*\*\s*(.*)$/
    );
    if (lunchEndMatch) {
      commitActiveField();
      result.workload.lunchEndTimeMet =
        lunchEndMatch[1]?.toLowerCase() === 'x' || false;
      result.workload.lunchEndTime = cleanFieldValue(lunchEndMatch[2]);
      continue;
    }

    const hardStopMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*Hard Stop Time:\*\*\s*(.*)$/
    );
    if (hardStopMatch) {
      commitActiveField();
      result.workload.hardStopTimeMet =
        hardStopMatch[1]?.toLowerCase() === 'x' || false;
      result.workload.hardStopTime = cleanFieldValue(hardStopMatch[2]);
      continue;
    }

    const exerciseTimeMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*Exercise Time:\*\*\s*(.*)$/
    );
    if (exerciseTimeMatch) {
      commitActiveField();
      result.workload.exerciseTimeMet =
        exerciseTimeMatch[1]?.toLowerCase() === 'x' || false;
      result.workload.exerciseTime = cleanFieldValue(exerciseTimeMatch[2]);
      continue;
    }

    const adherenceNotesMatch = line.match(
      /^\s*-\s+\*\*Schedule & Cutoff Adherence Notes:\*\*\s*(.*)$/
    );
    if (adherenceNotesMatch) {
      setSimpleField(
        (v) => {
          result.workload.adherenceNotes = v;
        },
        () => result.workload.adherenceNotes,
        adherenceNotesMatch[1]
      );
      continue;
    }

    // Part A: Morning Micro-Routine Intentions & Boundaries
    const phoneUseMatch = line.match(
      /^\s*(?:-\s+|\d+\.\s+)?\*\*Daily Phone Use \(Hours\):\*\*\s*(.*)$/
    );
    if (phoneUseMatch) {
      commitActiveField();
      result.morningRoutine.phoneUseHours = coercePhoneUseHours(
        cleanFieldValue(phoneUseMatch[1])
      );
      continue;
    }

    const activeFocusAreasMatch = line.match(
      /^\s*1\.\s+\*\*Active Focus Areas Today:\*\*\s*(.*)$/
    );
    if (activeFocusAreasMatch) {
      commitActiveField();
      result.morningRoutine.activeFocusAreas = coerceFocusAreaList(
        cleanFieldValue(activeFocusAreasMatch[1])
      );
      continue;
    }

    // Supports V1/V2 "1. Primary Micro-Skill Focus Today:" and V3 "2. Primary Micro-Skills Focus Today:"
    const primarySkillsMatch = line.match(
      /^\s*(?:1|2)\.\s+\*\*Primary Micro-Skills? Focus Today:\*\*\s*(.*)$/
    );
    if (primarySkillsMatch) {
      commitActiveField();
      result.morningRoutine.primarySkills = coerceSkillList(
        cleanFieldValue(primarySkillsMatch[1])
      );
      continue;
    }

    // Legacy V1/V2 single target interaction
    const legacyTargetInteractionMatch = line.match(
      /^\s*2\.\s+\*\*Specific Target Interaction:\*\*\s*(.*)$/
    );
    if (legacyTargetInteractionMatch) {
      setSimpleField(
        (v) => {
          result.morningRoutine.targetInteractions.personal = v;
        },
        () => result.morningRoutine.targetInteractions.personal,
        legacyTargetInteractionMatch[1]
      );
      continue;
    }

    if (
      /^\s*3\.\s+\*\*Target Interactions:\*\*/.test(line) ||
      /^\s*(?:3|4)\.\s+\*\*Boundaries to Maintain Today:\*\*/.test(line)
    ) {
      commitActiveField();
      continue;
    }

    // V3 Focus-aligned target interactions
    const conflictTargetMatch = line.match(
      /^\s*-\s+\*\*Conflict Resolution:\*\*\s*(.*)$/
    );
    if (conflictTargetMatch) {
      setSimpleField(
        (v) => {
          result.morningRoutine.targetInteractions.conflict = v;
        },
        () => result.morningRoutine.targetInteractions.conflict,
        conflictTargetMatch[1]
      );
      continue;
    }

    const personalTargetMatch = line.match(
      /^\s*-\s+\*\*Personal & Social Connections:\*\*\s*(.*)$/
    );
    if (personalTargetMatch) {
      setSimpleField(
        (v) => {
          result.morningRoutine.targetInteractions.personal = v;
        },
        () => result.morningRoutine.targetInteractions.personal,
        personalTargetMatch[1]
      );
      continue;
    }

    const businessTargetMatch = line.match(
      /^\s*-\s+\*\*Client & Business Relationships:\*\*\s*(.*)$/
    );
    if (businessTargetMatch) {
      setSimpleField(
        (v) => {
          result.morningRoutine.targetInteractions.business = v;
        },
        () => result.morningRoutine.targetInteractions.business,
        businessTargetMatch[1]
      );
      continue;
    }

    // V3 Boundaries + Legacy V1/V2 Boundaries
    const conflictBoundaryMatch = line.match(
      /^\s*-\s+\[([xX ])\]\s+\*\*(?:Conflict Resolution Boundary|Digital \/ Texting Boundary):\*\*/
    );
    if (conflictBoundaryMatch) {
      commitActiveField();
      result.morningRoutine.boundaries.conflictPauseAndVoice =
        conflictBoundaryMatch[1].toLowerCase() === 'x';
      continue;
    }

    const personalBoundaryMatch = line.match(
      /^\s*-\s+\[([xX ])\]\s+\*\*(?:Personal & Social Boundary|Open-Exit \/ Zero-Obligation Boundary):\*\*/
    );
    if (personalBoundaryMatch) {
      commitActiveField();
      result.morningRoutine.boundaries.personalOpenExit =
        personalBoundaryMatch[1].toLowerCase() === 'x';
      continue;
    }

    const businessBoundaryMatch = line.match(
      /^\s*-\s+\[([xX ])\]\s+\*\*Client & Business Boundary:\*\*/
    );
    if (businessBoundaryMatch) {
      commitActiveField();
      result.morningRoutine.boundaries.businessValueAndFloor =
        businessBoundaryMatch[1].toLowerCase() === 'x';
      continue;
    }

    const somaticBoundaryMatch = line.match(
      /^\s*-\s+\[([xX ])\]\s+\*\*(?:Somatic Bandwidth Boundary|Pacing \/ Bandwidth Boundary):\*\*/
    );
    if (somaticBoundaryMatch) {
      commitActiveField();
      result.morningRoutine.boundaries.somaticCutoffAndPace =
        somaticBoundaryMatch[1].toLowerCase() === 'x';
      continue;
    }

    const customBoundaryMatch = line.match(
      /^\s*-\s+(?:\[([xX ])\]\s+)?\*\*(?:Custom Boundary Note|Relational \/ Space Boundary):\*\*\s*(.*)$/
    );
    if (customBoundaryMatch) {
      setSimpleField(
        (v) => {
          result.morningRoutine.boundaries.customBoundaryNote = v;
        },
        () => result.morningRoutine.boundaries.customBoundaryNote,
        customBoundaryMatch[2]
      );
      continue;
    }

    // Part B: Tier fields
    if (currentTier) {
      const tierRef = result.tiers[currentTier];

      const tierFocusMatch = line.match(/^\s*-\s+\*\*Focus Area:\*\*\s*(.*)$/);
      if (tierFocusMatch) {
        commitActiveField();
        tierRef.focusArea = coerceFocusArea(cleanFieldValue(tierFocusMatch[1]));
        continue;
      }

      const tierSkillsMatch = line.match(
        /^\s*-\s+\*\*Target Micro-Skills?:\*\*\s*(.*)$/
      );
      if (tierSkillsMatch) {
        commitActiveField();
        tierRef.targetSkills = coerceSkillList(cleanFieldValue(tierSkillsMatch[1]));
        continue;
      }

      const oppMatch = line.match(
        /^\s*-\s+\*\*(?:Planned Opportunity \/ Exercise|Planned Opportunity|Planned or Unplanned Opportunity):\*\*\s*(.*)$/
      );
      if (oppMatch) {
        setSimpleField(
          (v) => {
            tierRef.plannedOpportunity = v;
          },
          () => tierRef.plannedOpportunity,
          oppMatch[1]
        );
        continue;
      }

      const outcomeMatch = line.match(
        /^\s*-\s+\*\*Desired Outcome \/ Goal:\*\*\s*(.*)$/
      );
      if (outcomeMatch) {
        setSimpleField(
          (v) => {
            tierRef.desiredOutcome = v;
          },
          () => tierRef.desiredOutcome,
          outcomeMatch[1]
        );
        continue;
      }

      const reflectionMatch = line.match(
        /^\s*-\s+\*\*Post-(?:Interaction|Practice) Reflection & Outcome Evaluation:\*\*\s*(.*)$/
      );
      if (reflectionMatch) {
        setSimpleField(
          (v) => {
            tierRef.reflection = v;
          },
          () => tierRef.reflection,
          reflectionMatch[1]
        );
        continue;
      }

      const cueReadMatch = line.match(
        /^\s*-\s+\*\*Cue Read \(Reciprocity Calibration\):\*\*\s*(.*)$/
      );
      if (cueReadMatch) {
        commitActiveField();
        tierRef.cueRead = coerceReciprocityCue(cleanFieldValue(cueReadMatch[1]));
        continue;
      }

      const safetyExitMatch = line.match(
        /^\s*-\s+\*\*Safety & Exit Check:\*\*\s*(.*)$/
      );
      if (safetyExitMatch) {
        setSimpleField(
          (v) => {
            tierRef.safetyExitCheck = v;
          },
          () => tierRef.safetyExitCheck,
          safetyExitMatch[1]
        );
        continue;
      }
    }

    // Part C: Evening Debrief
    const triggerMatch = line.match(
      /^\s*-\s+\*\*1\.\s+The Trigger[^*]*\*\*\s*(.*)$/
    );
    if (triggerMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.trigger = v;
        },
        () => result.eveningDebrief.trigger,
        triggerMatch[1]
      );
      continue;
    }

    const thoughtsMatch = line.match(
      /^\s*-\s+\*\*2\.\s+My Thoughts[^*]*\*\*\s*(.*)$/
    );
    if (thoughtsMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.thoughts = v;
        },
        () => result.eveningDebrief.thoughts,
        thoughtsMatch[1]
      );
      continue;
    }

    const emotionsMatch = line.match(
      /^\s*-\s+\*\*3\.\s+My Emotions[^*]*\*\*\s*(.*)$/
    );
    if (emotionsMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.emotions = v;
        },
        () => result.eveningDebrief.emotions,
        emotionsMatch[1]
      );
      continue;
    }

    const sensationsMatch = line.match(
      /^\s*-\s+\*\*4\.\s+Physical Sensations[^*]*\*\*\s*(.*)$/
    );
    if (sensationsMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.physicalSensations = v;
        },
        () => result.eveningDebrief.physicalSensations,
        sensationsMatch[1]
      );
      continue;
    }

    const behaviorMatch = line.match(
      /^\s*-\s+\*\*5\.\s+My Behavior[^*]*\*\*\s*(.*)$/
    );
    if (behaviorMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.behaviorAndNeeds = v;
        },
        () => result.eveningDebrief.behaviorAndNeeds,
        behaviorMatch[1]
      );
      continue;
    }

    const quietWinMatch = line.match(
      /^\s*-\s+\*\*One Quiet Win From Today:\*\*\s*(.*)$/
    );
    if (quietWinMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.quietWin = v;
        },
        () => result.eveningDebrief.quietWin,
        quietWinMatch[1]
      );
      continue;
    }

    const connectionWinMatch = line.match(
      /^\s*-\s+\*\*One Positive Connection Win:\*\*\s*(.*)$/
    );
    if (connectionWinMatch) {
      setSimpleField(
        (v) => {
          result.eveningDebrief.positiveConnectionWin = v;
        },
        () => result.eveningDebrief.positiveConnectionWin,
        connectionWinMatch[1]
      );
      continue;
    }

    // Continuation line for multi-line textarea fields
    if (activeFieldRef.current) {
      const prev = activeFieldRef.current.get();
      activeFieldRef.current.set(prev ? `${prev}\n${line}` : line);
    }
  }

  commitActiveField();
  return normalizeDailyLog(result);
}

export function parseWorkbookMarkdown(markdown: string): ImportedWorkbookResult {
  const normalized = markdown.replace(/\r\n/g, '\n');

  if (
    /Daily Practice & Progressive Tier Log/i.test(normalized) ||
    /Daily Header & Bandwidth Check-In/i.test(normalized)
  ) {
    return {
      kind: 'daily',
      data: parseDailyLogFromMarkdown(normalized),
    };
  }

  throw new MarkdownImportError(
    'Could not recognize this Markdown file. Please select a Daily Practice Log .md file exported from this workbook.'
  );
}
