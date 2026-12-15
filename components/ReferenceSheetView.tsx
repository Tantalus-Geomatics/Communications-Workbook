'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Layers,
  MessageSquareQuote,
  Printer,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CORE_MICRO_SKILLS,
  QUICK_REFERENCE_DATA,
  WORKBOOK_INTRO,
} from '@/lib/workbook-data';
import type { LifeFocusArea, WorkbookView } from '@/lib/workbook-types';

interface ReferenceSheetViewProps {
  onNavigateView: (view: WorkbookView) => void;
}

type SkillPillarFilter = 'all' | 'conflict' | 'connection';
type FocusAreaFilter = 'all' | LifeFocusArea;
type VocabCategoryFilter = 'all' | 'met' | 'unmet' | 'faux' | 'needs';

const FOCUS_AREA_META: Record<
  LifeFocusArea,
  {
    label: string;
    headerBg: string;
    headerText: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  conflict: {
    label: '1. Conflict Resolution',
    headerBg: 'bg-[#EFF4FA]',
    headerText: 'text-[#1E3A5F]',
    icon: ShieldAlert,
  },
  personal: {
    label: '2. Personal & Social Connections',
    headerBg: 'bg-[#F1F8F7]',
    headerText: 'text-[#134E4A]',
    icon: Users,
  },
  business: {
    label: '3. Client & Business Relationships',
    headerBg: 'bg-[#F8F5EE]',
    headerText: 'text-[#78350F]',
    icon: Briefcase,
  },
};

export default function ReferenceSheetView({
  onNavigateView,
}: ReferenceSheetViewProps) {
  const [selectedPillar, setSelectedPillar] =
    useState<SkillPillarFilter>('all');
  const [selectedFocusArea, setSelectedFocusArea] =
    useState<FocusAreaFilter>('all');
  const [vocabQuery, setVocabQuery] = useState('');
  const [vocabCategory, setVocabCategory] =
    useState<VocabCategoryFilter>('all');

  const handlePrintPdf = () => {
    window.print();
  };

  const normalizedQuery = vocabQuery.trim().toLowerCase();
  const fullVocab = QUICK_REFERENCE_DATA.feelingsAndNeeds;

  const filteredVocab = useMemo(() => {
    if (!normalizedQuery) return fullVocab;

    const filterGroup = <T extends { category: string; words: string[]; note?: string }>(
      groups: T[]
    ) =>
      groups
        .map((g) => {
          const catMatch = g.category.toLowerCase().includes(normalizedQuery);
          const matchedWords = g.words.filter((w) =>
            w.toLowerCase().includes(normalizedQuery)
          );
          if (catMatch) return g;
          if (matchedWords.length > 0) return { ...g, words: matchedWords };
          return null;
        })
        .filter((g): g is T => g !== null);

    return {
      ...fullVocab,
      feelingsMet: filterGroup(fullVocab.feelingsMet),
      feelingsUnmet: filterGroup(fullVocab.feelingsUnmet),
      fauxFeelingsTable: fullVocab.fauxFeelingsTable.filter(
        (r) =>
          r.fauxFeeling.toLowerCase().includes(normalizedQuery) ||
          r.trueFeelings.toLowerCase().includes(normalizedQuery) ||
          r.unmetNeeds.toLowerCase().includes(normalizedQuery)
      ),
      universalNeeds: filterGroup(fullVocab.universalNeeds),
    };
  }, [fullVocab, normalizedQuery]);

  const isVocabFiltered =
    normalizedQuery.length > 0 || vocabCategory !== 'all';

  const showMetOnScreen = vocabCategory === 'all' || vocabCategory === 'met';
  const showUnmetOnScreen =
    vocabCategory === 'all' || vocabCategory === 'unmet';
  const showFauxOnScreen = vocabCategory === 'all' || vocabCategory === 'faux';
  const showNeedsOnScreen =
    vocabCategory === 'all' || vocabCategory === 'needs';

  const focusAreaOrder: LifeFocusArea[] = ['conflict', 'personal', 'business'];

  return (
    <div className="print-container max-w-5xl mx-auto space-y-10 pb-16">
      {/* Header & Top Hero */}
      <header className="space-y-6 border-b border-[#CBD5E1] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
            <span className="text-[#1D5C59] font-semibold">Section 1</span>
            <span aria-hidden="true">·</span>
            <span>Canonical V4 Reference Guide</span>
            <span aria-hidden="true">·</span>
            <span>Unified 8-Skill Framework</span>
          </div>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="no-print inline-flex items-center gap-1.5 rounded-lg bg-[#1D5C59] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#164745] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Download as PDF</span>
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
            {WORKBOOK_INTRO.title}
          </h2>
          <p className="text-xs font-semibold text-[#1E3A5F]">
            {WORKBOOK_INTRO.focusAreasSubtitle}
          </p>
          <p className="text-[15px] leading-relaxed text-[#1E293B] max-w-4xl">
            {WORKBOOK_INTRO.lead}
          </p>
        </div>

        {/* Section Jump Navigation */}
        <nav
          aria-label="Reference Sheet sections"
          className="no-print flex flex-wrap items-center gap-2 text-xs font-medium"
        >
          <span className="text-[#64748B] mr-1">Jump to:</span>
          {[
            {
              href: '#operational-playbook',
              label: 'Operational Playbook (1A–1D)',
            },
            { href: '#core-micro-skills', label: '8 Unified Skills' },
            {
              href: '#cheat-sheet-part-a',
              label: 'Cheat Sheet Part A: Warmth & Influence',
            },
            {
              href: '#cheat-sheet-part-b',
              label: 'Cheat Sheet Part B: Tactical Moves',
            },
            {
              href: '#feelings-and-needs',
              label: 'Cheat Sheet Part C: Feelings & Needs',
            },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-[#1D5C59] hover:border-[#1D5C59] hover:bg-[#F4F9F8] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Quick Navigation Cards */}
        <div className="no-print grid grid-cols-1 md:grid-cols-3 gap-4">
          {WORKBOOK_INTRO.sections.map((sec, idx) => (
            <div
              key={sec.label}
              className="rounded-xl border border-[#CBD5E1] bg-white p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  {sec.label}
                </h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  {sec.description}
                </p>
              </div>
              {idx === 1 && (
                <button
                  type="button"
                  onClick={() => onNavigateView('daily')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D5C59] hover:text-[#134E4A] transition-colors w-fit"
                >
                  <span>Open Daily Practice Log</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              {idx === 2 && (
                <button
                  type="button"
                  onClick={() => onNavigateView('weekly')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D5C59] hover:text-[#134E4A] transition-colors w-fit"
                >
                  <span>Open Analytics &amp; 5-Min Weekly Plan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </header>

      {/* Section 1: Operational Playbook (1A, 1B, 1C, 1D back-to-back) */}
      <section
        id="operational-playbook"
        aria-label="Operational Playbook: Reset, Real-Time Loop, Cues & Practice Tiers"
        className="space-y-8"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1D5C59]">
            <Layers className="h-4 w-4 text-[#1D5C59]" />
            <span>Section 1 · Operational Playbook</span>
          </div>
          <h3 className="text-xl font-bold text-[#0F172A]">
            Reset, Real-Time Loop, Cues &amp; Practice Tiers
          </h3>
        </div>

        {/* 1A & 1B Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 1A. The 30-Second Pre-Interaction Reset */}
          <div className="print-section lg:col-span-5 rounded-xl border border-[#C7D7EA] bg-[#EFF4FA] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#C7D7EA] pb-2.5">
              <h4 className="text-sm font-bold text-[#1E3A5F]">
                1A. {QUICK_REFERENCE_DATA.preInteractionReset.title}
              </h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1D5C59] border border-[#C7D7EA] font-mono">
                <Clock className="h-3 w-3" />
                <span>{QUICK_REFERENCE_DATA.preInteractionReset.duration}</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#334155]">
              {QUICK_REFERENCE_DATA.preInteractionReset.lead}
            </p>
            <div className="space-y-2.5">
              {QUICK_REFERENCE_DATA.preInteractionReset.steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-[#D4E1F0] bg-white p-3 space-y-1.5"
                >
                  <p className="text-xs font-bold text-[#1E3A5F]">{item.step}</p>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    <strong className="font-semibold text-[#0F172A]">
                      Check For (Internal Signal):{' '}
                    </strong>
                    {item.checkFor}
                  </p>
                  <p className="text-xs leading-relaxed text-[#134E4A]">
                    <strong className="font-semibold text-[#134E4A]">
                      10-Second Reset Action:{' '}
                    </strong>
                    {item.resetAction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 1B. The 4-Step Real-Time Interaction Loop */}
          <div className="print-section lg:col-span-7 rounded-xl border border-[#D3E5E3] bg-[#F4F9F8] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#D3E5E3] pb-2.5">
              <h4 className="text-sm font-bold text-[#134E4A]">
                1B. The 4-Step Real-Time Interaction Loop
              </h4>
              <span className="text-[11px] font-semibold text-[#1D5C59]">
                In-Conversation Playbook
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#334155]">
              Use this loop whenever friction rises, stakes are high, or you want to build grounded rapport.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUICK_REFERENCE_DATA.realTimeLoop.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-lg border border-[#D3E5E3] bg-white p-3.5 space-y-2"
                >
                  <div>
                    <p className="text-xs font-bold text-[#134E4A]">
                      {step.stepNumber}. {step.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#1E3A5F] mt-0.5">
                      {step.objective}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#1E293B]">
                    {step.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 1C. Real-Time Reciprocity & Boundary Cues */}
        <div
          id="safety-reciprocity"
          className="print-section space-y-3.5"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#134E4A]">
              <ShieldCheck className="h-4 w-4 text-[#1D5C59]" />
              <span>1C. Real-Time Calibration</span>
            </div>
            <h4 className="text-lg font-bold text-[#0F172A]">
              Real-Time Reciprocity &amp; Boundary Cues (Green / Yellow / Red)
            </h4>
            <p className="text-xs text-[#475569]">
              Calibrate your energy to the cues in front of you rather than pushing your own agenda.
            </p>
          </div>

          <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EFF4FA] border-b border-[#CBD5E1]">
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F] whitespace-nowrap">
                      Cue Level
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F]">
                      Verbal &amp; Nonverbal Signals
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F]">
                      What It Signals
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F]">
                      Your Constructive Move
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {QUICK_REFERENCE_DATA.safetyReciprocityCues.map((cue) => {
                    const rowTone =
                      cue.level === 'Green'
                        ? {
                            badgeBg: 'bg-[#F1F8F7]',
                            labelText: 'text-[#134E4A]',
                            actionText: 'text-[#134E4A]',
                          }
                        : cue.level === 'Yellow'
                          ? {
                              badgeBg: 'bg-[#FEF9EC]',
                              labelText: 'text-[#92400E]',
                              actionText: 'text-[#78350F]',
                            }
                          : {
                              badgeBg: 'bg-[#FEF2F2]',
                              labelText: 'text-[#9F1239]',
                              actionText: 'text-[#881337]',
                            };

                    return (
                      <tr key={cue.level} className="align-top">
                        <td
                          className={`py-4 px-4 whitespace-nowrap border-r border-[#E2E8F0] ${rowTone.badgeBg}`}
                        >
                          <p className={`text-sm font-bold ${rowTone.labelText}`}>
                            {cue.level}
                          </p>
                          <p className="text-xs font-medium text-[#475569]">
                            {cue.subtitle}
                          </p>
                        </td>
                        <td className="py-4 px-4 text-xs leading-relaxed text-[#1E293B]">
                          {cue.signals}
                        </td>
                        <td className="py-4 px-4 text-xs leading-relaxed text-[#334155]">
                          {cue.meaning}
                        </td>
                        <td
                          className={`py-4 px-4 text-xs font-medium leading-relaxed ${rowTone.badgeBg} ${rowTone.actionText}`}
                        >
                          {cue.action}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 1D. Progressive Practice Tiers Across the 3 Life Focus Areas */}
        <div
          id="progressive-tiers"
          className="print-section space-y-3.5"
        >
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-[#0F172A]">
              1D. Progressive Practice Tiers Across the 3 Life Focus Areas
            </h4>
            <p className="text-xs text-[#475569]">
              Build automatic habits by practicing skills in low-arousal settings before testing them under heavy emotional load.
            </p>
          </div>

          <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EFF4FA] border-b border-[#CBD5E1]">
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F] whitespace-nowrap">
                      Tier
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F]">
                      Conflict Resolution Focus
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#134E4A]">
                      Personal &amp; Social Focus
                    </th>
                    <th className="py-3.5 px-4 text-xs font-bold text-[#78350F]">
                      Client &amp; Business Focus
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {QUICK_REFERENCE_DATA.practiceTiers.map((tier) => (
                    <tr key={tier.id} className="align-top">
                      <td className="py-4 px-4 whitespace-nowrap border-r border-[#E2E8F0] bg-[#F8FAFC]">
                        <p className="text-xs font-bold text-[#0F172A]">
                          {tier.tierLabel}
                        </p>
                        <p className="text-[11px] font-medium text-[#1D5C59] mt-0.5">
                          {tier.environment}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-xs leading-relaxed text-[#1E293B]">
                        {tier.conflictFocus}
                      </td>
                      <td className="py-4 px-4 text-xs leading-relaxed text-[#1E293B] bg-[#F7FBFA]">
                        {tier.personalFocus}
                      </td>
                      <td className="py-4 px-4 text-xs leading-relaxed text-[#1E293B] bg-[#FCF9F3]">
                        {tier.businessFocus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: The 8 Unified Communication Skills */}
      <section
        id="core-micro-skills"
        aria-label="The 8 Unified Communication Skills"
        className="space-y-6 border-t border-[#CBD5E1] pt-8"
      >
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#1D5C59]">
              <Sparkles className="h-4 w-4 text-[#1D5C59]" />
              <span>Section 2 · Unified Skill Matrix</span>
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] mt-0.5">
              The 8 Unified Communication Skills
            </h3>
            <p className="text-sm text-[#475569] mt-0.5">
              Each skill integrates core principles, tactical moves,{' '}
              <strong className="font-semibold text-[#9A3412]">
                reactive default
              </strong>{' '}
              vs.{' '}
              <strong className="font-semibold text-[#1D5C59]">
                constructive unified
              </strong>{' '}
              scripts across all 3 Focus Areas, practical application steps, and common pitfalls to avoid.
            </p>
          </div>

          {/* Interactive Pillar & Focus Area Filters */}
          <div className="no-print space-y-2.5 rounded-xl border border-[#CBD5E1] bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#475569] w-24 shrink-0">
                Pillar:
              </span>
              <div
                role="group"
                aria-label="Filter micro-skills by pillar"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E2E8F0]"
              >
                {(
                  [
                    { id: 'all', label: 'All Skills (8)' },
                    {
                      id: 'conflict',
                      label: 'Pillar 1: Steadiness & Conflict (1–4)',
                    },
                    {
                      id: 'connection',
                      label: 'Pillar 2: Warmth & Playful Connection (5–8)',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedPillar === item.id}
                    onClick={() => setSelectedPillar(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      selectedPillar === item.id
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#475569] w-24 shrink-0">
                Focus Scripts:
              </span>
              <div
                role="group"
                aria-label="Filter scripts by life focus area"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E2E8F0]"
              >
                {(
                  [
                    { id: 'all', label: 'All 3 Focus Areas' },
                    { id: 'conflict', label: 'Conflict Resolution' },
                    { id: 'personal', label: 'Personal & Social' },
                    { id: 'business', label: 'Client & Business' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedFocusArea === item.id}
                    onClick={() => setSelectedFocusArea(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      selectedFocusArea === item.id
                        ? 'bg-white text-[#134E4A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rich 5-Section Skill Cards */}
        <div className="space-y-8">
          {CORE_MICRO_SKILLS.map((skill) => {
            const isHiddenOnScreen =
              selectedPillar !== 'all' && selectedPillar !== skill.pillar;
            const pillarLabel =
              skill.pillar === 'conflict'
                ? 'Pillar 1: Steadiness & Conflict'
                : 'Pillar 2: Warmth & Playful Connection';

            return (
              <article
                key={skill.id}
                id={skill.id}
                className={`print-section rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-8 space-y-6 ${
                  isHiddenOnScreen ? 'hidden print:block' : ''
                }`}
              >
                {/* Card Header */}
                <div className="space-y-2 border-b border-[#E2E8F0] pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="font-mono text-[#1D5C59]">
                      Skill {String(skill.number).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      ·
                    </span>
                    <span
                      className={
                        skill.pillar === 'conflict'
                          ? 'text-[#1E3A5F]'
                          : 'text-[#134E4A]'
                      }
                    >
                      {pillarLabel}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#0F172A]">
                    {skill.fullHeading}
                  </h4>
                  <p className="text-sm italic text-[#334155]">
                    {skill.tagline}
                  </p>
                </div>

                {/* 1. Core Principles & 2. Tactical Moves */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Core Principles */}
                  <div className="rounded-lg border border-[#D3E5E3] bg-[#F4F9F8] p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <HeartHandshake className="h-4 w-4 text-[#134E4A]" />
                      <h5 className="text-xs font-bold uppercase tracking-wide text-[#134E4A]">
                        Core Principles
                      </h5>
                    </div>
                    <ul className="space-y-2 list-disc list-inside">
                      {skill.corePrinciples.map((principle) => (
                        <li
                          key={principle}
                          className="text-xs leading-relaxed text-[#1E293B]"
                        >
                          {principle}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tactical Moves */}
                  <div className="rounded-lg border border-[#C7D7EA] bg-[#EFF4FA] p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <MessageSquareQuote className="h-4 w-4 text-[#1E3A5F]" />
                      <h5 className="text-xs font-bold uppercase tracking-wide text-[#1E3A5F]">
                        Tactical Moves
                      </h5>
                    </div>
                    <ul className="space-y-2">
                      {skill.tacticalMoves.map((move) => (
                        <li
                          key={move.title}
                          className="text-xs leading-relaxed text-[#1E293B]"
                        >
                          <strong className="font-bold text-[#0F172A]">
                            {move.title}:{' '}
                          </strong>
                          {move.summary}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 3. Applied Examples Across Focus Areas */}
                <div className="space-y-3">
                  <h5 className="text-sm font-bold text-[#0F172A]">
                    Applied Examples Across Focus Areas
                  </h5>

                  <div className="space-y-3">
                    {focusAreaOrder.map((area) => {
                      const hideAreaOnScreen =
                        selectedFocusArea !== 'all' &&
                        selectedFocusArea !== area;
                      const meta = FOCUS_AREA_META[area];
                      const AreaIcon = meta.icon;
                      const examples = skill.focusAreaExamples[area];

                      return (
                        <div
                          key={area}
                          className={`space-y-2.5 ${
                            hideAreaOnScreen ? 'hidden print:block' : ''
                          }`}
                        >
                          {examples.map((ex, idx) => (
                            <div
                              key={`${area}-${idx}`}
                              className="rounded-lg border border-[#CBD5E1] overflow-hidden"
                            >
                              <div
                                className={`px-4 py-2.5 border-b border-[#CBD5E1] flex flex-wrap items-center justify-between gap-2 ${meta.headerBg}`}
                              >
                                <div className="flex items-center gap-2">
                                  <AreaIcon
                                    className={`h-3.5 w-3.5 ${meta.headerText}`}
                                  />
                                  <span
                                    className={`text-xs font-bold ${meta.headerText}`}
                                  >
                                    {meta.label}
                                  </span>
                                </div>
                                <span className="text-xs font-medium text-[#475569]">
                                  {ex.scenario}
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
                                <div className="p-4 bg-[#FEF6F4] space-y-1">
                                  <span className="text-xs font-bold text-[#9A3412]">
                                    Reactive / Default Habit
                                  </span>
                                  <p className="text-sm leading-relaxed text-[#334155]">
                                    {ex.reactiveDefault}
                                  </p>
                                </div>
                                <div className="p-4 bg-[#F1F8F7] space-y-1">
                                  <span className="text-xs font-bold text-[#134E4A]">
                                    Constructive Unified Response
                                  </span>
                                  <p className="text-sm leading-relaxed text-[#0F172A]">
                                    {ex.unifiedConstructive}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. How to Apply in Practice */}
                <div className="pt-1 space-y-2.5">
                  <h5 className="text-sm font-bold text-[#0F172A]">
                    How to Apply in Practice
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {skill.howToApply.map((tip, tipIdx) => (
                      <div
                        key={tip}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 flex items-start gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1D5C59] shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed text-[#1E293B]">
                          <strong className="font-semibold text-[#134E4A] mr-1">
                            {tipIdx + 1}.
                          </strong>
                          {tip}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Common Pitfalls */}
                <div className="rounded-lg border border-[#F3DFB1] bg-[#FEF9EC] p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-[#B45309]" />
                    <h5 className="text-xs font-bold uppercase tracking-wide text-[#92400E]">
                      Common Pitfalls
                    </h5>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {skill.commonPitfalls.map((pitfall) => (
                      <div
                        key={pitfall.title}
                        className="rounded-md border border-[#F3DFB1] bg-white/80 p-3 space-y-1"
                      >
                        <p className="text-xs font-bold text-[#78350F]">
                          {pitfall.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[#334155]">
                          {pitfall.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3A: Master Framework Cheat Sheet · Part A */}
      <section
        id="cheat-sheet-part-a"
        aria-label="Part A: Relational Warmth & Collaborative Influence"
        className="print-section space-y-5 border-t border-[#CBD5E1] pt-8"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#78350F]">
            <BookOpenCheck className="h-4 w-4 text-[#92400E]" />
            <span>Section 3 · Master Framework Cheat Sheet · Part A</span>
          </div>
          <h3 className="text-xl font-bold text-[#0F172A]">
            Part A: Relational Warmth &amp; Collaborative Influence
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {QUICK_REFERENCE_DATA.cheatSheetPartA.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[#EBD9B7] bg-white p-5 space-y-3"
            >
              <h4 className="text-sm font-bold text-[#78350F] border-b border-[#F3E6CE] pb-2.5">
                {group.title}
              </h4>
              <ol className="space-y-2.5 list-decimal list-inside">
                {group.items.map((item) => (
                  <li
                    key={item.principle}
                    className="text-xs leading-relaxed text-[#1E293B]"
                  >
                    <strong className="font-semibold text-[#0F172A]">
                      {item.principle}
                    </strong>{' '}
                    <span className="text-[#475569]">{item.note}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3B: Master Framework Cheat Sheet · Part B */}
      <section
        id="cheat-sheet-part-b"
        aria-label="Part B: Tactical De-Escalation & Negotiation Moves"
        className="print-section space-y-4 border-t border-[#CBD5E1] pt-8"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A5F]">
            <MessageSquareQuote className="h-4 w-4 text-[#1E3A5F]" />
            <span>Section 3 · Master Framework Cheat Sheet · Part B</span>
          </div>
          <h3 className="text-xl font-bold text-[#0F172A]">
            Part B: Tactical De-Escalation &amp; Negotiation Moves
          </h3>
        </div>

        <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EFF4FA] border-b border-[#CBD5E1]">
                  <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F] whitespace-nowrap">
                    Tactical Move
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F]">
                    How &amp; When to Execute
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold text-[#134E4A]">
                    Generic Phrasing / Stem
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {QUICK_REFERENCE_DATA.cheatSheetPartB.map((row) => (
                  <tr key={row.move} className="align-top">
                    <td className="py-3.5 px-4 text-xs font-bold text-[#1E3A5F] bg-[#F8FAFD] whitespace-nowrap border-r border-[#E2E8F0]">
                      {row.move}
                    </td>
                    <td className="py-3.5 px-4 text-xs leading-relaxed text-[#1E293B]">
                      {row.howAndWhen}
                    </td>
                    <td className="py-3.5 px-4 text-xs leading-relaxed text-[#134E4A] bg-[#F7FBFA] font-medium">
                      {row.genericStem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3C: Master Framework Cheat Sheet · Part C */}
      <section
        id="feelings-and-needs"
        aria-labelledby="feelings-needs-heading"
        className="space-y-6 border-t border-[#CBD5E1] pt-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#1D5C59]">
              Section 3 · Master Framework Cheat Sheet · Part C
            </p>
            <h3
              id="feelings-needs-heading"
              className="text-xl sm:text-2xl font-bold text-[#0F172A]"
            >
              {fullVocab.heading}
            </h3>
          </div>

          <div className="no-print relative w-full lg:w-80">
            <label htmlFor="ref-vocab-search" className="sr-only">
              Search feelings, faux feelings, or needs
            </label>
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="ref-vocab-search"
              type="search"
              value={vocabQuery}
              onChange={(e) => setVocabQuery(e.target.value)}
              placeholder="Filter feelings, faux feelings, needs..."
              className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-8 pr-3 py-2 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D5C59] focus:outline-none focus:ring-2 focus:ring-[#1D5C59]/20"
            />
          </div>
        </div>

        {/* Category Filter Pills (Screen only) */}
        <div className="no-print flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#475569] mr-1">
            Category:
          </span>
          <div
            role="group"
            aria-label="Filter vocabulary sections"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E2E8F0]"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'met', label: 'Met Feelings' },
                { id: 'unmet', label: 'Unmet Feelings' },
                { id: 'faux', label: 'Faux Feelings Translator' },
                { id: 'needs', label: 'Universal Needs' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={vocabCategory === cat.id}
                onClick={() => setVocabCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  vocabCategory === cat.id
                    ? 'bg-white text-[#134E4A] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#1E293B] bg-[#EFF4FA] border border-[#C7D7EA] rounded-lg p-4">
          <strong className="font-semibold text-[#1E3A5F]">
            4-Part Clear Expression Formula:{' '}
          </strong>
          <em>{fullVocab.formula}</em>
        </p>

        {/* Filtered Screen View */}
        <div className={`space-y-6 ${isVocabFiltered ? 'print:hidden' : ''}`}>
          {/* 1. Exhaustive True Feelings When Needs Are Met */}
          {showMetOnScreen && (
            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#134E4A] border-b border-[#E2E8F0] pb-2.5">
                1. Exhaustive True Feelings When Needs Are Met (7 Categories)
              </h4>
              {filteredVocab.feelingsMet.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  No matching feelings found.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredVocab.feelingsMet.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-lg border border-[#D3E5E3] bg-[#F4F9F8] p-3.5 space-y-1"
                    >
                      <p className="text-xs font-bold text-[#134E4A]">
                        {group.category}
                      </p>
                      <p className="text-xs leading-relaxed text-[#1E293B]">
                        {group.words.join(', ')}.
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. Exhaustive True Feelings When Needs Are Not Met */}
          {showUnmetOnScreen && (
            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#9A3412] border-b border-[#E2E8F0] pb-2.5">
                2. Exhaustive True Feelings When Needs Are Not Met (10 Categories)
              </h4>
              {filteredVocab.feelingsUnmet.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  No matching feelings found.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredVocab.feelingsUnmet.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-lg border border-[#EED5CE] bg-[#FEF7F5] p-3.5 space-y-1"
                    >
                      <p className="text-xs font-bold text-[#9A3412]">
                        {group.category}
                      </p>
                      <p className="text-xs leading-relaxed text-[#1E293B]">
                        {group.words.join(', ')}.
                      </p>
                      {group.note && (
                        <p className="text-[11px] italic text-[#7C2D12] pt-1">
                          {group.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. Exhaustive Faux Feelings Translator */}
          {showFauxOnScreen && (
            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[#0F172A]">
                  3. Exhaustive &ldquo;Faux Feelings&rdquo; Translator (Evaluations &amp; Stories Disguised as Feelings)
                </h4>
                <p className="text-xs leading-relaxed text-[#334155]">
                  {fullVocab.fauxFeelingsIntro}
                </p>
              </div>
              {filteredVocab.fauxFeelingsTable.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  No matching faux-feeling entries found.
                </p>
              ) : (
                <div className="rounded-lg border border-[#CBD5E1] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#EFF4FA] border-b border-[#CBD5E1]">
                          <th className="py-3 px-4 text-xs font-bold text-[#9A3412] whitespace-nowrap">
                            &ldquo;Faux Feeling&rdquo; (Implied Story or Blame)
                          </th>
                          <th className="py-3 px-4 text-xs font-bold text-[#1E3A5F]">
                            Underlying True Feelings
                          </th>
                          <th className="py-3 px-4 text-xs font-bold text-[#134E4A]">
                            Underlying Unmet Universal Needs
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {filteredVocab.fauxFeelingsTable.map((row) => (
                          <tr key={row.fauxFeeling} className="align-top">
                            <td className="py-3 px-4 text-xs font-bold text-[#9A3412] bg-[#FEF9F8] whitespace-nowrap">
                              {row.fauxFeeling}
                            </td>
                            <td className="py-3 px-4 text-xs font-medium text-[#1E293B]">
                              {row.trueFeelings}
                            </td>
                            <td className="py-3 px-4 text-xs font-medium text-[#134E4A] bg-[#F7FBFA]">
                              {row.unmetNeeds}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. Exhaustive Universal Human Needs */}
          {showNeedsOnScreen && (
            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <div className="space-y-1 border-b border-[#E2E8F0] pb-2.5">
                <h4 className="text-base font-bold text-[#1E3A5F]">
                  4. Exhaustive Universal Human Needs (10 Categories)
                </h4>
                <p className="text-xs text-[#475569]">
                  {fullVocab.universalNeedsIntro}
                </p>
              </div>
              {filteredVocab.universalNeeds.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  No matching needs found.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredVocab.universalNeeds.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-lg border border-[#C7D7EA] bg-[#F5F8FC] p-3.5 space-y-1"
                    >
                      <p className="text-xs font-bold text-[#1E3A5F]">
                        {group.category}
                      </p>
                      <p className="text-xs leading-relaxed text-[#1E293B]">
                        {group.words.join(', ')}.
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Unfiltered Print Fallback when search/category filters hide Part C items */}
        {isVocabFiltered && (
          <div className="hidden print:block space-y-6">
            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#134E4A] border-b border-[#E2E8F0] pb-2.5">
                1. Exhaustive True Feelings When Needs Are Met
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {fullVocab.feelingsMet.map((group) => (
                  <div
                    key={`print-met-${group.category}`}
                    className="rounded-lg border border-[#D3E5E3] bg-[#F4F9F8] p-3.5 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#134E4A]">
                      {group.category}
                    </p>
                    <p className="text-xs leading-relaxed text-[#1E293B]">
                      {group.words.join(', ')}.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#9A3412] border-b border-[#E2E8F0] pb-2.5">
                2. Exhaustive True Feelings When Needs Are Not Met
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {fullVocab.feelingsUnmet.map((group) => (
                  <div
                    key={`print-unmet-${group.category}`}
                    className="rounded-lg border border-[#EED5CE] bg-[#FEF7F5] p-3.5 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#9A3412]">
                      {group.category}
                    </p>
                    <p className="text-xs leading-relaxed text-[#1E293B]">
                      {group.words.join(', ')}.
                    </p>
                    {group.note && (
                      <p className="text-[11px] italic text-[#7C2D12] pt-1">
                        {group.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#0F172A]">
                3. Exhaustive &ldquo;Faux Feelings&rdquo; Translator
              </h4>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EFF4FA] border-b border-[#CBD5E1]">
                    <th className="py-2 px-3 text-xs font-bold text-[#9A3412]">
                      &ldquo;Faux Feeling&rdquo;
                    </th>
                    <th className="py-2 px-3 text-xs font-bold text-[#1E3A5F]">
                      Underlying True Feelings
                    </th>
                    <th className="py-2 px-3 text-xs font-bold text-[#134E4A]">
                      Underlying Unmet Universal Needs
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {fullVocab.fauxFeelingsTable.map((row) => (
                    <tr key={`print-faux-${row.fauxFeeling}`}>
                      <td className="py-2 px-3 text-xs font-bold text-[#9A3412]">
                        {row.fauxFeeling}
                      </td>
                      <td className="py-2 px-3 text-xs text-[#1E293B]">
                        {row.trueFeelings}
                      </td>
                      <td className="py-2 px-3 text-xs text-[#134E4A]">
                        {row.unmetNeeds}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="print-section rounded-xl border border-[#CBD5E1] bg-white p-6 space-y-4">
              <h4 className="text-base font-bold text-[#1E3A5F] border-b border-[#E2E8F0] pb-2.5">
                4. Exhaustive Universal Human Needs
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {fullVocab.universalNeeds.map((group) => (
                  <div
                    key={`print-needs-${group.category}`}
                    className="rounded-lg border border-[#C7D7EA] bg-[#F5F8FC] p-3.5 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#1E3A5F]">
                      {group.category}
                    </p>
                    <p className="text-xs leading-relaxed text-[#1E293B]">
                      {group.words.join(', ')}.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
