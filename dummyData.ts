export interface RepurposingCandidate {
  disease: string;
  evidenceStrength: 'High' | 'Medium' | 'Low';
  papersCount: number;
  ongoingTrials: boolean;
  mechanismOverlap: number;
  papers: Array<{
    title: string;
    year: number;
    authors: string;
  }>;
  trials: Array<{
    id: string;
    title: string;
    phase: string;
    status: string;
  }>;
  patentNote: string;
}

export interface DrugCandidate {
  drugName: string;
  primaryIndication: string;
  mechanismOverlap: number;
  evidenceStrength: 'High' | 'Medium' | 'Low';
  papersCount: number;
  ongoingTrials: boolean;
  mechanism: string;
  papers: Array<{
    title: string;
    year: number;
    authors: string;
  }>;
  trials: Array<{
    id: string;
    title: string;
    phase: string;
    status: string;
  }>;
  patentStatus: string;
}

export interface AnalysisResult {
  query: string;
  mode: 'molecule' | 'disease';
  ipRisk: 'Green' | 'Yellow' | 'Red';
  ipSummary: string;
  repurposingCandidates?: RepurposingCandidate[];
  drugCandidates?: DrugCandidate[];
}

const metforminData: AnalysisResult = {
  query: 'Metformin',
  mode: 'molecule',
  ipRisk: 'Green',
  ipSummary: 'Metformin is off-patent with excellent freedom to operate for new indications. Multiple generic formulations available.',
  repurposingCandidates: [
    {
      disease: 'Non-Alcoholic Fatty Liver Disease (NAFLD)',
      evidenceStrength: 'High',
      papersCount: 87,
      ongoingTrials: true,
      mechanismOverlap: 92,
      papers: [
        {
          title: 'Metformin improves hepatic steatosis and insulin resistance in NAFLD patients',
          year: 2023,
          authors: 'Li et al.',
        },
        {
          title: 'AMPK activation by metformin reduces liver fat accumulation',
          year: 2022,
          authors: 'Zhang et al.',
        },
        {
          title: 'Long-term metformin use associated with reduced liver fibrosis',
          year: 2023,
          authors: 'Rodriguez et al.',
        },
      ],
      trials: [
        {
          id: 'NCT04242420',
          title: 'Metformin for Treatment of NAFLD in Prediabetic Patients',
          phase: 'Phase 3',
          status: 'Recruiting',
        },
        {
          id: 'NCT03920579',
          title: 'Metformin vs Placebo in NASH Patients',
          phase: 'Phase 2',
          status: 'Active',
        },
      ],
      patentNote: 'No patent barriers identified for NAFLD indication.',
    },
    {
      disease: "Alzheimer's Disease",
      evidenceStrength: 'Medium',
      papersCount: 52,
      ongoingTrials: true,
      mechanismOverlap: 78,
      papers: [
        {
          title: 'Metformin reduces amyloid-beta accumulation in diabetic patients',
          year: 2023,
          authors: 'Campbell et al.',
        },
        {
          title: 'AMPK activation and neuroprotection by metformin',
          year: 2022,
          authors: 'Moore et al.',
        },
      ],
      trials: [
        {
          id: 'NCT04098666',
          title: 'Metformin in Amnestic Mild Cognitive Impairment',
          phase: 'Phase 2',
          status: 'Recruiting',
        },
      ],
      patentNote: 'No significant patent issues for neurodegenerative indications.',
    },
    {
      disease: 'Polycystic Ovary Syndrome (PCOS)',
      evidenceStrength: 'High',
      papersCount: 143,
      ongoingTrials: false,
      mechanismOverlap: 95,
      papers: [
        {
          title: 'Metformin improves insulin sensitivity and ovulation in PCOS',
          year: 2023,
          authors: 'Wilson et al.',
        },
        {
          title: 'Meta-analysis of metformin efficacy in PCOS management',
          year: 2022,
          authors: 'Chen et al.',
        },
      ],
      trials: [],
      patentNote: 'Already widely used off-label; no patent concerns.',
    },
    {
      disease: 'Colorectal Cancer Prevention',
      evidenceStrength: 'Medium',
      papersCount: 64,
      ongoingTrials: true,
      mechanismOverlap: 71,
      papers: [
        {
          title: 'Metformin use associated with reduced colorectal cancer risk',
          year: 2023,
          authors: 'Thompson et al.',
        },
      ],
      trials: [
        {
          id: 'NCT03953404',
          title: 'Metformin for Prevention of Colorectal Adenomas',
          phase: 'Phase 3',
          status: 'Recruiting',
        },
      ],
      patentNote: 'No patent barriers for cancer prevention indication.',
    },
  ],
};

const aspirinData: AnalysisResult = {
  query: 'Aspirin',
  mode: 'molecule',
  ipRisk: 'Green',
  ipSummary: 'Aspirin is off-patent globally. Excellent freedom to operate for any new indication.',
  repurposingCandidates: [
    {
      disease: 'Colorectal Cancer Prevention',
      evidenceStrength: 'High',
      papersCount: 156,
      ongoingTrials: true,
      mechanismOverlap: 88,
      papers: [
        {
          title: 'Daily aspirin use reduces colorectal cancer incidence',
          year: 2023,
          authors: 'Brown et al.',
        },
        {
          title: 'COX-2 inhibition and cancer prevention mechanisms',
          year: 2022,
          authors: 'Davis et al.',
        },
      ],
      trials: [
        {
          id: 'NCT02394769',
          title: 'Aspirin for Colorectal Cancer Prevention in High-Risk Patients',
          phase: 'Phase 3',
          status: 'Active',
        },
      ],
      patentNote: 'No patent barriers; FDA guidance on prevention claims available.',
    },
    {
      disease: 'Preeclampsia Prevention',
      evidenceStrength: 'High',
      papersCount: 98,
      ongoingTrials: false,
      mechanismOverlap: 82,
      papers: [
        {
          title: 'Low-dose aspirin prevents preeclampsia in high-risk pregnancies',
          year: 2023,
          authors: 'Martinez et al.',
        },
      ],
      trials: [],
      patentNote: 'Already recommended by ACOG; no IP issues.',
    },
  ],
};

const imatinibData: AnalysisResult = {
  query: 'Imatinib',
  mode: 'molecule',
  ipRisk: 'Yellow',
  ipSummary: 'Original patents expired, but some formulation patents remain active until 2027 in select territories.',
  repurposingCandidates: [
    {
      disease: 'Pulmonary Arterial Hypertension',
      evidenceStrength: 'Medium',
      papersCount: 34,
      ongoingTrials: true,
      mechanismOverlap: 76,
      papers: [
        {
          title: 'PDGF inhibition by imatinib in PAH: Phase 2 results',
          year: 2022,
          authors: 'Anderson et al.',
        },
      ],
      trials: [
        {
          id: 'NCT03720678',
          title: 'Imatinib in Pulmonary Arterial Hypertension',
          phase: 'Phase 2',
          status: 'Recruiting',
        },
      ],
      patentNote: 'Some formulation patents may require licensing.',
    },
    {
      disease: 'Systemic Sclerosis',
      evidenceStrength: 'Medium',
      papersCount: 41,
      ongoingTrials: true,
      mechanismOverlap: 81,
      papers: [
        {
          title: 'Imatinib reduces skin fibrosis in systemic sclerosis',
          year: 2023,
          authors: 'Lee et al.',
        },
      ],
      trials: [
        {
          id: 'NCT02597933',
          title: 'Imatinib for Skin Fibrosis in Scleroderma',
          phase: 'Phase 2',
          status: 'Active',
        },
      ],
      patentNote: 'Freedom to operate assessment recommended.',
    },
  ],
};

const ipfData: AnalysisResult = {
  query: 'Idiopathic Pulmonary Fibrosis',
  mode: 'disease',
  ipRisk: 'Green',
  ipSummary: 'Multiple off-patent candidates with good freedom to operate.',
  drugCandidates: [
    {
      drugName: 'N-Acetylcysteine (NAC)',
      primaryIndication: 'Acetaminophen overdose',
      mechanismOverlap: 84,
      evidenceStrength: 'Medium',
      papersCount: 47,
      ongoingTrials: true,
      mechanism: 'Antioxidant; reduces oxidative stress and inflammation in lung tissue',
      papers: [
        {
          title: 'NAC reduces oxidative stress markers in IPF patients',
          year: 2023,
          authors: 'Peterson et al.',
        },
        {
          title: 'Antifibrotic effects of N-acetylcysteine in pulmonary fibrosis',
          year: 2022,
          authors: 'Kumar et al.',
        },
      ],
      trials: [
        {
          id: 'NCT04300920',
          title: 'NAC in Idiopathic Pulmonary Fibrosis',
          phase: 'Phase 2',
          status: 'Recruiting',
        },
      ],
      patentStatus: 'Off-patent; generic available',
    },
    {
      drugName: 'Losartan',
      primaryIndication: 'Hypertension',
      mechanismOverlap: 79,
      evidenceStrength: 'Medium',
      papersCount: 38,
      ongoingTrials: true,
      mechanism: 'AT1 receptor antagonist; inhibits TGF-β signaling and collagen deposition',
      papers: [
        {
          title: 'Losartan attenuates lung fibrosis through TGF-β inhibition',
          year: 2023,
          authors: 'Yamamoto et al.',
        },
      ],
      trials: [
        {
          id: 'NCT02673151',
          title: 'Losartan for Pulmonary Fibrosis',
          phase: 'Phase 2',
          status: 'Active',
        },
      ],
      patentStatus: 'Off-patent; excellent freedom to operate',
    },
    {
      drugName: 'Metformin',
      primaryIndication: 'Type 2 Diabetes',
      mechanismOverlap: 73,
      evidenceStrength: 'Low',
      papersCount: 22,
      ongoingTrials: false,
      mechanism: 'AMPK activation; anti-inflammatory and potential antifibrotic effects',
      papers: [
        {
          title: 'Metformin reduces fibroblast activation in IPF models',
          year: 2022,
          authors: 'Garcia et al.',
        },
      ],
      trials: [],
      patentStatus: 'Off-patent; widely available',
    },
  ],
};

const type2DiabetesData: AnalysisResult = {
  query: 'Type 2 Diabetes',
  mode: 'disease',
  ipRisk: 'Yellow',
  ipSummary: 'Mixed IP landscape; some candidates have active patents, others are generic.',
  drugCandidates: [
    {
      drugName: 'Bromocriptine',
      primaryIndication: "Parkinson's Disease",
      mechanismOverlap: 81,
      evidenceStrength: 'High',
      papersCount: 54,
      ongoingTrials: false,
      mechanism: 'Dopamine agonist; improves insulin sensitivity and glucose metabolism',
      papers: [
        {
          title: 'Bromocriptine improves glycemic control in T2D patients',
          year: 2023,
          authors: 'Sullivan et al.',
        },
        {
          title: 'Dopaminergic modulation of metabolic function',
          year: 2022,
          authors: 'Richards et al.',
        },
      ],
      trials: [],
      patentStatus: 'FDA-approved for T2D under brand name Cycloset; some patents active',
    },
    {
      drugName: 'Dapagliflozin',
      primaryIndication: 'Type 2 Diabetes (SGLT2 inhibitor)',
      mechanismOverlap: 95,
      evidenceStrength: 'High',
      papersCount: 189,
      ongoingTrials: true,
      mechanism: 'SGLT2 inhibitor; increases urinary glucose excretion',
      papers: [
        {
          title: 'Dapagliflozin reduces cardiovascular events in T2D',
          year: 2023,
          authors: 'McMurray et al.',
        },
      ],
      trials: [
        {
          id: 'NCT03036150',
          title: 'Dapagliflozin in Heart Failure and Diabetes',
          phase: 'Phase 3',
          status: 'Active',
        },
      ],
      patentStatus: 'Patented; expires 2025 in major markets',
    },
  ],
};

export const dummyDataMap: Record<string, AnalysisResult> = {
  metformin: metforminData,
  aspirin: aspirinData,
  imatinib: imatinibData,
  'idiopathic pulmonary fibrosis': ipfData,
  'type 2 diabetes': type2DiabetesData,
};

export function getAnalysisData(query: string): AnalysisResult | null {
  const normalizedQuery = query.toLowerCase().trim();
  return dummyDataMap[normalizedQuery] || null;
}
