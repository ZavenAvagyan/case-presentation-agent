import {
  CaseWorkspace,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';

export interface RubricCheckItem {
  id: string;
  label: string;
  passed: boolean;
  pointsEarned: number;
  maxPoints: number;
  feedback: string;
}

export interface RubricDimensionScore {
  id: string;
  title: string;
  earned: number;
  max: number;
  checks: RubricCheckItem[];
}

export interface RubricEvaluationSummary {
  totalEarned: number;
  totalMax: number;
  dimensions: RubricDimensionScore[];
}

const GENERIC_TOPIC_TITLES = new Set([
  'agenda',
  'introduction',
  'overview',
  'analysis',
  'market analysis',
  'financials',
  'financial analysis',
  'implementation',
  'implementation plan',
  'risks',
  'risk analysis',
  'conclusion',
  'summary',
  'recommendations',
]);

export function isWeakTopicTitle(title: string, layoutType: string): boolean {
  if (layoutType === 'title_hero' || layoutType === 'appendix_backup') return false;
  const normalized = title.trim().toLowerCase().replace(/[:.!?]+$/, '');
  if (GENERIC_TOPIC_TITLES.has(normalized)) return true;
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  return wordCount < 5;
}

export function evaluateWorkspaceRubric(ws: CaseWorkspace): RubricEvaluationSummary {
  const mainSlides = ws.slides.filter((s) => s.section === 'main');
  const appendixSlides = ws.slides.filter((s) => s.section === 'appendix');

  // 1. Problem Localization & Mandate Alignment (20 pts)
  const hasMandate = ws.brief.governingDecision.trim().length >= 20;
  const hasConstraintsAndStakeholders =
    ws.brief.constraints.length >= 2 && ws.brief.stakeholders.length >= 2;
  const rootCauses = ws.hypotheses.filter((h) => h.kind === 'root_cause');
  const hasRootCauses = rootCauses.length >= 1 && ws.facts.length >= 2;

  const dim1Checks: RubricCheckItem[] = [
    {
      id: 'mandate',
      label: 'Clear governing decision question',
      passed: hasMandate,
      pointsEarned: hasMandate ? 8 : 2,
      maxPoints: 8,
      feedback: hasMandate
        ? 'Decision question is specific and actionable.'
        : 'Specify a sharp governing decision question in Stage 1.',
    },
    {
      id: 'constraints_stakeholders',
      label: 'Constraints & stakeholders mapped',
      passed: hasConstraintsAndStakeholders,
      pointsEarned: hasConstraintsAndStakeholders ? 6 : 2,
      maxPoints: 6,
      feedback: hasConstraintsAndStakeholders
        ? `${ws.brief.constraints.length} constraints and ${ws.brief.stakeholders.length} stakeholder groups defined.`
        : 'Define at least 2 binding constraints and 2 stakeholder lenses.',
    },
    {
      id: 'root_cause_sep',
      label: 'Root causes separated from case facts',
      passed: hasRootCauses,
      pointsEarned: hasRootCauses ? 6 : 0,
      maxPoints: 6,
      feedback: hasRootCauses
        ? `${rootCauses.length} diagnostic root cause(s) isolated alongside ${ws.facts.length} case facts.`
        : 'Isolate at least one underlying root cause distinct from surface facts.',
    },
  ];

  // 2. Evidence Chain & Epistemic Rigor (20 pts)
  const claimsWithLinks = ws.evidenceRegistry.filter(
    (e) => e.sourceUrl.trim().length > 0 && e.strategicImplication.trim().length > 0
  );
  const allClaimsSourced =
    ws.evidenceRegistry.length >= 2 && claimsWithLinks.length === ws.evidenceRegistry.length;

  const supportedHyps = ws.hypotheses.filter(
    (h) => getEffectiveEpistemicStatus(h, ws.evidenceRegistry) === 'supported'
  );
  const invalidMarkedSupported = ws.hypotheses.filter(
    (h) =>
      h.status === 'supported' &&
      getEffectiveEpistemicStatus(h, ws.evidenceRegistry) === 'hypothesis'
  );
  const epistemicClean = supportedHyps.length >= 1 && invalidMarkedSupported.length === 0;

  const contentSlides = mainSlides.filter((s) => s.layoutType !== 'title_hero');
  const citedMainSlides = contentSlides.filter((s) => s.citedEvidenceIds.length > 0);
  const slideCitationCoverage =
    contentSlides.length > 0 && citedMainSlides.length >= Math.min(3, contentSlides.length);

  const dim2Checks: RubricCheckItem[] = [
    {
      id: 'sourced_claims',
      label: 'Claims paired with source links & "So What?" implications',
      passed: allClaimsSourced,
      pointsEarned: allClaimsSourced ? 8 : 3,
      maxPoints: 8,
      feedback: allClaimsSourced
        ? `All ${ws.evidenceRegistry.length} research claims include source URLs and strategic implications.`
        : 'Ensure every research claim has a source link and a strategic implication.',
    },
    {
      id: 'epistemic_gating',
      label: 'Supported implications backed by linked evidence',
      passed: epistemicClean,
      pointsEarned: epistemicClean ? 7 : 2,
      maxPoints: 7,
      feedback: epistemicClean
        ? `${supportedHyps.length} item(s) verified with linked evidence; unsupported items remain labeled as hypotheses.`
        : 'Link evidence from Stage 3 before marking any root cause or implication as Supported.',
    },
    {
      id: 'slide_footnotes',
      label: 'Main slides carry inline source citations',
      passed: slideCitationCoverage,
      pointsEarned: slideCitationCoverage ? 5 : 1,
      maxPoints: 5,
      feedback: slideCitationCoverage
        ? `${citedMainSlides.length} core slides cite specific evidence items.`
        : 'Attach supporting source citations to at least 3 core storyline slides.',
    },
  ];

  // 3. Alternatives & Strategic Differentiation (25 pts)
  const hasMultipleOptions = ws.solutionOptions.length >= 3;
  const beyondCaseOptions = ws.solutionOptions.filter((o) => o.origin === 'beyond_case');
  const hasBeyondCase = beyondCaseOptions.length >= 1;
  const recommendedOptions = ws.solutionOptions.filter((o) => o.isRecommended);
  const singleCompliantWinner =
    recommendedOptions.length === 1 && recommendedOptions[0].respectsConstraints;

  const dim3Checks: RubricCheckItem[] = [
    {
      id: 'option_breadth',
      label: '3+ distinct options compared across weighted criteria',
      passed: hasMultipleOptions && ws.evaluationCriteria.length >= 3,
      pointsEarned: hasMultipleOptions && ws.evaluationCriteria.length >= 3 ? 8 : 3,
      maxPoints: 8,
      feedback: hasMultipleOptions
        ? `${ws.solutionOptions.length} options scored across ${ws.evaluationCriteria.length} criteria.`
        : 'Compare at least 3 options against 3+ weighted decision criteria.',
    },
    {
      id: 'beyond_case',
      label: 'Includes creative alternative(s) beyond case text',
      passed: hasBeyondCase,
      pointsEarned: hasBeyondCase ? 9 : 0,
      maxPoints: 9,
      feedback: hasBeyondCase
        ? `${beyondCaseOptions.length} beyond-the-case alternative(s) evaluated.`
        : 'Add at least one creative option not explicitly proposed in the case prompt.',
    },
    {
      id: 'constraint_respect',
      label: 'Recommended option respects Stage 1 constraints',
      passed: singleCompliantWinner,
      pointsEarned: singleCompliantWinner ? 8 : 2,
      maxPoints: 8,
      feedback: singleCompliantWinner
        ? `"${recommendedOptions[0].name}" passes binding case constraints.`
        : 'Select one recommended option and verify it passes Stage 1 constraints.',
    },
  ];

  // 4. Feasibility, Phased Execution & Financial/Risk Rigor (20 pts)
  const hasRoadmapSlide = ws.slides.some((s) => s.layoutType === 'roadmap_gates');
  const hasFinancialSlide = ws.slides.some((s) => s.layoutType === 'financial_drivers');
  const hasRiskSlide = ws.slides.some((s) => s.layoutType === 'risk_mitigation');

  const dim4Checks: RubricCheckItem[] = [
    {
      id: 'roadmap_slide',
      label: 'Phased implementation roadmap with pilot/KPI gates',
      passed: hasRoadmapSlide,
      pointsEarned: hasRoadmapSlide ? 7 : 0,
      maxPoints: 7,
      feedback: hasRoadmapSlide
        ? 'Deck includes a dedicated Roadmap & KPI Gates slide.'
        : 'Include a Roadmap & Gates slide showing phased milestones and evaluation gates.',
    },
    {
      id: 'financial_slide',
      label: 'Driver-based financial impact & payback slide',
      passed: hasFinancialSlide,
      pointsEarned: hasFinancialSlide ? 7 : 0,
      maxPoints: 7,
      feedback: hasFinancialSlide
        ? 'Deck includes a Financial Drivers & Impact slide.'
        : 'Include a Financial Drivers slide quantifying ROI, NPV, or payback.',
    },
    {
      id: 'risk_slide',
      label: 'Concrete risk & mitigation matrix slide',
      passed: hasRiskSlide,
      pointsEarned: hasRiskSlide ? 6 : 0,
      maxPoints: 6,
      feedback: hasRiskSlide
        ? 'Deck includes a Risk & Mitigation slide.'
        : 'Include a Risk & Mitigation slide addressing top execution risks.',
    },
  ];

  // 5. Storyline Scannability & Q&A Readiness (15 pts)
  const hasExecSummary = mainSlides.some((s) => s.layoutType === 'executive_summary');
  const weakTitles = mainSlides.filter((s) => isWeakTopicTitle(s.actionTitle, s.layoutType));
  const strongActionTitles = contentSlides.length > 0 && weakTitles.length === 0;
  const hasQaPrep =
    appendixSlides.length >= 1 &&
    mainSlides.filter((s) => s.speakerNotes.trim().length >= 20).length >=
      Math.max(1, Math.floor(mainSlides.length * 0.6));

  const dim5Checks: RubricCheckItem[] = [
    {
      id: 'bluf_summary',
      label: 'Answer-first (BLUF) Executive Summary slide',
      passed: hasExecSummary && ws.storyline.recommendationHeadline.trim().length >= 15,
      pointsEarned:
        hasExecSummary && ws.storyline.recommendationHeadline.trim().length >= 15 ? 5 : 1,
      maxPoints: 5,
      feedback: hasExecSummary
        ? 'Upfront Executive Summary anchors the recommendation.'
        : 'Add an Executive Summary slide early in the main deck.',
    },
    {
      id: 'action_titles',
      label: 'Assertion-led action titles (no generic topic headers)',
      passed: strongActionTitles,
      pointsEarned: strongActionTitles ? 5 : Math.max(1, 5 - weakTitles.length * 2),
      maxPoints: 5,
      feedback: strongActionTitles
        ? 'All main content slides use descriptive takeaway action titles.'
        : `${weakTitles.length} slide(s) have short/generic topic headers—rewrite as full takeaway assertions.`,
    },
    {
      id: 'qa_appendix',
      label: 'Q&A backup appendix & speaker defense notes',
      passed: hasQaPrep,
      pointsEarned: hasQaPrep ? 5 : 2,
      maxPoints: 5,
      feedback: hasQaPrep
        ? `${appendixSlides.length} Q&A appendix slide(s) and speaker defense notes prepared.`
        : 'Add at least 1 Appendix Backup slide and speaker notes for judge Q&A.',
    },
  ];

  const dimensions: RubricDimensionScore[] = [
    {
      id: 'problem',
      title: '1. Problem Localization & Mandate',
      earned: dim1Checks.reduce((acc, c) => acc + c.pointsEarned, 0),
      max: 20,
      checks: dim1Checks,
    },
    {
      id: 'evidence',
      title: '2. Evidence Chain & Epistemic Rigor',
      earned: dim2Checks.reduce((acc, c) => acc + c.pointsEarned, 0),
      max: 20,
      checks: dim2Checks,
    },
    {
      id: 'solutions',
      title: '3. Alternatives & Differentiation',
      earned: dim3Checks.reduce((acc, c) => acc + c.pointsEarned, 0),
      max: 25,
      checks: dim3Checks,
    },
    {
      id: 'feasibility',
      title: '4. Execution, Financials & Risk',
      earned: dim4Checks.reduce((acc, c) => acc + c.pointsEarned, 0),
      max: 20,
      checks: dim4Checks,
    },
    {
      id: 'storyline',
      title: '5. Storyline Clarity & Q&A Prep',
      earned: dim5Checks.reduce((acc, c) => acc + c.pointsEarned, 0),
      max: 15,
      checks: dim5Checks,
    },
  ];

  const totalEarned = dimensions.reduce((acc, d) => acc + d.earned, 0);
  const totalMax = dimensions.reduce((acc, d) => acc + d.max, 0);

  return { totalEarned, totalMax, dimensions };
}
