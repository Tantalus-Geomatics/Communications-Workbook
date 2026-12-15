'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { BookMarked, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import SidebarNav from './SidebarNav';
import ReferenceSheetView from './ReferenceSheetView';
import DailyPracticeForm from './DailyPracticeForm';
import AnalyticsAndWeeklyView from './AnalyticsAndWeeklyView';
import ContextualReferencePanel from './ContextualReferencePanel';
import { useLocalStorage } from '@/hooks/use-local-storage';
import {
  createDefaultDailyLog,
  createDefaultWeeklyReviewPlan,
  getTodayIsoDate,
  getWeekStartIsoDate,
  normalizeDailyLog,
  normalizeWeeklyReviewPlan,
  type DailyLogData,
  type WeeklyReviewPlan,
  type WorkbookView,
} from '@/lib/workbook-types';
import {
  mergeAndDeduplicateDailyLogs,
  sortDailyLogsChronologically,
} from '@/lib/analytics';
import { calculateDailyProgress } from '@/lib/markdown-export';
import {
  MarkdownImportError,
  parseDailyLogFromMarkdown,
  parseWorkbookMarkdown,
} from '@/lib/markdown-import';

export interface ImportFeedback {
  type: 'success' | 'error';
  message: string;
}

const INITIAL_DAILY = createDefaultDailyLog('');
const INITIAL_WEEKLY_REVIEW = createDefaultWeeklyReviewPlan('');
const INITIAL_HISTORY: DailyLogData[] = [];

export default function WorkbookShell() {
  const [activeView, setActiveView] = useLocalStorage<WorkbookView>(
    'cmw_active_view_v1',
    'reference'
  );
  const [rawDailyLog, setRawDailyLog, clearDailyLog, dailyHydrated] =
    useLocalStorage<DailyLogData>('cmw_daily_log_v1', INITIAL_DAILY);
  const [
    rawWeeklyReview,
    setRawWeeklyReview,
    clearWeeklyReview,
    weeklyHydrated,
  ] = useLocalStorage<WeeklyReviewPlan>(
    'cmw_weekly_review_v3',
    INITIAL_WEEKLY_REVIEW
  );
  const [
    rawHistoryLogs,
    setRawHistoryLogs,
    clearHistoryLogs,
    historyHydrated,
  ] = useLocalStorage<DailyLogData[]>('cmw_log_history_v3', INITIAL_HISTORY);
  const [sharedAccountabilities, setSharedAccountabilities] =
    useLocalStorage<string>('cmw_weekly_accountabilities_v3', '');

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [desktopRefOpen, setDesktopRefOpen] = useState(true);
  const [mobileRefOpen, setMobileRefOpen] = useState(false);
  const [importFeedback, setImportFeedback] = useState<ImportFeedback | null>(
    null
  );

  const effectiveDailyLog = useMemo<DailyLogData>(() => {
    const normalized = normalizeDailyLog(rawDailyLog);
    if (!dailyHydrated || normalized.header.date) return normalized;
    return {
      ...normalized,
      header: { ...normalized.header, date: getTodayIsoDate() },
    };
  }, [dailyHydrated, rawDailyLog]);

  const effectiveWeeklyReview = useMemo<WeeklyReviewPlan>(() => {
    const normalized = normalizeWeeklyReviewPlan(rawWeeklyReview);
    if (!weeklyHydrated || normalized.weekOf) return normalized;
    return { ...normalized, weekOf: getWeekStartIsoDate() };
  }, [weeklyHydrated, rawWeeklyReview]);

  const effectiveHistoryLogs = useMemo<DailyLogData[]>(() => {
    if (!Array.isArray(rawHistoryLogs)) return [];
    return sortDailyLogsChronologically(rawHistoryLogs.map(normalizeDailyLog));
  }, [rawHistoryLogs]);

  const effectiveWeeklyAccountabilities = useMemo(() => {
    if (sharedAccountabilities.length > 0) return sharedAccountabilities;
    if (effectiveDailyLog.weeklyAccountabilities.length > 0) {
      return effectiveDailyLog.weeklyAccountabilities;
    }
    return effectiveWeeklyReview.coreAccountabilities;
  }, [
    sharedAccountabilities,
    effectiveDailyLog.weeklyAccountabilities,
    effectiveWeeklyReview.coreAccountabilities,
  ]);

  const handleWeeklyAccountabilitiesChange = useCallback(
    (value: string) => {
      setSharedAccountabilities(value);
      setRawDailyLog((prev) => ({
        ...normalizeDailyLog(prev),
        weeklyAccountabilities: value,
      }));
      setRawWeeklyReview((prev) => ({
        ...normalizeWeeklyReviewPlan(prev),
        coreAccountabilities: value,
      }));
    },
    [setRawDailyLog, setRawWeeklyReview, setSharedAccountabilities]
  );

  const handleDailyChange = useCallback(
    (updater: (prev: DailyLogData) => DailyLogData) => {
      setRawDailyLog((prev) => updater(normalizeDailyLog(prev)));
    },
    [setRawDailyLog]
  );

  const handleWeeklyReviewChange = useCallback(
    (updater: (prev: WeeklyReviewPlan) => WeeklyReviewPlan) => {
      setRawWeeklyReview((prev) => updater(normalizeWeeklyReviewPlan(prev)));
    },
    [setRawWeeklyReview]
  );

  const handleClearDaily = () => {
    clearDailyLog();
    const blank = createDefaultDailyLog(getTodayIsoDate());
    blank.weeklyAccountabilities = effectiveWeeklyAccountabilities;
    setRawDailyLog(blank);
  };

  const handleClearWeeklyReview = () => {
    clearWeeklyReview();
    const blank = createDefaultWeeklyReviewPlan(getWeekStartIsoDate());
    blank.coreAccountabilities = effectiveWeeklyAccountabilities;
    setRawWeeklyReview(blank);
  };

  const handleSaveCurrentDailyToHistory = useCallback(() => {
    const datedLog: DailyLogData = {
      ...effectiveDailyLog,
      weeklyAccountabilities: effectiveWeeklyAccountabilities,
      header: {
        ...effectiveDailyLog.header,
        date: effectiveDailyLog.header.date.trim() || getTodayIsoDate(),
      },
    };
    setRawHistoryLogs((prev) =>
      mergeAndDeduplicateDailyLogs(
        Array.isArray(prev) ? prev.map(normalizeDailyLog) : [],
        [datedLog]
      )
    );
    setImportFeedback({
      type: 'success',
      message: `Saved Daily Log (${datedLog.header.date}) to analytics history.`,
    });
  }, [effectiveDailyLog, effectiveWeeklyAccountabilities, setRawHistoryLogs]);

  const handleBatchImportLogs = useCallback(
    (files: Array<{ name: string; content: string }>) => {
      const parsedLogs: DailyLogData[] = [];
      const skippedNames: string[] = [];

      for (const file of files) {
        try {
          const parsed = parseDailyLogFromMarkdown(file.content);
          parsedLogs.push(parsed);
        } catch {
          skippedNames.push(file.name);
        }
      }

      if (parsedLogs.length === 0) {
        setImportFeedback({
          type: 'error',
          message:
            skippedNames.length > 0
              ? `Could not import ${skippedNames.length} file(s) (${skippedNames.join(', ')}). Ensure they are Daily Practice Log Markdown exports.`
              : 'No valid Daily Practice Log Markdown files were selected.',
        });
        return;
      }

      setRawHistoryLogs((prev) =>
        mergeAndDeduplicateDailyLogs(
          Array.isArray(prev) ? prev.map(normalizeDailyLog) : [],
          parsedLogs
        )
      );

      setImportFeedback({
        type: 'success',
        message:
          skippedNames.length > 0
            ? `Imported ${parsedLogs.length} daily log(s) into analytics history (${skippedNames.length} skipped: ${skippedNames.join(', ')}).`
            : `Imported ${parsedLogs.length} daily log(s) into analytics history.`,
      });
    },
    [setRawHistoryLogs]
  );

  const handleLoadHistoryLogToDaily = useCallback(
    (log: DailyLogData) => {
      const normalized = normalizeDailyLog(log);
      setRawDailyLog(normalized);
      if (normalized.weeklyAccountabilities.trim()) {
        setSharedAccountabilities(normalized.weeklyAccountabilities);
      }
      setActiveView('daily');
      setImportFeedback({
        type: 'success',
        message: `Loaded Daily Log${normalized.header.date ? ` (${normalized.header.date})` : ''} into the Daily editor.`,
      });
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [setActiveView, setRawDailyLog, setSharedAccountabilities]
  );

  const handleDeleteHistoryLog = useCallback(
    (dateStr: string, indexFallback: number) => {
      setRawHistoryLogs((prev) => {
        const current = sortDailyLogsChronologically(
          Array.isArray(prev) ? prev.map(normalizeDailyLog) : []
        );
        if (dateStr.trim()) {
          return current.filter((item) => item.header.date !== dateStr);
        }
        const reverseTargetIdx = current.length - 1 - indexFallback;
        return current.filter((_, idx) => idx !== reverseTargetIdx);
      });
    },
    [setRawHistoryLogs]
  );

  const handleClearHistory = useCallback(() => {
    clearHistoryLogs();
    setRawHistoryLogs([]);
    setImportFeedback({
      type: 'success',
      message: 'Cleared all historical daily logs from browser storage.',
    });
  }, [clearHistoryLogs, setRawHistoryLogs]);

  const handleSelectView = (view: WorkbookView) => {
    setImportFeedback(null);
    setActiveView(view);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleImportMarkdown = useCallback(
    (content: string, filename: string) => {
      try {
        const parsed = parseWorkbookMarkdown(content);
        setRawDailyLog(parsed.data);
        if (parsed.data.weeklyAccountabilities.trim()) {
          setSharedAccountabilities(parsed.data.weeklyAccountabilities);
          setRawWeeklyReview((prev) => ({
            ...normalizeWeeklyReviewPlan(prev),
            coreAccountabilities: parsed.data.weeklyAccountabilities,
          }));
        }
        setActiveView('daily');
        setImportFeedback({
          type: 'success',
          message: `Imported Daily Practice Log${parsed.data.header.date ? ` (${parsed.data.header.date})` : ''} from "${filename}".`,
        });
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      } catch (err) {
        setImportFeedback({
          type: 'error',
          message:
            err instanceof MarkdownImportError
              ? err.message
              : 'Unable to import this Markdown file. Please verify it was exported from this workbook.',
        });
      }
    },
    [setActiveView, setRawDailyLog, setRawWeeklyReview, setSharedAccountabilities]
  );

  const dailyProgress = calculateDailyProgress(effectiveDailyLog);
  const isFormView = activeView === 'daily' || activeView === 'weekly';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F1F5F9] text-[#0F172A]">
      {/* Primary Responsive Sidebar */}
      <SidebarNav
        activeView={activeView}
        onSelectView={handleSelectView}
        dailyProgress={dailyProgress}
        historyCount={effectiveHistoryLogs.length}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      {/* Mobile Top Bar (< 1024px only) */}
      <header className="no-print lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-xs border-b border-[#CBD5E1] px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-lg border border-[#CBD5E1] bg-white p-2 text-[#1E293B] hover:bg-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="text-sm font-bold text-[#0F172A] truncate">
            Communication Mastery
          </span>
        </div>

        {isFormView && (
          <button
            type="button"
            onClick={() => setMobileRefOpen((prev) => !prev)}
            aria-label="Toggle quick reference guide"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0"
          >
            <BookMarked className="h-3.5 w-3.5 text-[#1D5C59]" />
            <span>Quick Tips</span>
          </button>
        )}
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-6 sm:py-9 print:p-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView === 'reference' && (
              <ReferenceSheetView onNavigateView={handleSelectView} />
            )}

            {activeView === 'daily' && (
              <DailyPracticeForm
                data={effectiveDailyLog}
                historyLogs={effectiveHistoryLogs}
                weeklyAccountabilities={effectiveWeeklyAccountabilities}
                onWeeklyAccountabilitiesChange={
                  handleWeeklyAccountabilitiesChange
                }
                onChange={handleDailyChange}
                onSaveToHistory={handleSaveCurrentDailyToHistory}
                onClear={handleClearDaily}
                isHydrated={dailyHydrated}
                desktopRefOpen={desktopRefOpen}
                mobileRefOpen={mobileRefOpen}
                onToggleDesktopRef={() => setDesktopRefOpen((prev) => !prev)}
                onToggleMobileRef={() => setMobileRefOpen((prev) => !prev)}
                onImportMarkdown={handleImportMarkdown}
                importFeedback={importFeedback}
                onDismissImportFeedback={() => setImportFeedback(null)}
              />
            )}

            {activeView === 'weekly' && (
              <AnalyticsAndWeeklyView
                historyLogs={effectiveHistoryLogs}
                weeklyReview={effectiveWeeklyReview}
                weeklyAccountabilities={effectiveWeeklyAccountabilities}
                onWeeklyAccountabilitiesChange={
                  handleWeeklyAccountabilitiesChange
                }
                onWeeklyReviewChange={handleWeeklyReviewChange}
                onClearWeeklyReview={handleClearWeeklyReview}
                onSaveCurrentDailyToHistory={handleSaveCurrentDailyToHistory}
                onBatchImportLogs={handleBatchImportLogs}
                onLoadHistoryLogToDaily={handleLoadHistoryLogToDaily}
                onDeleteHistoryLog={handleDeleteHistoryLog}
                onClearHistory={handleClearHistory}
                isHydrated={weeklyHydrated && historyHydrated}
                desktopRefOpen={desktopRefOpen}
                mobileRefOpen={mobileRefOpen}
                onToggleDesktopRef={() => setDesktopRefOpen((prev) => !prev)}
                onToggleMobileRef={() => setMobileRefOpen((prev) => !prev)}
                importFeedback={importFeedback}
                onDismissImportFeedback={() => setImportFeedback(null)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Secondary Contextual Quick-Reference Sidebar / Drawer */}
      {isFormView && (
        <ContextualReferencePanel
          desktopOpen={desktopRefOpen}
          mobileOpen={mobileRefOpen}
          onCloseDesktop={() => setDesktopRefOpen(false)}
          onCloseMobile={() => setMobileRefOpen(false)}
          activePrimarySkills={effectiveDailyLog.morningRoutine.primarySkills}
        />
      )}
    </div>
  );
}
