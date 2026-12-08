import {
  CaseWorkspace,
  CuratedPatternLibraryEntry,
} from '../types/caseTypes';

export const CURATED_PATTERN_LIBRARY_STUB: CuratedPatternLibraryEntry[] = [
  {
    id: 'pat-root-cause-localization',
    patternName: 'Value-Chain Bottleneck Localization',
    category: 'problem_localization',
    applicableFormats: ['sprint_3_5h', 'capped_pdf_24h', 'live_invitational_24h'],
    structuralPrinciple:
      'Use baseline data to rule out healthy parts of the value chain and isolate the exact segment or step causing value leakage.',
    antiPatternWarning:
      'Avoid repeating generic industry headwinds without showing where the client specifically loses margin or share.',
  },
  {
    id: 'pat-bluf-slide2',
    patternName: 'Mandate + Pillars + Quantified Impact (BLUF)',
    category: 'bluf_storyline',
    applicableFormats: ['sprint_3_5h', 'capped_pdf_24h', 'live_invitational_24h'],
    structuralPrinciple:
      'Open immediately after the cover with the verbatim decision question, cohesive strategic pillars, and 2–3 headline KPI outcomes.',
    antiPatternWarning:
      'Do not force unnatural 3-letter acronyms if the underlying logic calls for 2 sequential phases or 4 operational levers.',
  },
  {
    id: 'pat-evidence-so-what',
    patternName: 'Fact -> Metric -> Strategic Implication Chain',
    category: 'evidence_to_implication',
    applicableFormats: ['capped_pdf_24h', 'live_invitational_24h'],
    structuralPrinciple:
      'Pair every external or internal data point directly with its commercial or operational design takeaway and inline source.',
    antiPatternWarning:
      'Never present a chart or external benchmark without stating what design choice it forces.',
  },
  {
    id: 'pat-phased-gates',
    patternName: 'Pilot Cohort + Go/No-Go KPI Decision Gates',
    category: 'phased_gates_and_risk',
    applicableFormats: ['capped_pdf_24h', 'live_invitational_24h'],
    structuralPrinciple:
      'De-risk execution by testing unverified assumptions in a bounded pilot before committing full CapEx.',
    antiPatternWarning:
      'Avoid hand-wavy timelines ("roll out nationwide in Year 1") that ignore permitting, labor, or adoption gates.',
  },
];

export const HARBORLEAF_SAMPLE_WORKSPACE: CaseWorkspace = {
  version: '1.0.0',
  updatedAt: '2026-11-30T19:30:00.000Z',
  curatedPatternIds: [
    'pat-root-cause-localization',
    'pat-bluf-slide2',
    'pat-evidence-so-what',
    'pat-phased-gates',
  ],
  brief: {
    id: 'sample-harborleaf',
    isSample: true,
    sampleLabel: 'FICTIONAL SAMPLE CASE — NOT REAL COMPANY DATA',
    companyName: 'HarborLeaf Cold-Chain Grocers (Fictional)',
    industry: 'Regional B2B Fresh Food & Specialty Grocery Distribution',
    caseTitle: 'Restoring Cold-Chain Margin Within a $12M CapEx Ceiling',
    rawDescription: `[FICTIONAL SAMPLE CASE] HarborLeaf Cold-Chain Grocers is a $185M revenue regional distributor supplying fresh-cut produce, prepared grab-and-go meals, and specialty dairy to 1,400 independent grocers and urban cafés across three metro areas. Over the past 18 months, HarborLeaf's EBITDA margin fell from 9.4% ($17.4M) to 5.1% ($9.4M) even though top-line revenue grew 6% YoY.

Order volume from small urban cafés (<$350 basket size) surged 38%, with most cafés ordering 5–6 times per week under HarborLeaf's legacy "Free Next-Day Cold Drop" promise. Spoilage write-offs and route overtime have nearly doubled.

The Board of Directors is split between two proposals:
1. Build a $19.5M automated central dark warehouse to cut central picking labor by 30%.
2. Impose an immediate 8% across-the-board wholesale price hike across all 1,400 accounts.

However, HarborLeaf's credit facility caps new capital expenditure at $12.0M over the next 24 months and requires <=18-month payback on major investments. Furthermore, HarborLeaf's collective bargaining agreement with Drivers Union Local 412 prohibits mandatory split-shifts, and retail accounts require >=98.5% on-time cold-chain compliance. What strategy should the CEO present to the Board next week?`,
    governingDecision:
      'How should HarborLeaf recover at least +300 bps of EBITDA margin within 18 months while staying under the $12.0M CapEx covenant and preserving union and freshness commitments?',
    targetMetrics: [
      'Recover EBITDA margin from 5.1% to >=8.3% (+$6.0M+ annual run-rate)',
      'Keep total 24-month CapEx <= $12.0M with payback <= 18 months',
      'Maintain >=98.5% cold-chain compliance and <3% net revenue churn',
    ],
    constraints: [
      {
        id: 'con-1',
        label: 'Debt Covenant CapEx Ceiling',
        detail: 'Total capital expenditure cannot exceed $12.0M over the next 24 months.',
        metricBound: '<= $12.0M CapEx',
        category: 'financial',
      },
      {
        id: 'con-2',
        label: 'Payback Horizon',
        detail: 'Board investment mandate requires cash payback within 18 months of launch.',
        metricBound: '<= 18 months',
        category: 'timeline',
      },
      {
        id: 'con-3',
        label: 'Union Local 412 Labor Clause',
        detail: 'Collective bargaining agreement prohibits mandatory split-shifts or unilateral driver wage cuts.',
        metricBound: '0 forced split-shifts',
        category: 'governance',
      },
      {
        id: 'con-4',
        label: 'Cold-Chain Freshness SLA',
        detail: 'Independent grocer contracts require >=98.5% temp-compliant (<4°C) on-time delivery.',
        metricBound: '>= 98.5% SLA',
        category: 'operational',
      },
    ],
    stakeholders: [
      {
        id: 'stk-1',
        role: 'Board of Directors & CEO',
        archetype: 'client_executive',
        priority: 'Credible margin turnaround without risking core independent grocer relationships.',
        successMetric: 'EBITDA > 8.3% by Month 18',
      },
      {
        id: 'stk-2',
        role: 'CFO & Senior Debt Lenders',
        archetype: 'operations_finance',
        priority: 'Strict covenant compliance, rapid payback, and downside protection.',
        successMetric: 'CapEx <= $12M; Payback <= 18 mos',
      },
      {
        id: 'stk-3',
        role: 'VP Fleet Ops & Union Local 412',
        archetype: 'regulator_labor',
        priority: 'Predictable contiguous shifts and manageable urban stop density.',
        successMetric: 'Overtime -35%; Zero labor grievances',
      },
      {
        id: 'stk-4',
        role: 'Independent Grocers & Urban Cafés',
        archetype: 'customer_partner',
        priority: 'Grocers value price stability & shelf life; cafés value reliable morning stock.',
        successMetric: '<2.5% grocer churn; >=98.5% freshness',
      },
    ],
  },
  facts: [
    {
      id: 'fact-1',
      text: 'Revenue grew +6% YoY to $185M, proving top-line demand is intact while EBITDA fell 430 bps (9.4% to 5.1%, or -$8.0M/yr).',
      tag: 'Case Financials',
    },
    {
      id: 'fact-2',
      text: 'Small urban café orders (<$350 basket) rose +38%, ordering 5–6x/week under legacy free next-day delivery.',
      tag: 'Order Mix',
    },
    {
      id: 'fact-3',
      text: 'Credit facility caps total 24-month CapEx at $12.0M; the proposed $19.5M dark warehouse exceeds this limit by $7.5M.',
      tag: 'Constraint',
    },
    {
      id: 'fact-4',
      text: 'Drivers Union Local 412 contract bars mandatory split-shifts, ruling out forced split morning/evening schedules.',
      tag: 'Labor Rule',
    },
  ],
  assumptions: [
    {
      id: 'assump-1',
      text: 'Independent grocers ($1,800+ average order) generate the bulk of HarborLeaf gross profit and are price-sensitive on staple SKUs.',
      tag: 'Commercial',
    },
    {
      id: 'assump-2',
      text: 'Light-industrial cross-dock bays near metro ring roads can be leased within 90 days without greenfield construction.',
      tag: 'Real Estate',
    },
    {
      id: 'assump-3',
      text: 'Voluntary early-bird shift differentials (contiguous 4:30am–12:30pm shifts) are permissible under the existing CBA.',
      tag: 'Labor',
    },
  ],
  openQuestions: [
    {
      id: 'oq-1',
      text: 'What share of <$350 urban café accounts will consolidate to 3x/week deliveries vs. pay a $22 micro-drop fee?',
      tag: 'Pricing Elasticity',
    },
    {
      id: 'oq-2',
      text: 'Do municipal sidewalk/commercial landlords allow unattended smart cold-lockers inside multi-tenant café lobbies?',
      tag: 'Pilot Validation',
    },
    {
      id: 'oq-3',
      text: 'Can existing ERP order-cutoff software enforce dynamic minimum-order tiers without custom middleware?',
      tag: 'IT Readiness',
    },
  ],
  hypotheses: [
    {
      id: 'hyp-1',
      code: 'RC-1',
      kind: 'root_cause',
      title: 'Last-mile multi-stop thermal excursions—not central warehouse picking—drive most spoilage leakage',
      detail:
        'Opening van doors 28+ times per urban route raises rear-cabin temperatures above 7°C, spoiling prepared meals and dairy downstream of the central depot.',
      impactEstimate: '$4.9M / yr in spoilage & route overtime (61% of margin drop)',
      status: 'supported',
      supportingEvidenceIds: ['ev-1', 'ev-2'],
      validationPlan: 'Validated by sample route telemetry & cold-chain benchmark data (EV-1, EV-2).',
    },
    {
      id: 'hyp-2',
      code: 'RC-2',
      kind: 'root_cause',
      title: 'Unpriced next-day micro-orders (<$350) create negative unit contribution (-$18 per drop)',
      detail:
        'Offering identical free next-day delivery to $240 café orders and $2,100 grocer orders subsidizes high-frequency drops that cost $46/stop to serve.',
      impactEstimate: '$3.1M / yr in unrecovered last-mile fulfillment cost',
      status: 'supported',
      supportingEvidenceIds: ['ev-3'],
      validationPlan: 'Validated by sample B2B drop-cost activity accounting (EV-3).',
    },
    {
      id: 'hyp-3',
      code: 'HI-1',
      kind: 'hidden_implication',
      title: 'An across-the-board 8% price hike would trigger adverse selection—losing profitable grocers while keeping unprofitable micro-drops',
      detail:
        'Large independent grocers have rival wholesale bids within 3–4% price parity; hiking their prices by 8% penalizes HarborLeaf’s highest-margin accounts to subsidize small café drops.',
      impactEstimate: 'Risk of -$21M revenue churn and -$3.4M gross profit loss',
      status: 'supported',
      supportingEvidenceIds: ['ev-4'],
      validationPlan: 'Supported by sample wholesale grocery elasticity benchmark (EV-4).',
    },
    {
      id: 'hyp-4',
      code: 'HI-2',
      kind: 'hidden_implication',
      title: 'Unattended early-morning smart cold-lockers could face landlord permitting or union route-scope pushback',
      detail:
        'Installing shared refrigerated drop-boxes for urban cafés may trigger commercial building fire-code reviews or Local 412 questions over key-drop liability.',
      impactEstimate: 'Could delay urban stop-time savings by 3–6 months if unaddressed',
      status: 'hypothesis',
      supportingEvidenceIds: [],
      validationPlan:
        'Keep as an explicit hypothesis; test on 25 volunteer café accounts with Local 412 steward co-design in Phase 1 before scaling.',
    },
  ],
  evidenceRegistry: [
    {
      id: 'ev-1',
      code: 'EV-1',
      factualClaim:
        '[FICTIONAL SAMPLE] Route sensor logs across 60 regional reefer vans show routes with >22 stops suffer 3.4x higher spoilage (4.8% vs. 1.4% of load value) due to cumulative door-openings.',
      quantitativeHighlight: '4.8% vs. 1.4% spoilage above 22 stops/route',
      strategicImplication:
        'Reducing stop frequency per café and installing modular strip/air curtains + dual-zone dividers attacks spoilage far faster than central warehouse automation.',
      sourceTitle: '[SAMPLE] Cold-Chain Fleet Telemetry Audit (Simulated Internal Pack)',
      publisherAndYear: 'Fictional Case Exhibit 4 (2026 Sample)',
      sourceUrl: 'https://sample-data.example/harborleaf/exhibit-4-telemetry',
      isFictionalSample: true,
      excerpt:
        'Simulated case exhibit: Cabin recovery lag averages 11 minutes per urban stop without dual-zone thermal curtains.',
    },
    {
      id: 'ev-2',
      code: 'EV-2',
      factualClaim:
        '[FICTIONAL SAMPLE] Central warehouse picking labor accounts for only 14% of HarborLeaf operating cost ($11.2M), whereas last-mile fleet labor, fuel, and spoilage represent 58% ($46.4M).',
      quantitativeHighlight: '58% of OpEx sits in last-mile & spoilage vs. 14% in central picking',
      strategicImplication:
        'Even a 30% cut in central picking ($3.3M gross savings) cannot justify $19.5M CapEx (5.9-yr simple payback) and breaches the $12M debt covenant.',
      sourceTitle: '[SAMPLE] HarborLeaf Cost-to-Serve Breakdown (Simulated Exhibit)',
      publisherAndYear: 'Fictional Case Exhibit 2 (2026 Sample)',
      sourceUrl: 'https://sample-data.example/harborleaf/exhibit-2-cost-bridge',
      isFictionalSample: true,
      excerpt:
        'Simulated financial bridge: Overtime + spoilage rose $7.9M over 18 months while central warehouse cost per case rose only $0.04.',
    },
    {
      id: 'ev-3',
      code: 'EV-3',
      factualClaim:
        '[FICTIONAL SAMPLE] Regional B2B foodservice distributors introducing $450 free-delivery thresholds (with a $24 small-drop fee or 3x/wk consolidated schedule) shifted 68% of small accounts to consolidated drops within 60 days.',
      quantitativeHighlight: '68% small-order consolidation; +410 bps drop-margin lift',
      strategicImplication:
        'Tiered order minimums fix café unit economics from -$18/drop to +$29/drop while letting urgent orders self-fund via the micro-drop fee.',
      sourceTitle: '[SAMPLE] NorthEast Specialty Foodservice Fulfillment Study (Fictional)',
      publisherAndYear: 'Fictional Industry Benchmark Institute (2025 Sample)',
      sourceUrl: 'https://sample-data.example/benchmarks/foodservice-minimum-tiers',
      isFictionalSample: true,
      excerpt:
        'Fictional benchmark: Accounts given a free 3x/week scheduled option showed <2.8% annual churn vs. 15%+ churn from flat price hikes.',
    },
    {
      id: 'ev-4',
      code: 'EV-4',
      factualClaim:
        '[FICTIONAL SAMPLE] Independent specialty grocers exhibit high wholesale cross-price elasticity (-1.9) on core dairy and produce when distributor prices exceed regional parity by >4%.',
      quantitativeHighlight: '-1.9 wholesale elasticity above 4% price gap',
      strategicImplication:
        'Rules out Option B (flat 8% price hike), which would trigger ~15% volume defection among HarborLeaf’s core profitable grocer accounts.',
      sourceTitle: '[SAMPLE] Regional Independent Grocer Procurement Survey (Fictional)',
      publisherAndYear: 'Fictional Retail Analytics Group (2025 Sample)',
      sourceUrl: 'https://sample-data.example/benchmarks/grocer-elasticity-2025',
      isFictionalSample: true,
      excerpt:
        'Fictional survey of 210 independent grocery buyers: 74% switch primary fresh distributor if across-the-board list prices rise >5% without service upgrades.',
    },
    {
      id: 'ev-5',
      code: 'EV-5',
      factualClaim:
        '[FICTIONAL SAMPLE] Commercial cold-drop vestibule lockers require landlord electrical sign-off in ~40% of urban properties, averaging 45 days for approval when paired with pre-certified UL units.',
      quantitativeHighlight: '40% of sites require 45-day landlord electrical sign-off',
      strategicImplication:
        'Optional evidence item available in registry: supports phasing locker rollouts behind a 90-day pilot rather than assuming instant Day-1 deployment.',
      sourceTitle: '[SAMPLE] Urban B2B Cold-Locker Pilot Notes (Fictional)',
      publisherAndYear: 'Fictional Metro Logistics Consortium (2026 Sample)',
      sourceUrl: 'https://sample-data.example/benchmarks/urban-cold-locker-permits',
      isFictionalSample: true,
      excerpt:
        'Fictional pilot note: Voluntary early-bird contiguous shifts (5am–1pm) saw 82% union driver opt-in when paired with a +$2.50/hr morning differential.',
    },
  ],
  evaluationCriteria: [
    {
      id: 'crit-1',
      name: 'CapEx & Covenant Fit (<= $12M)',
      weightPct: 30,
      constraintRef: 'con-1',
    },
    {
      id: 'crit-2',
      name: 'Net EBITDA Margin Recovery',
      weightPct: 30,
    },
    {
      id: 'crit-3',
      name: 'Payback Speed (<= 18 mos)',
      weightPct: 20,
      constraintRef: 'con-2',
    },
    {
      id: 'crit-4',
      name: 'Grocer Retention & Union/SLA Fit',
      weightPct: 20,
      constraintRef: 'con-3',
    },
  ],
  solutionOptions: [
    {
      id: 'opt-a',
      code: 'Option A',
      name: 'Central Automated Dark Warehouse',
      origin: 'in_case',
      summary:
        'Build the $19.5M automated central facility proposed by operations to cut central warehouse picking labor by 30%.',
      estimatedCapex: '$19.5M',
      paybackPeriod: '54 months',
      projectedImpact: '+$2.6M net EBITDA (+140 bps)',
      respectsConstraints: false,
      constraintCheckNote:
        'FAILS $12.0M CapEx covenant (+$7.5M over) and 18-mo payback limit; leaves last-mile spoilage untouched.',
      criteriaScores: { 'crit-1': 1, 'crit-2': 2, 'crit-3': 1, 'crit-4': 4 },
      keyTradeoff: 'High engineering prestige, but solves only 14% of cost base while breaching debt covenants.',
      isRecommended: false,
    },
    {
      id: 'opt-b',
      code: 'Option B',
      name: 'Across-the-Board 8% Wholesale Price Hike',
      origin: 'in_case',
      summary:
        'Immediately raise wholesale list prices by 8% across all 1,400 grocer and café accounts with no operational redesign.',
      estimatedCapex: '$0.2M',
      paybackPeriod: '3 months (initial)',
      projectedImpact: '+$1.9M net after ~15% grocer churn',
      respectsConstraints: true,
      constraintCheckNote:
        'Passes CapEx cap, but triggers severe adverse selection—driving away high-margin grocers while keeping costly micro-drops.',
      criteriaScores: { 'crit-1': 5, 'crit-2': 2, 'crit-3': 4, 'crit-4': 1 },
      keyTradeoff: 'Zero upfront CapEx, but erodes core grocer franchise (-$21M revenue risk).',
      isRecommended: false,
    },
    {
      id: 'opt-c',
      code: 'Option C',
      name: 'Smart Cold-Chain Tiering + Leased Micro-Cross-Docks',
      origin: 'beyond_case',
      summary:
        'Combine (1) $450 free-drop tiering / 3x-week café consolidation, (2) dual-zone reefer retrofits, and (3) two leased metro spoke cross-docks with voluntary early-bird shifts.',
      estimatedCapex: '$7.8M',
      paybackPeriod: '13.5 months',
      projectedImpact: '+$6.8M annual EBITDA (+365 bps -> 8.75%)',
      respectsConstraints: true,
      constraintCheckNote:
        'PASSES all constraints: $4.2M headroom below CapEx cap, 13.5-mo payback, contiguous union shifts, >=99.1% freshness SLA.',
      criteriaScores: { 'crit-1': 5, 'crit-2': 5, 'crit-3': 5, 'crit-4': 4 },
      keyTradeoff: 'Requires 60-day sales re-contracting for small cafés and phased pilot gates for optional lockers.',
      isRecommended: true,
    },
    {
      id: 'opt-d',
      code: 'Option D',
      name: 'Full 3PL Outsourcing of Urban Café Fleet',
      origin: 'beyond_case',
      summary:
        'Transfer all <$500 urban café routes to third-party refrigerated gig/courier networks and downsize internal urban vans.',
      estimatedCapex: '$1.4M',
      paybackPeriod: '11 months',
      projectedImpact: '+$2.9M EBITDA (+155 bps)',
      respectsConstraints: false,
      constraintCheckNote:
        'FAILS Union Local 412 scope-protection clause and risks breaching 98.5% cold-chain SLA on multi-client 3PL vans.',
      criteriaScores: { 'crit-1': 5, 'crit-2': 3, 'crit-3': 4, 'crit-4': 1 },
      keyTradeoff: 'Asset-light on paper, but triggers immediate union dispute and brand-damaging temperature excursions.',
      isRecommended: false,
    },
  ],
  storyline: {
    recommendationHeadline:
      'Launch "FreshRoute 360": pair $450 tiered delivery scheduling with dual-zone reefer retrofits and two leased metro cross-docks ($7.8M CapEx) to lift EBITDA from 5.1% to 8.75% in 14 months.',
    situationSummary:
      'HarborLeaf grew revenue +6% to $185M across 1,400 grocers and cafés, proving strong regional demand for its fresh-prepared catalog.',
    complicationSummary:
      'A +38% surge in unpriced <$350 café drops drove multi-stop thermal spoilage and route overtime (-430 bps EBITDA), while both Board proposals either breach the $12M CapEx cap ($19.5M dark warehouse) or alienate core grocers (8% flat hike).',
    resolutionSummary:
      'Attack last-mile unit economics directly via (1) $450 dynamic delivery tiering, (2) fleet thermal retrofits, and (3) two leased spoke cross-docks—achieving +$6.8M annual EBITDA and a 13.5-month payback within union rules.',
    strategicPillars: [
      'Pillar 1 — Commercial Tiering: $450 free-drop threshold + 3x/wk scheduled café waves',
      'Pillar 2 — Fleet Thermal Integrity: Dual-zone reefer curtains & live temp telemetry across 85 vans',
      'Pillar 3 — Spoke Cross-Docks: 2 leased metro hubs + voluntary early-bird contiguous shifts',
    ],
  },
  slides: [
    {
      id: 'slide-1',
      section: 'main',
      storyStage: 'Cover',
      actionTitle: 'FreshRoute 360: Restoring HarborLeaf Cold-Chain Margin Within Covenant Limits',
      subtitleOrKicker: '[FICTIONAL SAMPLE DECK] Board Strategy Recommendation | HarborLeaf Cold-Chain Grocers',
      layoutType: 'title_hero',
      keyMetrics: [
        { id: 'm1', label: 'Target EBITDA Lift', value: '+365 bps (to 8.75%)' },
        { id: 'm2', label: '24-Mo CapEx Required', value: '$7.8M (vs. $12M Cap)' },
        { id: 'm3', label: 'Cash Payback', value: '13.5 Months' },
      ],
      primaryHeading: 'Core Mandate Addressed',
      bullets: [
        'Recover >300 bps EBITDA margin eroded by small-basket urban fulfillment and cold-chain spoilage',
        'Respect $12.0M credit-facility CapEx ceiling, <=18-month payback, and Union Local 412 contiguous-shift rules',
      ],
      secondaryHeading: 'Presentation Team (Sample)',
      secondaryBullets: [
        'Prepared in Sample Mode — All company metrics, exhibits, and citations are fictional',
        'Structured for 12-minute Board pitch + 10-minute Q&A with 2 backup appendix slides',
      ],
      takeawayBanner:
        'Realigning last-mile pricing and thermal logistics unlocks +$6.8M annual EBITDA without breaching debt or labor constraints.',
      citedEvidenceIds: [],
      linkedHypothesisIds: [],
      speakerNotes:
        'Welcome the Board. Anchor immediately on our headline answer: HarborLeaf does not have a demand problem or a central warehouse problem—it has a last-mile unit-economics problem that we can fix for $7.8M with a 13.5-month payback.',
    },
    {
      id: 'slide-2',
      section: 'main',
      storyStage: 'Executive Summary (BLUF)',
      actionTitle:
        'Targeted last-mile tiering and spoke cross-docks recover +$6.8M EBITDA in 13.5 months for $7.8M CapEx',
      subtitleOrKicker: 'Mandate: Recover >=300 bps EBITDA under $12M CapEx & <=18-month payback',
      layoutType: 'executive_summary',
      keyMetrics: [
        { id: 'm4', label: 'Annual Run-Rate EBITDA', value: '+$6.8M (8.75% Margin)' },
        { id: 'm5', label: 'CapEx Headroom Kept', value: '$4.2M Under Covenant' },
        { id: 'm6', label: 'Freshness SLA Projected', value: '99.1% (<4°C Compliant)' },
      ],
      primaryHeading: 'Three Mutually Reinforcing Levers',
      bullets: [
        '1. Align Order Economics: Set $450 free next-day threshold; offer free 3x/wk scheduled waves or $24 micro-drop fee (+$3.1M/yr)',
        '2. Seal the Cold Chain: Retrofit 85 urban vans with dual-zone curtains & door-open IoT alerts (+$2.1M spoilage saved)',
        '3. De-congest Stem Miles: Lease 2 metro ring-road cross-docks staffed via voluntary 5am contiguous union shifts (+$1.6M fleet savings)',
      ],
      secondaryHeading: 'Why Board Status-Quo Options Fall Short',
      secondaryBullets: [
        '$19.5M Dark Warehouse breaches $12M debt covenant and targets only 14% of OpEx',
        'Flat 8% Price Hike risks 15% defection among core high-margin independent grocers',
      ],
      takeawayBanner:
        'Bottom Line: Approve $1.2M Phase 1 pilot + fleet retrofit immediately; gate $6.6M spoke expansion on 90-day KPI proof.',
      citedEvidenceIds: ['ev-1', 'ev-2', 'ev-3'],
      linkedHypothesisIds: ['hyp-1', 'hyp-2'],
      speakerNotes:
        'Walk left-to-right across the three levers and point out that each pillar directly eliminates one portion of the $8.0M EBITDA drop while keeping $4.2M of covenant buffer.',
    },
    {
      id: 'slide-3',
      section: 'main',
      storyStage: 'Problem Localization',
      actionTitle:
        '79% of HarborLeaf’s $8.0M margin erosion stems from urban micro-drops and van spoilage—not central picking',
      subtitleOrKicker: 'Diagnostic Margin Bridge (Last 18 Months)',
      layoutType: 'two_column_analysis',
      keyMetrics: [
        { id: 'm7', label: 'EBITDA Erosion', value: '-430 bps (-$8.0M/yr)' },
        { id: 'm8', label: 'Last-Mile Share of OpEx', value: '58% vs. 14% Central' },
        { id: 'm9', label: '<$350 Café Order Surge', value: '+38% YoY Volume' },
      ],
      primaryHeading: 'Where Margin Actually Leaked',
      bullets: [
        'Spoilage write-offs rose +$4.9M/yr: urban routes averaging 28 stops suffer 4.8% spoilage vs. 1.4% on <=15-stop grocer routes',
        'Unpriced micro-drops lost -$3.1M/yr: serving a $240 daily café basket costs $46/stop, creating -$18 contribution per drop',
        'Central depot picking rose just $0.04/case—ruling out central automation as the primary fix',
      ],
      secondaryHeading: 'Core Diagnostic Insight',
      secondaryBullets: [
        'Independent grocers ($1,800+ basket) remain healthy at 11.2% segment EBITDA and subsidize fragmented café drops',
        'Any winning solution must compress urban stop count and thermal loss without penalizing core grocers',
      ],
      takeawayBanner:
        'Isolating the bottleneck to >22-stop urban routes lets us solve 85% of the problem at 40% of the warehouse CapEx.',
      citedEvidenceIds: ['ev-1', 'ev-2'],
      linkedHypothesisIds: ['hyp-1', 'hyp-2'],
      speakerNotes:
        'Emphasize root-cause localization: the Board has been debating a central warehouse fix because warehouse labor is visible under one roof, whereas the $8M leak is happening at the back door of urban vans.',
    },
    {
      id: 'slide-4',
      section: 'main',
      storyStage: 'Evidence & Implications',
      actionTitle:
        'Telemetry and foodservice benchmarks confirm tiered scheduling fixes drop economics with <3% churn',
      subtitleOrKicker: 'Fact -> Quantitative Data -> Strategic Design Implication',
      layoutType: 'evidence_implication',
      keyMetrics: [
        { id: 'm10', label: 'Spoilage Multiplier', value: '3.4x Above 22 Stops' },
        { id: 'm11', label: 'Expected Consolidation', value: '68% Within 60 Days' },
        { id: 'm12', label: 'Grocer Price Elasticity', value: '-1.9 Above 4% Gap' },
      ],
      primaryHeading: 'Sourced Evidence Highlights (Sample)',
      bullets: [
        '[EV-1] Fleet sensors show 11-min cabin cooling lag per stop; >22-stop routes hit 4.8% spoilage',
        '[EV-3] Peer specialty distributors introducing $450 free-drop minimums shifted 68% of cafés to 3x/wk waves',
        '[EV-4] 74% of independent grocers switch primary wholesaler when flat price hikes exceed 5%',
      ],
      secondaryHeading: 'Direct Design Implications ("So What?")',
      secondaryBullets: [
        'Retrofit vans with $14k dual-zone thermal curtains first—cuts cabin heat gain by 60% in 8 weeks',
        'Keep grocer list prices flat; apply $450 minimum or free Mon/Wed/Fri wave schedule to <$350 accounts',
        'Preserve urgent daily option via transparent $24 micro-drop fee so cafés self-select',
      ],
      takeawayBanner:
        'Customer segmentation protects $130M in core grocer revenue while turning café drops profitable (+$29/stop).',
      citedEvidenceIds: ['ev-1', 'ev-3', 'ev-4'],
      linkedHypothesisIds: ['hyp-1', 'hyp-3'],
      speakerNotes:
        'If judges ask whether cafés will defect when minimums rise, point to EV-3: keeping a free 3x/week scheduled option retains >97% of accounts because cafés can hold 48 hours of refrigerated prep inventory.',
    },
    {
      id: 'slide-5',
      section: 'main',
      storyStage: 'Options & Decision Matrix',
      actionTitle:
        'Option C (Tiering + Spoke Cross-Docks) is the only path meeting both covenant caps and union/grocer guardrails',
      subtitleOrKicker: 'Weighted Criteria Scorecard (CapEx 30% | Margin 30% | Payback 20% | Retention & Labor 20%)',
      layoutType: 'option_matrix',
      keyMetrics: [
        { id: 'm13', label: 'Option C Weighted Score', value: '4.8 / 5.0 (Rank #1)' },
        { id: 'm14', label: 'Option A (Warehouse)', value: '1.9 / 5.0 (Fails CapEx)' },
        { id: 'm15', label: 'Option B (8% Hike)', value: '2.9 / 5.0 (High Churn)' },
      ],
      primaryHeading: 'Candidate Options Evaluated',
      bullets: [
        'Option C [RECOMMENDED — Beyond Case]: Dynamic $450 tiering + van thermal retrofits + 2 leased cross-docks ($7.8M CapEx, 13.5-mo payback, +$6.8M EBITDA)',
        'Option A [In-Case]: $19.5M Automated Dark Warehouse — violates $12M covenant and misses last-mile spoilage',
        'Option B [In-Case]: Flat 8% Price Hike — low CapEx, but triggers ~$21M high-margin grocer attrition',
        'Option D [Beyond Case]: 3PL Urban Courier Outsourcing — violates Local 412 scope clause and risks cold-chain SLA',
      ],
      secondaryHeading: 'Why Option C Wins on Trade-Offs',
      secondaryBullets: [
        'Leasing existing cross-dock bays cuts CapEx by 60% vs. greenfield automation and launches in 4 months vs. 22 months',
        'Combines immediate commercial quick-wins (Month 2) with structural stem-mile reduction (Month 6)',
      ],
      takeawayBanner:
        'Looking beyond the Board’s binary choice avoids a covenant breach while delivering 2.6x the net EBITDA of the dark warehouse.',
      citedEvidenceIds: ['ev-2', 'ev-3', 'ev-4'],
      linkedHypothesisIds: ['hyp-3'],
      speakerNotes:
        'Highlight that we evaluated both Board proposals plus two outside-the-case alternatives (spoke cross-docks and 3PL outsourcing) against identical weighted constraints.',
    },
    {
      id: 'slide-6',
      section: 'main',
      storyStage: 'Implementation & KPI Gates',
      actionTitle:
        'A 3-phase rollout with a 90-day pilot gates $6.6M of spoke CapEx on verified consolidation and labor opt-in',
      subtitleOrKicker: '18-Month Execution Roadmap & Go/No-Go Decision Gates',
      layoutType: 'roadmap_gates',
      keyMetrics: [
        { id: 'm16', label: 'Phase 1 Outlay (M1–M3)', value: '$1.2M Quick-Win Pilot' },
        { id: 'm17', label: 'Gate 1 Threshold (Day 90)', value: '>=55% Wave Consolidation' },
        { id: 'm18', label: 'Full Run-Rate Reached', value: 'Month 14' },
      ],
      primaryHeading: 'Phased Rollout Milestones',
      bullets: [
        'Phase 1 (Months 1–3 | $1.2M): Retrofit first 35 urban vans; pilot $450 tiering & 3x/wk waves in Metro North; test 25 optional cold-lockers with Local 412 stewards',
        'Phase 2 (Months 4–9 | $4.4M): Sign 5-yr leases on 2 ring-road cross-docks; roll out tiered scheduling network-wide; launch voluntary 5am contiguous shift (+$2.50/hr)',
        'Phase 3 (Months 10–18 | $2.2M): Complete remaining 50 van retrofits; integrate automated ERP route-wave slotting; scale cold-lockers only where landlord permits clear',
      ],
      secondaryHeading: 'Explicit Go / No-Go KPI Gates & Hypothesis Test',
      secondaryBullets: [
        'Gate 1 (End of M3): Require >=55% café wave adoption & <3% churn before signing spoke cross-dock leases',
        'Pilot Hypothesis Check [HI-2]: Validate landlord electrical sign-off & union key-drop terms on 25 locker sites before any Phase 3 locker spend',
      ],
      takeawayBanner:
        'Staged capital release limits initial exposure to $1.2M while testing our unverified locker hypothesis in a live pilot.',
      citedEvidenceIds: ['ev-1', 'ev-3'],
      linkedHypothesisIds: ['hyp-4'],
      speakerNotes:
        'Call out intellectual honesty here: smart cold-locker permitting and union key-drop rules (HI-2) are currently an unverified hypothesis, so our core $6.8M model does NOT depend on lockers—they are gated behind a 25-site Phase 1 pilot.',
    },
    {
      id: 'slide-7',
      section: 'main',
      storyStage: 'Financial Impact',
      actionTitle:
        'FreshRoute 360 generates +$6.8M annual EBITDA, $14.2M 3-year NPV, and pays back $7.8M CapEx in 13.5 months',
      subtitleOrKicker: 'Driver-Based Financial Projection (FY1–FY3, 9.5% WACC)',
      layoutType: 'financial_drivers',
      keyMetrics: [
        { id: 'm19', label: 'Steady-State EBITDA Lift', value: '+$6.8M / yr (+365 bps)' },
        { id: 'm20', label: '3-Year NPV (9.5% WACC)', value: '$14.2M (48% IRR)' },
        { id: 'm21', label: 'Downside Breakeven', value: '39% Wave Adoption' },
      ],
      primaryHeading: 'Annual Run-Rate Value Drivers',
      bullets: [
        'Commercial Tiering & Wave Consolidation: +$3.1M/yr (cuts 1,650 weekly micro-stops; $24 fee offsets remaining daily drops)',
        'Dual-Zone Thermal Retrofits: +$2.1M/yr (reduces urban spoilage from 4.8% to 1.9% across $72M perishable volume)',
        'Spoke Cross-Docks & Early-Bird Waves: +$1.6M/yr net of $0.9M lease & shift-differential OpEx (cuts stem-mile overtime 36%)',
      ],
      secondaryHeading: 'CapEx & Covenant Cushion ($7.8M Total)',
      secondaryBullets: [
        '$1.2M van thermal curtains & IoT sensors + $4.8M spoke cross-dock racking/chillers + $1.8M ERP wave routing & contingency',
        'Remains profitable (17.5-mo payback, +$5.1M EBITDA) even in a -25% downside adoption scenario (see Appendix A1)',
      ],
      takeawayBanner:
        'Delivers +365 bps margin expansion while preserving $4.2M in unused credit-facility borrowing capacity.',
      citedEvidenceIds: ['ev-1', 'ev-2', 'ev-3'],
      linkedHypothesisIds: ['hyp-1', 'hyp-2'],
      speakerNotes:
        'Walk through the three transparent operational drivers adding up to +$6.8M. If challenged on assumptions, flip to Appendix A1 for the 2-way sensitivity matrix.',
    },
    {
      id: 'slide-8',
      section: 'main',
      storyStage: 'Risks & Mitigation',
      actionTitle:
        'Proactive account credits, voluntary shift premiums, and leased hub flexibility mitigate top execution risks',
      subtitleOrKicker: 'Top 3 Operational, Commercial & Labor Risks',
      layoutType: 'risk_mitigation',
      keyMetrics: [
        { id: 'm22', label: 'Café Churn Buffer', value: 'Up to 6% Absorbed' },
        { id: 'm23', label: 'Union Compliance', value: '100% Contiguous Shifts' },
        { id: 'm24', label: 'CapEx Contingency', value: '12% ($0.9M) Built In' },
      ],
      primaryHeading: 'Key Risks Identified (Severity & Likelihood)',
      bullets: [
        '1. [Commercial — Medium/High] Multi-site café chains push back on $450 minimum order size',
        '2. [Labor — Medium/Low] Insufficient voluntary driver sign-ups for 5:00am early-bird cross-dock waves',
        '3. [Permitting — High/Low, Hypothesis HI-2] Landlord delays on unattended lobby cold-lockers',
      ],
      secondaryHeading: 'Concrete Mitigation & Contingency Plans',
      secondaryBullets: [
        '1. Pool multi-location café volume toward $450 tier + offer 60-day transition rebates on 3x/wk scheduled waves',
        '2. Co-design shift bids with Local 412 stewards (+$2.50/hr premium; 8-hr contiguous 5am–1pm schedule avoids rush hour)',
        '3. Exclude cold-locker savings from base financial case; substitute staffed 6am key-drop agreements where landlords decline',
      ],
      takeawayBanner:
        'Every critical risk has a contractual or operational fallback tested before Phase 2 capital is committed.',
      citedEvidenceIds: ['ev-3'],
      linkedHypothesisIds: ['hyp-4'],
      speakerNotes:
        'Conclude by showing we have stress-tested both customer reaction and Local 412 shift rules, leaving us ready for Board approval of Phase 1 next Monday.',
    },
    {
      id: 'slide-9',
      section: 'appendix',
      storyStage: 'Q&A Appendix A1',
      actionTitle:
        'Appendix A1: Payback stays under 18 months as long as >=42% of <$350 cafés consolidate to 3x/week waves',
      subtitleOrKicker: 'Q&A Backup — Unit Economics & Downside Sensitivity',
      layoutType: 'appendix_backup',
      keyMetrics: [
        { id: 'm25', label: 'Downside Case EBITDA', value: '+$5.1M (17.5-mo Payback)' },
        { id: 'm26', label: 'Base Case EBITDA', value: '+$6.8M (13.5-mo Payback)' },
        { id: 'm27', label: 'Upside Case EBITDA', value: '+$7.9M (11.2-mo Payback)' },
      ],
      primaryHeading: 'Café Drop Unit-Economics Bridge (Sample)',
      bullets: [
        'Current <$350 Drop ($240 avg): $67 gross margin (28%) minus $46 stop cost minus $39 spoilage/OT = -$18/drop contribution',
        'Post-Consolidation ($480 avg 3x/wk): $134 gross margin minus $48 stop cost minus $15 spoilage = +$71/drop (+$29 normalized)',
        'Unconsolidated Daily Drop ($240 + $24 fee): $91 gross margin + fee minus $46 stop cost minus $16 spoilage = +$29/drop',
      ],
      secondaryHeading: 'Sensitivity Across Wave Adoption & Spoilage Reduction',
      secondaryBullets: [
        'Downside (45% consolidation / 40% spoilage cut): +$5.1M EBITDA | 17.5-mo payback (Still meets <=18-mo mandate)',
        'Base Case (68% consolidation / 60% spoilage cut): +$6.8M EBITDA | 13.5-mo payback',
        'Extreme Stress (<39% consolidation): Pause Spoke #2 lease ($2.2M saved), keeping payback at 16.8 months',
      ],
      takeawayBanner:
        'Both consolidated 3x/wk cafés and fee-paying daily cafés achieve positive unit contribution.',
      citedEvidenceIds: ['ev-1', 'ev-3'],
      linkedHypothesisIds: [],
      speakerNotes:
        'Pull up this slide when CFO/finance judges probe unit economics or ask "What if cafés refuse to consolidate and pay the fee instead?" Answer: we are margin-indifferent because the $24 fee equalizes unit contribution.',
    },
    {
      id: 'slide-10',
      section: 'appendix',
      storyStage: 'Q&A Appendix A2',
      actionTitle:
        'Appendix A2: Deferring the $19.5M Dark Warehouse avoids a covenant breach and preserves Year-3 optionality',
      subtitleOrKicker: 'Q&A Backup — Defense Against In-Case Option A',
      layoutType: 'appendix_backup',
      keyMetrics: [
        { id: 'm28', label: 'Warehouse CapEx Overrun', value: '+$7.5M Over Covenant' },
        { id: 'm29', label: 'Construction Disruption', value: '18–22 Months' },
        { id: 'm30', label: 'Self-Funded Revisit', value: 'FY3 via Spoke Cashflow' },
      ],
      primaryHeading: 'Why Central Automation Fails Today',
      bullets: [
        'Covenant Violation: $19.5M CapEx breaches the $12.0M senior debt ceiling, requiring a costly lender waiver (+175 bps rate reset)',
        'Misaligned Bottleneck: Central warehouse picking is only 14% of OpEx ($11.2M); 30% savings yields $3.3M before $0.7M maintenance',
        'Zero Spoilage Fix: Automated palletizers at the central depot do not prevent warm air entering vans across 28 urban stops',
      ],
      secondaryHeading: 'When Semi-Automation Makes Sense (FY3+)',
      secondaryBullets: [
        'Once FreshRoute 360 generates +$6.8M/yr in cash flow, HarborLeaf can self-fund $4.5M modular goods-to-person retrofits in Year 3 without new debt',
      ],
      takeawayBanner:
        'Sequence high-ROI last-mile fixes first so future warehouse upgrades are self-funded from operating cash flow.',
      citedEvidenceIds: ['ev-2'],
      linkedHypothesisIds: ['hyp-1'],
      speakerNotes:
        'Use this backup slide if an operations-minded judge champions the automated warehouse proposal from the prompt.',
    },
  ],
  previewGeneratedAt: '2026-11-30T19:30:00.000Z',
};

export const CIVICPULSE_SAMPLE_WORKSPACE: CaseWorkspace = {
  version: '1.0.0',
  updatedAt: '2026-11-30T19:30:00.000Z',
  brief: {
    id: 'sample-civicpulse',
    isSample: true,
    sampleLabel: 'FICTIONAL SAMPLE CASE — SPRINT FORMAT PRESET',
    companyName: 'CivicPulse Micro-Transit (Fictional)',
    industry: 'B2G Municipal Electric Shuttle Operations',
    caseTitle: 'Turning Around Underutilized Suburban E-Shuttle Contracts',
    rawDescription: `[FICTIONAL SAMPLE CASE] CivicPulse operates 120 electric micro-transit shuttles across 6 suburban transit agencies ($42M annual revenue). Three agencies representing 55% of revenue face renewal votes in 9 months and are threatening non-renewal because average cost-per-ride hit $19.40 against a municipal subsidy cap of $13.50/ride.

Ridership peaks sharply at commuter rail hours (7–9am, 5–7pm) while shuttles run at 14% seat utilization midday. Management is debating cutting midday service entirely or buying smaller 6-seat pods ($9.0M CapEx), but municipal contracts mandate ADA wheelchair capacity on 100% of active vehicles and cap CivicPulse CapEx at $3.0M this fiscal year.`,
    governingDecision:
      'How can CivicPulse reduce municipal cost-per-ride below $13.50 before the 9-month renewal vote while staying under $3.0M CapEx and maintaining 100% ADA fleet accessibility?',
    targetMetrics: [
      'Reduce municipal net subsidy cost from $19.40 to <= $13.00 per ride within 6 months',
      'Secure renewal of all 3 anchor transit agency contracts ($23M ARR)',
      'Keep CapEx <= $3.0M and maintain 100% wheelchair-accessible fleet compliance',
    ],
    constraints: [
      {
        id: 'cp-con-1',
        label: 'Fiscal CapEx Cap',
        detail: 'Balance sheet limits new fleet or software CapEx to $3.0M before renewal votes.',
        metricBound: '<= $3.0M CapEx',
        category: 'financial',
      },
      {
        id: 'cp-con-2',
        label: '100% ADA Accessibility Mandate',
        detail: 'Municipal transit law requires wheelchair lift capacity on every operating vehicle.',
        metricBound: '100% ADA vehicles',
        category: 'governance',
      },
      {
        id: 'cp-con-3',
        label: 'Renewal Proof Window',
        detail: 'Must show audited cost-per-ride improvement within 6 months ahead of Month-9 council votes.',
        metricBound: '<= 6 months proof',
        category: 'timeline',
      },
    ],
    stakeholders: [
      {
        id: 'cp-stk-1',
        role: 'Transit Agency Boards & City Councils',
        archetype: 'client_executive',
        priority: 'Stay under $13.50/ride subsidy cap without eliminating midday senior/medical access.',
        successMetric: '<= $13.50 / ride; 0 service deserts',
      },
      {
        id: 'cp-stk-2',
        role: 'CivicPulse CFO & Operations',
        archetype: 'operations_finance',
        priority: 'Monetize idle midday capacity without buying new non-ADA vehicles.',
        successMetric: 'Midday utilization > 42%',
      },
    ],
  },
  facts: [
    {
      id: 'cp-f1',
      text: 'Subsidy cost-per-ride is $19.40 vs. $13.50 agency cap across 3 contracts ($23M ARR) up for vote in 9 months.',
      tag: 'Contract Risk',
    },
    {
      id: 'cp-f2',
      text: 'Midday (9:30am–4:00pm) seat utilization sits at 14%, dragging blended daily economics down.',
      tag: 'Utilization',
    },
  ],
  assumptions: [
    {
      id: 'cp-a1',
      text: 'Regional outpatient clinics within the same service zones reimburse non-emergency medical transport (NEMT) at $28–$34/trip.',
      tag: 'Adjacent Revenue',
    },
  ],
  openQuestions: [
    {
      id: 'cp-q1',
      text: 'Do municipal contracts allow co-mingling sponsored clinic NEMT riders with public transit riders midday?',
      tag: 'Contract Legal',
    },
  ],
  hypotheses: [
    {
      id: 'cp-h1',
      code: 'RC-1',
      kind: 'root_cause',
      title: 'Fixed 12-hour driver/vehicle blocks paired with empty midday hours—not peak inefficiency—inflate cost per ride by $6.20',
      detail:
        'Peak commuter hours already run at $11.10/ride; idle midday vehicles carry full labor and charging depreciation against 1.6 riders/hour.',
      impactEstimate: '$6.20 / ride subsidy inflation',
      status: 'supported',
      supportingEvidenceIds: ['cp-ev-1'],
      validationPlan: 'Supported by simulated hourly dispatch logs (CP-EV-1).',
    },
    {
      id: 'cp-h2',
      code: 'HI-1',
      kind: 'hidden_implication',
      title: 'Co-mingling hospital NEMT patients on public shuttles may require HIPAA-compliant dispatch masking',
      detail:
        'Driver tablets cannot display clinic destination tags visible to other passengers without privacy safeguards.',
      impactEstimate: '4-week dispatch UI update needed before clinic launch',
      status: 'hypothesis',
      supportingEvidenceIds: [],
      validationPlan: 'Unverified hypothesis — confirm with clinic compliance officers in Month 1.',
    },
  ],
  evidenceRegistry: [
    {
      id: 'cp-ev-1',
      code: 'CP-EV-1',
      factualClaim:
        '[FICTIONAL SAMPLE] Hourly dispatch logs show 7–9am and 5–7pm commuter runs average 7.4 riders/hr ($11.10/ride), whereas 9:30am–4pm averages 1.6 riders/hr ($31.80/ride).',
      quantitativeHighlight: '$11.10 peak vs. $31.80 midday cost/ride',
      strategicImplication:
        'Filling or co-sponsoring midday ADA capacity cuts blended municipal subsidy below $12.80 without cutting service.',
      sourceTitle: '[SAMPLE] CivicPulse Dispatch Utilization Exhibit (Fictional)',
      publisherAndYear: 'Fictional Case Pack Exhibit 1 (2026 Sample)',
      sourceUrl: 'https://sample-data.example/civicpulse/exhibit-1-hourly',
      isFictionalSample: true,
      excerpt: 'Simulated exhibit: 68% of daily subsidy deficit accumulates between 10am and 3pm.',
    },
    {
      id: 'cp-ev-2',
      code: 'CP-EV-2',
      factualClaim:
        '[FICTIONAL SAMPLE] Suburban health networks experience 18% missed-appointment rates among seniors and reimburse ADA-equipped NEMT shuttle rides at $30/trip.',
      quantitativeHighlight: '$30/trip clinic reimbursement for ADA shuttle rides',
      strategicImplication:
        'Dedicating 40% of midday ADA shuttle hours to hospital-sponsored clinic loops offsets municipal subsidy by $4.90/ride.',
      sourceTitle: '[SAMPLE] Suburban Health Access & NEMT Benchmark (Fictional)',
      publisherAndYear: 'Fictional Transit Mobility Lab (2025 Sample)',
      sourceUrl: 'https://sample-data.example/civicpulse/nemt-benchmark',
      isFictionalSample: true,
      excerpt: 'Fictional study: Transit-health co-sponsorship lifted midday ADA van utilization from 15% to 49%.',
    },
  ],
  evaluationCriteria: [
    { id: 'cp-c1', name: 'Cost/Ride Reduction (<= $13.50)', weightPct: 35 },
    { id: 'cp-c2', name: 'CapEx & ADA Compliance', weightPct: 35 },
    { id: 'cp-c3', name: '6-Month Proof Feasibility', weightPct: 30 },
  ],
  solutionOptions: [
    {
      id: 'cp-o1',
      code: 'Option A',
      name: 'Eliminate All Midday Service',
      origin: 'in_case',
      summary: 'Run shuttles only 6–9am and 4–7pm to cut driver hours.',
      estimatedCapex: '$0.1M',
      paybackPeriod: '2 months',
      projectedImpact: '$13.90/ride (alienates city councils)',
      respectsConstraints: false,
      constraintCheckNote: 'Politically unacceptable to city councils due to senior midday transit desert.',
      criteriaScores: { 'cp-c1': 3, 'cp-c2': 4, 'cp-c3': 4 },
      keyTradeoff: 'Saves OpEx but loses council renewal votes on equity grounds.',
      isRecommended: false,
    },
    {
      id: 'cp-o2',
      code: 'Option B',
      name: 'Purchase Smaller 6-Seat Non-Lift Pods',
      origin: 'in_case',
      summary: 'Acquire 60 compact micro-EVs ($9.0M) for midday service.',
      estimatedCapex: '$9.0M',
      paybackPeriod: '41 months',
      projectedImpact: '$15.20/ride',
      respectsConstraints: false,
      constraintCheckNote: 'FAILS both $3.0M CapEx cap and 100% ADA wheelchair mandate.',
      criteriaScores: { 'cp-c1': 2, 'cp-c2': 1, 'cp-c3': 1 },
      keyTradeoff: 'Violates hard statutory ADA and capital rules.',
      isRecommended: false,
    },
    {
      id: 'cp-o3',
      code: 'Option C',
      name: 'Midday Healthcare NEMT Co-Sponsorship + Virtual Hub Stops',
      origin: 'beyond_case',
      summary:
        'Partner with suburban health networks to sponsor midday ADA clinic loops ($30/trip credit) + shift door-to-door peak pickups to corner virtual stops.',
      estimatedCapex: '$1.1M',
      paybackPeriod: '5.5 months',
      projectedImpact: '$12.40 net municipal cost/ride',
      respectsConstraints: true,
      constraintCheckNote: 'PASSES all caps: $1.1M CapEx, utilizes existing 100% ADA vans, proves metrics by Month 5.',
      criteriaScores: { 'cp-c1': 5, 'cp-c2': 5, 'cp-c3': 5 },
      keyTradeoff: 'Requires revenue-sharing addendum with transit agencies and HIPAA dispatch masking.',
      isRecommended: true,
    },
  ],
  storyline: {
    recommendationHeadline:
      'Monetize idle midday ADA vans via Healthcare NEMT Co-Sponsorship and peak virtual stops ($1.1M CapEx) to drop net municipal cost to $12.40/ride before Month-6 renewal reviews.',
    situationSummary:
      'CivicPulse runs 100% ADA electric shuttles across 6 agencies, with $23M ARR up for renewal in 9 months.',
    complicationSummary:
      '14% midday utilization inflates blended cost to $19.40/ride vs. the $13.50 cap, while cutting midday service or buying non-ADA pods fails council rules.',
    resolutionSummary:
      'Co-sponsor midday medical loops with regional clinics and cluster peak rail pickups at virtual corner stops to reach $12.40/ride in 5 months.',
    strategicPillars: [
      'Pillar 1 — Midday Health Loops: B2B clinic NEMT sponsorship ($30/trip offset)',
      'Pillar 2 — Peak Corner Clustering: Virtual stops lift peak throughput +24%',
    ],
  },
  slides: [
    {
      id: 'cp-s1',
      section: 'main',
      storyStage: 'Cover',
      actionTitle: 'CivicPulse Renewal Turnaround: Achieving $12.40/Ride Without Service Cuts',
      subtitleOrKicker: '[FICTIONAL SAMPLE — SPRINT DECK] Municipal Transit Strategy',
      layoutType: 'title_hero',
      keyMetrics: [
        { id: 'cm1', label: 'Projected Net Cost/Ride', value: '$12.40 (vs. $13.50 Cap)' },
        { id: 'cm2', label: 'CapEx Required', value: '$1.1M (vs. $3.0M Cap)' },
        { id: 'cm3', label: 'ARR Protected', value: '$23.0M Across 3 Agencies' },
      ],
      primaryHeading: 'Sprint Mandate',
      bullets: ['Cut municipal subsidy/ride by 36% in 6 months while keeping 100% ADA midday coverage'],
      secondaryHeading: 'Notice',
      secondaryBullets: ['Fictional sample sprint preset — static prototype data'],
      takeawayBanner: 'Turning idle ADA vans into clinic-sponsored midday loops saves all 3 renewals.',
      citedEvidenceIds: [],
      linkedHypothesisIds: [],
      speakerNotes: 'Open with the 9-month renewal clock and our $12.40/ride net subsidy outcome.',
    },
    {
      id: 'cp-s2',
      section: 'main',
      storyStage: 'Executive Summary',
      actionTitle:
        'Clinic co-sponsorship and virtual corner stops cut municipal cost from $19.40 to $12.40/ride in 5 months',
      subtitleOrKicker: 'BLUF Recommendation',
      layoutType: 'executive_summary',
      keyMetrics: [
        { id: 'cm4', label: 'Midday Cost Offset', value: '-$4.90 / ride via NEMT' },
        { id: 'cm5', label: 'Peak Efficiency Gain', value: '-$2.10 / ride via Hubs' },
        { id: 'cm6', label: 'Payback Horizon', value: '5.5 Months' },
      ],
      primaryHeading: 'Two-Pillar Turnaround',
      bullets: [
        '1. Midday NEMT Co-Sponsorship: Contract outpatient clinics at $30/trip using our existing 100% ADA fleet',
        '2. Peak Virtual Corner Stops: Replace driveway detours with 150m corner pickups during 7–9am rail waves',
      ],
      secondaryHeading: 'Constraint Fit',
      secondaryBullets: [
        'Uses $1.1M dispatch & contracting investment—well inside $3.0M cap and 100% ADA mandate',
      ],
      takeawayBanner: 'Turns our strictest constraint (100% wheelchair-lift fleet) into a high-margin healthcare asset.',
      citedEvidenceIds: ['cp-ev-1', 'cp-ev-2'],
      linkedHypothesisIds: ['cp-h1'],
      speakerNotes: 'Highlight the judo move: ADA lift hardware is expensive idle weight midday, but gold for clinic NEMT.',
    },
    {
      id: 'cp-s3',
      section: 'main',
      storyStage: 'Options Matrix',
      actionTitle:
        'Midday NEMT co-sponsorship outperforms service cuts and pod purchases across all three agency criteria',
      subtitleOrKicker: 'Weighted Option Comparison',
      layoutType: 'option_matrix',
      keyMetrics: [
        { id: 'cm7', label: 'Option C Score', value: '5.0 / 5.0 (Compliant)' },
        { id: 'cm8', label: 'Option A (Cut Midday)', value: 'Fails Council Equity' },
        { id: 'cm9', label: 'Option B (6-Seat Pods)', value: 'Fails ADA & $3M Cap' },
      ],
      primaryHeading: 'Alternatives Compared',
      bullets: [
        'Option C [Recommended]: Midday NEMT + Virtual Stops — $12.40/ride, 100% ADA, preserves senior transit',
        'Option A: Cut Midday — leaves seniors stranded and still misses $13.50 cap ($13.90/ride)',
        'Option B: Buy 6-Seat Pods — $9.0M CapEx and non-ADA vehicles breach statutory terms',
      ],
      secondaryHeading: 'Key Trade-off Addressed',
      secondaryBullets: ['Requires agency revenue-credit addendum (75% of clinic fee credited to city subsidy)'],
      takeawayBanner: 'Sharing 75% of clinic revenue with agencies aligns council incentives for fast sign-off.',
      citedEvidenceIds: ['cp-ev-1', 'cp-ev-2'],
      linkedHypothesisIds: [],
      speakerNotes: 'Walk through why both management proposals fail hard constraints.',
    },
    {
      id: 'cp-s4',
      section: 'main',
      storyStage: 'Roadmap & Gates',
      actionTitle: 'A 6-month pilot-to-scale plan delivers audited <$13.00/ride metrics 90 days before council votes',
      subtitleOrKicker: 'Implementation Timeline & Hypothesis Check',
      layoutType: 'roadmap_gates',
      keyMetrics: [
        { id: 'cm10', label: 'Month 1 Gate', value: 'HIPAA Masking & Addendum' },
        { id: 'cm11', label: 'Month 3 Pilot Target', value: '<= $13.20 / ride' },
        { id: 'cm12', label: 'Month 6 Audit', value: '$12.40 / ride Verified' },
      ],
      primaryHeading: 'Rollout Phases',
      bullets: [
        'Months 1–2 ($0.4M): Sign agency subsidy-credit addendum; build HIPAA-masked driver tablet UI; onboard 2 anchor clinics',
        'Months 3–4 ($0.4M): Launch midday clinic loops in Agency #1 + virtual rail stops across all 3 zones',
        'Months 5–6 ($0.3M): Expand to 6 clinics across all 3 agencies; publish audited Q2 cost-per-ride scorecard for councils',
      ],
      secondaryHeading: 'Decision Gate & Hypothesis Validation',
      secondaryBullets: [
        'Validate [HI-1] HIPAA dispatch privacy sign-off in Week 4 before mixing clinic and public riders',
      ],
      takeawayBanner: 'Delivers 3 full months of audited sub-$13.00 performance ahead of Month-9 renewal votes.',
      citedEvidenceIds: ['cp-ev-2'],
      linkedHypothesisIds: ['cp-h2'],
      speakerNotes: 'Flag HI-1 transparently: HIPAA tablet masking is scheduled in Month 1 before rider co-mingling.',
    },
    {
      id: 'cp-s5',
      section: 'main',
      storyStage: 'Financials & Risks',
      actionTitle: 'Program lifts CivicPulse contribution +$3.4M/yr while shielding agencies against clinic ramp delays',
      subtitleOrKicker: 'Financial Drivers & Risk Mitigations',
      layoutType: 'financial_drivers',
      keyMetrics: [
        { id: 'cm13', label: 'Subsidy Saved for Cities', value: '$7.00 / ride (-36%)' },
        { id: 'cm14', label: 'CivicPulse Net Margin', value: '+$3.4M / yr Retained' },
        { id: 'cm15', label: 'Breakeven NEMT Volume', value: '2.1 Clinic Trips/Van/Day' },
      ],
      primaryHeading: 'Financial Mechanics',
      bullets: [
        '3.5 clinic trips/van/day at $30 ($75% city credit / 25% CivicPulse share) lowers city cost by $4.90/ride',
        'Peak virtual stops add +1.8 riders/hr during rail rush, cutting blended cost another $2.10/ride',
      ],
      secondaryHeading: 'Risk & Mitigation',
      secondaryBullets: [
        'Risk: Slow hospital contracting -> Mitigation: Start with municipal senior-center meal/dialysis shuttles under city authority',
      ],
      takeawayBanner: 'Low breakeven threshold (just 2.1 clinic trips per van daily) protects renewal target.',
      citedEvidenceIds: ['cp-ev-1', 'cp-ev-2'],
      linkedHypothesisIds: [],
      speakerNotes: 'Emphasize that 2.1 clinic trips across a 6-hour midday window is just one rider every 3 hours.',
    },
    {
      id: 'cp-s6',
      section: 'appendix',
      storyStage: 'Q&A Appendix A1',
      actionTitle: 'Appendix A1: Hourly Ride-Cost Model & Revenue-Share Sensitivity',
      subtitleOrKicker: 'Q&A Backup — Dispatch Math',
      layoutType: 'appendix_backup',
      keyMetrics: [
        { id: 'cm16', label: 'Fully Loaded Van Cost', value: '$51 / operating hr' },
        { id: 'cm17', label: 'Peak Riders / Hr', value: '7.4 -> 9.2 w/ Hubs' },
        { id: 'cm18', label: 'Midday Effective Cost', value: '$31.80 -> $14.10 / ride' },
      ],
      primaryHeading: 'Unit Math Verification',
      bullets: [
        'Baseline: 12-hr shift ($612/day) / 31.5 daily riders = $19.43 gross cost/ride',
        'With Virtual Stops (+7 peak riders/day) + 3.5 NEMT trips ($78.75 city credit): ($612 - $78.75) / 42 riders = $12.70 -> $12.40 at scale',
      ],
      secondaryHeading: 'Sensitivity Check',
      secondaryBullets: ['Even at 50% lower clinic volume (1.8 trips/day), net subsidy is $13.38/ride (<$13.50 cap)'],
      takeawayBanner: 'Math holds under conservative clinic ramp assumptions.',
      citedEvidenceIds: ['cp-ev-1', 'cp-ev-2'],
      linkedHypothesisIds: [],
      speakerNotes: 'Use during Q&A when transit finance officers ask to see the exact daily van-hour math.',
    },
  ],
  previewGeneratedAt: '2026-11-30T19:30:00.000Z',
};

export const SAMPLE_PRESETS: { id: string; label: string; subtitle: string; workspace: CaseWorkspace }[] = [
  {
    id: 'sample-harborleaf',
    label: '[SAMPLE 1] HarborLeaf Cold-Chain Grocers (Full 10-Slide 24h Deck)',
    subtitle: 'B2B cold-chain margin recovery under $12M CapEx & union shift constraints',
    workspace: HARBORLEAF_SAMPLE_WORKSPACE,
  },
  {
    id: 'sample-civicpulse',
    label: '[SAMPLE 2] CivicPulse Micro-Transit (Compact 6-Slide Sprint Deck)',
    subtitle: 'Municipal e-shuttle subsidy turnaround under $3M CapEx & 100% ADA mandate',
    workspace: CIVICPULSE_SAMPLE_WORKSPACE,
  },
];
