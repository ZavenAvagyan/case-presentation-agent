import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  FileSearch,
  BookOpen,
  Scale,
  LayoutList,
  Presentation,
  RotateCcw,
  Download,
  FlaskConical,
  CheckCircle2,
} from 'lucide-react';
import {
  CaseWorkspace,
  WorkflowStageId,
  getEffectiveEpistemicStatus,
} from './types/caseTypes';
import {
  HARBORLEAF_SAMPLE_WORKSPACE,
  SAMPLE_PRESETS,
} from './data/sampleCases';
import { buildCustomWorkspaceFromPaste } from './utils/localCaseStructurer';
import { evaluateWorkspaceRubric } from './utils/rubricEvaluator';
import { downloadWorkspacePptx } from './utils/exportToPptx';
import { CaseIntakeView } from './components/CaseIntakeView';
import { CaseAnalysisView } from './components/CaseAnalysisView';
import { ResearchSourcesView } from './components/ResearchSourcesView';
import { SolutionComparisonView } from './components/SolutionComparisonView';
import { SlideOutlineView } from './components/SlideOutlineView';
import { PresentationPreviewView } from './components/PresentationPreviewView';

const STORAGE_KEY = 'casecraft_prototype_workspace_v1';

const STAGES: {
  id: WorkflowStageId;
  stepNum: number;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'intake',
    stepNum: 1,
    label: 'Case Brief',
    shortDesc: 'Decision & constraints',
    icon: Briefcase,
  },
  {
    id: 'analysis',
    stepNum: 2,
    label: 'Case Analysis',
    shortDesc: 'Facts & hypotheses',
    icon: FileSearch,
  },
  {
    id: 'research',
    stepNum: 3,
    label: 'Research & Sources',
    shortDesc: 'Claims & links',
    icon: BookOpen,
  },
  {
    id: 'solutions',
    stepNum: 4,
    label: 'Compare Solutions',
    shortDesc: 'In & beyond case',
    icon: Scale,
  },
  {
    id: 'outline',
    stepNum: 5,
    label: 'Slide Storyline',
    shortDesc: 'Outline & rubric',
    icon: LayoutList,
  },
  {
    id: 'preview',
    stepNum: 6,
    label: '16:9 Deck Preview',
    shortDesc: 'Edit & .pptx export',
    icon: Presentation,
  },
];

function loadInitialWorkspace(): CaseWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CaseWorkspace;
      if (parsed && parsed.brief && Array.isArray(parsed.slides)) {
        return parsed;
      }
    }
  } catch {
    // Ignore corrupt localStorage and fall back to default sample
  }
  return structuredClone(HARBORLEAF_SAMPLE_WORKSPACE);
}

export function App() {
  const [workspace, setWorkspace] = useState<CaseWorkspace>(loadInitialWorkspace);
  const [activeStage, setActiveStage] = useState<WorkflowStageId>('intake');
  const [headerExportMsg, setHeaderExportMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors
    }
  }, [workspace]);

  const handleLoadPreset = (presetId: string) => {
    const match = SAMPLE_PRESETS.find((p) => p.id === presetId);
    if (match) {
      setWorkspace(structuredClone(match.workspace));
    }
  };

  const handleResetToDefault = () => {
    const fresh = structuredClone(HARBORLEAF_SAMPLE_WORKSPACE);
    setWorkspace(fresh);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleStructureCustomPaste = (rawText: string, customTitle?: string) => {
    const built = buildCustomWorkspaceFromPaste(rawText, customTitle);
    setWorkspace(built);
    setActiveStage('analysis');
  };

  const handleQuickExport = async () => {
    const filename = await downloadWorkspacePptx(workspace);
    setHeaderExportMsg(`Downloaded ${filename}`);
    setTimeout(() => setHeaderExportMsg(null), 4000);
  };

  const rubric = evaluateWorkspaceRubric(workspace);
  const unverifiedHypCount = workspace.hypotheses.filter(
    (h) => getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'hypothesis'
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Persistent Top Prototype Header */}
      <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-sm tracking-tight shadow-xs">
              CC
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight">
                  CaseCraft Studio
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
                  <FlaskConical className="w-3 h-3" />
                  v1 Prototype · Offline Sample Mode (No Paid AI / No Live Search)
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-xl">
                Active Case: <strong className="text-slate-200">{workspace.brief.companyName}</strong> — {workspace.brief.caseTitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {headerExportMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-700 px-2.5 py-1 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {headerExportMsg}
              </span>
            )}

            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-slate-400">Rubric:</span>
              <span className="font-mono font-bold text-emerald-400">
                {rubric.totalEarned}/100
              </span>
              <span className="text-slate-700">|</span>
              <span className="text-amber-300 font-medium">
                {unverifiedHypCount} Hypothesis
              </span>
            </div>

            <button
              type="button"
              onClick={handleResetToDefault}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 transition"
              title="Reset all edits back to HarborLeaf fictional sample"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Sample
            </button>

            <button
              type="button"
              onClick={handleQuickExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Export .pptx
            </button>
          </div>
        </div>

        {/* 6-Stage Stepper Navigation Bar */}
        <div className="bg-slate-900/90 border-t border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 overflow-x-auto">
            <nav className="flex items-center gap-1.5 min-w-max" aria-label="Case Competition Stages">
              {STAGES.map((stage) => {
                const Icon = stage.icon;
                const active = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(stage.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition border ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs'
                        : 'bg-slate-900/50 text-slate-300 border-transparent hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                        active
                          ? 'bg-white text-indigo-700'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {stage.stepNum}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold leading-none">
                        <Icon className="w-3.5 h-3.5 opacity-85" />
                        <span>{stage.label}</span>
                      </div>
                      <p
                        className={`text-[10px] mt-0.5 leading-none ${
                          active ? 'text-indigo-100' : 'text-slate-400'
                        }`}
                      >
                        {stage.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Stage Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeStage === 'intake' && (
          <CaseIntakeView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onLoadPreset={handleLoadPreset}
            onStructureCustomPaste={handleStructureCustomPaste}
            onNextStage={() => setActiveStage('analysis')}
          />
        )}

        {activeStage === 'analysis' && (
          <CaseAnalysisView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onPrevStage={() => setActiveStage('intake')}
            onNextStage={() => setActiveStage('research')}
          />
        )}

        {activeStage === 'research' && (
          <ResearchSourcesView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onPrevStage={() => setActiveStage('analysis')}
            onNextStage={() => setActiveStage('solutions')}
          />
        )}

        {activeStage === 'solutions' && (
          <SolutionComparisonView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onPrevStage={() => setActiveStage('research')}
            onNextStage={() => setActiveStage('outline')}
          />
        )}

        {activeStage === 'outline' && (
          <SlideOutlineView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onPrevStage={() => setActiveStage('solutions')}
            onGeneratePreview={() => {
              setWorkspace((prev) => ({
                ...prev,
                previewGeneratedAt: new Date().toISOString(),
              }));
              setActiveStage('preview');
            }}
          />
        )}

        {activeStage === 'preview' && (
          <PresentationPreviewView
            workspace={workspace}
            onUpdateWorkspace={setWorkspace}
            onBackToOutline={() => setActiveStage('outline')}
          />
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-slate-200 bg-white py-3 px-6 text-center text-xs text-slate-500">
        CaseCraft Studio v1 Prototype — Fictional sample cases, claims, and citations only. No paid AI APIs or real proprietary case documents connected.
      </footer>
    </div>
  );
}

export default App;
