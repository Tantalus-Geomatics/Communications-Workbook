'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  BookMarked,
  Check,
  FileDown,
  FileUp,
  Printer,
  RotateCcw,
  Smartphone,
  Target,
  X,
} from 'lucide-react';
import type { ImportFeedback } from './WorkbookShell';
import {
  coercePhoneUseHours,
  LIFE_FOCUS_AREA_LABELS,
  LIFE_FOCUS_AREA_SHORT_LABELS,
  type DailyLogData,
  type DailyTierEntry,
  type LifeFocusArea,
  type MicroSkillName,
  type ReciprocityCue,
} from '@/lib/workbook-types';
import {
  PILLAR_1_SKILLS,
  PILLAR_2_SKILLS,
  PRACTICE_TIERS,
} from '@/lib/workbook-data';
import { computeTrailing7DayPhoneUse } from '@/lib/analytics';
import {
  calculateDailyProgress,
  downloadMarkdownFile,
  formatDailyLogToMarkdown,
} from '@/lib/markdown-export';

interface DailyPracticeFormProps {
  data: DailyLogData;
  historyLogs: DailyLogData[];
  weeklyAccountabilities: string;
  onWeeklyAccountabilitiesChange: (value: string) => void;
  onChange: (updater: (prev: DailyLogData) => DailyLogData) => void;
  onSaveToHistory: () => void;
  onClear: () => void;
  isHydrated: boolean;
  desktopRefOpen: boolean;
  mobileRefOpen: boolean;
  onToggleDesktopRef: () => void;
  onToggleMobileRef: () => void;
  onImportMarkdown: (content: string, filename: string) => void;
  importFeedback: ImportFeedback | null;
  onDismissImportFeedback: () => void;
}

const FOCUS_AREA_OPTIONS: LifeFocusArea[] = ['conflict', 'personal', 'business'];

const RECIPROCITY_CUE_OPTIONS: Array<{
  value: ReciprocityCue;
  label: string;
}> = [
  { value: 'N/A', label: 'N/A' },
  { value: 'Green', label: 'Green — Engaged' },
  { value: 'Yellow', label: 'Yellow — Neutral/Polite' },
  { value: 'Red', label: 'Red — Boundary/Exit' },
];

const SCORE_1_TO_10_LABELS: Array<{ value: number; label: string }> = [
  { value: 1, label: '1 — Very Low / Discomfort' },
  { value: 2, label: '2 — Very Poor' },
  { value: 3, label: '3 — Poor' },
  { value: 4, label: '4 — Subdued / Mild Discomfort' },
  { value: 5, label: '5 — Moderate / Neutral' },
  { value: 6, label: '6 — Steady' },
  { value: 7, label: '7 — Good' },
  { value: 8, label: '8 — Strong / Comfortable' },
  { value: 9, label: '9 — Very Strong' },
  { value: 10, label: '10 — Optimal / Restored' },
];

const ENERGY_OPTIONS: Array<{ value: number; label: string }> = [
  { value: 1, label: '1 — Depleted' },
  { value: 2, label: '2 — Very Low' },
  { value: 3, label: '3 — Low' },
  { value: 4, label: '4 — Subdued' },
  { value: 5, label: '5 — Moderate' },
  { value: 6, label: '6 — Steady' },
  { value: 7, label: '7 — Good' },
  { value: 8, label: '8 — Strong' },
  { value: 9, label: '9 — Energized' },
  { value: 10, label: '10 — Restored' },
];

const SCHEDULE_ANCHOR_FIELDS: Array<{
  timeKey:
    | 'startTime'
    | 'lunchStartTime'
    | 'lunchEndTime'
    | 'hardStopTime'
    | 'exerciseTime';
  metKey:
    | 'startTimeMet'
    | 'lunchStartTimeMet'
    | 'lunchEndTimeMet'
    | 'hardStopTimeMet'
    | 'exerciseTimeMet';
  label: string;
  id: string;
}> = [
  { timeKey: 'startTime', metKey: 'startTimeMet', label: 'Start Time', id: 'daily-start-time' },
  {
    timeKey: 'lunchStartTime',
    metKey: 'lunchStartTimeMet',
    label: 'Lunch Start Time',
    id: 'daily-lunch-start',
  },
  {
    timeKey: 'lunchEndTime',
    metKey: 'lunchEndTimeMet',
    label: 'Lunch End Time',
    id: 'daily-lunch-end',
  },
  {
    timeKey: 'hardStopTime',
    metKey: 'hardStopTimeMet',
    label: 'Hard Stop Time',
    id: 'daily-hard-stop',
  },
  {
    timeKey: 'exerciseTime',
    metKey: 'exerciseTimeMet',
    label: 'Exercise Time',
    id: 'daily-exercise-time',
  },
];

const inputBaseClass =
  'w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#1D5C59] focus:outline-none focus:ring-2 focus:ring-[#1D5C59]/20';

const resizableTextareaClass = `${inputBaseClass} print:hidden resize-y min-h-[44px] leading-relaxed`;

function toggleSkillInList(
  current: MicroSkillName[],
  skill: MicroSkillName
): MicroSkillName[] {
  if (current.includes(skill)) {
    return current.filter((item) => item !== skill);
  }
  return [...current, skill];
}

function toggleFocusAreaInList(
  current: LifeFocusArea[],
  area: LifeFocusArea
): LifeFocusArea[] {
  if (current.includes(area)) {
    return current.filter((item) => item !== area);
  }
  return [...current, area];
}

export default function DailyPracticeForm({
  data,
  historyLogs,
  weeklyAccountabilities,
  onWeeklyAccountabilitiesChange,
  onChange,
  onSaveToHistory,
  onClear,
  isHydrated,
  desktopRefOpen,
  mobileRefOpen,
  onToggleDesktopRef,
  onToggleMobileRef,
  onImportMarkdown,
  importFeedback,
  onDismissImportFeedback,
}: DailyPracticeFormProps) {
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [savedHistoryNotice, setSavedHistoryNotice] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const progress = calculateDailyProgress(data);
  const trailingPhoneStats = useMemo(
    () => computeTrailing7DayPhoneUse(historyLogs, data),
    [historyLogs, data]
  );

  const updateTierField = <K extends keyof DailyTierEntry>(
    tierKey: keyof DailyLogData['tiers'],
    field: K,
    value: DailyTierEntry[K]
  ) => {
    onChange((prev) => ({
      ...prev,
      tiers: {
        ...prev.tiers,
        [tierKey]: {
          ...prev.tiers[tierKey],
          [field]: value,
        },
      },
    }));
  };

  const handleDownloadMarkdown = () => {
    const markdown = formatDailyLogToMarkdown({
      ...data,
      weeklyAccountabilities:
        weeklyAccountabilities || data.weeklyAccountabilities,
    });
    const dateSlug = data.header.date.trim() || 'undated';
    downloadMarkdownFile(`daily-practice-log-${dateSlug}.md`, markdown);
    setExportNotice('Markdown exported');
    window.setTimeout(() => setExportNotice(null), 2500);
  };

  const handleSaveHistoryClick = () => {
    onSaveToHistory();
    setSavedHistoryNotice(true);
    window.setTimeout(() => setSavedHistoryNotice(false), 2500);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleConfirmClear = () => {
    onClear();
    onDismissImportFeedback();
    setConfirmingClear(false);
  };

  const handleImportFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      onImportMarkdown(content, file.name);
    } finally {
      event.target.value = '';
    }
  };

  const activeFocusSet = new Set(data.morningRoutine.activeFocusAreas);

  return (
    <div className="print-container max-w-4xl mx-auto space-y-8 pb-16">
      {/* Top Page Header & Action Bar */}
      <header className="space-y-4 border-b border-[#CBD5E1] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
          <div className="flex items-center gap-2 font-medium">
            <span className="font-semibold text-[#1D5C59]">Section 2</span>
            <span aria-hidden="true">·</span>
            <span>Daily Practice, Somatic &amp; Progressive Tier Log</span>
          </div>
          <div className="no-print flex items-center gap-3 font-mono tabular-nums">
            <span className="font-medium text-[#334155]">
              {progress.completedFields}/{progress.totalFields} fields logged
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1D5C59]">
              {isHydrated ? 'Auto-saved locally' : 'Loading saved log'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Daily Practice &amp; Somatic Log
            </h2>
            <p className="text-sm leading-relaxed text-[#334155] max-w-2xl">
              Review your <strong className="font-semibold text-[#0F172A]">weekly accountabilities</strong>,
              check sleep, nutrition &amp; schedule anchors, spend{' '}
              <strong className="font-semibold text-[#0F172A]">2 minutes in the morning</strong>{' '}
              setting intentions, and return for{' '}
              <strong className="font-semibold text-[#0F172A]">8 minutes in the evening</strong>.
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleDesktopRef}
              aria-expanded={desktopRefOpen}
              className={`hidden xl:inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59] ${
                desktopRefOpen
                  ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A]'
                  : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:bg-[#F1F5F9]'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>{desktopRefOpen ? 'Hide Quick Reference' : 'Quick Reference'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMobileRef}
              aria-expanded={mobileRefOpen}
              className={`xl:hidden inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59] ${
                mobileRefOpen
                  ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A]'
                  : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:bg-[#F1F5F9]'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>{mobileRefOpen ? 'Hide Quick Reference' : 'Quick Reference'}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveHistoryClick}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#99D5CF] bg-[#F1F8F7] px-3.5 py-2 text-xs font-semibold text-[#134E4A] hover:bg-[#E2F1EF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              {savedHistoryNotice ? (
                <Check className="h-3.5 w-3.5 text-[#1D5C59]" />
              ) : (
                <BookmarkPlus className="h-3.5 w-3.5 text-[#1D5C59]" />
              )}
              <span>
                {savedHistoryNotice ? 'Saved to History' : 'Save Log to History'}
              </span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".md,.markdown,text/markdown,text/plain"
              aria-label="Import Markdown daily log file"
              onChange={handleImportFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              <FileUp className="h-3.5 w-3.5 text-[#1D5C59]" />
              <span>Import Markdown</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              {exportNotice ? (
                <Check className="h-3.5 w-3.5 text-[#1D5C59]" />
              ) : (
                <FileDown className="h-3.5 w-3.5 text-[#334155]" />
              )}
              <span>{exportNotice ?? 'Download as Markdown'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D5C59] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#164745] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Download as PDF</span>
            </button>

            {!confirmingClear ? (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:border-[#C9A39A] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Form</span>
              </button>
            ) : (
              <div
                role="group"
                aria-label="Confirm clearing daily form"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2C2BA] bg-[#FDF6F4] px-2.5 py-1.5"
              >
                <AlertCircle className="h-3.5 w-3.5 text-[#9A3412] shrink-0" />
                <span className="text-xs font-medium text-[#7C2D12] whitespace-nowrap">
                  Reset today?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="rounded px-2 py-0.5 text-xs font-semibold bg-[#9A3412] text-white hover:bg-[#7C2D12] whitespace-nowrap"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="rounded px-2 py-0.5 text-xs font-medium text-[#334155] hover:bg-white whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {importFeedback && (
        <div
          role={importFeedback.type === 'error' ? 'alert' : 'status'}
          className={`no-print flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
            importFeedback.type === 'error'
              ? 'border-[#E2C2BA] bg-[#FDF6F4] text-[#9A3412]'
              : 'border-[#99D5CF] bg-[#F1F8F7] text-[#134E4A]'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {importFeedback.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <Check className="h-4 w-4 shrink-0" />
            )}
            <span>{importFeedback.message}</span>
          </div>
          <button
            type="button"
            onClick={onDismissImportFeedback}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-black/5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
        {/* Synced Weekly Accountabilities Card */}
        <section
          aria-labelledby="daily-weekly-accountabilities-heading"
          className="print-section rounded-xl border border-[#99D5CF] bg-[#F4FAF9] p-5 sm:p-6 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#1D5C59]" />
              <h3
                id="daily-weekly-accountabilities-heading"
                className="text-sm font-bold text-[#134E4A]"
              >
                Weekly Accountabilities (Synced with 5-Min Weekly Plan)
              </h3>
            </div>
            <span className="text-[11px] font-medium text-[#1D5C59]">
              Edits sync live between Daily &amp; Weekly tabs
            </span>
          </div>
          <label htmlFor="daily-weekly-accountabilities" className="sr-only">
            Weekly Accountabilities
          </label>
          <textarea
            id="daily-weekly-accountabilities"
            rows={2}
            value={weeklyAccountabilities}
            onChange={(e) => onWeeklyAccountabilitiesChange(e.target.value)}
            placeholder="Your core focus commitments for this week (e.g., 8:00 PM eating cutoff, 3x exercise, open-exit invitations, hold pricing & scope boundaries)..."
            className={resizableTextareaClass}
          />
          <div className="hidden print:block print-field-value text-sm">
            {weeklyAccountabilities || ' '}
          </div>
        </section>

        {/* Daily Header, Somatic/Nutrition & Schedule Anchors */}
        <section
          aria-labelledby="daily-header-heading"
          className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-6"
        >
          <div className="border-b border-[#E2E8F0] pb-3">
            <h3 id="daily-header-heading" className="text-lg font-bold text-[#0F172A]">
              Daily Header, Somatic &amp; Nutrition Check-In
            </h3>
            <p className="text-xs text-[#475569] mt-0.5">
              <em>
                Tone reactivity and GI flare-ups often trace directly to late eating cutoffs, low sleep, or missed lunch anchors.
              </em>
            </p>
          </div>

          {/* Date, Sleep, GI Score, Energy, Eating Cutoff & Foods */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[#1E3A5F]">
              Date, Sleep, Digestive Comfort &amp; Nutrition Carryover
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="daily-date"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Date
                </label>
                <input
                  id="daily-date"
                  type="date"
                  value={data.header.date}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      header: { ...prev.header, date: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} font-mono tabular-nums`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="daily-hours-slept"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Hours Slept
                </label>
                <input
                  id="daily-hours-slept"
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={data.header.hoursSlept}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      header: { ...prev.header, hoursSlept: e.target.value },
                    }))
                  }
                  placeholder="e.g., 7.5"
                  className={`${inputBaseClass} font-mono tabular-nums`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="daily-digestive-score"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Digestive Comfort (1–10)
                </label>
                <select
                  id="daily-digestive-score"
                  value={
                    data.header.digestiveComfortScore === ''
                      ? ''
                      : String(data.header.digestiveComfortScore)
                  }
                  onChange={(e) => {
                    const val = e.target.value
                      ? Number.parseInt(e.target.value, 10)
                      : '';
                    onChange((prev) => ({
                      ...prev,
                      header: {
                        ...prev.header,
                        digestiveComfortScore: val,
                      },
                    }));
                  }}
                  className={inputBaseClass}
                >
                  <option value="">Select 1–10...</option>
                  {SCORE_1_TO_10_LABELS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="daily-overall-energy"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Overall Energy (1–10)
                </label>
                <select
                  id="daily-overall-energy"
                  value={
                    data.header.overallEnergy === ''
                      ? ''
                      : String(data.header.overallEnergy)
                  }
                  onChange={(e) => {
                    const val = e.target.value
                      ? Number.parseInt(e.target.value, 10)
                      : '';
                    onChange((prev) => ({
                      ...prev,
                      header: { ...prev.header, overallEnergy: val },
                    }));
                  }}
                  className={inputBaseClass}
                >
                  <option value="">Select 1–10...</option>
                  {ENERGY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {data.header.legacyDigestiveNotes && (
                <div className="sm:col-span-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#334155]">
                  <span className="font-semibold text-[#0F172A]">
                    Legacy Digestive Note (from V1/V2 log):{' '}
                  </span>
                  <span>{data.header.legacyDigestiveNotes}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="daily-eating-cutoff"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Yesterday&apos;s Eating Cut-Off Time
                </label>
                <input
                  id="daily-eating-cutoff"
                  type="time"
                  value={data.header.yesterdayEatingCutoffTime}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      header: {
                        ...prev.header,
                        yesterdayEatingCutoffTime: e.target.value,
                      },
                    }))
                  }
                  className={`${inputBaseClass} font-mono tabular-nums`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="daily-yesterday-foods"
                  className="block text-xs font-semibold text-[#1E293B]"
                >
                  Yesterday&apos;s Foods Eaten
                </label>
                <textarea
                  id="daily-yesterday-foods"
                  rows={2}
                  value={data.header.yesterdayFoods}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      header: {
                        ...prev.header,
                        yesterdayFoods: e.target.value,
                      },
                    }))
                  }
                  placeholder="Note meals, late snacks, caffeine, dairy/trigger foods, or hydration for GI correlation..."
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.header.yesterdayFoods || ' '}
                </div>
              </div>
            </div>
          </div>

          {/* Workload Cap & Daily Schedule Anchors with Met Checkboxes */}
          <div className="space-y-4 pt-3 border-t border-[#E2E8F0]">
            <div>
              <h4 className="text-xs font-bold text-[#1E3A5F]">
                Workload Cap &amp; Daily Schedule Anchors
              </h4>
              <p className="text-xs text-[#475569] mt-0.5">
                Log your planned times and check off each anchor you met for your weekly adherence score.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SCHEDULE_ANCHOR_FIELDS.map((anchor) => {
                const timeValue = data.workload[anchor.timeKey];
                const metValue = data.workload[anchor.metKey];
                return (
                  <div
                    key={anchor.id}
                    className={`rounded-lg border p-3 space-y-2 transition-colors ${
                      metValue
                        ? 'border-[#99D5CF] bg-[#F1F8F7]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC]'
                    }`}
                  >
                    <label
                      htmlFor={anchor.id}
                      className="block text-xs font-semibold text-[#1E293B]"
                    >
                      {anchor.label}
                    </label>
                    <input
                      id={anchor.id}
                      type="time"
                      value={timeValue}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          workload: {
                            ...prev.workload,
                            [anchor.timeKey]: e.target.value,
                          },
                        }))
                      }
                      className={`${inputBaseClass} font-mono tabular-nums`}
                    />
                    <label
                      htmlFor={`${anchor.id}-met`}
                      className="flex items-center gap-2 pt-0.5 text-xs font-medium text-[#1E293B] cursor-pointer"
                    >
                      <input
                        id={`${anchor.id}-met`}
                        type="checkbox"
                        checked={metValue}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            workload: {
                              ...prev.workload,
                              [anchor.metKey]: e.target.checked,
                            },
                          }))
                        }
                        className="h-3.5 w-3.5 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                      />
                      <span className={metValue ? 'font-semibold text-[#134E4A]' : ''}>
                        Met cutoff / target
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="daily-adherence-notes"
                className="block text-xs font-semibold text-[#1E293B]"
              >
                Schedule &amp; Cutoff Adherence Notes
              </label>
              <textarea
                id="daily-adherence-notes"
                rows={2}
                value={data.workload.adherenceNotes}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    workload: {
                      ...prev.workload,
                      adherenceNotes: e.target.value,
                    },
                  }))
                }
                placeholder="Note what helped keep hard stop / lunch intact, or what pushed past cutoff..."
                className={resizableTextareaClass}
              />
              <div className="hidden print:block print-field-value text-sm">
                {data.workload.adherenceNotes || ' '}
              </div>
            </div>
          </div>
        </section>

        {/* Part A: Morning Micro-Routine Intentions & Boundaries */}
        <section
          aria-labelledby="daily-part-a-heading"
          className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-6"
        >
          <div className="space-y-1 border-b border-[#E2E8F0] pb-4">
            <div className="text-xs font-bold text-[#1D5C59]">
              Part A · 2 Minutes Morning
            </div>
            <h3 id="daily-part-a-heading" className="text-lg font-bold text-[#0F172A]">
              Morning Micro-Routine Intentions &amp; Boundaries
            </h3>
          </div>

          {/* Daily Phone Use Recorder + 7-Day Rolling Average */}
          <div className="rounded-lg border border-[#C7D7EA] bg-[#EFF4FA]/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-[#1E3A5F]" />
                <label
                  htmlFor="morning-phone-use-hours"
                  className="text-xs font-bold text-[#1E3A5F]"
                >
                  Daily Phone Use (Hours)
                </label>
              </div>
              <span
                data-testid="weekly-phone-avg-badge"
                className="inline-flex items-center rounded-full border border-[#99D5CF] bg-white px-2.5 py-0.5 text-[11px] font-semibold font-mono tabular-nums text-[#134E4A]"
              >
                {trailingPhoneStats.avgPhoneUseHours !== null
                  ? `7-Day Avg: ${trailingPhoneStats.avgPhoneUseHours} hrs/day (${trailingPhoneStats.loggedDays} day${trailingPhoneStats.loggedDays === 1 ? '' : 's'} logged)`
                  : 'No phone use logged in last 7 days'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <input
                  id="morning-phone-use-hours"
                  type="number"
                  min="0"
                  max="24"
                  step="0.25"
                  value={
                    data.morningRoutine.phoneUseHours === ''
                      ? ''
                      : String(data.morningRoutine.phoneUseHours)
                  }
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (raw === '' && e.currentTarget.validity.badInput) {
                      return;
                    }
                    const nextVal =
                      raw === '' ? '' : coercePhoneUseHours(raw);
                    if (raw !== '' && nextVal === '') return;
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        phoneUseHours: nextVal,
                      },
                    }));
                  }}
                  placeholder="e.g., 2.5"
                  className={`${inputBaseClass} font-mono tabular-nums print:hidden`}
                />
                <div className="hidden print:block print-field-value text-sm font-mono tabular-nums">
                  {typeof data.morningRoutine.phoneUseHours === 'number'
                    ? `${data.morningRoutine.phoneUseHours} hrs`
                    : ' '}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#334155]">
                Log yesterday&apos;s or today&apos;s screen time in hours (0–24). Updates your trailing 7-day average automatically.
              </p>
            </div>
          </div>

          {/* 1. Active Focus Areas Today */}
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-bold text-[#1E293B]">
              1. Active Focus Areas Today (Select all that apply)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {FOCUS_AREA_OPTIONS.map((area) => {
                const checked = activeFocusSet.has(area);
                return (
                  <label
                    key={area}
                    htmlFor={`morning-focus-${area}`}
                    className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]'
                    }`}
                  >
                    <input
                      id={`morning-focus-${area}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onChange((prev) => ({
                          ...prev,
                          morningRoutine: {
                            ...prev.morningRoutine,
                            activeFocusAreas: toggleFocusAreaInList(
                              prev.morningRoutine.activeFocusAreas,
                              area
                            ),
                          },
                        }))
                      }
                      className="h-4 w-4 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                    />
                    <span>{LIFE_FOCUS_AREA_LABELS[area]}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Multi-Select Primary Micro-Skills */}
          <fieldset className="space-y-3">
            <legend className="text-xs font-bold text-[#1E293B]">
              2. Primary Micro-Skills Focus Today (Multi-select; selected skills pin to the top of Quick Reference)
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#9A3412]">
                  Pillar 1: Steadiness &amp; Conflict (Skills 1–4)
                </p>
                <div className="space-y-1.5">
                  {PILLAR_1_SKILLS.map((skill) => {
                    const checked = data.morningRoutine.primarySkills.includes(
                      skill.name
                    );
                    return (
                      <label
                        key={skill.id}
                        htmlFor={`morning-skill-${skill.id}`}
                        className={`flex items-start gap-2.5 rounded-md border px-3 py-2 text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A] font-semibold'
                            : 'border-transparent bg-white text-[#1E293B] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <input
                          id={`morning-skill-${skill.id}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            onChange((prev) => ({
                              ...prev,
                              morningRoutine: {
                                ...prev.morningRoutine,
                                primarySkills: toggleSkillInList(
                                  prev.morningRoutine.primarySkills,
                                  skill.name
                                ),
                              },
                            }))
                          }
                          className="mt-0.5 h-3.5 w-3.5 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                        />
                        <span>
                          {skill.number}. {skill.name}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#1D5C59]">
                  Pillar 2: Warmth &amp; Playful Connection (Skills 5–8)
                </p>
                <div className="space-y-1.5">
                  {PILLAR_2_SKILLS.map((skill) => {
                    const checked = data.morningRoutine.primarySkills.includes(
                      skill.name
                    );
                    return (
                      <label
                        key={skill.id}
                        htmlFor={`morning-skill-${skill.id}`}
                        className={`flex items-start gap-2.5 rounded-md border px-3 py-2 text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A] font-semibold'
                            : 'border-transparent bg-white text-[#1E293B] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <input
                          id={`morning-skill-${skill.id}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            onChange((prev) => ({
                              ...prev,
                              morningRoutine: {
                                ...prev.morningRoutine,
                                primarySkills: toggleSkillInList(
                                  prev.morningRoutine.primarySkills,
                                  skill.name
                                ),
                              },
                            }))
                          }
                          className="mt-0.5 h-3.5 w-3.5 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                        />
                        <span>
                          {skill.number}. {skill.name}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </fieldset>

          {/* 3. Dedicated Target Interactions across the 3 Life Focus Areas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#1E293B]">
              3. Specific Target Interactions by Focus Area
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                className={`space-y-1.5 rounded-lg border p-3.5 ${
                  activeFocusSet.has('conflict')
                    ? 'border-[#C9A39A] bg-[#FDF6F4]/60'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <label
                  htmlFor="daily-target-conflict"
                  className="block text-xs font-bold text-[#9A3412]"
                >
                  Conflict Resolution
                </label>
                <textarea
                  id="daily-target-conflict"
                  rows={2}
                  value={data.morningRoutine.targetInteractions.conflict}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        targetInteractions: {
                          ...prev.morningRoutine.targetInteractions,
                          conflict: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Any tense check-in, disagreement, or early 24-hr boundary conversation..."
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.morningRoutine.targetInteractions.conflict || ' '}
                </div>
              </div>

              <div
                className={`space-y-1.5 rounded-lg border p-3.5 ${
                  activeFocusSet.has('personal')
                    ? 'border-[#99D5CF] bg-[#F1F8F7]/70'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <label
                  htmlFor="daily-target-personal"
                  className="block text-xs font-bold text-[#134E4A]"
                >
                  Personal &amp; Social Connections
                </label>
                <textarea
                  id="daily-target-personal"
                  rows={2}
                  value={data.morningRoutine.targetInteractions.personal}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        targetInteractions: {
                          ...prev.morningRoutine.targetInteractions,
                          personal: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Friends, group outings, shared spaces, playful banter, or open-exit invite..."
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.morningRoutine.targetInteractions.personal || ' '}
                </div>
              </div>

              <div
                className={`space-y-1.5 rounded-lg border p-3.5 ${
                  activeFocusSet.has('business')
                    ? 'border-[#93B4D8] bg-[#EFF4FA]/70'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <label
                  htmlFor="daily-target-business"
                  className="block text-xs font-bold text-[#1E3A5F]"
                >
                  Client &amp; Business Relationships
                </label>
                <textarea
                  id="daily-target-business"
                  rows={2}
                  value={data.morningRoutine.targetInteractions.business}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        targetInteractions: {
                          ...prev.morningRoutine.targetInteractions,
                          business: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Client call, scope/fee boundary, staff rapport, or schedule follow-up..."
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.morningRoutine.targetInteractions.business || ' '}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Focus-Aligned Boundaries */}
          <fieldset className="space-y-3">
            <legend className="text-xs font-bold text-[#1E293B]">
              4. Boundaries to Maintain Today
            </legend>

            <div className="space-y-2.5 pt-1">
              <label
                htmlFor="boundary-conflict-voice"
                className="flex items-start gap-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 cursor-pointer hover:border-[#94A3B8] transition-colors"
              >
                <input
                  id="boundary-conflict-voice"
                  type="checkbox"
                  checked={data.morningRoutine.boundaries.conflictPauseAndVoice}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        boundaries: {
                          ...prev.morningRoutine.boundaries,
                          conflictPauseAndVoice: e.target.checked,
                        },
                      },
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                />
                <span className="text-sm leading-relaxed text-[#1E293B]">
                  <strong className="font-semibold text-[#9A3412]">
                    Conflict Resolution Boundary:{' '}
                  </strong>
                  Pause 3s on jaw tightness;{' '}
                  <em>move any sensitive or nuanced topics off text to voice or in-person.</em>
                </span>
              </label>

              <label
                htmlFor="boundary-personal-exit"
                className="flex items-start gap-3 rounded-lg border border-[#D3E5E3] bg-[#F4F9F8] p-3.5 cursor-pointer hover:border-[#99D5CF] transition-colors"
              >
                <input
                  id="boundary-personal-exit"
                  type="checkbox"
                  checked={data.morningRoutine.boundaries.personalOpenExit}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        boundaries: {
                          ...prev.morningRoutine.boundaries,
                          personalOpenExit: e.target.checked,
                        },
                      },
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                />
                <span className="text-sm leading-relaxed text-[#1E293B]">
                  <strong className="font-semibold text-[#134E4A]">
                    Personal &amp; Social Boundary:{' '}
                  </strong>
                  Lead with other-focused curiosity &amp; names; offer an open exit and{' '}
                  <em>honor Yellow/Red cues immediately.</em>
                </span>
              </label>

              <label
                htmlFor="boundary-business-floor"
                className="flex items-start gap-3 rounded-lg border border-[#C7D7EA] bg-[#EFF4FA]/70 p-3.5 cursor-pointer hover:border-[#93B4D8] transition-colors"
              >
                <input
                  id="boundary-business-floor"
                  type="checkbox"
                  checked={data.morningRoutine.boundaries.businessValueAndFloor}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        boundaries: {
                          ...prev.morningRoutine.boundaries,
                          businessValueAndFloor: e.target.checked,
                        },
                      },
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                />
                <span className="text-sm leading-relaxed text-[#1E293B]">
                  <strong className="font-semibold text-[#1E3A5F]">
                    Client &amp; Business Boundary:{' '}
                  </strong>
                  Calm, downward-inflecting peer pace; lead with empathy while{' '}
                  <em>holding pricing &amp; scope boundaries.</em>
                </span>
              </label>

              <label
                htmlFor="boundary-somatic-cutoff"
                className="flex items-start gap-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 cursor-pointer hover:border-[#94A3B8] transition-colors"
              >
                <input
                  id="boundary-somatic-cutoff"
                  type="checkbox"
                  checked={data.morningRoutine.boundaries.somaticCutoffAndPace}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        boundaries: {
                          ...prev.morningRoutine.boundaries,
                          somaticCutoffAndPace: e.target.checked,
                        },
                      },
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                />
                <span className="text-sm leading-relaxed text-[#1E293B]">
                  <strong className="font-semibold text-[#0F172A]">
                    Somatic Bandwidth Boundary:{' '}
                  </strong>
                  Honor lunch, exercise, hard work stop, and evening eating cutoff{' '}
                  <em>without overcommitting.</em>
                </span>
              </label>

              <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 space-y-2">
                <label
                  htmlFor="boundary-custom-note"
                  className="block text-xs font-bold text-[#0F172A]"
                >
                  Custom Boundary / Space Note
                </label>
                <textarea
                  id="boundary-custom-note"
                  rows={2}
                  value={data.morningRoutine.boundaries.customBoundaryNote}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      morningRoutine: {
                        ...prev.morningRoutine,
                        boundaries: {
                          ...prev.morningRoutine.boundaries,
                          customBoundaryNote: e.target.value,
                        },
                      },
                    }))
                  }
                  placeholder="Write any specific personal, business, or relational boundary you are honoring today..."
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.morningRoutine.boundaries.customBoundaryNote || ' '}
                </div>
              </div>
            </div>
          </fieldset>
        </section>

        {/* Part B: Daily Progressive Practice Across All Four Tiers */}
        <section aria-labelledby="daily-part-b-heading" className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#1E3A5F]">
              Part B · Morning Plan &amp; Post-Interaction Review
            </div>
            <h3 id="daily-part-b-heading" className="text-lg font-bold text-[#0F172A]">
              Daily Progressive Practice Across All Four Tiers
            </h3>
            <p className="text-sm text-[#334155]">
              Identify <strong className="font-semibold text-[#0F172A]">one opportunity in each tier</strong>,
              tag its <strong className="font-semibold text-[#0F172A]">Focus Area</strong> and{' '}
              <em>one or more target micro-skills</em>, then log your outcome and cue calibration.
            </p>
          </div>

          <div className="space-y-5">
            {PRACTICE_TIERS.map((tier) => {
              const tierEntry = data.tiers[tier.id];
              return (
                <div
                  key={tier.id}
                  className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                    <h4 className="text-base font-bold text-[#0F172A]">
                      {tier.dailyTitle}
                    </h4>
                    <span className="text-xs font-semibold text-[#1E3A5F]">
                      {tier.environment}
                    </span>
                  </div>

                  {/* Focus Area Pill Selector + Multi-Select Micro-Skills */}
                  <div className="space-y-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-[#1E293B]">
                        Focus Area
                      </span>
                      <div
                        role="group"
                        aria-label={`${tier.shortName} focus area`}
                        className="flex flex-wrap gap-2"
                      >
                        {FOCUS_AREA_OPTIONS.map((area) => {
                          const selected = tierEntry.focusArea === area;
                          return (
                            <button
                              key={area}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                updateTierField(
                                  tier.id,
                                  'focusArea',
                                  selected ? '' : area
                                )
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59] ${
                                selected
                                  ? 'border-[#1D5C59] bg-[#1D5C59] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9]'
                              }`}
                            >
                              {LIFE_FOCUS_AREA_SHORT_LABELS[area]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-[#1E293B]">
                        Target Micro-Skills (Multi-select)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
                        {[...PILLAR_1_SKILLS, ...PILLAR_2_SKILLS].map((skill) => {
                          const checked = tierEntry.targetSkills.includes(
                            skill.name
                          );
                          return (
                            <label
                              key={skill.id}
                              htmlFor={`${tier.id}-skill-${skill.id}`}
                              className={`flex items-start gap-2 rounded-md border px-2.5 py-1.5 text-[11px] leading-snug cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A] font-semibold'
                                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1]'
                              }`}
                            >
                              <input
                                id={`${tier.id}-skill-${skill.id}`}
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  updateTierField(
                                    tier.id,
                                    'targetSkills',
                                    toggleSkillInList(
                                      tierEntry.targetSkills,
                                      skill.name
                                    )
                                  )
                                }
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                              />
                              <span>
                                {skill.number}. {skill.name}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`daily-${tier.id}-opportunity`}
                        className="block text-xs font-bold text-[#1E293B]"
                      >
                        {tier.dailyOpportunityLabel}
                      </label>
                      <textarea
                        id={`daily-${tier.id}-opportunity`}
                        rows={2}
                        value={tierEntry.plannedOpportunity}
                        onChange={(e) =>
                          updateTierField(
                            tier.id,
                            'plannedOpportunity',
                            e.target.value
                          )
                        }
                        placeholder={tier.dailyOpportunityPlaceholder}
                        className={resizableTextareaClass}
                      />
                      <div className="hidden print:block print-field-value text-sm">
                        {tierEntry.plannedOpportunity || ' '}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`daily-${tier.id}-goal`}
                        className="block text-xs font-bold text-[#1E293B]"
                      >
                        Desired Outcome / Goal
                      </label>
                      <textarea
                        id={`daily-${tier.id}-goal`}
                        rows={2}
                        value={tierEntry.desiredOutcome}
                        onChange={(e) =>
                          updateTierField(tier.id, 'desiredOutcome', e.target.value)
                        }
                        placeholder="What does a grounded, constructive outcome look like?"
                        className={resizableTextareaClass}
                      />
                      <div className="hidden print:block print-field-value text-sm">
                        {tierEntry.desiredOutcome || ' '}
                      </div>
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                      <label
                        htmlFor={`daily-${tier.id}-reflection`}
                        className="block text-xs font-bold text-[#1D5C59]"
                      >
                        Post-Interaction Reflection &amp; Outcome Evaluation
                      </label>
                      <textarea
                        id={`daily-${tier.id}-reflection`}
                        rows={2}
                        value={tierEntry.reflection}
                        onChange={(e) =>
                          updateTierField(tier.id, 'reflection', e.target.value)
                        }
                        placeholder={tier.dailyReflectionPlaceholder}
                        className={resizableTextareaClass}
                      />
                      <div className="hidden print:block print-field-value text-sm">
                        {tierEntry.reflection || ' '}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`daily-${tier.id}-cue`}
                        className="block text-xs font-bold text-[#134E4A]"
                      >
                        Cue Read (Reciprocity Calibration)
                      </label>
                      <select
                        id={`daily-${tier.id}-cue`}
                        value={tierEntry.cueRead}
                        onChange={(e) =>
                          updateTierField(
                            tier.id,
                            'cueRead',
                            e.target.value as ReciprocityCue
                          )
                        }
                        className={inputBaseClass}
                      >
                        <option value="">Select cue (optional)...</option>
                        {RECIPROCITY_CUE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`daily-${tier.id}-safety-exit`}
                        className="block text-xs font-bold text-[#134E4A]"
                      >
                        Safety &amp; Exit Check
                      </label>
                      <textarea
                        id={`daily-${tier.id}-safety-exit`}
                        rows={2}
                        value={tierEntry.safetyExitCheck}
                        onChange={(e) =>
                          updateTierField(
                            tier.id,
                            'safetyExitCheck',
                            e.target.value
                          )
                        }
                        placeholder="Did I keep pacing unhurried, avoid over-explaining, and leave an easy exit?"
                        className={resizableTextareaClass}
                      />
                      <div className="hidden print:block print-field-value text-sm">
                        {tierEntry.safetyExitCheck || ' '}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Part C: Evening Debrief — 5 Areas of Unhelpful Thinking */}
        <section
          aria-labelledby="daily-part-c-heading"
          className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-5"
        >
          <div className="space-y-1 border-b border-[#E2E8F0] pb-4">
            <div className="text-xs font-bold text-[#9A3412]">
              Part C · 8 Minutes Evening
            </div>
            <h3 id="daily-part-c-heading" className="text-lg font-bold text-[#0F172A]">
              Evening Debrief — 5 Areas of Unhelpful Thinking
            </h3>
            <p className="text-sm text-[#334155]">
              Log one moment today where you felt{' '}
              <strong className="font-semibold text-[#9A3412]">
                annoyed, rushed, anxious, or defensive
              </strong>
              —or one moment where you{' '}
              <em>successfully caught a trigger early.</em>
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="debrief-trigger"
                className="block text-xs font-bold text-[#1E293B]"
              >
                1. The Trigger (<em>Pure Observation — what happened?</em>)
              </label>
              <textarea
                id="debrief-trigger"
                rows={2}
                value={data.eveningDebrief.trigger}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    eveningDebrief: {
                      ...prev.eveningDebrief,
                      trigger: e.target.value,
                    },
                  }))
                }
                placeholder="Describe only what a video camera would record: specific words, actions, and timing."
                className={resizableTextareaClass}
              />
              <div className="hidden print:block print-field-value text-sm">
                {data.eveningDebrief.trigger || ' '}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="debrief-thoughts"
                className="block text-xs font-bold text-[#1E293B]"
              >
                2. My Thoughts (<em>What story or evaluation did my mind create?</em>)
              </label>
              <textarea
                id="debrief-thoughts"
                rows={2}
                value={data.eveningDebrief.thoughts}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    eveningDebrief: {
                      ...prev.eveningDebrief,
                      thoughts: e.target.value,
                    },
                  }))
                }
                placeholder="Notice any mind-reading, labels, or 'always/never' stories."
                className={resizableTextareaClass}
              />
              <div className="hidden print:block print-field-value text-sm">
                {data.eveningDebrief.thoughts || ' '}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="debrief-emotions"
                  className="block text-xs font-bold text-[#1E293B]"
                >
                  3. My Emotions (<em>What feelings came up underneath?</em>)
                </label>
                <textarea
                  id="debrief-emotions"
                  rows={2}
                  value={data.eveningDebrief.emotions}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      eveningDebrief: {
                        ...prev.eveningDebrief,
                        emotions: e.target.value,
                      },
                    }))
                  }
                  placeholder="e.g., hurt, fear, frustration, sadness, pressure"
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.eveningDebrief.emotions || ' '}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="debrief-sensations"
                  className="block text-xs font-bold text-[#1E293B]"
                >
                  4. Physical Sensations (<em>Where did I feel it in my body?</em>)
                </label>
                <textarea
                  id="debrief-sensations"
                  rows={2}
                  value={data.eveningDebrief.physicalSensations}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      eveningDebrief: {
                        ...prev.eveningDebrief,
                        physicalSensations: e.target.value,
                      },
                    }))
                  }
                  placeholder="e.g., jaw tightness, shallow breath, stomach knot"
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.eveningDebrief.physicalSensations || ' '}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="debrief-behavior"
                className="block text-xs font-bold text-[#1E293B]"
              >
                5. My Behavior, Unmet Need &amp; Constructive Alternative (
                <em>How did I respond, and what unmet need was I trying to meet?</em>)
              </label>
              <textarea
                id="debrief-behavior"
                rows={3}
                value={data.eveningDebrief.behaviorAndNeeds}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    eveningDebrief: {
                      ...prev.eveningDebrief,
                      behaviorAndNeeds: e.target.value,
                    },
                  }))
                }
                placeholder="Identify the underlying need (e.g., respect, ease, clarity) and a constructive phrasing alternative."
                className={resizableTextareaClass}
              />
              <div className="hidden print:block print-field-value text-sm">
                {data.eveningDebrief.behaviorAndNeeds || ' '}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 rounded-lg bg-[#F1F8F7] p-4 border border-[#D3E5E3]">
                <label
                  htmlFor="debrief-quiet-win"
                  className="block text-xs font-bold text-[#134E4A]"
                >
                  One Quiet Win From Today
                </label>
                <textarea
                  id="debrief-quiet-win"
                  rows={2}
                  value={data.eveningDebrief.quietWin}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      eveningDebrief: {
                        ...prev.eveningDebrief,
                        quietWin: e.target.value,
                      },
                    }))
                  }
                  placeholder="Acknowledge one moment you showed steadiness, restraint, or self-care"
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.eveningDebrief.quietWin || ' '}
                </div>
              </div>

              <div className="space-y-1.5 rounded-lg bg-[#EFF4FA] p-4 border border-[#C7D7EA]">
                <label
                  htmlFor="debrief-connection-win"
                  className="block text-xs font-bold text-[#1E3A5F]"
                >
                  One Positive Connection Win
                </label>
                <textarea
                  id="debrief-connection-win"
                  rows={2}
                  value={data.eveningDebrief.positiveConnectionWin}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      eveningDebrief: {
                        ...prev.eveningDebrief,
                        positiveConnectionWin: e.target.value,
                      },
                    }))
                  }
                  placeholder="Note one warm, curious, playful, or grounded interaction—or a client/peer rapport win"
                  className={resizableTextareaClass}
                />
                <div className="hidden print:block print-field-value text-sm">
                  {data.eveningDebrief.positiveConnectionWin || ' '}
                </div>
              </div>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
}
