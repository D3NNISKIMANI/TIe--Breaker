export type ImpactWeight = 'High' | 'Medium' | 'Low';

export interface ProConItem {
  id: string;
  point: string;
  weight: ImpactWeight;
  reasoning: string;
}

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface OptionAnalysis {
  id: string;
  title: string;
  description: string;
  pros: ProConItem[];
  cons: ProConItem[];
  swot: SwotData;
}

export interface CriterionScore {
  rating: number; // 1 to 10 scale
  detail: string;
}

export interface OptionScore {
  optionId: string;
  rating: number; // 1 to 10 scale
  detail: string;
}

export interface ComparisonCriterion {
  id: string;
  category: string;
  weight: number; // 1 to 5 scale (importance)
  scores: Record<string, CriterionScore>; // key is option id
}

export interface DecisionVerdict {
  winningOptionId: string;
  winningOptionTitle: string;
  confidenceScore: number; // 0 to 100
  headline: string;
  detailedRationale: string;
  keyTradeOffs: string[];
  pivotConditions: string[]; // e.g. "Choose Option B if salary is 20%+ higher"
  nextSteps: string[];
}

export interface DecisionAnalysis {
  id: string;
  title: string;
  context: string;
  category: string;
  options: OptionAnalysis[];
  comparisonCriteria: ComparisonCriterion[];
  verdict: DecisionVerdict;
  createdAt: string;
}

export type AnalysisViewMode = 'overview' | 'proscons' | 'table' | 'swot' | 'matrix' | 'verdict';

export interface PresetDilemma {
  id: string;
  title: string;
  category: string;
  options: string[];
  context: string;
  icon: string;
}
