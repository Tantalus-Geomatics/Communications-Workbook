'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  BookmarkPlus,
  BookMarked,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  FileDown,
  FileUp,
  History,
  Printer,
  RotateCcw,
  Smartphone,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  Utensils,
  X,
} from 'lucide-react';
import type { ImportFeedback } from './WorkbookShell';
import {
  LIFE_FOCUS_AREA_LABELS,
  type AnalyticsDateRange,
  type DailyLogData,
  type MicroSkillName,
  type WeeklyReviewPlan,
} from '@/lib/workbook-types';
import { PILLAR_1_SKILLS, PILLAR_2_SKILLS } from '@/lib/workbook-data';
import {
  computeAnalyticsSummary,
  filterLogsByDateRange,
  sortDailyLogsChronologically,
  type DailyTrendPoint,
} from '@/lib/analytics';
import {
  downloadMarkdownFile,
  formatWeeklyAnalyticsReportToMarkdown,
} from '@/lib/markdown-export';

interface AnalyticsAndWeeklyViewProps {
  historyLogs: DailyLogData[];
  weeklyReview: WeeklyReviewPlan;
  weeklyAccountabilities: string;
  onWeeklyAccountabilitiesChange: (value: string) => void;
  onWeeklyReviewChange: (
    updater: (prev: WeeklyReviewPlan) => WeeklyReviewPlan
  ) => void;
  onClearWeeklyReview: () => void;
  onSaveCurrentDailyToHistory: () => void;
  onBatchImportLogs: (files: Array<{ name: string; content: string }>) => void;
  onLoadHistoryLogToDaily: (log: DailyLogData) => void;
  onDeleteHistoryLog: (dateStr: string, indexFallback: number) => void;
  onClearHistory: () => void;
  isHydrated: boolean;
  desktopRefOpen: boolean;
  mobileRefOpen: boolean;
  onToggleDesktopRef: () => void;
  onToggleMobileRef: () => void;
  importFeedback: ImportFeedback | null;
  onDismissImportFeedback: () => void;
}

const DATE_RANGE_OPTIONS: Array<{
  id: AnalyticsDateRange;
  label: string;
  reportLabel: string;
}> = [
  { id: '7d', label: 'Last 7 Days', reportLabel: 'Last 7 Days' },
  { id: '14d', label: 'Last 14 Days', reportLabel: 'Last 14 Days' },
  { id: '30d', label: 'Last 30 Days', reportLabel: 'Last 30 Days' },
  { id: 'all', label: 'All Logs', reportLabel: 'All Logged Days' },
];

const inputBaseClass =
  'w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#1D5C59] focus:outline-none focus:ring-2 focus:ring-[#1D5C59]/20';

const resizableTextareaClass = `${inputBaseClass} print:hidden resize-y min-h-[44px] leading-relaxed`;

function formatShortAxisDate(dateStr: string): string {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateStr.slice(0, 10);
  return `${match[2]}/${match[3]}`;
}

function SomaticTrendSvgChart({ points }: { points: DailyTrendPoint[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center text-xs text-[#475569]">
        Batch-import or save at least one Daily Practice Log to visualize Sleep, Digestive Comfort, and Energy trends.
      </div>
    );
  }

  const width = 680;
  const height = 240;
  const padLeft = 36;
  const padRight = 20;
  const padTop = 18;
  const padBottom = 34;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const getX = (index: number) => {
    if (points.length === 1) return padLeft + plotWidth / 2;
    return padLeft + (index / (points.length - 1)) * plotWidth;
  };

  const getY = (val: number) => {
    const clamped = Math.max(0, Math.min(10, val));
    return padTop + plotHeight - (clamped / 10) * plotHeight;
  };

  const buildSegments = (
    getter: (pt: DailyTrendPoint) => number | null
  ): {
    path: string;
    coords: Array<{ idx: number; x: number; y: number; value: number }>;
  } => {
    const coords: Array<{ idx: number; x: number; y: number; value: number }> =
      [];
    let path = '';
    let openSegment = false;

    points.forEach((pt, idx) => {
      const val = getter(pt);
      if (val === null) {
        openSegment = false;
        return;
      }
      const x = getX(idx);
      const y = getY(val);
      coords.push({ idx, x, y, value: val });
      path += `${openSegment ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `;
      openSegment = true;
    });

    return { path: path.trim(), coords };
  };

  const sleepSeries = buildSegments((p) => p.hoursSlept);
  const giSeries = buildSegments((p) => p.digestiveComfortScore);
  const energySeries = buildSegments((p) => p.overallEnergy);

  const labelStep =
    points.length <= 8 ? 1 : Math.ceil(points.length / 7);

  const inspectedPoint =
    hoveredIndex !== null && points[hoveredIndex] ? points[hoveredIndex] : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E3A5F]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1E3A5F]" />
            Sleep (hrs)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D5C59]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1D5C59]" />
            GI Comfort (1–10)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B45309]" />
            Energy (1–10)
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#475569]">
          {inspectedPoint ? (
            <>
              <strong className="text-[#0F172A]">{inspectedPoint.date}:</strong>{' '}
              Sleep {inspectedPoint.hoursSlept ?? '—'}h · GI{' '}
              {inspectedPoint.digestiveComfortScore ?? '—'}/10 · Energy{' '}
              {inspectedPoint.overallEnergy ?? '—'}/10
              {inspectedPoint.yesterdayEatingCutoffTime
                ? ` · Cutoff ${inspectedPoint.yesterdayEatingCutoffTime}`
                : ''}
            </>
          ) : (
            'Scale 0–10 · Hover a day to inspect values'
          )}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Sleep, Digestive Comfort, and Overall Energy trend chart"
          className="w-full min-w-[460px] h-auto select-none"
        >
          {[0, 2, 4, 6, 8, 10].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                  fontFamily="monospace"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {sleepSeries.path && (
            <path
              d={sleepSeries.path}
              fill="none"
              stroke="#1E3A5F"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {giSeries.path && (
            <path
              d={giSeries.path}
              fill="none"
              stroke="#1D5C59"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {energySeries.path && (
            <path
              d={energySeries.path}
              fill="none"
              stroke="#B45309"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {sleepSeries.coords.map((c) => (
            <circle
              key={`sleep-${c.idx}`}
              cx={c.x}
              cy={c.y}
              r={hoveredIndex === c.idx ? 5 : 3.5}
              fill="#1E3A5F"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            >
              <title>{`${points[c.idx].date}: Sleep ${c.value} hrs`}</title>
            </circle>
          ))}
          {giSeries.coords.map((c) => (
            <circle
              key={`gi-${c.idx}`}
              cx={c.x}
              cy={c.y}
              r={hoveredIndex === c.idx ? 5.5 : 3.8}
              fill="#1D5C59"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            >
              <title>{`${points[c.idx].date}: Digestive Comfort ${c.value}/10`}</title>
            </circle>
          ))}
          {energySeries.coords.map((c) => (
            <circle
              key={`energy-${c.idx}`}
              cx={c.x}
              cy={c.y}
              r={hoveredIndex === c.idx ? 5 : 3.5}
              fill="#B45309"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            >
              <title>{`${points[c.idx].date}: Energy ${c.value}/10`}</title>
            </circle>
          ))}

          {points.map((pt, idx) => {
            const x = getX(idx);
            const showLabel =
              idx === 0 || idx === points.length - 1 || idx % labelStep === 0;
            const colWidth =
              points.length > 1 ? plotWidth / (points.length - 1) : 60;
            return (
              <g key={`${pt.date}-${idx}`}>
                {hoveredIndex === idx && (
                  <line
                    x1={x}
                    y1={padTop}
                    x2={x}
                    y2={padTop + plotHeight}
                    stroke="#94A3B8"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}
                {showLabel && (
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#475569"
                    fontFamily="monospace"
                  >
                    {formatShortAxisDate(pt.date)}
                  </text>
                )}
                <rect
                  x={x - colWidth / 2}
                  y={padTop}
                  width={Math.max(16, colWidth)}
                  height={plotHeight + 20}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function PhoneUseTrendSvgChart({
  points,
  avgPhoneUseHours,
}: {
  points: DailyTrendPoint[];
  avgPhoneUseHours: number | null;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const loggedPoints = points.filter((p) => p.phoneUseHours !== null);

  if (points.length === 0 || loggedPoints.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center text-xs text-[#475569]">
        Batch-import or save Daily Practice Logs with Daily Phone Use Hours to visualize screen-time trends and Monday–Sunday weekly averages.
      </div>
    );
  }

  const maxLogged = Math.max(...loggedPoints.map((p) => p.phoneUseHours ?? 0));
  const yMax = Math.max(4, Math.ceil(maxLogged));
  const tickStep = yMax <= 6 ? 1 : yMax <= 12 ? 2 : yMax <= 18 ? 3 : 4;
  const ticks: number[] = [];
  for (let t = 0; t <= yMax; t += tickStep) {
    ticks.push(t);
  }
  if (ticks[ticks.length - 1] !== yMax) {
    ticks.push(yMax);
  }

  const width = 680;
  const height = 210;
  const padLeft = 36;
  const padRight = 20;
  const padTop = 18;
  const padBottom = 34;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const getX = (index: number) => {
    if (points.length === 1) return padLeft + plotWidth / 2;
    return padLeft + (index / (points.length - 1)) * plotWidth;
  };

  const getY = (val: number) => {
    const clamped = Math.max(0, Math.min(yMax, val));
    return padTop + plotHeight - (clamped / yMax) * plotHeight;
  };

  const coords: Array<{ idx: number; x: number; y: number; value: number }> = [];
  let path = '';
  let openSegment = false;

  points.forEach((pt, idx) => {
    const val = pt.phoneUseHours;
    if (val === null) {
      openSegment = false;
      return;
    }
    const x = getX(idx);
    const y = getY(val);
    coords.push({ idx, x, y, value: val });
    path += `${openSegment ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `;
    openSegment = true;
  });

  const labelStep = points.length <= 8 ? 1 : Math.ceil(points.length / 7);
  const inspectedPoint =
    hoveredIndex !== null && points[hoveredIndex] ? points[hoveredIndex] : null;
  const avgY = avgPhoneUseHours !== null ? getY(avgPhoneUseHours) : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D5C59]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1D5C59]" />
            Daily Phone Use (hrs)
          </span>
          {avgPhoneUseHours !== null && (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#475569]">
              <span className="w-4 border-t-2 border-dashed border-[#64748B]" />
              Window Avg ({avgPhoneUseHours}h)
            </span>
          )}
        </div>
        <span className="font-mono text-[11px] text-[#475569]">
          {inspectedPoint ? (
            <>
              <strong className="text-[#0F172A]">{inspectedPoint.date}:</strong>{' '}
              {inspectedPoint.phoneUseHours !== null
                ? `Phone: ${inspectedPoint.phoneUseHours} hrs`
                : 'Not logged'}
            </>
          ) : (
            `Scale 0–${yMax} hrs · Hover a day to inspect values`
          )}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Daily Phone Use hours trend chart"
          className="w-full min-w-[460px] h-auto select-none"
        >
          {ticks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                  fontFamily="monospace"
                >
                  {tick}h
                </text>
              </g>
            );
          })}

          {avgY !== null && (
            <line
              x1={padLeft}
              y1={avgY}
              x2={width - padRight}
              y2={avgY}
              stroke="#64748B"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
          )}

          {path.trim() && (
            <path
              d={path.trim()}
              fill="none"
              stroke="#1D5C59"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {coords.map((c) => (
            <circle
              key={`phone-${c.idx}`}
              cx={c.x}
              cy={c.y}
              r={hoveredIndex === c.idx ? 5.5 : 3.8}
              fill="#1D5C59"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            >
              <title>{`${points[c.idx].date}: ${c.value} hrs`}</title>
            </circle>
          ))}

          {points.map((pt, idx) => {
            const x = getX(idx);
            const showLabel =
              idx === 0 || idx === points.length - 1 || idx % labelStep === 0;
            const colWidth =
              points.length > 1 ? plotWidth / (points.length - 1) : 60;
            return (
              <g key={`phone-axis-${pt.date}-${idx}`}>
                {hoveredIndex === idx && (
                  <line
                    x1={x}
                    y1={padTop}
                    x2={x}
                    y2={padTop + plotHeight}
                    stroke="#94A3B8"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}
                {showLabel && (
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#475569"
                    fontFamily="monospace"
                  >
                    {formatShortAxisDate(pt.date)}
                  </text>
                )}
                <rect
                  x={x - colWidth / 2}
                  y={padTop}
                  width={Math.max(16, colWidth)}
                  height={plotHeight + 20}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function AnalyticsAndWeeklyView({
  historyLogs,
  weeklyReview,
  weeklyAccountabilities,
  onWeeklyAccountabilitiesChange,
  onWeeklyReviewChange,
  onClearWeeklyReview,
  onSaveCurrentDailyToHistory,
  onBatchImportLogs,
  onLoadHistoryLogToDaily,
  onDeleteHistoryLog,
  onClearHistory,
  isHydrated,
  desktopRefOpen,
  mobileRefOpen,
  onToggleDesktopRef,
  onToggleMobileRef,
  importFeedback,
  onDismissImportFeedback,
}: AnalyticsAndWeeklyViewProps) {
  const [dateRange, setDateRange] = useState<AnalyticsDateRange>('7d');
  const [historyListOpen, setHistoryListOpen] = useState(false);
  const [digestOpen, setDigestOpen] = useState(true);
  const [confirmingClearPlan, setConfirmingClearPlan] = useState(false);
  const [confirmingClearHistory, setConfirmingClearHistory] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [savedDailyNotice, setSavedDailyNotice] = useState(false);
  const batchInputRef = useRef<HTMLInputElement | null>(null);

  const filteredLogs = useMemo(
    () => filterLogsByDateRange(historyLogs, dateRange),
    [historyLogs, dateRange]
  );

  const summary = useMemo(
    () => computeAnalyticsSummary(filteredLogs),
    [filteredLogs]
  );

  const chronologicalReverseLogs = useMemo(
    () => [...sortDailyLogsChronologically(historyLogs)].reverse(),
    [historyLogs]
  );

  const maxSkillCount = useMemo(
    () => Math.max(1, ...summary.skillUsage.map((s) => s.count)),
    [summary.skillUsage]
  );

  const leastPracticedSet = useMemo(
    () => new Set(summary.leastPracticedSkills.map((s) => s.skill)),
    [summary.leastPracticedSkills]
  );

  const topSkillSet = useMemo(
    () => new Set(summary.topSkills.map((s) => s.skill)),
    [summary.topSkills]
  );

  const activeRangeMeta =
    DATE_RANGE_OPTIONS.find((opt) => opt.id === dateRange) ??
    DATE_RANGE_OPTIONS[0];

  const handleBatchFilesChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;
    try {
      const files = await Promise.all(
        Array.from(fileList).map(async (file) => ({
          name: file.name,
          content: await file.text(),
        }))
      );
      onBatchImportLogs(files);
    } finally {
      event.target.value = '';
    }
  };

  const handleDownloadReport = () => {
    const mergedReview: WeeklyReviewPlan = {
      ...weeklyReview,
      coreAccountabilities:
        weeklyAccountabilities || weeklyReview.coreAccountabilities,
    };
    const markdown = formatWeeklyAnalyticsReportToMarkdown(
      summary,
      activeRangeMeta.reportLabel,
      mergedReview
    );
    const weekSlug = mergedReview.weekOf.trim() || 'undated';
    downloadMarkdownFile(`weekly-analytics-review-${weekSlug}.md`, markdown);
    setExportNotice('Report exported');
    window.setTimeout(() => setExportNotice(null), 2500);
  };

  const handleSaveCurrentClick = () => {
    onSaveCurrentDailyToHistory();
    setSavedDailyNotice(true);
    window.setTimeout(() => setSavedDailyNotice(false), 2500);
  };

  const handleAutoFillLeastPracticed = () => {
    const suggested = summary.leastPracticedSkills.map((s) => s.skill);
    onWeeklyReviewChange((prev) => ({
      ...prev,
      prioritySkillsNextWeek: suggested,
    }));
  };

  const togglePrioritySkill = (skill: MicroSkillName) => {
    onWeeklyReviewChange((prev) => {
      const exists = prev.prioritySkillsNextWeek.includes(skill);
      return {
        ...prev,
        prioritySkillsNextWeek: exists
          ? prev.prioritySkillsNextWeek.filter((s) => s !== skill)
          : [...prev.prioritySkillsNextWeek, skill],
      };
    });
  };

  const totalFocusReps =
    summary.focusAreaDistribution.conflict +
    summary.focusAreaDistribution.personal +
    summary.focusAreaDistribution.business;

  return (
    <div className="print-container max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header & Action Bar */}
      <header className="space-y-4 border-b border-[#CBD5E1] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
          <div className="flex items-center gap-2 font-medium">
            <span className="font-semibold text-[#1D5C59]">Section 3</span>
            <span aria-hidden="true">·</span>
            <span>Log History, Somatic Analytics &amp; 5-Minute Weekly Review</span>
          </div>
          <div className="no-print flex items-center gap-3 font-mono tabular-nums">
            <span className="font-medium text-[#334155]">
              {historyLogs.length} saved daily log{historyLogs.length === 1 ? '' : 's'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1D5C59]">
              {isHydrated ? 'Auto-saved locally' : 'Loading saved logs'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Analytics &amp; 5-Minute Weekly Review
            </h2>
            <p className="text-sm leading-relaxed text-[#334155] max-w-2xl">
              Import past Markdown daily logs in bulk, spot{' '}
              <strong className="font-semibold text-[#0F172A]">
                sleep, digestive, eating cut-off, and schedule correlations
              </strong>
              , audit skill balance, and lock in your{' '}
              <em>next week&apos;s synced accountabilities</em> in 5 minutes.
            </p>
          </div>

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

            <input
              ref={batchInputRef}
              type="file"
              multiple
              accept=".md,.markdown,text/markdown,text/plain"
              aria-label="Batch import Markdown daily log files"
              onChange={handleBatchFilesChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#99D5CF] bg-[#F1F8F7] px-3.5 py-2 text-xs font-semibold text-[#134E4A] hover:bg-[#E2F1EF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              <FileUp className="h-3.5 w-3.5 text-[#1D5C59]" />
              <span>Batch Import .md Daily Logs</span>
            </button>

            <button
              type="button"
              onClick={handleSaveCurrentClick}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              {savedDailyNotice ? (
                <Check className="h-3.5 w-3.5 text-[#1D5C59]" />
              ) : (
                <BookmarkPlus className="h-3.5 w-3.5 text-[#1D5C59]" />
              )}
              <span>
                {savedDailyNotice ? 'Saved Current Log' : 'Save Current Daily Log to History'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              {exportNotice ? (
                <Check className="h-3.5 w-3.5 text-[#1D5C59]" />
              ) : (
                <FileDown className="h-3.5 w-3.5 text-[#334155]" />
              )}
              <span>{exportNotice ?? 'Download Report (.md)'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D5C59] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#164745] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Download / Print Report (PDF)</span>
            </button>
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

      {/* Filter & History Bar */}
      <section
        aria-label="Date range filter and log history management"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E293B] mr-1">
              <Calendar className="h-3.5 w-3.5 text-[#1D5C59]" />
              Analysis Window:
            </span>
            {DATE_RANGE_OPTIONS.map((opt) => {
              const active = dateRange === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDateRange(opt.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59] ${
                    active
                      ? 'border-[#1D5C59] bg-[#1D5C59] text-white'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHistoryListOpen((prev) => !prev)}
            aria-expanded={historyListOpen}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F1F5F9]"
          >
            <History className="h-3.5 w-3.5 text-[#1D5C59]" />
            <span>
              Manage History ({historyLogs.length})
            </span>
            {historyListOpen ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] border-t border-[#E2E8F0] pt-3">
          <span>
            Showing <strong className="text-[#0F172A]">{summary.totalLogs}</strong>{' '}
            {summary.totalLogs === 1 ? 'log' : 'logs'} in{' '}
            <strong className="text-[#0F172A]">{activeRangeMeta.reportLabel}</strong>
            {summary.dateStart && summary.dateEnd
              ? ` (${summary.dateStart} to ${summary.dateEnd})`
              : ''}
          </span>
          {summary.totalLogs === 0 && (
            <span className="text-[#9A3412] font-medium">
              Tip: Click &ldquo;Batch Import .md Daily Logs&rdquo; to load historical V1, V2, V3, or V4 exports.
            </span>
          )}
        </div>

        {historyListOpen && (
          <div className="no-print border-t border-[#E2E8F0] pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#0F172A]">
                Saved Daily Logs in Browser History
              </p>
              {historyLogs.length > 0 && (
                !confirmingClearHistory ? (
                  <button
                    type="button"
                    onClick={() => setConfirmingClearHistory(true)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Clear All History</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#E2C2BA] bg-[#FDF6F4] px-2.5 py-1 text-xs">
                    <span className="font-medium text-[#7C2D12]">Delete all saved logs?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearHistory();
                        setConfirmingClearHistory(false);
                      }}
                      className="rounded bg-[#9A3412] px-2 py-0.5 font-semibold text-white hover:bg-[#7C2D12]"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingClearHistory(false)}
                      className="rounded px-2 py-0.5 font-medium text-[#334155] hover:bg-white"
                    >
                      Cancel
                    </button>
                  </div>
                )
              )}
            </div>

            {chronologicalReverseLogs.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                No daily logs saved in history yet.
              </p>
            ) : (
              <div className="max-h-64 overflow-y-auto divide-y divide-[#E2E8F0] rounded-lg border border-[#CBD5E1]">
                {chronologicalReverseLogs.map((log, idx) => {
                  const dateLabel = log.header.date || `Undated #${idx + 1}`;
                  return (
                    <div
                      key={`${dateLabel}-${idx}`}
                      className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs bg-white hover:bg-[#F8FAFC]"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono font-bold text-[#0F172A]">
                          {dateLabel}
                        </span>
                        <span className="text-[#475569]">
                          Sleep: {log.header.hoursSlept || '—'}h
                        </span>
                        <span className="text-[#475569]">
                          GI:{' '}
                          {typeof log.header.digestiveComfortScore === 'number'
                            ? `${log.header.digestiveComfortScore}/10`
                            : log.header.legacyDigestiveNotes
                              ? 'Note'
                              : '—'}
                        </span>
                        <span className="text-[#475569]">
                          Energy:{' '}
                          {typeof log.header.overallEnergy === 'number'
                            ? `${log.header.overallEnergy}/10`
                            : '—'}
                        </span>
                        {typeof log.morningRoutine.phoneUseHours === 'number' && (
                          <span className="text-[#475569]">
                            Phone: {log.morningRoutine.phoneUseHours}h
                          </span>
                        )}
                        {log.header.yesterdayEatingCutoffTime && (
                          <span className="text-[#1D5C59] font-medium">
                            Cutoff: {log.header.yesterdayEatingCutoffTime}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onLoadHistoryLogToDaily(log)}
                          className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1D5C59] hover:bg-[#F1F8F7]"
                        >
                          Open in Daily Editor
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteHistoryLog(log.header.date, idx)}
                          aria-label={`Delete log ${dateLabel}`}
                          className="rounded p-1 text-[#64748B] hover:bg-[#FDF6F4] hover:text-[#9A3412]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Part 2: KPI Cards */}
      <section aria-labelledby="analytics-kpi-heading" className="space-y-4">
        <h3 id="analytics-kpi-heading" className="text-lg font-bold text-[#0F172A]">
          Somatic, Schedule &amp; Practice Overview
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">Avg Sleep</span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#1E3A5F]">
              {summary.avgSleepHours !== null ? `${summary.avgSleepHours}h` : '—'}
            </p>
            <p className="text-[11px] text-[#64748B]">Hours per night</p>
          </div>

          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">Avg GI Comfort</span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#1D5C59]">
              {summary.avgDigestiveComfort !== null
                ? `${summary.avgDigestiveComfort}/10`
                : '—'}
            </p>
            <p className="text-[11px] text-[#64748B]">Numeric 1–10 logs</p>
          </div>

          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">Avg Energy</span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#B45309]">
              {summary.avgEnergy !== null ? `${summary.avgEnergy}/10` : '—'}
            </p>
            <p className="text-[11px] text-[#64748B]">Overall daily rating</p>
          </div>

          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">Avg Phone Use</span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#0F172A]">
              {summary.avgPhoneUseHours !== null ? `${summary.avgPhoneUseHours}h` : '—'}
            </p>
            <p className="text-[11px] text-[#64748B]">
              {summary.phoneUseLoggedDays > 0
                ? `${summary.phoneUseLoggedDays} day${summary.phoneUseLoggedDays === 1 ? '' : 's'} logged`
                : 'Hours per day'}
            </p>
          </div>

          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">
              Schedule Adherence
            </span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#0F172A]">
              {summary.scheduleAdherenceRate !== null
                ? `${summary.scheduleAdherenceRate}%`
                : '—'}
            </p>
            <p className="text-[11px] text-[#64748B]">
              {summary.scheduleTrackedTotal > 0
                ? `${summary.scheduleMetTotal}/${summary.scheduleTrackedTotal} anchors met`
                : 'No checked anchors'}
            </p>
          </div>

          <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:p-4 space-y-1">
            <span className="text-[11px] font-semibold text-[#475569]">
              Tier Practice Reps
            </span>
            <p className="text-xl sm:text-2xl lg:text-xl font-bold font-mono tabular-nums text-[#134E4A]">
              {summary.totalTierReps}
            </p>
            <p className="text-[11px] text-[#64748B]">Across Tiers 1–4</p>
          </div>
        </div>
      </section>

      {/* Multi-Metric Somatic Trend Chart */}
      <section
        aria-labelledby="somatic-trend-heading"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#1D5C59]" />
            <h3 id="somatic-trend-heading" className="text-base font-bold text-[#0F172A]">
              Sleep, Digestive Comfort &amp; Energy Trends
            </h3>
          </div>
          <span className="text-xs text-[#475569]">
            Chronological daily plot across selected window
          </span>
        </div>

        <SomaticTrendSvgChart points={summary.trendPoints} />
      </section>

      {/* Daily Phone Use & Weekly Averages */}
      <section
        aria-labelledby="phone-use-heading"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[#1D5C59]" />
            <h3 id="phone-use-heading" className="text-base font-bold text-[#0F172A]">
              Daily Phone Use &amp; Weekly Averages
            </h3>
          </div>
          <span className="text-xs text-[#475569]">
            Daily hours logged &amp; Monday–Sunday weekly averages
          </span>
        </div>

        <PhoneUseTrendSvgChart
          points={summary.trendPoints}
          avgPhoneUseHours={summary.avgPhoneUseHours}
        />

        <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
          <h4 className="text-xs font-bold text-[#0F172A]">
            Weekly Phone Use Breakdown (Mon–Sun)
          </h4>
          <div className="overflow-x-auto rounded-lg border border-[#CBD5E1]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[#334155]">
                <tr>
                  <th className="px-3 py-2 font-bold">Week (Mon–Sun)</th>
                  <th className="px-3 py-2 font-bold">Avg Phone Use</th>
                  <th className="px-3 py-2 font-bold">Logged Days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {summary.weeklyPhoneUse.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-3 py-3 text-center text-[#64748B]">
                      No phone use hours logged in the selected window yet.
                    </td>
                  </tr>
                ) : (
                  summary.weeklyPhoneUse.map((week) => (
                    <tr key={week.weekStart} className="hover:bg-[#F8FAFC]">
                      <td className="px-3 py-2 font-mono font-semibold text-[#0F172A] whitespace-nowrap">
                        {week.weekStart} to {week.weekEnd}
                      </td>
                      <td className="px-3 py-2 font-mono font-semibold text-[#1D5C59] whitespace-nowrap">
                        {week.avgPhoneUseHours} hrs/day
                      </td>
                      <td className="px-3 py-2 font-mono text-[#475569] whitespace-nowrap">
                        {week.loggedDays} day{week.loggedDays === 1 ? '' : 's'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Eating Cut-Off & Food Correlation */}
      <section
        aria-labelledby="eating-cutoff-heading"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <Utensils className="h-4 w-4 text-[#1D5C59]" />
            <h3 id="eating-cutoff-heading" className="text-base font-bold text-[#0F172A]">
              Yesterday&apos;s Eating Cut-Off &amp; Food Correlation
            </h3>
          </div>
          <span className="text-xs text-[#475569]">
            Comparing &le; 8:00 PM vs. &gt; 8:00 PM cut-offs
          </span>
        </div>

        <div className="rounded-lg border border-[#99D5CF] bg-[#F1F8F7] px-4 py-3 text-xs leading-relaxed text-[#134E4A]">
          <strong className="font-bold">Automated Insight: </strong>
          {summary.cutoffComparison.insightText}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#134E4A]">
                Cut-Off &le; 8:00 PM (20:00)
              </span>
              <span className="font-mono text-xs text-[#475569]">
                {summary.cutoffComparison.earlyOrOnTime.count} day(s)
              </span>
            </div>
            <p className="text-xs text-[#334155]">
              Avg GI:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.earlyOrOnTime.avgGI !== null
                  ? `${summary.cutoffComparison.earlyOrOnTime.avgGI}/10`
                  : '—'}
              </strong>{' '}
              · Avg Energy:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.earlyOrOnTime.avgEnergy !== null
                  ? `${summary.cutoffComparison.earlyOrOnTime.avgEnergy}/10`
                  : '—'}
              </strong>{' '}
              · Avg Sleep:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.earlyOrOnTime.avgSleep !== null
                  ? `${summary.cutoffComparison.earlyOrOnTime.avgSleep}h`
                  : '—'}
              </strong>
            </p>
          </div>

          <div className="rounded-lg border border-[#E2C2BA] bg-[#FDF6F4] p-3.5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#9A3412]">
                Cut-Off &gt; 8:00 PM (After 20:00)
              </span>
              <span className="font-mono text-xs text-[#475569]">
                {summary.cutoffComparison.late.count} day(s)
              </span>
            </div>
            <p className="text-xs text-[#334155]">
              Avg GI:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.late.avgGI !== null
                  ? `${summary.cutoffComparison.late.avgGI}/10`
                  : '—'}
              </strong>{' '}
              · Avg Energy:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.late.avgEnergy !== null
                  ? `${summary.cutoffComparison.late.avgEnergy}/10`
                  : '—'}
              </strong>{' '}
              · Avg Sleep:{' '}
              <strong className="font-mono">
                {summary.cutoffComparison.late.avgSleep !== null
                  ? `${summary.cutoffComparison.late.avgSleep}h`
                  : '—'}
              </strong>
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#CBD5E1]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[#334155]">
              <tr>
                <th className="px-3 py-2.5 font-bold">Date</th>
                <th className="px-3 py-2.5 font-bold">Yesterday Cut-Off</th>
                <th className="px-3 py-2.5 font-bold">Yesterday Foods</th>
                <th className="px-3 py-2.5 font-bold">GI (1–10)</th>
                <th className="px-3 py-2.5 font-bold">Sleep</th>
                <th className="px-3 py-2.5 font-bold">Energy</th>
                <th className="px-3 py-2.5 font-bold">Phone</th>
                <th className="px-3 py-2.5 font-bold">Schedule Met</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {summary.trendPoints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-3 py-4 text-center text-[#64748B]">
                    No logs in the selected range yet.
                  </td>
                </tr>
              ) : (
                summary.trendPoints.map((pt, idx) => {
                  const isLate =
                    pt.eatingCutoffMinutes !== null && pt.eatingCutoffMinutes > 20 * 60;
                  return (
                    <tr key={`${pt.date}-${idx}`} className="hover:bg-[#F8FAFC]">
                      <td className="px-3 py-2.5 font-mono font-semibold text-[#0F172A] whitespace-nowrap">
                        {pt.date}
                      </td>
                      <td className="px-3 py-2.5 font-mono whitespace-nowrap">
                        {pt.yesterdayEatingCutoffTime ? (
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                              isLate
                                ? 'bg-[#FDF6F4] text-[#9A3412]'
                                : 'bg-[#E8F3F2] text-[#134E4A]'
                            }`}
                          >
                            {pt.yesterdayEatingCutoffTime}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-[#334155] max-w-xs">
                        {pt.yesterdayFoods || '—'}
                      </td>
                      <td className="px-3 py-2.5 text-[#0F172A]">
                        {pt.digestiveComfortScore !== null ? (
                          <span className="font-mono font-semibold">
                            {pt.digestiveComfortScore}/10
                          </span>
                        ) : pt.legacyDigestiveNotes ? (
                          <span className="text-[11px] text-[#475569]">
                            {pt.legacyDigestiveNotes}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#334155] whitespace-nowrap">
                        {pt.hoursSlept !== null ? `${pt.hoursSlept}h` : '—'}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#334155] whitespace-nowrap">
                        {pt.overallEnergy !== null ? `${pt.overallEnergy}/10` : '—'}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#334155] whitespace-nowrap">
                        {pt.phoneUseHours !== null ? `${pt.phoneUseHours}h` : '—'}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#334155] whitespace-nowrap">
                        {pt.scheduleTrackedCount > 0
                          ? `${pt.scheduleMetCount}/${pt.scheduleTrackedCount}`
                          : '—'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Micro-Skill Usage & Focus Area Distribution */}
      <section
        aria-labelledby="skill-distribution-heading"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#1D5C59]" />
            <h3 id="skill-distribution-heading" className="text-base font-bold text-[#0F172A]">
              Micro-Skill Usage &amp; Focus Area Balance
            </h3>
          </div>
          <span className="text-xs text-[#475569]">
            Counts combined across Part A Primary Focus and Tiers 1–4
          </span>
        </div>

        <div className="space-y-3">
          {summary.skillUsage.map((stat) => {
            const pct =
              stat.count > 0 ? Math.max(6, Math.round((stat.count / maxSkillCount) * 100)) : 0;
            const isTop = topSkillSet.has(stat.skill) && stat.count > 0;
            const isLeast = leastPracticedSet.has(stat.skill);

            return (
              <div key={stat.skill} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#0F172A]">{stat.skill}</span>
                    {isTop && (
                      <span className="rounded bg-[#E8F3F2] px-1.5 py-0.5 text-[10px] font-bold text-[#134E4A]">
                        Most Practiced
                      </span>
                    )}
                    {isLeast && !isTop && (
                      <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#92400E]">
                        Under-Practiced
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[#475569] tabular-nums">
                    {stat.count} total ({stat.morningCount} morning · {stat.tierCount} tier)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isTop ? 'bg-[#1D5C59]' : 'bg-[#64748B]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#E2E8F0]">
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-2.5">
            <h4 className="text-xs font-bold text-[#0F172A]">
              Life Focus Area Reps Breakdown
            </h4>
            <div className="space-y-2 text-xs">
              {(['conflict', 'personal', 'business'] as const).map((area) => {
                const count = summary.focusAreaDistribution[area];
                const pct =
                  totalFocusReps > 0 ? Math.round((count / totalFocusReps) * 100) : 0;
                return (
                  <div key={area} className="flex items-center justify-between">
                    <span className="font-medium text-[#334155]">
                      {LIFE_FOCUS_AREA_LABELS[area]}
                    </span>
                    <span className="font-mono font-semibold text-[#0F172A]">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-2.5">
            <h4 className="text-xs font-bold text-[#0F172A]">
              Reciprocity Cue Calibration Summary
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 flex items-center justify-between">
                <span className="font-semibold text-[#166534]">Green</span>
                <span className="font-mono font-bold text-[#166534]">
                  {summary.cueBreakdown.Green}
                </span>
              </div>
              <div className="rounded border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 flex items-center justify-between">
                <span className="font-semibold text-[#92400E]">Yellow</span>
                <span className="font-mono font-bold text-[#92400E]">
                  {summary.cueBreakdown.Yellow}
                </span>
              </div>
              <div className="rounded border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 flex items-center justify-between">
                <span className="font-semibold text-[#991B1B]">Red</span>
                <span className="font-mono font-bold text-[#991B1B]">
                  {summary.cueBreakdown.Red}
                </span>
              </div>
              <div className="rounded border border-[#CBD5E1] bg-white px-3 py-2 flex items-center justify-between">
                <span className="font-semibold text-[#475569]">N/A</span>
                <span className="font-mono font-bold text-[#475569]">
                  {summary.cueBreakdown.NA}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible 60-Second Wins & Triggers Digest */}
      <section
        aria-labelledby="digest-heading"
        className="print-section rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#1D5C59]" />
            <h3 id="digest-heading" className="text-base font-bold text-[#0F172A]">
              60-Second Wins &amp; Evening Triggers Digest
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setDigestOpen((prev) => !prev)}
            aria-expanded={digestOpen}
            className="no-print inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9]"
          >
            <span>{digestOpen ? 'Collapse' : 'Expand'}</span>
            {digestOpen ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {digestOpen && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-4 text-xs">
            <div className="rounded-lg border border-[#D3E5E3] bg-[#F4FAF9] p-3.5 space-y-2">
              <p className="font-bold text-[#134E4A]">
                Quiet Wins ({summary.digest.quietWins.length})
              </p>
              {summary.digest.quietWins.length === 0 ? (
                <p className="text-[#64748B]">None logged in this range.</p>
              ) : (
                <ul className="space-y-1.5 text-[#1E293B]">
                  {summary.digest.quietWins.map((w, idx) => (
                    <li key={`${w.date}-${idx}`}>
                      <strong className="font-mono text-[#134E4A]">{w.date}:</strong>{' '}
                      {w.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-[#C7D7EA] bg-[#EFF4FA] p-3.5 space-y-2">
              <p className="font-bold text-[#1E3A5F]">
                Positive Connection Wins ({summary.digest.connectionWins.length})
              </p>
              {summary.digest.connectionWins.length === 0 ? (
                <p className="text-[#64748B]">None logged in this range.</p>
              ) : (
                <ul className="space-y-1.5 text-[#1E293B]">
                  {summary.digest.connectionWins.map((w, idx) => (
                    <li key={`${w.date}-${idx}`}>
                      <strong className="font-mono text-[#1E3A5F]">{w.date}:</strong>{' '}
                      {w.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-[#E2C2BA] bg-[#FDF6F4] p-3.5 space-y-2">
              <p className="font-bold text-[#9A3412]">
                Evening Triggers ({summary.digest.triggers.length})
              </p>
              {summary.digest.triggers.length === 0 ? (
                <p className="text-[#64748B]">None logged in this range.</p>
              ) : (
                <ul className="space-y-2 text-[#1E293B]">
                  {summary.digest.triggers.map((t, idx) => (
                    <li key={`${t.date}-${idx}`} className="space-y-0.5">
                      <div>
                        <strong className="font-mono text-[#9A3412]">{t.date}:</strong>{' '}
                        {t.trigger || 'Triggered moment'}
                      </div>
                      {(t.emotions || t.physicalSensations) && (
                        <div className="text-[11px] text-[#64748B]">
                          {[t.emotions, t.physicalSensations]
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Part 3: Condensed 5-Minute Weekly Reflection & Plan */}
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <section
          aria-labelledby="five-min-plan-heading"
          className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D5C59]">
                <Clock className="h-3.5 w-3.5" />
                <span>Part 3 · Condensed 5-Minute Weekly Review &amp; Plan</span>
              </div>
              <h3 id="five-min-plan-heading" className="text-lg font-bold text-[#0F172A]">
                Weekly Takeaways &amp; Next Week&apos;s Accountabilities
              </h3>
            </div>

            <div className="no-print">
              {!confirmingClearPlan ? (
                <button
                  type="button"
                  onClick={() => setConfirmingClearPlan(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#C9A39A] hover:text-[#9A3412]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Weekly Plan</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2C2BA] bg-[#FDF6F4] px-2.5 py-1 text-xs">
                  <span className="font-medium text-[#7C2D12]">Reset plan?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearWeeklyReview();
                      setConfirmingClearPlan(false);
                    }}
                    className="rounded bg-[#9A3412] px-2 py-0.5 font-semibold text-white hover:bg-[#7C2D12]"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClearPlan(false)}
                    className="rounded px-2 py-0.5 font-medium text-[#334155] hover:bg-white"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="weekly-week-of"
                className="block text-xs font-bold text-[#1E293B]"
              >
                Week Of
              </label>
              <input
                id="weekly-week-of"
                type="date"
                value={weeklyReview.weekOf}
                onChange={(e) =>
                  onWeeklyReviewChange((prev) => ({
                    ...prev,
                    weekOf: e.target.value,
                  }))
                }
                className={`${inputBaseClass} font-mono tabular-nums`}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="weekly-somatic-takeaway"
                className="block text-xs font-bold text-[#1E293B]"
              >
                Somatic, Nutrition &amp; Schedule Takeaway (~1 min)
              </label>
              <textarea
                id="weekly-somatic-takeaway"
                rows={2}
                value={weeklyReview.somaticNutritionTakeaway}
                onChange={(e) =>
                  onWeeklyReviewChange((prev) => ({
                    ...prev,
                    somaticNutritionTakeaway: e.target.value,
                  }))
                }
                placeholder="What did your eating cut-off, sleep, GI scores, and schedule anchors reveal this week?"
                className={resizableTextareaClass}
              />
              <div className="hidden print:block print-field-value text-sm">
                {weeklyReview.somaticNutritionTakeaway || ' '}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="weekly-wins-friction"
              className="block text-xs font-bold text-[#1E293B]"
            >
              Communication Wins &amp; Friction Patterns (~2 mins)
            </label>
            <textarea
              id="weekly-wins-friction"
              rows={3}
              value={weeklyReview.communicationWinsAndFriction}
              onChange={(e) =>
                onWeeklyReviewChange((prev) => ({
                  ...prev,
                  communicationWinsAndFriction: e.target.value,
                }))
              }
              placeholder="Summarize top wins across Conflict, Personal & Social, and Client/Business, plus one recurring friction pattern to refine..."
              className={resizableTextareaClass}
            />
            <div className="hidden print:block print-field-value text-sm">
              {weeklyReview.communicationWinsAndFriction || ' '}
            </div>
          </div>

          <fieldset className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <legend className="text-xs font-bold text-[#1E293B]">
                Priority Micro-Skills for Next Week
              </legend>
              <button
                type="button"
                onClick={handleAutoFillLeastPracticed}
                className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#99D5CF] bg-[#F1F8F7] px-3 py-1 text-xs font-semibold text-[#134E4A] hover:bg-[#E2F1EF]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#1D5C59]" />
                <span>Auto-fill least practiced skills</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
              {[...PILLAR_1_SKILLS, ...PILLAR_2_SKILLS].map((skill) => {
                const checked = weeklyReview.prioritySkillsNextWeek.includes(
                  skill.name
                );
                return (
                  <label
                    key={skill.id}
                    htmlFor={`weekly-priority-${skill.id}`}
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#1D5C59] bg-[#E8F3F2] text-[#134E4A] font-semibold'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B] hover:border-[#94A3B8]'
                    }`}
                  >
                    <input
                      id={`weekly-priority-${skill.id}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePrioritySkill(skill.name)}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-[#94A3B8] text-[#1D5C59] focus:ring-[#1D5C59]"
                    />
                    <span>
                      {skill.number}. {skill.name}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-2 rounded-xl border border-[#99D5CF] bg-[#F4FAF9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="weekly-core-accountabilities"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#134E4A]"
              >
                <Target className="h-3.5 w-3.5 text-[#1D5C59]" />
                <span>
                  Next Week&apos;s Core Accountabilities (~2 mins · Synced with Daily Practice Log)
                </span>
              </label>
              <span className="text-[11px] font-medium text-[#1D5C59]">
                Auto-appears at the top of Daily Log
              </span>
            </div>
            <textarea
              id="weekly-core-accountabilities"
              rows={3}
              value={weeklyAccountabilities}
              onChange={(e) => onWeeklyAccountabilitiesChange(e.target.value)}
              placeholder="Write 2–4 concrete behavioral & somatic accountabilities for next week (e.g., 8:00 PM eating cutoff 5/7 days, hold pricing & scope boundaries with collaborative How/What questions, 2 open-exit invitations)..."
              className={resizableTextareaClass}
            />
            <div className="hidden print:block print-field-value text-sm">
              {weeklyAccountabilities || ' '}
            </div>
          </div>
        </section>
      </form>
    </div>
  );
}
