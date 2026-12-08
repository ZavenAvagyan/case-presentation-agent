import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  MessageSquareText,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  ArrowLeft,
  PencilLine,
} from 'lucide-react';
import {
  CaseWorkspace,
  SlideItem,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';
import { LAYOUT_LABELS } from './SlideOutlineView';
import { downloadWorkspacePptx } from '../utils/exportToPptx';

interface PresentationPreviewViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onBackToOutline: () => void;
}

export const PresentationPreviewView: React.FC<PresentationPreviewViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onBackToOutline,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const safeIndex = Math.min(
    Math.max(0, activeIndex),
    Math.max(0, workspace.slides.length - 1)
  );
  const activeSlide = workspace.slides[safeIndex];

  const updateActiveSlide = (patch: Partial<SlideItem>) => {
    if (!activeSlide) return;
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, ...patch } : s
      ),
    }));
  };

  const handleExportPptx = async () => {
    try {
      setIsExporting(true);
      setExportStatus(null);
      const filename = await downloadWorkspacePptx(workspace);
      setExportStatus(`Exported editable "${filename}"`);
    } catch (err) {
      setExportStatus(
        `Export failed: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setIsExporting(false);
    }
  };

  if (!activeSlide) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <p className="text-slate-600">No slides in outline yet.</p>
      </div>
    );
  }

  const isCover = activeSlide.layoutType === 'title_hero';
  const isAppendix = activeSlide.section === 'appendix';

  const citedEvidence = workspace.evidenceRegistry.filter((ev) =>
    activeSlide.citedEvidenceIds.includes(ev.id)
  );
  const linkedHypotheses = workspace.hypotheses.filter((h) =>
    activeSlide.linkedHypothesisIds.includes(h.id)
  );
  const unverifiedHypotheses = linkedHypotheses.filter(
    (h) => getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'hypothesis'
  );

  const mainSlidesWithIdx = workspace.slides
    .map((s, idx) => ({ slide: s, idx }))
    .filter(({ slide }) => slide.section === 'main');
  const appendixSlidesWithIdx = workspace.slides
    .map((s, idx) => ({ slide: s, idx }))
    .filter(({ slide }) => slide.section === 'appendix');

  return (
    <div className="space-y-5">
      {/* Top Preview Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToOutline}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Edit Outline
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              Stage 6: Interactive 16:9 Presentation Preview
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-50 text-indigo-800 border border-indigo-200">
                <PencilLine className="w-3 h-3" /> Click any slide text to edit live
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Simple, animation-free consulting layout. Edits sync immediately with Stage 5 and the editable <code className="font-mono">.pptx</code> export.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {exportStatus && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {exportStatus}
            </span>
          )}
          <button
            type="button"
            disabled={isExporting}
            onClick={handleExportPptx}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-xs disabled:opacity-50 transition"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Generating .pptx...' : 'Export Editable .pptx'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Slide Navigator Rail (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-xs p-3 space-y-4 max-h-[720px] overflow-y-auto">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Main Storyline ({mainSlidesWithIdx.length})
            </p>
            <div className="space-y-1.5">
              {mainSlidesWithIdx.map(({ slide, idx }) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-lg p-2.5 border transition ${
                      selected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50/70 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono opacity-80 mb-0.5">
                      <span>
                        #{idx + 1} · {slide.storyStage}
                      </span>
                    </div>
                    <p className="text-xs font-semibold line-clamp-2 leading-snug">
                      {slide.actionTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {appendixSlidesWithIdx.length > 0 && (
            <div className="pt-3 border-t border-slate-200">
              <p className="text-[11px] font-bold uppercase tracking-wider text-violet-700 px-1 mb-2">
                Q&amp;A Appendix Backup ({appendixSlidesWithIdx.length})
              </p>
              <div className="space-y-1.5">
                {appendixSlidesWithIdx.map(({ slide, idx }) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left rounded-lg p-2.5 border transition ${
                        selected
                          ? 'bg-violet-800 text-white border-violet-800 shadow-xs'
                          : 'bg-violet-50/50 text-slate-800 border-violet-200 hover:bg-violet-100/60'
                      }`}
                    >
                      <div className="text-[10px] font-mono opacity-80 mb-0.5">
                        #{idx + 1} · {slide.storyStage}
                      </div>
                      <p className="text-xs font-semibold line-clamp-2 leading-snug">
                        {slide.actionTitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right 9 Columns: 16:9 Editable Slide Canvas + Footnotes + Speaker Notes */}
        <div className="lg:col-span-9 space-y-4">
          {/* Slide Pager Bar */}
          <div className="flex items-center justify-between bg-slate-900 text-white rounded-xl px-4 py-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-indigo-300">
                Slide {safeIndex + 1} of {workspace.slides.length}
              </span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-200 font-medium">
                {LAYOUT_LABELS[activeSlide.layoutType]}
              </span>
              {isAppendix && (
                <span className="px-2 py-0.5 rounded bg-violet-600 text-white text-[10px] font-bold">
                  Q&amp;A APPENDIX
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 font-semibold"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                type="button"
                disabled={safeIndex === workspace.slides.length - 1}
                onClick={() =>
                  setActiveIndex((i) =>
                    Math.min(workspace.slides.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 font-semibold"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 16:9 Aspect-Ratio Interactive Editable Slide Frame */}
          <div className="w-full lg:aspect-video rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden flex flex-col">
            {isCover ? (
              /* COVER HERO LAYOUT */
              <div className="flex-1 bg-slate-900 text-white p-6 md:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] font-bold tracking-wide">
                      {workspace.brief.sampleLabel}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      16:9 Editable Slide Canvas
                    </span>
                  </div>

                  <input
                    type="text"
                    value={activeSlide.subtitleOrKicker}
                    onChange={(e) =>
                      updateActiveSlide({ subtitleOrKicker: e.target.value })
                    }
                    className="w-full bg-transparent text-xs md:text-sm font-medium text-indigo-300 border-b border-transparent hover:border-slate-700 focus:border-indigo-400 focus:outline-none py-0.5"
                  />

                  <textarea
                    rows={2}
                    value={activeSlide.actionTitle}
                    onChange={(e) =>
                      updateActiveSlide({ actionTitle: e.target.value })
                    }
                    className="w-full bg-transparent text-xl md:text-3xl font-extrabold text-white leading-tight border border-transparent hover:border-slate-700 focus:border-indigo-400 rounded p-1 focus:outline-none resize-none"
                  />
                </div>

                {/* Editable KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeSlide.keyMetrics.map((m, mIdx) => (
                    <div
                      key={m.id}
                      className="rounded-xl bg-slate-800/90 border border-slate-700 p-3 space-y-1"
                    >
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) => {
                          const next = [...activeSlide.keyMetrics];
                          next[mIdx] = { ...m, label: e.target.value };
                          updateActiveSlide({ keyMetrics: next });
                        }}
                        className="w-full bg-transparent text-[11px] uppercase tracking-wider text-slate-400 font-semibold focus:outline-none"
                      />
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) => {
                          const next = [...activeSlide.keyMetrics];
                          next[mIdx] = { ...m, value: e.target.value };
                          updateActiveSlide({ keyMetrics: next });
                        }}
                        className="w-full bg-transparent text-base md:text-lg font-extrabold text-emerald-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>

                {/* Cover Mandate Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200">
                  <div className="space-y-1">
                    <input
                      type="text"
                      value={activeSlide.primaryHeading}
                      onChange={(e) =>
                        updateActiveSlide({ primaryHeading: e.target.value })
                      }
                      className="w-full bg-transparent font-bold text-indigo-300 uppercase tracking-wider text-[11px] focus:outline-none"
                    />
                    {activeSlide.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5">
                        <span className="text-indigo-400 mt-1">•</span>
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const next = [...activeSlide.bullets];
                            next[bIdx] = e.target.value;
                            updateActiveSlide({ bullets: next });
                          }}
                          className="flex-1 bg-transparent text-slate-200 border-b border-transparent hover:border-slate-700 focus:border-indigo-400 focus:outline-none py-0.5"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <input
                      type="text"
                      value={activeSlide.secondaryHeading}
                      onChange={(e) =>
                        updateActiveSlide({ secondaryHeading: e.target.value })
                      }
                      className="w-full bg-transparent font-bold text-slate-400 uppercase tracking-wider text-[11px] focus:outline-none"
                    />
                    {activeSlide.secondaryBullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5">
                        <span className="text-slate-500 mt-1">•</span>
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const next = [...activeSlide.secondaryBullets];
                            next[bIdx] = e.target.value;
                            updateActiveSlide({ secondaryBullets: next });
                          }}
                          className="flex-1 bg-transparent text-slate-300 border-b border-transparent hover:border-slate-700 focus:border-indigo-400 focus:outline-none py-0.5"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Cover Takeaway */}
                <div className="pt-2 border-t border-slate-800">
                  <input
                    type="text"
                    value={activeSlide.takeawayBanner}
                    onChange={(e) =>
                      updateActiveSlide({ takeawayBanner: e.target.value })
                    }
                    className="w-full bg-transparent text-xs font-semibold text-sky-300 focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              /* STANDARD CONSULTING CONTENT / APPENDIX SLIDE */
              <div className="flex-1 bg-white p-5 md:p-6 flex flex-col justify-between gap-3">
                {/* Top Breadcrumb + Action Title */}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider ${
                          isAppendix ? 'text-violet-700' : 'text-indigo-700'
                        }`}
                      >
                        {activeSlide.storyStage}
                      </span>
                      <span className="text-slate-300">|</span>
                      <input
                        type="text"
                        value={activeSlide.subtitleOrKicker}
                        onChange={(e) =>
                          updateActiveSlide({
                            subtitleOrKicker: e.target.value,
                          })
                        }
                        className="text-[11px] font-medium text-slate-500 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none w-72 sm:w-96"
                      />
                    </div>

                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold border border-amber-300">
                      SAMPLE PROTOTYPE
                    </span>
                  </div>

                  <textarea
                    rows={2}
                    value={activeSlide.actionTitle}
                    onChange={(e) =>
                      updateActiveSlide({ actionTitle: e.target.value })
                    }
                    className="w-full text-base md:text-lg font-extrabold text-slate-900 leading-snug bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1 py-0.5 focus:outline-none resize-none"
                  />
                </div>

                {/* KPI Callouts Strip */}
                {activeSlide.keyMetrics.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeSlide.keyMetrics.map((m, mIdx) => (
                      <div
                        key={m.id}
                        className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 flex items-center justify-between gap-2"
                      >
                        <input
                          type="text"
                          value={m.label}
                          onChange={(e) => {
                            const next = [...activeSlide.keyMetrics];
                            next[mIdx] = { ...m, label: e.target.value };
                            updateActiveSlide({ keyMetrics: next });
                          }}
                          className="text-[11px] font-semibold text-slate-500 bg-transparent focus:outline-none w-1/2"
                        />
                        <input
                          type="text"
                          value={m.value}
                          onChange={(e) => {
                            const next = [...activeSlide.keyMetrics];
                            next[mIdx] = { ...m, value: e.target.value };
                            updateActiveSlide({ keyMetrics: next });
                          }}
                          className="text-xs font-extrabold text-slate-900 text-right bg-transparent focus:outline-none w-1/2"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Main Two-Zone Editable Slide Body */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
                  {/* Left Box */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                        <input
                          type="text"
                          value={activeSlide.primaryHeading}
                          onChange={(e) =>
                            updateActiveSlide({
                              primaryHeading: e.target.value,
                            })
                          }
                          className="text-xs font-bold text-slate-900 bg-transparent focus:outline-none flex-1"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateActiveSlide({
                              bullets: [...activeSlide.bullets, 'New point'],
                            })
                          }
                          className="text-[10px] font-semibold text-indigo-600 hover:underline inline-flex items-center gap-0.5"
                        >
                          <Plus className="w-3 h-3" /> Bullet
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {activeSlide.bullets.map((b, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-start gap-1.5 group"
                          >
                            <span className="text-indigo-600 font-bold text-xs mt-0.5">
                              •
                            </span>
                            <textarea
                              rows={2}
                              value={b}
                              onChange={(e) => {
                                const next = [...activeSlide.bullets];
                                next[bIdx] = e.target.value;
                                updateActiveSlide({ bullets: next });
                              }}
                              className="flex-1 text-xs text-slate-800 leading-snug bg-transparent border border-transparent hover:border-slate-200 focus:bg-white focus:border-indigo-400 rounded px-1 py-0.5 focus:outline-none resize-none"
                            />
                            {activeSlide.bullets.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateActiveSlide({
                                    bullets: activeSlide.bullets.filter(
                                      (_, i) => i !== bIdx
                                    ),
                                  })
                                }
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-0.5"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Box */}
                  <div className="rounded-xl border border-indigo-100 bg-indigo-50/30 p-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between border-b border-indigo-200/70 pb-1">
                        <input
                          type="text"
                          value={activeSlide.secondaryHeading}
                          onChange={(e) =>
                            updateActiveSlide({
                              secondaryHeading: e.target.value,
                            })
                          }
                          className="text-xs font-bold text-indigo-950 bg-transparent focus:outline-none flex-1"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateActiveSlide({
                              secondaryBullets: [
                                ...activeSlide.secondaryBullets,
                                'New implication / detail',
                              ],
                            })
                          }
                          className="text-[10px] font-semibold text-indigo-600 hover:underline inline-flex items-center gap-0.5"
                        >
                          <Plus className="w-3 h-3" /> Bullet
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {activeSlide.secondaryBullets.map((b, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-start gap-1.5 group"
                          >
                            <span className="text-indigo-700 font-bold text-xs mt-0.5">
                              →
                            </span>
                            <textarea
                              rows={2}
                              value={b}
                              onChange={(e) => {
                                const next = [...activeSlide.secondaryBullets];
                                next[bIdx] = e.target.value;
                                updateActiveSlide({ secondaryBullets: next });
                              }}
                              className="flex-1 text-xs text-slate-800 leading-snug bg-transparent border border-transparent hover:border-indigo-200 focus:bg-white focus:border-indigo-400 rounded px-1 py-0.5 focus:outline-none resize-none"
                            />
                            {activeSlide.secondaryBullets.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateActiveSlide({
                                    secondaryBullets:
                                      activeSlide.secondaryBullets.filter(
                                        (_, i) => i !== bIdx
                                      ),
                                  })
                                }
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-0.5"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom "So What?" Takeaway Box + Evidence Footnotes */}
                <div className="space-y-1.5 pt-1">
                  <div className="rounded-lg bg-slate-900 text-white px-3 py-1.5 flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 shrink-0">
                      Takeaway:
                    </span>
                    <input
                      type="text"
                      value={activeSlide.takeawayBanner}
                      onChange={(e) =>
                        updateActiveSlide({ takeawayBanner: e.target.value })
                      }
                      className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none"
                    />
                  </div>

                  {/* Evidence Footnotes & Epistemic Hypothesis Warning */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 px-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-700">
                        Footnotes:
                      </span>
                      {citedEvidence.length === 0 ? (
                        <span className="italic text-slate-400">
                          No source citations linked on this slide
                        </span>
                      ) : (
                        citedEvidence.map((ev) => (
                          <a
                            key={ev.id}
                            href={ev.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200"
                            title={`${ev.factualClaim} — ${ev.publisherAndYear}`}
                          >
                            <span className="font-mono font-bold">
                              [{ev.code}]
                            </span>
                            <span className="truncate max-w-[190px]">
                              {ev.sourceTitle}
                            </span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          </a>
                        ))
                      )}

                      {unverifiedHypotheses.map((h) => (
                        <span
                          key={h.id}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-400 font-semibold"
                          title={h.validationPlan}
                        >
                          <AlertTriangle className="w-3 h-3 text-amber-700" />
                          {h.code}: Unverified Hypothesis (Validate in Pilot)
                        </span>
                      ))}
                    </div>

                    <span className="font-mono text-[10px] text-slate-400">
                      {safeIndex + 1} / {workspace.slides.length}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Editable Speaker & Q&A Defense Notes Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                <MessageSquareText className="w-4 h-4 text-indigo-600" />
                Presenter Delivery &amp; Judge Q&amp;A Defense Notes (Exported to PowerPoint Speaker Notes)
              </label>
              <span className="text-[11px] text-slate-400">
                Slide {safeIndex + 1} Notes
              </span>
            </div>
            <textarea
              rows={3}
              value={activeSlide.speakerNotes}
              onChange={(e) =>
                updateActiveSlide({ speakerNotes: e.target.value })
              }
              placeholder="Write talking points, transition hand-offs, and anticipated judge Q&A counter-arguments..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
