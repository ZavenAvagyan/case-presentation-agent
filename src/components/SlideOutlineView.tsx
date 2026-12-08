import React from 'react';
import {
  LayoutList,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Play,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Award,
  Link2,
} from 'lucide-react';
import {
  CaseWorkspace,
  SlideItem,
  SlideLayoutType,
  StorylineConfig,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';
import {
  evaluateWorkspaceRubric,
  isWeakTopicTitle,
} from '../utils/rubricEvaluator';

interface SlideOutlineViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onPrevStage: () => void;
  onGeneratePreview: () => void;
}

export const LAYOUT_LABELS: Record<SlideLayoutType, string> = {
  title_hero: 'Cover / Mandate Hero',
  executive_summary: 'BLUF Executive Summary',
  two_column_analysis: 'Two-Column Diagnostic Analysis',
  evidence_implication: 'Evidence -> Implication Chain',
  option_matrix: 'Criteria & Options Trade-Off',
  roadmap_gates: 'Phased Roadmap & KPI Gates',
  financial_drivers: 'Financial Drivers & Payback',
  risk_mitigation: 'Risk & Mitigation Matrix',
  appendix_backup: 'Q&A Appendix Backup',
};

export const SlideOutlineView: React.FC<SlideOutlineViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onPrevStage,
  onGeneratePreview,
}) => {
  const rubric = evaluateWorkspaceRubric(workspace);

  const updateStoryline = <K extends keyof StorylineConfig>(
    key: K,
    value: StorylineConfig[K]
  ) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      storyline: {
        ...prev.storyline,
        [key]: value,
      },
    }));
  };

  const updateSlide = (id: string, patch: Partial<SlideItem>) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      slides: prev.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const moveSlide = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= workspace.slides.length) return;
    onUpdateWorkspace((prev) => {
      const copy = [...prev.slides];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        slides: copy,
      };
    });
  };

  const addSlide = (section: 'main' | 'appendix') => {
    const newSlide: SlideItem = {
      id: `slide-${Date.now()}`,
      section,
      storyStage: section === 'appendix' ? 'Q&A Appendix' : 'Strategic Deep-Dive',
      actionTitle:
        section === 'appendix'
          ? 'Appendix: Detailed Supporting Model & Sensitivity Assumptions'
          : 'Write an assertion-based takeaway headline summarizing this slide’s conclusion',
      subtitleOrKicker:
        section === 'appendix' ? 'Q&A Backup Slide' : 'Supporting Analysis',
      layoutType: section === 'appendix' ? 'appendix_backup' : 'two_column_analysis',
      keyMetrics: [
        { id: `m-${Date.now()}-1`, label: 'Key Metric', value: 'Quantify KPI' },
      ],
      primaryHeading: 'Core Analytical / Strategic Points',
      bullets: ['Add primary supporting point backed by evidence'],
      secondaryHeading: 'Operational Implication ("So What?")',
      secondaryBullets: ['Explain how this drives the recommendation'],
      takeawayBanner: 'State the single bottom-line takeaway for the judging panel.',
      citedEvidenceIds: [],
      linkedHypothesisIds: [],
      speakerNotes: 'Add presenter delivery cues and Q&A defense notes.',
    };

    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      slides: [...prev.slides, newSlide],
    }));
  };

  const deleteSlide = (id: string) => {
    if (workspace.slides.length <= 1) return;
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      slides: prev.slides.filter((s) => s.id !== id),
    }));
  };

  const toggleSlideCitation = (slide: SlideItem, evId: string) => {
    const has = slide.citedEvidenceIds.includes(evId);
    updateSlide(slide.id, {
      citedEvidenceIds: has
        ? slide.citedEvidenceIds.filter((id) => id !== evId)
        : [...slide.citedEvidenceIds, evId],
    });
  };

  const toggleSlideHypothesis = (slide: SlideItem, hypId: string) => {
    const has = slide.linkedHypothesisIds.includes(hypId);
    updateSlide(slide.id, {
      linkedHypothesisIds: has
        ? slide.linkedHypothesisIds.filter((id) => id !== hypId)
        : [...slide.linkedHypothesisIds, hypId],
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <LayoutList className="w-4 h-4 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Stage 5: Recommendation, Storyline &amp; Editable Slide Outline
            </h2>
          </div>
          <p className="text-sm text-slate-600 mt-0.5">
            Verify that your sequence of assertion action titles tells a complete story on its own before generating the 16:9 presentation preview.
          </p>
        </div>

        <button
          type="button"
          onClick={onGeneratePreview}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-sm transition"
        >
          <Play className="w-4 h-4 fill-white" />
          Generate Sample Presentation Preview
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Governing Storyline + Slide Outline Cards */}
        <div className="xl:col-span-8 space-y-5">
          {/* Governing Recommendation & SCR Storyline Box */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Governing Recommendation (BLUF) &amp; SCR Narrative Arc
            </h3>

            <div>
              <label className="block text-xs font-semibold text-indigo-800 mb-1">
                Overarching Recommendation Headline
              </label>
              <textarea
                rows={2}
                value={workspace.storyline.recommendationHeadline}
                onChange={(e) =>
                  updateStoryline('recommendationHeadline', e.target.value)
                }
                className="w-full rounded-lg border border-indigo-300 bg-indigo-50/40 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Situation
                </label>
                <textarea
                  rows={3}
                  value={workspace.storyline.situationSummary}
                  onChange={(e) =>
                    updateStoryline('situationSummary', e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-amber-700 mb-1">
                  Complication / Bottleneck
                </label>
                <textarea
                  rows={3}
                  value={workspace.storyline.complicationSummary}
                  onChange={(e) =>
                    updateStoryline('complicationSummary', e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-emerald-700 mb-1">
                  Resolution
                </label>
                <textarea
                  rows={3}
                  value={workspace.storyline.resolutionSummary}
                  onChange={(e) =>
                    updateStoryline('resolutionSummary', e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-700"
                />
              </div>
            </div>

            {/* Flexible Strategic Pillars */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  Strategic Pillars (Flexible count — avoid forced acronyms)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateStoryline('strategicPillars', [
                      ...workspace.storyline.strategicPillars,
                      `Pillar ${workspace.storyline.strategicPillars.length + 1} — New Strategic Lever`,
                    ])
                  }
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Pillar
                </button>
              </div>
              <div className="space-y-1.5">
                {workspace.storyline.strategicPillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={pillar}
                      onChange={(e) => {
                        const next = [...workspace.storyline.strategicPillars];
                        next[idx] = e.target.value;
                        updateStoryline('strategicPillars', next);
                      }}
                      className="flex-1 rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateStoryline(
                          'strategicPillars',
                          workspace.storyline.strategicPillars.filter(
                            (_, i) => i !== idx
                          )
                        )
                      }
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide Sequence Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Slide-by-Slide Storyline Outline ({workspace.slides.length} Total:{' '}
              {workspace.slides.filter((s) => s.section === 'main').length} Main +{' '}
              {workspace.slides.filter((s) => s.section === 'appendix').length}{' '}
              Q&amp;A Appendix)
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addSlide('main')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50"
              >
                <Plus className="w-3.5 h-3.5" /> Add Main Slide
              </button>
              <button
                type="button"
                onClick={() => addSlide('appendix')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-50 border border-violet-200 text-violet-800 hover:bg-violet-100"
              >
                <Plus className="w-3.5 h-3.5" /> Add Q&amp;A Appendix Slide
              </button>
            </div>
          </div>

          {/* Editable Slide Outline Cards */}
          <div className="space-y-4">
            {workspace.slides.map((slide, index) => {
              const weakTitle = isWeakTopicTitle(
                slide.actionTitle,
                slide.layoutType
              );
              const unverifiedLinked = workspace.hypotheses.filter(
                (h) =>
                  slide.linkedHypothesisIds.includes(h.id) &&
                  getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) ===
                    'hypothesis'
              );

              return (
                <div
                  key={slide.id}
                  className={`rounded-xl border bg-white shadow-xs p-4 space-y-3 ${
                    slide.section === 'appendix'
                      ? 'border-violet-200 bg-violet-50/15'
                      : 'border-slate-200'
                  }`}
                >
                  {/* Slide Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                          slide.section === 'appendix'
                            ? 'bg-violet-700 text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        Slide {index + 1}
                      </span>
                      <select
                        value={slide.section}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            section: e.target.value as 'main' | 'appendix',
                          })
                        }
                        className="text-xs font-semibold rounded border border-slate-300 bg-white px-2 py-0.5 text-slate-700"
                      >
                        <option value="main">Main Deck</option>
                        <option value="appendix">Q&amp;A Appendix</option>
                      </select>

                      <input
                        type="text"
                        value={slide.storyStage}
                        onChange={(e) =>
                          updateSlide(slide.id, { storyStage: e.target.value })
                        }
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-indigo-800 w-40"
                        placeholder="Story stage"
                      />

                      <select
                        value={slide.layoutType}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            layoutType: e.target.value as SlideLayoutType,
                          })
                        }
                        className="text-xs font-medium rounded border border-slate-300 bg-white px-2 py-0.5 text-slate-800"
                      >
                        {(Object.keys(LAYOUT_LABELS) as SlideLayoutType[]).map(
                          (lt) => (
                            <option key={lt} value={lt}>
                              Layout: {LAYOUT_LABELS[lt]}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveSlide(index, -1)}
                        className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        title="Move slide up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === workspace.slides.length - 1}
                        onClick={() => moveSlide(index, 1)}
                        className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        title="Move slide down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSlide(slide.id)}
                        className="p-1 rounded border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Delete slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Assertion Action Title */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Action Title (Complete Takeaway Sentence)
                      </label>
                      {weakTitle && (
                        <span className="text-[11px] font-semibold text-amber-700 inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Topic-style title detected — state the &ldquo;So What?&rdquo; conclusion
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      value={slide.actionTitle}
                      onChange={(e) =>
                        updateSlide(slide.id, { actionTitle: e.target.value })
                      }
                      className={`w-full rounded-lg border px-3 py-1.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        weakTitle
                          ? 'border-amber-400 bg-amber-50/40'
                          : 'border-slate-300 bg-white'
                      }`}
                    />
                  </div>

                  {/* Two-column Bullets Editor */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <input
                        type="text"
                        value={slide.primaryHeading}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            primaryHeading: e.target.value,
                          })
                        }
                        className="w-full text-xs font-bold text-slate-700 border-b border-slate-200 pb-0.5 focus:outline-none"
                      />
                      <textarea
                        rows={4}
                        value={slide.bullets.join('\n')}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            bullets: e.target.value.split('\n'),
                          })
                        }
                        placeholder="One bullet per line..."
                        className="w-full rounded border border-slate-200 bg-slate-50/60 p-2 text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <input
                        type="text"
                        value={slide.secondaryHeading}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            secondaryHeading: e.target.value,
                          })
                        }
                        className="w-full text-xs font-bold text-indigo-800 border-b border-slate-200 pb-0.5 focus:outline-none"
                      />
                      <textarea
                        rows={4}
                        value={slide.secondaryBullets.join('\n')}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            secondaryBullets: e.target.value.split('\n'),
                          })
                        }
                        placeholder="One secondary point / implication per line..."
                        className="w-full rounded border border-slate-200 bg-slate-50/60 p-2 text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Takeaway Banner */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                      Bottom &ldquo;So What?&rdquo; Takeaway Banner
                    </label>
                    <input
                      type="text"
                      value={slide.takeawayBanner}
                      onChange={(e) =>
                        updateSlide(slide.id, {
                          takeawayBanner: e.target.value,
                        })
                      }
                      className="w-full rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:bg-white"
                    />
                  </div>

                  {/* Cited Sources & Linked Hypotheses */}
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 mr-1">
                        <Link2 className="w-3 h-3 text-indigo-600" />
                        Cited Sources:
                      </span>
                      {workspace.evidenceRegistry.map((ev) => {
                        const active = slide.citedEvidenceIds.includes(ev.id);
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => toggleSlideCitation(slide, ev.id)}
                            title={ev.sourceTitle}
                            className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                              active
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {ev.code}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-700 mr-1">
                        Linked Root Causes / Hypotheses:
                      </span>
                      {workspace.hypotheses.map((hyp) => {
                        const active = slide.linkedHypothesisIds.includes(
                          hyp.id
                        );
                        const status = getEffectiveEpistemicStatus(
                          hyp,
                          workspace.evidenceRegistry
                        );
                        return (
                          <button
                            key={hyp.id}
                            type="button"
                            onClick={() => toggleSlideHypothesis(slide, hyp.id)}
                            title={`${hyp.title} (${status})`}
                            className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                              active
                                ? status === 'supported'
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-amber-500 text-slate-950 border-amber-600 font-bold'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {hyp.code}{' '}
                            {status === 'hypothesis' ? '(Hypothesis)' : '✓'}
                          </button>
                        );
                      })}
                    </div>

                    {unverifiedLinked.length > 0 && (
                      <div className="text-[11px] text-amber-900 bg-amber-100/80 border border-amber-300 rounded px-2 py-1 flex items-center gap-1.5 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        Epistemic Notice: Slide references unverified hypothesis{' '}
                        <strong>
                          {unverifiedLinked.map((h) => h.code).join(', ')}
                        </strong>
                        . Present as a pilot test condition—not proven fact—or attach supporting evidence in Stage 2/3.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 4 Columns: Live 100-Point Case Competition Readiness Rubric */}
        <div className="xl:col-span-4 xl:sticky xl:top-6 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Judge Readiness Rubric
                </h3>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-mono font-extrabold ${
                  rubric.totalEarned >= 85
                    ? 'bg-emerald-100 text-emerald-900'
                    : rubric.totalEarned >= 65
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-rose-100 text-rose-900'
                }`}
              >
                {rubric.totalEarned} / {rubric.totalMax}
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Structural self-check synthesized from CBS Global, HSBC/HKU, ICC@M, Marshall, and FSU judging scorecards.
            </p>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  rubric.totalEarned >= 85
                    ? 'bg-emerald-500'
                    : rubric.totalEarned >= 65
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${rubric.totalEarned}%` }}
              />
            </div>

            <div className="space-y-3.5">
              {rubric.dimensions.map((dim) => (
                <div
                  key={dim.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>{dim.title}</span>
                    <span className="font-mono text-indigo-700">
                      {dim.earned}/{dim.max}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {dim.checks.map((chk) => (
                      <div
                        key={chk.id}
                        className="flex items-start gap-1.5 text-[11px]"
                      >
                        {chk.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-semibold text-slate-800">
                            {chk.label}
                          </p>
                          <p className="text-slate-500">{chk.feedback}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onGeneratePreview}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 shadow-xs transition"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Generate Sample Presentation Preview
            </button>
          </div>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Solution Comparison
        </button>
        <button
          type="button"
          onClick={onGeneratePreview}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-xs transition"
        >
          <Play className="w-4 h-4 fill-white" />
          Generate Sample Presentation Preview
        </button>
      </div>
    </div>
  );
};
