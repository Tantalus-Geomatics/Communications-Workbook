'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Heart,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CORE_MICRO_SKILLS,
  QUICK_REFERENCE_DATA,
  THREE_FOCUS_POCKET_SCRIPTS,
} from '@/lib/workbook-data';
import type { LifeFocusArea, MicroSkillName } from '@/lib/workbook-types';

interface ContextualReferencePanelProps {
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseDesktop: () => void;
  onCloseMobile: () => void;
  activePrimarySkills?: MicroSkillName[];
}

type DrawerTab = 'playbook' | 'skills' | 'cheat-sheets' | 'vocab';
type VocabFilter = 'all' | 'faux' | 'unmet' | 'met' | 'needs';

export default function ContextualReferencePanel({
  desktopOpen,
  mobileOpen,
  onCloseDesktop,
  onCloseMobile,
  activePrimarySkills = [],
}: ContextualReferencePanelProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('playbook');
  const [expandedSkillId, setExpandedSkillId] = useState<string>('skill-1');
  const [skillExampleArea, setSkillExampleArea] =
    useState<LifeFocusArea>('conflict');
  const [focusScriptArea, setFocusScriptArea] =
    useState<LifeFocusArea>('conflict');
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabFilter, setVocabFilter] = useState<VocabFilter>('all');

  const activeSkillSet = useMemo(
    () => new Set<MicroSkillName>(activePrimarySkills),
    [activePrimarySkills]
  );

  // Pin checked primarySkills from Daily Log to the top of the 8 Skills list
  const orderedSkills = useMemo(() => {
    if (activeSkillSet.size === 0) return CORE_MICRO_SKILLS;
    const pinned = CORE_MICRO_SKILLS.filter((s) => activeSkillSet.has(s.name));
    const rest = CORE_MICRO_SKILLS.filter((s) => !activeSkillSet.has(s.name));
    return [...pinned, ...rest];
  }, [activeSkillSet]);

  const query = vocabSearch.trim().toLowerCase();

  const filteredFeelingsMet = useMemo(() => {
    const groups = QUICK_REFERENCE_DATA.feelingsAndNeeds.feelingsMet;
    if (!query) return groups;
    return groups
      .map((g) => {
        if (g.category.toLowerCase().includes(query)) return g;
        const words = g.words.filter((w) => w.toLowerCase().includes(query));
        return words.length > 0 ? { ...g, words } : null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [query]);

  const filteredFeelingsUnmet = useMemo(() => {
    const groups = QUICK_REFERENCE_DATA.feelingsAndNeeds.feelingsUnmet;
    if (!query) return groups;
    return groups
      .map((g) => {
        if (g.category.toLowerCase().includes(query)) return g;
        const words = g.words.filter((w) => w.toLowerCase().includes(query));
        return words.length > 0 ? { ...g, words } : null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [query]);

  const filteredFaux = useMemo(() => {
    const rows = QUICK_REFERENCE_DATA.feelingsAndNeeds.fauxFeelingsTable;
    if (!query) return rows;
    return rows.filter(
      (r) =>
        r.fauxFeeling.toLowerCase().includes(query) ||
        r.trueFeelings.toLowerCase().includes(query) ||
        r.unmetNeeds.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredNeeds = useMemo(() => {
    const groups = QUICK_REFERENCE_DATA.feelingsAndNeeds.universalNeeds;
    if (!query) return groups;
    return groups
      .map((g) => {
        if (g.category.toLowerCase().includes(query)) return g;
        const words = g.words.filter((w) => w.toLowerCase().includes(query));
        return words.length > 0 ? { ...g, words } : null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [query]);

  if (!desktopOpen && !mobileOpen) return null;

  const tabs: Array<{
    id: DrawerTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'playbook', label: 'Playbook', icon: Clock },
    { id: 'skills', label: '8 Skills', icon: Sparkles },
    { id: 'cheat-sheets', label: 'Cheat Sheets', icon: BookOpenCheck },
    { id: 'vocab', label: 'Feelings & Needs', icon: Heart },
  ];

  const renderPanelContent = (onClose: () => void, closeLabel: string) => (
    <div className="flex h-full flex-col bg-white border-l border-[#CBD5E1]">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#E2E8F0]">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[#0F172A] whitespace-nowrap truncate">
            Quick Reference Guide
          </h2>
          <p className="text-[11px] text-[#475569] whitespace-nowrap truncate">
            V4 Pocket Companion · Unified Playbook
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 4 Focused Tabs */}
      <div className="px-3 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div
          role="tablist"
          aria-label="Quick reference tabs"
          className="grid grid-cols-2 gap-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#1D5C59] text-white shadow-xs'
                    : 'bg-white text-[#334155] border border-[#CBD5E1] hover:bg-[#F1F5F9]'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
        {/* TAB 1: Playbook */}
        {activeTab === 'playbook' && (
          <div className="space-y-4">
            {/* 1A Reset */}
            <div className="rounded-lg border border-[#C7D7EA] bg-[#EFF4FA] p-3.5 space-y-2">
              <p className="text-xs font-bold text-[#1E3A5F]">
                1A. 30-Second Pre-Interaction Reset
              </p>
              <div className="space-y-2">
                {QUICK_REFERENCE_DATA.preInteractionReset.steps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-md border border-[#D4E1F0] bg-white p-2.5 space-y-1"
                  >
                    <p className="text-[11px] font-bold text-[#1E3A5F]">
                      {s.step}
                    </p>
                    <p className="text-[11px] leading-relaxed text-[#475569]">
                      <strong className="text-[#0F172A]">Signal: </strong>
                      {s.checkFor}
                    </p>
                    <p className="text-[11px] leading-relaxed text-[#134E4A]">
                      <strong className="text-[#134E4A]">Reset: </strong>
                      {s.resetAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 1B 4-Step Loop */}
            <div className="rounded-lg border border-[#D3E5E3] bg-[#F4F9F8] p-3.5 space-y-2.5">
              <p className="text-xs font-bold text-[#134E4A]">
                1B. 4-Step Real-Time Interaction Loop
              </p>
              <div className="space-y-2">
                {QUICK_REFERENCE_DATA.realTimeLoop.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="rounded-md border border-[#D3E5E3] bg-white p-2.5 space-y-1"
                  >
                    <p className="text-[11px] font-bold text-[#134E4A]">
                      {step.stepNumber}. {step.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#1E3A5F]">
                      {step.objective}
                    </p>
                    <p className="text-[11px] leading-relaxed text-[#334155]">
                      {step.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 1C Cue Guide */}
            <div className="rounded-lg border border-[#CBD5E1] bg-white p-3.5 space-y-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1D5C59]" />
                <p className="text-xs font-bold text-[#0F172A]">
                  1C. Green / Yellow / Red Cue Guide
                </p>
              </div>
              <div className="space-y-2">
                {QUICK_REFERENCE_DATA.safetyReciprocityCues.map((cue) => {
                  const tone =
                    cue.level === 'Green'
                      ? 'bg-[#F1F8F7] border-[#D3E5E3] text-[#134E4A]'
                      : cue.level === 'Yellow'
                        ? 'bg-[#FEF9EC] border-[#F3DFB1] text-[#92400E]'
                        : 'bg-[#FEF2F2] border-[#F1C7CD] text-[#9F1239]';
                  return (
                    <div
                      key={cue.level}
                      className={`rounded-md border p-2.5 space-y-1 ${tone}`}
                    >
                      <p className="text-[11px] font-bold">
                        {cue.level} · {cue.subtitle}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#1E293B]">
                        {cue.signals}
                      </p>
                      <p className="text-[11px] leading-relaxed font-semibold">
                        Move: {cue.action}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3 Focus Pocket Scripts */}
            <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 space-y-2.5">
              <p className="text-xs font-bold text-[#0F172A]">
                Pocket Scripts by Focus Area
              </p>
              <div
                role="group"
                aria-label="Select pocket script category"
                className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#E2E8F0]"
              >
                {(
                  [
                    { id: 'conflict', label: 'Conflict' },
                    { id: 'personal', label: 'Personal' },
                    { id: 'business', label: 'Business' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={focusScriptArea === item.id}
                    onClick={() => setFocusScriptArea(item.id)}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                      focusScriptArea === item.id
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {THREE_FOCUS_POCKET_SCRIPTS[focusScriptArea].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-md border border-[#CBD5E1] bg-white p-2.5 space-y-1"
                  >
                    <p className="text-[11px] font-bold text-[#0F172A]">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-[#475569]">
                      <em>{item.cue}</em>
                    </p>
                    <p className="text-[11px] leading-relaxed text-[#134E4A] bg-[#F1F8F7] border border-[#D3E5E3] rounded p-2">
                      {item.script}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 8 Skills (auto-pins checked primarySkills at top) */}
        {activeTab === 'skills' && (
          <div className="space-y-2.5">
            {activeSkillSet.size > 0 && (
              <p className="text-[11px] font-medium text-[#134E4A] bg-[#F1F8F7] border border-[#D3E5E3] rounded-md px-3 py-2">
                Pinned today&apos;s active skills ({activeSkillSet.size}) at the top.
              </p>
            )}
            {orderedSkills.map((skill) => {
              const isExpanded = expandedSkillId === skill.id;
              const isPinned = activeSkillSet.has(skill.name);
              const activeExamples = skill.focusAreaExamples[skillExampleArea];

              return (
                <div
                  key={skill.id}
                  className={`rounded-lg border ${
                    isPinned
                      ? 'border-[#1D5C59] bg-[#F4F9F8]'
                      : 'border-[#CBD5E1] bg-[#F8FAFC]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedSkillId((prev) =>
                        prev === skill.id ? '' : skill.id
                      )
                    }
                    className="w-full flex items-start justify-between gap-2 px-3 py-2.5 text-left rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5C59]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-mono text-[11px] font-semibold text-[#1D5C59]">
                          Skill {String(skill.number).padStart(2, '0')}
                        </span>
                        {isPinned && (
                          <span className="rounded bg-[#1D5C59] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            Active Today
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#0F172A] mt-0.5">
                        {skill.name}
                      </p>
                      <p className="text-[11px] text-[#475569] line-clamp-2">
                        {skill.tagline}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-[#64748B] shrink-0 mt-1" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#64748B] shrink-0 mt-1" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-3 pb-3 pt-2.5 border-t border-[#E2E8F0] bg-white rounded-b-lg space-y-2.5">
                      {/* Quick Cue */}
                      <p className="text-[11px] leading-relaxed text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2">
                        <strong className="text-[#1D5C59]">Quick Cue: </strong>
                        {skill.quickCue}
                      </p>

                      {/* 1. Core Principles */}
                      <div className="rounded bg-[#F4F9F8] border border-[#D3E5E3] p-2.5 space-y-1">
                        <p className="text-[11px] font-bold text-[#134E4A]">
                          Core Principles
                        </p>
                        <ul className="space-y-1 list-disc list-inside">
                          {skill.corePrinciples.map((p) => (
                            <li
                              key={p}
                              className="text-[11px] leading-relaxed text-[#1E293B]"
                            >
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 2. Tactical Moves */}
                      <div className="rounded bg-[#EFF4FA] border border-[#C7D7EA] p-2.5 space-y-1">
                        <p className="text-[11px] font-bold text-[#1E3A5F]">
                          Tactical Moves
                        </p>
                        <ul className="space-y-1">
                          {skill.tacticalMoves.map((m) => (
                            <li
                              key={m.title}
                              className="text-[11px] leading-relaxed text-[#1E293B]"
                            >
                              <strong className="font-semibold text-[#0F172A]">
                                {m.title}:{' '}
                              </strong>
                              {m.summary}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 3. Applied Examples (Conflict | Personal | Business) */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-bold text-[#0F172A]">
                            Applied Example
                          </span>
                          <div
                            role="group"
                            aria-label="Select example focus area"
                            className="inline-flex gap-0.5 rounded bg-[#E2E8F0] p-0.5"
                          >
                            {(
                              [
                                { id: 'conflict', label: 'Conflict' },
                                { id: 'personal', label: 'Personal' },
                                { id: 'business', label: 'Business' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                aria-pressed={skillExampleArea === opt.id}
                                onClick={() => setSkillExampleArea(opt.id)}
                                className={`px-1.5 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                                  skillExampleArea === opt.id
                                    ? 'bg-white text-[#134E4A]'
                                    : 'text-[#475569] hover:text-[#0F172A]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        {activeExamples.map((ex, i) => (
                          <div
                            key={`${skill.id}-${skillExampleArea}-${i}`}
                            className="rounded border border-[#CBD5E1] overflow-hidden text-[11px]"
                          >
                            <div className="bg-[#FEF6F4] p-2 border-b border-[#E2E8F0]">
                              <span className="font-bold text-[#9A3412] block">
                                Reactive:
                              </span>
                              <span className="text-[#334155]">
                                {ex.reactiveDefault}
                              </span>
                            </div>
                            <div className="bg-[#F1F8F7] p-2">
                              <span className="font-bold text-[#134E4A] block">
                                Constructive:
                              </span>
                              <span className="text-[#0F172A]">
                                {ex.unifiedConstructive}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 4. How to Apply */}
                      <div className="rounded bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 space-y-1">
                        <p className="text-[11px] font-bold text-[#0F172A]">
                          How to Apply
                        </p>
                        <ul className="space-y-1">
                          {skill.howToApply.map((tip) => (
                            <li
                              key={tip}
                              className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#1E293B]"
                            >
                              <CheckCircle2 className="h-3 w-3 text-[#1D5C59] shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 5. Common Pitfalls (Amber Warning Box) */}
                      <div className="rounded bg-[#FEF9EC] border border-[#F3DFB1] p-2.5 space-y-1.5">
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3 text-[#B45309]" />
                          <p className="text-[11px] font-bold text-[#92400E]">
                            Common Pitfalls
                          </p>
                        </div>
                        <ul className="space-y-1">
                          {skill.commonPitfalls.map((pitfall) => (
                            <li
                              key={pitfall.title}
                              className="text-[11px] leading-relaxed text-[#334155]"
                            >
                              <strong className="font-semibold text-[#78350F]">
                                {pitfall.title}:{' '}
                              </strong>
                              {pitfall.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: Cheat Sheets (Part A + Part B) */}
        {activeTab === 'cheat-sheets' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#78350F]">
                Part A: Relational Warmth &amp; Collaborative Influence
              </p>
              {QUICK_REFERENCE_DATA.cheatSheetPartA.map((group) => (
                <div
                  key={group.id}
                  className="rounded-lg border border-[#EBD9B7] bg-[#FBF7EE] p-3 space-y-1.5"
                >
                  <p className="text-[11px] font-bold text-[#78350F]">
                    {group.title}
                  </p>
                  <ol className="space-y-1 list-decimal list-inside">
                    {group.items.map((item) => (
                      <li
                        key={item.principle}
                        className="text-[11px] leading-relaxed text-[#1E293B]"
                      >
                        <strong className="font-semibold">
                          {item.principle}
                        </strong>{' '}
                        <span className="text-[#475569]">{item.note}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1E3A5F]">
                Part B: Tactical De-Escalation &amp; Negotiation Moves
              </p>
              {QUICK_REFERENCE_DATA.cheatSheetPartB.map((row) => (
                <div
                  key={row.move}
                  className="rounded-lg border border-[#C7D7EA] bg-[#F7FAFE] p-3 space-y-1"
                >
                  <p className="text-xs font-bold text-[#1E3A5F]">{row.move}</p>
                  <p className="text-[11px] leading-relaxed text-[#334155]">
                    {row.howAndWhen}
                  </p>
                  <p className="text-[11px] font-medium text-[#134E4A] bg-white border border-[#D3E5E3] rounded px-2 py-1.5">
                    {row.genericStem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Feelings & Needs (Sticky search + category pills) */}
        {activeTab === 'vocab' && (
          <div className="space-y-3">
            <div className="sticky top-0 z-10 -mx-4 px-4 pb-2.5 pt-0.5 bg-white/95 backdrop-blur-xs border-b border-[#E2E8F0] space-y-2">
              <div className="relative">
                <label htmlFor="drawer-vocab-search" className="sr-only">
                  Search feelings or needs
                </label>
                <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="drawer-vocab-search"
                  type="search"
                  value={vocabSearch}
                  onChange={(e) => setVocabSearch(e.target.value)}
                  placeholder="Search feelings, faux feelings, needs..."
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-8 pr-3 py-1.5 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D5C59] focus:outline-none"
                />
              </div>
              <div
                role="group"
                aria-label="Filter drawer vocabulary"
                className="flex flex-wrap gap-1"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'faux', label: 'Faux' },
                    { id: 'unmet', label: 'Unmet' },
                    { id: 'met', label: 'Met' },
                    { id: 'needs', label: 'Needs' },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    aria-pressed={vocabFilter === pill.id}
                    onClick={() => setVocabFilter(pill.id)}
                    className={`px-2 py-1 text-[10px] font-semibold rounded border transition-colors ${
                      vocabFilter === pill.id
                        ? 'border-[#1D5C59] bg-[#1D5C59] text-white'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {(vocabFilter === 'all' || vocabFilter === 'met') && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-[#134E4A]">
                  True Feelings (Needs Met)
                </p>
                {filteredFeelingsMet.length === 0 ? (
                  <p className="text-[11px] text-[#64748B]">No matches.</p>
                ) : (
                  filteredFeelingsMet.map((g) => (
                    <div
                      key={g.category}
                      className="rounded-md border border-[#D3E5E3] bg-[#F4F9F8] p-2.5"
                    >
                      <p className="text-[11px] font-bold text-[#134E4A]">
                        {g.category}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#1E293B]">
                        {g.words.join(', ')}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {(vocabFilter === 'all' || vocabFilter === 'unmet') && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-[#9A3412]">
                  True Feelings (Needs Not Met)
                </p>
                {filteredFeelingsUnmet.length === 0 ? (
                  <p className="text-[11px] text-[#64748B]">No matches.</p>
                ) : (
                  filteredFeelingsUnmet.map((g) => (
                    <div
                      key={g.category}
                      className="rounded-md border border-[#EED5CE] bg-[#FEF7F5] p-2.5 space-y-1"
                    >
                      <p className="text-[11px] font-bold text-[#9A3412]">
                        {g.category}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#1E293B]">
                        {g.words.join(', ')}
                      </p>
                      {g.note && (
                        <p className="text-[10px] italic text-[#7C2D12]">
                          {g.note}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {(vocabFilter === 'all' || vocabFilter === 'faux') && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-[#0F172A]">
                  Faux Feelings Translator
                </p>
                {filteredFaux.length === 0 ? (
                  <p className="text-[11px] text-[#64748B]">No matches.</p>
                ) : (
                  filteredFaux.map((r) => (
                    <div
                      key={r.fauxFeeling}
                      className="rounded-md border border-[#CBD5E1] bg-white p-2.5 space-y-0.5"
                    >
                      <p className="text-[11px] font-bold text-[#9A3412]">
                        {r.fauxFeeling}
                      </p>
                      <p className="text-[11px] text-[#1E293B]">
                        <strong>True:</strong> {r.trueFeelings}
                      </p>
                      <p className="text-[11px] text-[#134E4A]">
                        <strong>Needs:</strong> {r.unmetNeeds}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {(vocabFilter === 'all' || vocabFilter === 'needs') && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-[#1E3A5F]">
                  Universal Human Needs
                </p>
                {filteredNeeds.length === 0 ? (
                  <p className="text-[11px] text-[#64748B]">No matches.</p>
                ) : (
                  filteredNeeds.map((g) => (
                    <div
                      key={g.category}
                      className="rounded-md border border-[#C7D7EA] bg-[#F5F8FC] p-2.5"
                    >
                      <p className="text-[11px] font-bold text-[#1E3A5F]">
                        {g.category}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#1E293B]">
                        {g.words.join(', ')}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {desktopOpen && (
        <aside
          aria-label="Contextual quick reference"
          className="no-print hidden xl:block w-96 shrink-0 sticky top-0 h-screen"
        >
          {renderPanelContent(
            onCloseDesktop,
            'Collapse quick reference sidebar'
          )}
        </aside>
      )}

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 xl:hidden flex justify-end">
          <button
            type="button"
            aria-label="Dismiss quick reference overlay"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0F172A]/35 backdrop-blur-[1px]"
          />
          <aside
            aria-label="Contextual quick reference drawer"
            className="relative z-10 w-96 max-w-[92vw] h-full shadow-xl"
          >
            {renderPanelContent(onCloseMobile, 'Close quick reference drawer')}
          </aside>
        </div>
      )}
    </>
  );
}
