import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  ShieldAlert,
  Users,
  Target,
  Plus,
  Trash2,
  ArrowRight,
  RotateCcw,
  FlaskConical,
} from 'lucide-react';
import {
  CaseWorkspace,
  ConstraintCategory,
  ConstraintItem,
  StakeholderItem,
} from '../types/caseTypes';
import { SAMPLE_PRESETS } from '../data/sampleCases';

interface CaseIntakeViewProps {
  workspace: CaseWorkspace;
  onUpdateWorkspace: (updater: (prev: CaseWorkspace) => CaseWorkspace) => void;
  onLoadPreset: (presetId: string) => void;
  onStructureCustomPaste: (rawText: string, customTitle?: string) => void;
  onNextStage: () => void;
}

const CATEGORY_COLORS: Record<ConstraintCategory, string> = {
  financial: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  timeline: 'bg-blue-50 text-blue-800 border-blue-200',
  operational: 'bg-amber-50 text-amber-800 border-amber-200',
  governance: 'bg-purple-50 text-purple-800 border-purple-200',
};

export const CaseIntakeView: React.FC<CaseIntakeViewProps> = ({
  workspace,
  onUpdateWorkspace,
  onLoadPreset,
  onStructureCustomPaste,
  onNextStage,
}) => {
  const [pasteMode, setPasteMode] = useState(false);
  const [customDraftText, setCustomDraftText] = useState('');
  const [customDraftTitle, setCustomDraftTitle] = useState('');

  const { brief } = workspace;

  const updateBriefField = <K extends keyof typeof brief>(
    field: K,
    value: (typeof brief)[K]
  ) => {
    onUpdateWorkspace((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      brief: {
        ...prev.brief,
        [field]: value,
      },
    }));
  };

  const handleConstraintChange = (
    id: string,
    patch: Partial<ConstraintItem>
  ) => {
    updateBriefField(
      'constraints',
      brief.constraints.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const handleAddConstraint = () => {
    const newItem: ConstraintItem = {
      id: `con-${Date.now()}`,
      label: 'New Case Constraint',
      detail: 'Specify financial, operational, or governance guardrail.',
      metricBound: 'Bound',
      category: 'operational',
    };
    updateBriefField('constraints', [...brief.constraints, newItem]);
  };

  const handleDeleteConstraint = (id: string) => {
    updateBriefField(
      'constraints',
      brief.constraints.filter((c) => c.id !== id)
    );
  };

  const handleStakeholderChange = (
    id: string,
    patch: Partial<StakeholderItem>
  ) => {
    updateBriefField(
      'stakeholders',
      brief.stakeholders.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const handleAddStakeholder = () => {
    const newStk: StakeholderItem = {
      id: `stk-${Date.now()}`,
      role: 'New Stakeholder / Judge Lens',
      archetype: 'client_executive',
      priority: 'Primary concern or decision criterion.',
      successMetric: 'Target outcome',
    };
    updateBriefField('stakeholders', [...brief.stakeholders, newStk]);
  };

  const handleDeleteStakeholder = (id: string) => {
    updateBriefField(
      'stakeholders',
      brief.stakeholders.filter((s) => s.id !== id)
    );
  };

  return (
    <div className="space-y-6">
      {/* Sample vs Paste Switcher Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                <FlaskConical className="w-3.5 h-3.5" />
                {brief.sampleLabel}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 mt-2">
              Stage 1: Case Prompt, Mandate, Constraints &amp; Stakeholders
            </h2>
            <p className="text-sm text-slate-600">
              Explore a pre-structured fictional sample case or paste a custom business problem to generate an offline starter workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SAMPLE_PRESETS.map((preset) => {
              const active = brief.id === preset.id && !pasteMode;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setPasteMode(false);
                    onLoadPreset(preset.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {preset.id === 'sample-harborleaf'
                    ? 'Sample 1: HarborLeaf (10 Slides)'
                    : 'Sample 2: CivicPulse (6 Slides)'}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setPasteMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                pasteMode
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {pasteMode ? 'Close Custom Paste Box' : 'Paste New Case Problem'}
            </button>
          </div>
        </div>

        {pasteMode ? (
          <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-indigo-900">
                Paste Custom Business Problem (Offline Heuristic Parser — No Paid AI APIs)
              </span>
              <button
                type="button"
                onClick={() => setPasteMode(false)}
                className="text-xs text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Cancel
              </button>
            </div>
            <input
              type="text"
              value={customDraftTitle}
              onChange={(e) => setCustomDraftTitle(e.target.value)}
              placeholder="Optional Case Title (e.g., 'AlpineGear Direct-to-Consumer Margin Turnaround')"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              rows={6}
              value={customDraftText}
              onChange={(e) => setCustomDraftText(e.target.value)}
              placeholder="Paste your business case description here, including background metrics, options being debated, budget/timeline caps, and the core decision question..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-slate-600">
                Extracts numbers, questions, and constraint sentences locally into editable Stage 1–6 cards. No external API calls are made.
              </p>
              <button
                type="button"
                disabled={customDraftText.trim().length < 25}
                onClick={() => {
                  onStructureCustomPaste(customDraftText, customDraftTitle);
                  setPasteMode(false);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                Structure Pasted Case Workspace
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Client / Organization Name
                </label>
                <input
                  type="text"
                  value={brief.companyName}
                  onChange={(e) => updateBriefField('companyName', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Industry / Context
                </label>
                <input
                  type="text"
                  value={brief.industry}
                  onChange={(e) => updateBriefField('industry', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Presentation Working Title
                </label>
                <input
                  type="text"
                  value={brief.caseTitle}
                  onChange={(e) => updateBriefField('caseTitle', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                Case Description / Problem Statement (Editable)
              </label>
              <textarea
                rows={7}
                value={brief.rawDescription}
                onChange={(e) => updateBriefField('rawDescription', e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/60 p-3 text-sm text-slate-800 leading-relaxed focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Governing Decision Question & Target Metrics */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-600" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Governing Decision Question &amp; Success Metrics
          </h3>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Central Mandate Question (Finalist decks place this verbatim on Slide 2)
          </label>
          <textarea
            rows={2}
            value={brief.governingDecision}
            onChange={(e) => updateBriefField('governingDecision', e.target.value)}
            className="w-full rounded-lg border border-indigo-200 bg-indigo-50/30 px-3 py-2 text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-600">
              Target Outcome Thresholds
            </span>
            <button
              type="button"
              onClick={() =>
                updateBriefField('targetMetrics', [
                  ...brief.targetMetrics,
                  'New target KPI threshold',
                ])
              }
              className="text-xs font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Target
            </button>
          </div>
          <div className="space-y-2">
            {brief.targetMetrics.map((metric, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-600 w-5">
                  #{idx + 1}
                </span>
                <input
                  type="text"
                  value={metric}
                  onChange={(e) => {
                    const next = [...brief.targetMetrics];
                    next[idx] = e.target.value;
                    updateBriefField('targetMetrics', next);
                  }}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateBriefField(
                      'targetMetrics',
                      brief.targetMetrics.filter((_, i) => i !== idx)
                    )
                  }
                  className="p-1.5 text-slate-400 hover:text-rose-600"
                  title="Remove target"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Constraints & Stakeholders 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Binding Constraints */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Binding Constraints ({brief.constraints.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={handleAddConstraint}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              <Plus className="w-3.5 h-3.5" /> Add Constraint
            </button>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Used in Stage 4 to screen candidate solutions and reject infeasible options.
          </p>

          <div className="space-y-3 flex-1">
            {brief.constraints.map((con) => (
              <div
                key={con.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={con.label}
                    onChange={(e) =>
                      handleConstraintChange(con.id, { label: e.target.value })
                    }
                    className="font-semibold text-sm text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none flex-1"
                  />
                  <select
                    value={con.category}
                    onChange={(e) =>
                      handleConstraintChange(con.id, {
                        category: e.target.value as ConstraintCategory,
                      })
                    }
                    className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${
                      CATEGORY_COLORS[con.category]
                    }`}
                  >
                    <option value="financial">Financial</option>
                    <option value="timeline">Timeline</option>
                    <option value="operational">Operational</option>
                    <option value="governance">Governance / Labor</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDeleteConstraint(con.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Remove constraint"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 shrink-0">Hard Bound:</span>
                  <input
                    type="text"
                    value={con.metricBound || ''}
                    onChange={(e) =>
                      handleConstraintChange(con.id, { metricBound: e.target.value })
                    }
                    placeholder="e.g., <= $12M CapEx"
                    className="rounded border border-slate-200 bg-white px-2 py-0.5 text-xs font-mono text-slate-800 w-44"
                  />
                </div>
                <textarea
                  rows={2}
                  value={con.detail}
                  onChange={(e) =>
                    handleConstraintChange(con.id, { detail: e.target.value })
                  }
                  className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Stakeholders & Judge Panel Perspectives */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-teal-600" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Stakeholders &amp; Judge Lenses ({brief.stakeholders.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={handleAddStakeholder}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              <Plus className="w-3.5 h-3.5" /> Add Stakeholder
            </button>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Case juries blend executive, finance/consulting, and operational lenses—align your pitch to each.
          </p>

          <div className="space-y-3 flex-1">
            {brief.stakeholders.map((stk) => (
              <div
                key={stk.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={stk.role}
                    onChange={(e) =>
                      handleStakeholderChange(stk.id, { role: e.target.value })
                    }
                    className="font-semibold text-sm text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none flex-1"
                  />
                  <input
                    type="text"
                    value={stk.successMetric}
                    onChange={(e) =>
                      handleStakeholderChange(stk.id, {
                        successMetric: e.target.value,
                      })
                    }
                    className="rounded border border-teal-200 bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-900 w-44"
                    title="Primary metric this stakeholder watches"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteStakeholder(stk.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Remove stakeholder"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={stk.priority}
                  onChange={(e) =>
                    handleStakeholderChange(stk.id, { priority: e.target.value })
                  }
                  className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stage Footer CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-xs transition"
        >
          Continue to Stage 2: Case Analysis &amp; Hypotheses
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
