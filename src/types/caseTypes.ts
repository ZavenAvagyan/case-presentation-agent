export type WorkflowStageId =
  | 'intake'
  | 'analysis'
  | 'research'
  | 'solutions'
  | 'outline'
  | 'preview';

export type ConstraintCategory = 'financial' | 'timeline' | 'operational' | 'governance';

export interface ConstraintItem {
  id: string;
  label: string;
  detail: string;
  metricBound?: string;
  category: ConstraintCategory;
}

export interface StakeholderItem {
  id: string;
  role: string;
  archetype: 'client_executive' | 'operations_finance' | 'customer_partner' | 'regulator_labor';
  priority: string;
  successMetric: string;
}

export interface CaseBrief {
  id: string;
  isSample: boolean;
  sampleLabel: string;
  companyName: string;
  industry: string;
  caseTitle: string;
  rawDescription: string;
  governingDecision: string;
  targetMetrics: string[];
  constraints: ConstraintItem[];
  stakeholders: StakeholderItem[];
}

export interface SimpleNoteItem {
  id: string;
  text: string;
  tag?: string;
}

export type EpistemicStatus = 'hypothesis' | 'supported';

export interface ImplicationHypothesis {
  id: string;
  code: string;
  kind: 'root_cause' | 'hidden_implication';
  title: string;
  detail: string;
  impactEstimate: string;
  status: EpistemicStatus;
  supportingEvidenceIds: string[];
  validationPlan: string;
}

export interface EvidenceClaim {
  id: string;
  code: string;
  factualClaim: string;
  quantitativeHighlight: string;
  strategicImplication: string;
  sourceTitle: string;
  publisherAndYear: string;
  sourceUrl: string;
  isFictionalSample: boolean;
  excerpt: string;
}

export interface EvaluationCriterion {
  id: string;
  name: string;
  weightPct: number;
  constraintRef?: string;
}

export interface SolutionOption {
  id: string;
  code: string;
  name: string;
  origin: 'in_case' | 'beyond_case';
  summary: string;
  estimatedCapex: string;
  paybackPeriod: string;
  projectedImpact: string;
  respectsConstraints: boolean;
  constraintCheckNote: string;
  criteriaScores: Record<string, number>; // 1 to 5 scale
  keyTradeoff: string;
  isRecommended: boolean;
}

export type SlideLayoutType =
  | 'title_hero'
  | 'executive_summary'
  | 'two_column_analysis'
  | 'evidence_implication'
  | 'option_matrix'
  | 'roadmap_gates'
  | 'financial_drivers'
  | 'risk_mitigation'
  | 'appendix_backup';

export type SlideSection = 'main' | 'appendix';

export interface SlideMetricCallout {
  id: string;
  label: string;
  value: string;
}

export interface SlideItem {
  id: string;
  section: SlideSection;
  storyStage: string;
  actionTitle: string;
  subtitleOrKicker: string;
  layoutType: SlideLayoutType;
  keyMetrics: SlideMetricCallout[];
  primaryHeading: string;
  bullets: string[];
  secondaryHeading: string;
  secondaryBullets: string[];
  takeawayBanner: string;
  citedEvidenceIds: string[];
  linkedHypothesisIds: string[];
  speakerNotes: string;
}

export interface StorylineConfig {
  recommendationHeadline: string;
  situationSummary: string;
  complicationSummary: string;
  resolutionSummary: string;
  strategicPillars: string[];
}

/**
 * Extensible schema hook for a future curated finalist pattern library.
 * Kept decoupled from CaseWorkspace so v1 requires zero real proprietary decks or ingestion,
 * while enabling pattern-level coaching references in a later version.
 */
export interface CuratedPatternLibraryEntry {
  id: string;
  patternName: string;
  category:
    | 'problem_localization'
    | 'bluf_storyline'
    | 'evidence_to_implication'
    | 'criteria_tradeoff'
    | 'phased_gates_and_risk'
    | 'qa_appendix_defense';
  applicableFormats: ('sprint_3_5h' | 'capped_pdf_24h' | 'live_invitational_24h')[];
  structuralPrinciple: string;
  antiPatternWarning: string;
  sourceAttributionUrl?: string;
}

export interface CaseWorkspace {
  version: string;
  updatedAt: string;
  brief: CaseBrief;
  facts: SimpleNoteItem[];
  assumptions: SimpleNoteItem[];
  openQuestions: SimpleNoteItem[];
  hypotheses: ImplicationHypothesis[];
  evidenceRegistry: EvidenceClaim[];
  evaluationCriteria: EvaluationCriterion[];
  solutionOptions: SolutionOption[];
  storyline: StorylineConfig;
  slides: SlideItem[];
  previewGeneratedAt?: string;
  curatedPatternIds?: string[];
}

/**
 * Enforces epistemic honesty: an implication or root cause can only be treated as 'supported'
 * when it has at least one valid supporting evidence item linked from the registry.
 */
export function getEffectiveEpistemicStatus(
  item: ImplicationHypothesis,
  registry: EvidenceClaim[]
): EpistemicStatus {
  if (item.status !== 'supported') return 'hypothesis';
  const validIds = new Set(registry.map((e) => e.id));
  const hasValidSupport = item.supportingEvidenceIds.some((id) => validIds.has(id));
  return hasValidSupport ? 'supported' : 'hypothesis';
}
