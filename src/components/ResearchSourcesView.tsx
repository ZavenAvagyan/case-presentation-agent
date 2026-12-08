import React from 'react';
import {
  BookOpen,
  ExternalLink,
  Info,
  Plus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  CaseWorkspace,
  EvidenceClaim,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';

interface ResearchSourcesViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onPrevStage: () => void;
  onNextStage: () => void;
}

export const ResearchSourcesView: React.FC<ResearchSourcesViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onPrevStage,
  onNextStage,
}) => {
  const updateEvidence = (id: string, patch: Partial<EvidenceClaim>) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      evidenceRegistry: prev.evidenceRegistry.map((ev) =>
        ev.id === id ? { ...ev, ...patch } : ev
      ),
    }));
  };

  const handleAddEvidence = () => {
    const nextIdx = workspace.evidenceRegistry.length + 1;
    const newItem: EvidenceClaim = {
      id: `ev-${Date.now()}`,
      code: `EV-${nextIdx}`,
      factualClaim:
        'Enter a specific quantitative or factual claim from a case exhibit or verified public report.',
      quantitativeHighlight: 'Key metric (e.g., +24% margin lift)',
      strategicImplication:
        'Explain the concrete strategic design choice this evidence supports ("So What?").',
      sourceTitle: 'Source Report or Case Exhibit Title',
      publisherAndYear: 'Publisher / Organization (Year)',
      sourceUrl: 'https://example.org/verified-source-link',
      isFictionalSample: false,
      excerpt: 'Optional supporting quote, table reference, or page number.',
    };
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      evidenceRegistry: [...prev.evidenceRegistry, newItem],
    }));
  };

  const handleDeleteEvidence = (id: string) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      evidenceRegistry: prev.evidenceRegistry.filter((e) => e.id !== id),
      hypotheses: prev.hypotheses.map((h) => {
        const nextIds = h.supportingEvidenceIds.filter((eid) => eid !== id);
        return {
          ...h,
          supportingEvidenceIds: nextIds,
          status: nextIds.length === 0 ? 'hypothesis' : h.status,
        };
      }),
      slides: prev.slides.map((s) => ({
        ...s,
        citedEvidenceIds: s.citedEvidenceIds.filter((eid) => eid !== id),
      })),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Explicit No-Live-Research / Sample Data Banner */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-1">
          <p className="font-bold text-sm">
            Static Prototype Research Registry — No Live Web or AI Retrieval Has Occurred
          </p>
          <p className="leading-relaxed">
            Preloaded items marked <span className="font-mono font-semibold">[FICTIONAL SAMPLE]</span> are simulated case exhibits and fictional industry benchmarks created solely to demonstrate evidence-to-slide traceability. No paid AI APIs or live search queries were run. You can edit any entry or add your own real source URLs below.
          </p>
        </div>
      </div>

      {/* Header & Add Button */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Stage 3: Research Claims &amp; Paired Source Links ({workspace.evidenceRegistry.length})
            </h2>
          </div>
          <p className="text-sm text-slate-600 mt-0.5">
            Following finalist deck best practices, every factual claim stays paired side-by-side with its source citation and explicit <span className="font-semibold text-slate-800">&ldquo;So What?&rdquo; strategic implication</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddEvidence}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Evidence &amp; Source Link
        </button>
      </div>

      {/* Evidence Cards */}
      <div className="space-y-4">
        {workspace.evidenceRegistry.map((ev) => {
          const backedHypotheses = workspace.hypotheses.filter(
            (h) =>
              h.supportingEvidenceIds.includes(ev.id) &&
              getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'supported'
          );
          const linkedDraftHypotheses = workspace.hypotheses.filter(
            (h) =>
              h.supportingEvidenceIds.includes(ev.id) &&
              getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'hypothesis'
          );
          const citedOnSlides = workspace.slides
            .map((s, idx) => ({ slide: s, num: idx + 1 }))
            .filter(({ slide }) => slide.citedEvidenceIds.includes(ev.id));

          return (
            <div
              key={ev.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left 7 cols: Claim + Quantitative Highlight + Strategic Implication */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={ev.code}
                      onChange={(e) =>
                        updateEvidence(ev.id, { code: e.target.value })
                      }
                      className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-mono font-bold w-20 text-center"
                    />
                    {ev.isFictionalSample ? (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                        FICTIONAL SAMPLE CITATION
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200">
                        USER-ADDED SOURCE
                      </span>
                    )}
                    <input
                      type="text"
                      value={ev.quantitativeHighlight}
                      onChange={(e) =>
                        updateEvidence(ev.id, {
                          quantitativeHighlight: e.target.value,
                        })
                      }
                      placeholder="Headline number / stat"
                      className="flex-1 min-w-[200px] rounded border border-emerald-200 bg-emerald-50/60 px-2.5 py-0.5 text-xs font-semibold text-emerald-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                      Factual / Quantitative Claim
                    </label>
                    <textarea
                      rows={2}
                      value={ev.factualClaim}
                      onChange={(e) =>
                        updateEvidence(ev.id, { factualClaim: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wide text-indigo-700 mb-1">
                      Strategic Implication (&ldquo;So What?&rdquo; for Our Recommendation)
                    </label>
                    <textarea
                      rows={2}
                      value={ev.strategicImplication}
                      onChange={(e) =>
                        updateEvidence(ev.id, {
                          strategicImplication: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-indigo-200 bg-indigo-50/30 px-3 py-2 text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Right 5 cols: Paired Source Link Metadata */}
                <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col justify-between space-y-3">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Paired Source Link
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvidence(ev.id)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                        title="Remove evidence item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Source Title
                      </label>
                      <input
                        type="text"
                        value={ev.sourceTitle}
                        onChange={(e) =>
                          updateEvidence(ev.id, { sourceTitle: e.target.value })
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Publisher / Exhibit &amp; Year
                      </label>
                      <input
                        type="text"
                        value={ev.publisherAndYear}
                        onChange={(e) =>
                          updateEvidence(ev.id, {
                            publisherAndYear: e.target.value,
                          })
                        }
                        className="w-full rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Source URL (Kept Beside Claim &amp; Exported to Slide Footnotes)
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="url"
                          value={ev.sourceUrl}
                          onChange={(e) =>
                            updateEvidence(ev.id, { sourceUrl: e.target.value })
                          }
                          className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-mono text-indigo-700"
                        />
                        {ev.sourceUrl && (
                          <a
                            href={ev.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Open source URL"
                            className="p-1.5 rounded border border-slate-300 bg-white text-indigo-600 hover:bg-indigo-50"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-500 mb-0.5">
                        Supporting Excerpt / Note
                      </label>
                      <input
                        type="text"
                        value={ev.excerpt}
                        onChange={(e) =>
                          updateEvidence(ev.id, { excerpt: e.target.value })
                        }
                        className="w-full rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600"
                      />
                    </div>
                  </div>

                  {/* Downstream Traceability Footer */}
                  <div className="pt-2 border-t border-slate-200 space-y-1.5 text-[11px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-slate-700">
                        Supports Hypotheses:
                      </span>
                      {backedHypotheses.length === 0 &&
                      linkedDraftHypotheses.length === 0 ? (
                        <span className="text-slate-400 italic">
                          Not yet linked to a Stage 2 hypothesis
                        </span>
                      ) : (
                        <>
                          {backedHypotheses.map((h) => (
                            <span
                              key={h.id}
                              className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold"
                            >
                              {h.code} (Supported)
                            </span>
                          ))}
                          {linkedDraftHypotheses.map((h) => (
                            <span
                              key={h.id}
                              className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold"
                            >
                              {h.code} (Linked, kept Hypothesis)
                            </span>
                          ))}
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span className="font-semibold text-slate-700">
                        Cited on Slides:
                      </span>
                      {citedOnSlides.length === 0 ? (
                        <span className="text-slate-400 italic">None yet</span>
                      ) : (
                        citedOnSlides.map(({ slide, num }) => (
                          <span
                            key={slide.id}
                            className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800 font-medium border border-indigo-200"
                          >
                            Slide {num}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stage Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Analysis
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-xs transition"
        >
          Continue to Stage 4: Compare Solutions
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
