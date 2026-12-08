import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Lightbulb,
  Link2,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  FileCheck2,
  Compass,
} from 'lucide-react';
import {
  CaseWorkspace,
  ImplicationHypothesis,
  SimpleNoteItem,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';

interface CaseAnalysisViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onPrevStage: () => void;
  onNextStage: () => void;
}

export const CaseAnalysisView: React.FC<CaseAnalysisViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onPrevStage,
  onNextStage,
}) => {
  const updateList = (
    key: 'facts' | 'assumptions' | 'openQuestions',
    next: SimpleNoteItem[]
  ) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      [key]: next,
    }));
  };

  const addSimpleItem = (
    key: 'facts' | 'assumptions' | 'openQuestions',
    defaultTag: string
  ) => {
    const item: SimpleNoteItem = {
      id: `${key}-${Date.now()}`,
      text: '',
      tag: defaultTag,
    };
    updateList(key, [...workspace[key], item]);
  };

  const updateHypothesis = (
    id: string,
    patch: Partial<ImplicationHypothesis>
  ) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      hypotheses: prev.hypotheses.map((h) =>
        h.id === id ? { ...h, ...patch } : h
      ),
    }));
  };

  const toggleSupportingEvidence = (hyp: ImplicationHypothesis, evId: string) => {
    const exists = hyp.supportingEvidenceIds.includes(evId);
    const nextIds = exists
      ? hyp.supportingEvidenceIds.filter((id) => id !== evId)
      : [...hyp.supportingEvidenceIds, evId];

    updateHypothesis(hyp.id, {
      supportingEvidenceIds: nextIds,
      // Automatically revert to hypothesis if last supporting evidence is removed
      status: nextIds.length === 0 ? 'hypothesis' : hyp.status,
    });
  };

  const addHypothesisItem = (kind: 'root_cause' | 'hidden_implication') => {
    const count =
      workspace.hypotheses.filter((h) => h.kind === kind).length + 1;
    const prefix = kind === 'root_cause' ? 'RC' : 'HI';
    const newItem: ImplicationHypothesis = {
      id: `hyp-${Date.now()}`,
      code: `${prefix}-${count}`,
      kind,
      title:
        kind === 'root_cause'
          ? 'New candidate root cause (starts as Hypothesis)'
          : 'New second-order hidden implication (starts as Hypothesis)',
      detail:
        'Describe the causal mechanism or downstream consequence not explicitly stated in the case.',
      impactEstimate: 'Quantify expected impact',
      status: 'hypothesis',
      supportingEvidenceIds: [],
      validationPlan:
        'Link evidence in Stage 3 to verify, or test in a bounded Phase 1 pilot.',
    };
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      hypotheses: [...prev.hypotheses, newItem],
    }));
  };

  const deleteHypothesis = (id: string) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      hypotheses: prev.hypotheses.filter((h) => h.id !== id),
    }));
  };

  const supportedCount = workspace.hypotheses.filter(
    (h) => getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'supported'
  ).length;
  const unverifiedCount = workspace.hypotheses.length - supportedCount;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Stage 2: Case Analysis — Facts, Assumptions, Open Questions &amp; Hypotheses
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Separate stated prompt facts from diagnostic root causes and second-order implications. Unsupported claims stay marked as <span className="font-semibold text-amber-800">Hypotheses</span> until backed by linked Stage 3 evidence.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {supportedCount} Supported by Evidence
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-300">
              <AlertTriangle className="w-3.5 h-3.5" />
              {unverifiedCount} Unverified Hypothesis
            </span>
          </div>
        </div>
      </div>

      {/* Top 3 Columns: Facts | Assumptions | Open Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Facts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Stated Case Facts ({workspace.facts.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => addSimpleItem('facts', 'Case Pack')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-2.5 flex-1">
            {workspace.facts.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-blue-100 bg-blue-50/40 p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={item.tag || ''}
                    onChange={(e) =>
                      updateList(
                        'facts',
                        workspace.facts.map((f) =>
                          f.id === item.id ? { ...f, tag: e.target.value } : f
                        )
                      )
                    }
                    className="text-[11px] font-semibold text-blue-800 bg-blue-100/80 px-2 py-0.5 rounded w-32 focus:outline-none"
                    placeholder="Tag"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateList(
                        'facts',
                        workspace.facts.filter((f) => f.id !== item.id)
                      )
                    }
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={item.text}
                  placeholder="Enter a verifiable fact from the case prompt..."
                  onChange={(e) =>
                    updateList(
                      'facts',
                      workspace.facts.map((f) =>
                        f.id === item.id ? { ...f, text: e.target.value } : f
                      )
                    )
                  }
                  className="w-full rounded border border-slate-200 bg-white p-2 text-xs text-slate-800 leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Assumptions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-slate-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Working Assumptions ({workspace.assumptions.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => addSimpleItem('assumptions', 'Assumption')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-2.5 flex-1">
            {workspace.assumptions.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={item.tag || ''}
                    onChange={(e) =>
                      updateList(
                        'assumptions',
                        workspace.assumptions.map((a) =>
                          a.id === item.id ? { ...a, tag: e.target.value } : a
                        )
                      )
                    }
                    className="text-[11px] font-semibold text-slate-700 bg-slate-200/70 px-2 py-0.5 rounded w-32 focus:outline-none"
                    placeholder="Domain"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateList(
                        'assumptions',
                        workspace.assumptions.filter((a) => a.id !== item.id)
                      )
                    }
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={item.text}
                  placeholder="State a modeling or operational assumption..."
                  onChange={(e) =>
                    updateList(
                      'assumptions',
                      workspace.assumptions.map((a) =>
                        a.id === item.id ? { ...a, text: e.target.value } : a
                      )
                    )
                  }
                  className="w-full rounded border border-slate-200 bg-white p-2 text-xs text-slate-800 leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Open Questions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-violet-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Open Questions ({workspace.openQuestions.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => addSimpleItem('openQuestions', 'Due Diligence')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-2.5 flex-1">
            {workspace.openQuestions.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-violet-100 bg-violet-50/40 p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={item.tag || ''}
                    onChange={(e) =>
                      updateList(
                        'openQuestions',
                        workspace.openQuestions.map((q) =>
                          q.id === item.id ? { ...q, tag: e.target.value } : q
                        )
                      )
                    }
                    className="text-[11px] font-semibold text-violet-800 bg-violet-100/80 px-2 py-0.5 rounded w-32 focus:outline-none"
                    placeholder="Focus"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateList(
                        'openQuestions',
                        workspace.openQuestions.filter((q) => q.id !== item.id)
                      )
                    }
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={item.text}
                  placeholder="What key unknown must be resolved via research or pilot?"
                  onChange={(e) =>
                    updateList(
                      'openQuestions',
                      workspace.openQuestions.map((q) =>
                        q.id === item.id ? { ...q, text: e.target.value } : q
                      )
                    )
                  }
                  className="w-full rounded border border-slate-200 bg-white p-2 text-xs text-slate-800 leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Root Causes & Hidden Implications with Epistemic Gating */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Root Causes &amp; Possible Hidden Implications (Epistemic Tracker)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Finalists go beyond the case text to surface causal bottlenecks and second-order effects—but never assert unverified guesses as fact. Link evidence chips below to substantiate a hypothesis.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addHypothesisItem('root_cause')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300"
            >
              <Plus className="w-3.5 h-3.5" /> Add Root Cause
            </button>
            <button
              type="button"
              onClick={() => addHypothesisItem('hidden_implication')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200"
            >
              <Plus className="w-3.5 h-3.5" /> Add Hidden Implication
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {workspace.hypotheses.map((hyp) => {
            const effectiveStatus = getEffectiveEpistemicStatus(
              hyp,
              workspace.evidenceRegistry
            );
            const linkedEvidence = workspace.evidenceRegistry.filter((e) =>
              hyp.supportingEvidenceIds.includes(e.id)
            );
            const canMarkSupported = linkedEvidence.length > 0;

            return (
              <div
                key={hyp.id}
                className={`rounded-xl border p-4 space-y-3 transition ${
                  effectiveStatus === 'supported'
                    ? 'border-emerald-200 bg-emerald-50/25'
                    : 'border-amber-300 bg-amber-50/35'
                }`}
              >
                {/* Card Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-900 text-white">
                      {hyp.code}
                    </span>
                    <select
                      value={hyp.kind}
                      onChange={(e) =>
                        updateHypothesis(hyp.id, {
                          kind: e.target.value as 'root_cause' | 'hidden_implication',
                        })
                      }
                      className="text-xs font-semibold rounded border border-slate-300 bg-white px-2 py-0.5 text-slate-700"
                    >
                      <option value="root_cause">Diagnostic Root Cause</option>
                      <option value="hidden_implication">
                        Hidden / 2nd-Order Implication
                      </option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    {effectiveStatus === 'supported' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Supported ({linkedEvidence.length} Evidence)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-200/80 text-amber-950 border border-amber-400">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Hypothesis (Unverified)
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteHypothesis(hyp.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Delete item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Title & Detail */}
                <div>
                  <input
                    type="text"
                    value={hyp.title}
                    onChange={(e) =>
                      updateHypothesis(hyp.id, { title: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <textarea
                  rows={2}
                  value={hyp.detail}
                  onChange={(e) =>
                    updateHypothesis(hyp.id, { detail: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                      Estimated Magnitude / Stake
                    </label>
                    <input
                      type="text"
                      value={hyp.impactEstimate}
                      onChange={(e) =>
                        updateHypothesis(hyp.id, {
                          impactEstimate: e.target.value,
                        })
                      }
                      className="w-full rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                      Validation / Pilot Plan
                    </label>
                    <input
                      type="text"
                      value={hyp.validationPlan}
                      onChange={(e) =>
                        updateHypothesis(hyp.id, {
                          validationPlan: e.target.value,
                        })
                      }
                      className="w-full rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                    />
                  </div>
                </div>

                {/* Supporting Evidence Linker & Status Switch */}
                <div className="rounded-lg bg-white/90 border border-slate-200 p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                      <Link2 className="w-3.5 h-3.5 text-indigo-600" />
                      Supporting Evidence Links (click to attach/detach):
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateHypothesis(hyp.id, { status: 'hypothesis' })
                        }
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                          effectiveStatus === 'hypothesis'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Keep as Hypothesis
                      </button>
                      <button
                        type="button"
                        disabled={!canMarkSupported}
                        onClick={() =>
                          updateHypothesis(hyp.id, { status: 'supported' })
                        }
                        title={
                          canMarkSupported
                            ? 'Mark as Supported by linked evidence'
                            : 'Attach at least 1 evidence item first'
                        }
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                          effectiveStatus === 'supported'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : canMarkSupported
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                        }`}
                      >
                        Mark Supported
                      </button>
                    </div>
                  </div>

                  {/* Evidence Toggle Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {workspace.evidenceRegistry.map((ev) => {
                      const active = hyp.supportingEvidenceIds.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleSupportingEvidence(hyp, ev.id)}
                          title={`${ev.factualClaim} (${ev.sourceTitle})`}
                          className={`px-2 py-1 rounded-md text-xs font-medium border transition text-left ${
                            active
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-semibold'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {ev.code}: {ev.quantitativeHighlight}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explicit Display of Which Evidence Supports Any Claim Marked Supported */}
                  {linkedEvidence.length > 0 ? (
                    <div className="pt-1 border-t border-slate-100 space-y-1">
                      <p className="text-[11px] font-semibold text-emerald-800">
                        Backed by linked evidence:
                      </p>
                      {linkedEvidence.map((ev) => (
                        <div
                          key={ev.id}
                          className="text-[11px] text-slate-700 flex flex-wrap items-baseline justify-between gap-2 bg-emerald-50/60 px-2 py-1 rounded"
                        >
                          <span>
                            <strong className="font-mono">{ev.code}</strong>:{' '}
                            {ev.quantitativeHighlight} — <em>{ev.sourceTitle}</em>
                          </span>
                          <a
                            href={ev.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:underline shrink-0"
                          >
                            [Sample Link]
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-amber-800 italic">
                      No supporting evidence attached yet — this claim cannot be marked Supported and will carry a Hypothesis caution badge if used on slides.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stage Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Intake
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-xs transition"
        >
          Continue to Stage 3: Research &amp; Sources
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
