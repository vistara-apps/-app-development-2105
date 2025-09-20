export interface User {
  userId: string;
  name: string;
  email: string;
  role: string;
  subscriptionTier: string;
  permissions: string[];
}

export interface Organization {
  orgId: string;
  name: string;
  industry: string;
  planDetails: string;
}

export interface DataSource {
  sourceId: string;
  name: string;
  type: string;
  connectionDetails: Record<string, any>;
  credentialsHash: string;
  isConnected: boolean;
  lastSync?: Date;
}

export interface RiskModel {
  modelId: string;
  name: string;
  description: string;
  industry: string;
  version: string;
  performanceMetrics: {
    accuracy: number;
    precision: number;
    recall: number;
  };
  isSubscribed: boolean;
  price?: number;
}

export interface Analysis {
  analysisId: string;
  userId: string;
  orgId: string;
  modelId: string;
  predictionResults: {
    riskScore: number;
    category: string;
    confidence: number;
    factors: Array<{
      name: string;
      impact: number;
      trend: 'up' | 'down' | 'stable';
    }>;
  };
  explanation: string;
  timestamp: Date;
}

export interface DecisionPlaybook {
  playbookId: string;
  modelId: string;
  name: string;
  description: string;
  steps: Array<{
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }>;
  industry: string;
}