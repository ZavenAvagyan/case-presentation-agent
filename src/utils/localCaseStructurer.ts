import { CaseWorkspace, ConstraintItem, SimpleNoteItem } from '../types/caseTypes';

/**
 * Deterministic, 100% offline text-structuring helper for custom pasted case prompts.
 * Uses transparent rule-based sentence extraction (zero paid AI APIs, zero network calls)
 * to populate an editable starter workspace that the user can refine stage by stage.
 */
export function buildCustomWorkspaceFromPaste(
  rawText: string,
  customTitle?: string
): CaseWorkspace {
  const cleaned = rawText.trim();
  const sentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);

  const firstLine = customTitle?.trim() || sentences[0]?.slice(0, 72) || 'Custom Business Case';

  const questionSentences = sentences.filter((s) => s.includes('?') || /\b(should|how can|what strategy|recommend)\b/i.test(s));
  const governingDecision =
    questionSentences[questionSentences.length - 1] ||
    `What strategic and operational plan should leadership adopt to solve: "${firstLine}" within stated constraints?`;

  const metricSentences = sentences.filter((s) => /[$€£%]|\b\d+(\.\d+)?\s*(million|billion|m|k|months|years|bps)\b/i.test(s));
  const constraintSentences = sentences.filter((s) =>
    /\b(cap|ceiling|limit|budget|must|cannot|prohibit|within|maximum|minimum|mandate|sla|covenant)\b/i.test(s)
  );

  const facts: SimpleNoteItem[] = (metricSentences.length > 0 ? metricSentences : sentences)
    .slice(0, 4)
    .map((text, idx) => ({
      id: `cust-fact-${idx + 1}`,
      text,
      tag: 'Extracted from Prompt',
    }));

  const constraints: ConstraintItem[] =
    constraintSentences.length > 0
      ? constraintSentences.slice(0, 3).map((s, idx) => ({
          id: `cust-con-${idx + 1}`,
          label: `Case Constraint ${idx + 1}`,
          detail: s,
          metricBound: s.match(/[$€£]?\d+(?:\.\d+)?\s*(?:M|B|%|months|mos|years|yrs)?/i)?.[0] || 'Binding',
          category: idx === 0 ? 'financial' : idx === 1 ? 'timeline' : 'operational',
        }))
      : [
          {
            id: 'cust-con-1',
            label: 'Budget & Resource Discipline',
            detail: 'Define explicit capital and operating budget guardrails from your prompt.',
            metricBound: 'Edit bound',
            category: 'financial',
          },
          {
            id: 'cust-con-2',
            label: 'Execution Horizon',
            detail: 'Deliver measurable impact within the client decision window.',
            metricBound: '12–18 mos',
            category: 'timeline',
          },
        ];

  return {
    version: '1.0.0',
    updatedAt: new Date().toISOString(),
    brief: {
      id: `custom-${Date.now()}`,
      isSample: false,
      sampleLabel: 'CUSTOM PASTED CASE — OFFLINE RULE-BASED DRAFT (NO LIVE AI / NO WEB SEARCH)',
      companyName: firstLine.split(/[:—–-]/)[0].trim().slice(0, 45) || 'Client Organization',
      industry: 'Custom Case Domain (Editable)',
      caseTitle: firstLine,
      rawDescription: cleaned,
      governingDecision,
      targetMetrics: [
        'Quantify primary financial target (e.g., EBITDA, NPV, or unit-cost recovery)',
        'Stay 100% compliant with stated budget, timeline, and stakeholder constraints',
      ],
      constraints,
      stakeholders: [
        {
          id: 'cust-stk-1',
          role: 'Executive Sponsor / Board',
          archetype: 'client_executive',
          priority: 'Clear strategic direction backed by defensible unit economics.',
          successMetric: 'Primary KPI achieved',
        },
        {
          id: 'cust-stk-2',
          role: 'Operations & Finance Leads',
          archetype: 'operations_finance',
          priority: 'Feasible phased implementation within resource and risk guardrails.',
          successMetric: 'On-budget pilot & payback',
        },
      ],
    },
    facts:
      facts.length > 0
        ? facts
        : [{ id: 'cust-fact-1', text: cleaned.slice(0, 180), tag: 'Case Text' }],
    assumptions: [
      {
        id: 'cust-assump-1',
        text: '[DRAFT] Core customer demand remains addressable if operational friction is resolved.',
        tag: 'Working Assumption',
      },
    ],
    openQuestions: [
      {
        id: 'cust-oq-1',
        text: 'Which specific customer segment or value-chain stage accounts for the majority of the problem?',
        tag: 'Diagnostic Question',
      },
      {
        id: 'cust-oq-2',
        text: 'What pilot metric would give leadership confidence before committing full investment?',
        tag: 'Pilot Gate',
      },
    ],
    hypotheses: [
      {
        id: 'cust-hyp-1',
        code: 'RC-1',
        kind: 'root_cause',
        title: '[DRAFT HYPOTHESIS] Primary bottleneck is localized in a specific segment rather than company-wide',
        detail:
          'Refine this root-cause hypothesis and link supporting evidence in Stage 3 before marking Supported.',
        impactEstimate: 'Quantify % of problem explained',
        status: 'hypothesis',
        supportingEvidenceIds: [],
        validationPlan: 'Add internal case exhibit numbers or external benchmark citations in Stage 3.',
      },
      {
        id: 'cust-hyp-2',
        code: 'HI-1',
        kind: 'hidden_implication',
        title: '[DRAFT HYPOTHESIS] Second-order stakeholder or operational reaction could erode naive fixes',
        detail:
          'Identify downstream customer, competitor, regulatory, or labor ripple effects not explicitly stated in the prompt.',
        impactEstimate: 'Potential second-order risk',
        status: 'hypothesis',
        supportingEvidenceIds: [],
        validationPlan: 'Keep marked as Hypothesis until supported by cited evidence or tested in Phase 1 pilot.',
      },
    ],
    evidenceRegistry: [
      {
        id: 'cust-ev-1',
        code: 'EV-1',
        factualClaim:
          '[PLACEHOLDER SAMPLE ENTRY — EDIT ME] Replace with a verified case exhibit figure or external benchmark claim.',
        quantitativeHighlight: 'Add key metric here',
        strategicImplication: 'Explain the concrete design choice this evidence forces ("So What?").',
        sourceTitle: '[PLACEHOLDER] Add Case Exhibit or Public Source Title',
        publisherAndYear: 'Source Publisher (Year)',
        sourceUrl: 'https://example.org/add-your-source-link',
        isFictionalSample: true,
        excerpt: 'No live web research was run in v1; paste your verified source link and quote here.',
      },
    ],
    evaluationCriteria: [
      { id: 'cc-1', name: 'Constraint & Budget Fit', weightPct: 35 },
      { id: 'cc-2', name: 'Financial / Strategic Impact', weightPct: 35 },
      { id: 'cc-3', name: 'Execution Speed & Risk', weightPct: 30 },
    ],
    solutionOptions: [
      {
        id: 'co-1',
        code: 'Option A',
        name: 'Status-Quo / Prompt Default Option',
        origin: 'in_case',
        summary: 'Describe the primary option explicitly mentioned in the case prompt.',
        estimatedCapex: 'TBD',
        paybackPeriod: 'TBD',
        projectedImpact: 'Moderate / Constrained',
        respectsConstraints: false,
        constraintCheckNote: 'Check whether the prompt’s default option violates budget, timeline, or capability caps.',
        criteriaScores: { 'cc-1': 2, 'cc-2': 3, 'cc-3': 3 },
        keyTradeoff: 'Often treats symptoms or exceeds constraints.',
        isRecommended: false,
      },
      {
        id: 'co-2',
        code: 'Option B',
        name: 'Alternative In-Case Option',
        origin: 'in_case',
        summary: 'Describe the second option mentioned or implied in the case text.',
        estimatedCapex: 'TBD',
        paybackPeriod: 'TBD',
        projectedImpact: 'Moderate',
        respectsConstraints: true,
        constraintCheckNote: 'Verify trade-offs against stakeholder priorities.',
        criteriaScores: { 'cc-1': 4, 'cc-2': 2, 'cc-3': 4 },
        keyTradeoff: 'Low upfront cost, but may trigger second-order churn or operational friction.',
        isRecommended: false,
      },
      {
        id: 'co-3',
        code: 'Option C',
        name: 'Targeted Beyond-the-Case Hybrid Strategy',
        origin: 'beyond_case',
        summary: 'Design a creative, constraint-compliant option that directly resolves RC-1.',
        estimatedCapex: 'Within Cap',
        paybackPeriod: '<= Target Window',
        projectedImpact: 'High Impact',
        respectsConstraints: true,
        constraintCheckNote: 'Designed specifically to respect Stage 1 constraints.',
        criteriaScores: { 'cc-1': 5, 'cc-2': 5, 'cc-3': 4 },
        keyTradeoff: 'Requires phased pilot validation before full scale-up.',
        isRecommended: true,
      },
    ],
    storyline: {
      recommendationHeadline:
        '[DRAFT RECOMMENDATION] Implement Option C in phased stages to resolve the core bottleneck within constraints.',
      situationSummary: `Client faces the strategic context outlined in "${firstLine}".`,
      complicationSummary:
        'Underlying root causes make status-quo options either too costly or misaligned with constraints.',
      resolutionSummary:
        'Execute a targeted, phased strategy with pilot KPI gates and clear risk mitigations.',
      strategicPillars: [
        'Pillar 1 — Quick-Win Diagnostic & Commercial Alignment',
        'Pillar 2 — Core Operational / Capability Intervention',
        'Pillar 3 — Phased Scale-Up with Go/No-Go KPI Gates',
      ],
    },
    slides: [
      {
        id: 'cs-1',
        section: 'main',
        storyStage: 'Cover',
        actionTitle: `${firstLine}: Strategic Recommendation`,
        subtitleOrKicker: '[CUSTOM DRAFT DECK] Editable Case Competition Storyline',
        layoutType: 'title_hero',
        keyMetrics: [
          { id: 'ck1', label: 'Target Impact', value: 'Define KPI #1' },
          { id: 'ck2', label: 'Investment Required', value: 'Within Budget' },
          { id: 'ck3', label: 'Payback Horizon', value: 'Define Timeline' },
        ],
        primaryHeading: 'Governing Mandate',
        bullets: [governingDecision],
        secondaryHeading: 'Draft Notice',
        secondaryBullets: ['Structured locally from pasted case prompt — edit titles, evidence, and numbers'],
        takeawayBanner: 'Replace draft placeholders with verified evidence and driver math.',
        citedEvidenceIds: [],
        linkedHypothesisIds: [],
        speakerNotes: 'State the governing mandate and your headline recommendation clearly.',
      },
      {
        id: 'cs-2',
        section: 'main',
        storyStage: 'Executive Summary (BLUF)',
        actionTitle:
          'Targeted phased intervention resolves the core bottleneck while respecting client constraints',
        subtitleOrKicker: 'Executive Summary',
        layoutType: 'executive_summary',
        keyMetrics: [
          { id: 'ck4', label: 'Primary Outcome', value: 'Quantify Lift' },
          { id: 'ck5', label: 'Constraint Fit', value: '100% Compliant' },
          { id: 'ck6', label: 'Pilot Gate', value: 'Day 90 Review' },
        ],
        primaryHeading: 'Strategic Pillars',
        bullets: [
          '1. Immediate lever addressing primary leakage',
          '2. Structural capability or partnership intervention',
          '3. Staged rollout gated on pilot KPIs',
        ],
        secondaryHeading: 'Why Alternatives Were Rejected',
        secondaryBullets: ['Default case options either breach constraints or leave root cause unsolved'],
        takeawayBanner: 'Edit this BLUF summary so a judge understands your entire case in 60 seconds.',
        citedEvidenceIds: ['cust-ev-1'],
        linkedHypothesisIds: ['cust-hyp-1'],
        speakerNotes: 'Summarize Situation, Complication, and Resolution in 45–60 seconds.',
      },
      {
        id: 'cs-3',
        section: 'main',
        storyStage: 'Problem Localization',
        actionTitle:
          'Diagnostic breakdown isolates the primary value leak to a specific segment of operations',
        subtitleOrKicker: 'Root-Cause Analysis',
        layoutType: 'two_column_analysis',
        keyMetrics: [
          { id: 'ck7', label: 'Key Case Fact', value: 'See Prompt' },
          { id: 'ck8', label: 'Root Cause Share', value: 'Quantify %' },
        ],
        primaryHeading: 'Stated Case Facts',
        bullets: facts.slice(0, 3).map((f) => f.text),
        secondaryHeading: 'Diagnostic Root Cause & Implications',
        secondaryBullets: [
          'Link Stage 3 evidence to RC-1 before presenting this causal claim as proven fact',
        ],
        takeawayBanner: 'Separate symptoms from underlying causal drivers.',
        citedEvidenceIds: ['cust-ev-1'],
        linkedHypothesisIds: ['cust-hyp-1'],
        speakerNotes: 'Walk judges from stated prompt facts to your localized bottleneck.',
      },
      {
        id: 'cs-4',
        section: 'main',
        storyStage: 'Options Matrix',
        actionTitle:
          'Comparing in-case and beyond-case options against weighted constraints selects Option C',
        subtitleOrKicker: 'Alternatives & Trade-offs',
        layoutType: 'option_matrix',
        keyMetrics: [{ id: 'ck9', label: 'Recommended Path', value: 'Option C' }],
        primaryHeading: 'Options Evaluated',
        bullets: [
          'Option C [Recommended — Beyond Case]: High impact, constraint-compliant',
          'Option A [In-Case]: Evaluates prompt proposal against constraints',
          'Option B [In-Case]: Evaluates secondary option and second-order risks',
        ],
        secondaryHeading: 'Key Trade-off',
        secondaryBullets: ['Document why rejected options fall short to prepare for Q&A'],
        takeawayBanner: 'Criteria derived directly from Stage 1 constraints justify selection.',
        citedEvidenceIds: [],
        linkedHypothesisIds: [],
        speakerNotes: 'Show explicit criteria weights and why Option C wins.',
      },
      {
        id: 'cs-5',
        section: 'main',
        storyStage: 'Execution, Financials & Risks',
        actionTitle:
          'Phased implementation with a 90-day pilot gate de-risks investment and validates open hypotheses',
        subtitleOrKicker: 'Roadmap, Financials & Risk Mitigation',
        layoutType: 'roadmap_gates',
        keyMetrics: [
          { id: 'ck10', label: 'Phase 1 Pilot', value: 'Months 1–3' },
          { id: 'ck11', label: 'Scale Phase', value: 'Months 4–12' },
        ],
        primaryHeading: 'Phased Milestones & Go/No-Go Gates',
        bullets: [
          'Phase 1: Low-CapEx pilot testing unverified assumptions',
          'Gate 1: Verify adoption & unit economics before committing Phase 2 CapEx',
          'Phase 2: Full rollout + ongoing risk monitoring',
        ],
        secondaryHeading: 'Financial Drivers & Top Risk Mitigation',
        secondaryBullets: [
          'Quantify unit drivers (volume x margin - CapEx/OpEx) and top contingency plan',
        ],
        takeawayBanner: 'Tie KPI gates directly to financial release milestones.',
        citedEvidenceIds: [],
        linkedHypothesisIds: ['cust-hyp-2'],
        speakerNotes: 'Explain how Phase 1 tests HI-1 before scaling.',
      },
      {
        id: 'cs-6',
        section: 'appendix',
        storyStage: 'Q&A Appendix A1',
        actionTitle: 'Appendix A1: Detailed Financial Assumptions & Sensitivity Bounds',
        subtitleOrKicker: 'Q&A Backup',
        layoutType: 'appendix_backup',
        keyMetrics: [{ id: 'ck12', label: 'Breakeven Threshold', value: 'Calculate Bound' }],
        primaryHeading: 'Unit Economics & Sensitivity',
        bullets: ['Detail baseline, downside, and upside assumptions here for judge Q&A'],
        secondaryHeading: 'Rejected Option Backup',
        secondaryBullets: ['Keep quantitative defense for why Option A/B were rejected'],
        takeawayBanner: 'Ready for executive and analytical judge probing during Q&A.',
        citedEvidenceIds: ['cust-ev-1'],
        linkedHypothesisIds: [],
        speakerNotes: 'Jump here during Q&A when asked about model sensitivity.',
      },
    ],
    previewGeneratedAt: new Date().toISOString(),
  };
}
