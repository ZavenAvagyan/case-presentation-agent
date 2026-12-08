import React from 'react';
import {
  Scale,
  Sparkles,
  ShieldCheck,
  ShieldX,
  Star,
  Plus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import {
  CaseWorkspace,
  EvaluationCriterion,
  SolutionOption,
} from '../types/caseTypes';

interface SolutionComparisonViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onPrevStage: () => void;
  onNextStage: () => void;
}

export function computeWeightedScore(
  opt: SolutionOption,
  criteria: EvaluationCriterion[]
): number {
  const totalWeight = criteria.reduce((sum, c) => sum + c.weightPct, 0);
  if (totalWeight <= 0) return 0;
  const weightedSum = criteria.reduce((sum, c) => {
    const score = opt.criteriaScores[c.id] ?? 3;
    return sum + score * c.weightPct;
  }, 0);
  return Number((weightedSum / totalWeight).toFixed(2));
}

export const SolutionComparisonView: React.FC<SolutionComparisonViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onPrevStage,
  onNextStage,
}) => {
  const totalWeight = workspace.evaluationCriteria.reduce(
    (acc, c) => acc + c.weightPct,
    0
  );

  const updateCriterion = (id: string, patch: Partial<EvaluationCriterion>) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      evaluationCriteria: prev.evaluationCriteria.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      ),
    }));
  };

  const updateOption = (id: string, patch: Partial<SolutionOption>) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      solutionOptions: prev.solutionOptions.map((o) =>
        o.id === id ? { ...o, ...patch } : o
      ),
    }));
  };

  const selectRecommended = (id: string) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      solutionOptions: prev.solutionOptions.map((o) => ({
        ...o,
        isRecommended: o.id === id,
      })),
    }));
  };

  const addOption = (origin: 'in_case' | 'beyond_case') => {
    const letter = String.fromCharCode(65 + workspace.solutionOptions.length);
    const defaultScores: Record<string, number> = {};
    workspace.evaluationCriteria.forEach((c) => {
      defaultScores[c.id] = 3;
    });
    const newOpt: SolutionOption = {
      id: `opt-${Date.now()}`,
      code: `Option ${letter}`,
      name:
        origin === 'beyond_case'
          ? 'New Beyond-the-Case Creative Alternative'
          : 'New Case-Stated Option',
      origin,
      summary: 'Describe how this strategic option works operationally and commercially.',
      estimatedCapex: '$TBD',
      paybackPeriod: 'TBD mos',
      projectedImpact: 'Quantify KPI lift',
      respectsConstraints: origin === 'beyond_case',
      constraintCheckNote: 'Verify fit against Stage 1 CapEx, timeline, and governance constraints.',
      criteriaScores: defaultScores,
      keyTradeoff: 'Document primary implementation trade-off or reason for rejection.',
      isRecommended: false,
    };
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      solutionOptions: [...prev.solutionOptions, newOpt],
    }));
  };

  const deleteOption = (id: string) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      solutionOptions: prev.solutionOptions.filter((o) => o.id !== id),
    }));
  };

  const recommendedViolates = workspace.solutionOptions.some(
    (o) => o.isRecommended && !o.respectsConstraints
  );

  return (
    <div className="space-y-6">
      {/* Stage Header & Active Constraints Strip */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Stage 4: Constrained Solution Comparison (In-Case vs. Beyond-the-Case)
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-0.5">
              Compare proposals mentioned in the prompt alongside creative outside-the-case alternatives, scored explicitly against Stage 1 constraints.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => addOption('in_case')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300"
            >
              <Plus className="w-3.5 h-3.5" /> Add In-Case Option
            </button>
            <button
              type="button"
              onClick={() => addOption('beyond_case')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" /> Add Beyond-the-Case Idea
            </button>
          </div>
        </div>

        {/* Binding Stage 1 Constraints Strip */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Active Stage 1 Guardrails Every Recommended Solution Must Respect:
          </p>
          <div className="flex flex-wrap gap-2">
            {workspace.brief.constraints.map((c) => (
              <div
                key={c.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs"
              >
                <span className="font-semibold text-slate-800">{c.label}:</span>
                <span className="font-mono text-indigo-700 font-semibold">
                  {c.metricBound || 'Binding'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {recommendedViolates && (
          <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 flex items-center gap-2 text-xs text-rose-900 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            Warning: Your currently selected Recommended Option is marked as violating Stage 1 constraints. Judges heavily penalize infeasible recommendations—adjust the option design or select a compliant alternative.
          </div>
        )}
      </div>

      {/* Weighted Decision Criteria Editor + Summary Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Weighted Decision Criteria Scorecard
          </h3>
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
              totalWeight === 100
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-300'
            }`}
          >
            Criteria Weight Sum: {totalWeight}% {totalWeight !== 100 && '(Normalized automatically)'}
          </span>
        </div>

        {/* Criteria Weights Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {workspace.evaluationCriteria.map((crit) => (
            <div
              key={crit.id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 flex items-center justify-between gap-2"
            >
              <input
                type="text"
                value={crit.name}
                onChange={(e) =>
                  updateCriterion(crit.id, { name: e.target.value })
                }
                className="text-xs font-semibold text-slate-800 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none flex-1 min-w-0"
              />
              <div className="flex items-center gap-1 shrink-0">
                <input
                  type="number"
                  min={5}
                  max={100}
                  step={5}
                  value={crit.weightPct}
                  onChange={(e) =>
                    updateCriterion(crit.id, {
                      weightPct: Number(e.target.value) || 0,
                    })
                  }
                  className="w-14 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs font-mono font-bold text-right"
                />
                <span className="text-xs text-slate-500">%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Comparison Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-2.5 pr-3">Option</th>
                <th className="py-2.5 px-2">Origin</th>
                <th className="py-2.5 px-2">CapEx &amp; Payback</th>
                {workspace.evaluationCriteria.map((c) => (
                  <th key={c.id} className="py-2.5 px-2 text-center">
                    {c.name} ({c.weightPct}%)
                  </th>
                ))}
                <th className="py-2.5 px-2 text-center">Weighted</th>
                <th className="py-2.5 pl-2 text-center">Constraints</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {workspace.solutionOptions.map((opt) => {
                const weighted = computeWeightedScore(
                  opt,
                  workspace.evaluationCriteria
                );
                return (
                  <tr
                    key={opt.id}
                    className={
                      opt.isRecommended
                        ? 'bg-emerald-50/60 font-medium'
                        : 'hover:bg-slate-50/70'
                    }
                  >
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-1.5">
                        {opt.isRecommended && (
                          <Star className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600 shrink-0" />
                        )}
                        <span className="font-bold text-slate-900">
                          {opt.code}:
                        </span>
                        <span className="text-slate-800">{opt.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2">
                      {opt.origin === 'beyond_case' ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">
                          Beyond Case
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200 text-slate-700">
                          In-Case
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 font-mono text-slate-700">
                      {opt.estimatedCapex} · {opt.paybackPeriod}
                    </td>
                    {workspace.evaluationCriteria.map((c) => (
                      <td key={c.id} className="py-2.5 px-2 text-center">
                        <select
                          value={opt.criteriaScores[c.id] ?? 3}
                          onChange={(e) =>
                            updateOption(opt.id, {
                              criteriaScores: {
                                ...opt.criteriaScores,
                                [c.id]: Number(e.target.value),
                              },
                            })
                          }
                          className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono font-bold text-slate-800"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              {n}/5
                            </option>
                          ))}
                        </select>
                      </td>
                    ))}
                    <td className="py-2.5 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded font-mono font-bold ${
                          opt.isRecommended
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {weighted.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-2.5 pl-2 text-center">
                      {opt.respectsConstraints ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" /> Pass
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                          <ShieldX className="w-3.5 h-3.5" /> Violates
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Option Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {workspace.solutionOptions.map((opt) => {
          const weighted = computeWeightedScore(
            opt,
            workspace.evaluationCriteria
          );
          return (
            <div
              key={opt.id}
              className={`rounded-xl border p-5 space-y-3 bg-white shadow-xs transition ${
                opt.isRecommended
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={opt.code}
                    onChange={(e) =>
                      updateOption(opt.id, { code: e.target.value })
                    }
                    className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-mono font-bold w-24"
                  />
                  <select
                    value={opt.origin}
                    onChange={(e) =>
                      updateOption(opt.id, {
                        origin: e.target.value as 'in_case' | 'beyond_case',
                      })
                    }
                    className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                      opt.origin === 'beyond_case'
                        ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                        : 'bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    <option value="in_case">Mentioned in Case</option>
                    <option value="beyond_case">Beyond-the-Case Idea</option>
                  </select>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    Score: {weighted.toFixed(2)}/5
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectRecommended(opt.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                      opt.isRecommended
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" />
                    {opt.isRecommended ? 'Recommended Winner' : 'Set Recommended'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteOption(opt.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Delete option"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={opt.name}
                onChange={(e) => updateOption(opt.id, { name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <textarea
                rows={2}
                value={opt.summary}
                onChange={(e) =>
                  updateOption(opt.id, { summary: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 leading-relaxed"
              />

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Est. CapEx
                  </label>
                  <input
                    type="text"
                    value={opt.estimatedCapex}
                    onChange={(e) =>
                      updateOption(opt.id, { estimatedCapex: e.target.value })
                    }
                    className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-mono font-semibold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Payback
                  </label>
                  <input
                    type="text"
                    value={opt.paybackPeriod}
                    onChange={(e) =>
                      updateOption(opt.id, { paybackPeriod: e.target.value })
                    }
                    className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Projected Impact
                  </label>
                  <input
                    type="text"
                    value={opt.projectedImpact}
                    onChange={(e) =>
                      updateOption(opt.id, { projectedImpact: e.target.value })
                    }
                    className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-emerald-800"
                  />
                </div>
              </div>

              {/* Constraint Check & Key Trade-Off */}
              <div
                className={`rounded-lg p-2.5 border space-y-1.5 ${
                  opt.respectsConstraints
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-rose-50/60 border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={opt.respectsConstraints}
                      onChange={(e) =>
                        updateOption(opt.id, {
                          respectsConstraints: e.target.checked,
                        })
                      }
                      className="rounded"
                    />
                    <span
                      className={
                        opt.respectsConstraints
                          ? 'text-emerald-900'
                          : 'text-rose-900'
                      }
                    >
                      {opt.respectsConstraints
                        ? 'Passes Stage 1 Binding Constraints'
                        : 'Violates Stage 1 Constraints'}
                    </span>
                  </label>
                </div>
                <input
                  type="text"
                  value={opt.constraintCheckNote}
                  onChange={(e) =>
                    updateOption(opt.id, {
                      constraintCheckNote: e.target.value,
                    })
                  }
                  className="w-full rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                  Key Trade-Off / Q&amp;A Defense Note
                </label>
                <input
                  type="text"
                  value={opt.keyTradeoff}
                  onChange={(e) =>
                    updateOption(opt.id, { keyTradeoff: e.target.value })
                  }
                  className="w-full rounded border border-slate-200 px-2.5 py-1 text-xs text-slate-700"
                />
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
          <ArrowLeft className="w-4 h-4" /> Back to Research &amp; Sources
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-xs transition"
        >
          Continue to Stage 5: Recommendation &amp; Slide Outline
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
