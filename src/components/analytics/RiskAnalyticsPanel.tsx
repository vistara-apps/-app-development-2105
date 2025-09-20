import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Analysis, RiskModel } from '../../types';
import { TrendingUp, Brain, AlertTriangle, CheckCircle, Play, Eye } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

const mockModels: RiskModel[] = [
  {
    modelId: '1',
    name: 'Financial Risk Predictor',
    description: 'Predicts financial risk based on market conditions and company metrics',
    industry: 'Finance',
    version: '2.1.0',
    performanceMetrics: { accuracy: 94.2, precision: 91.8, recall: 96.1 },
    isSubscribed: true
  },
  {
    modelId: '2',
    name: 'Operational Risk Monitor',
    description: 'Monitors operational risks across supply chain and internal processes',
    industry: 'Manufacturing',
    version: '1.8.3',
    performanceMetrics: { accuracy: 89.7, precision: 87.2, recall: 92.4 },
    isSubscribed: true
  }
];

const mockAnalyses: Analysis[] = [
  {
    analysisId: '1',
    userId: 'user1',
    orgId: 'org1',
    modelId: '1',
    predictionResults: {
      riskScore: 72.5,
      category: 'Medium-High Risk',
      confidence: 89.2,
      factors: [
        { name: 'Market Volatility', impact: 0.31, trend: 'up' },
        { name: 'Liquidity Ratio', impact: -0.18, trend: 'down' },
        { name: 'Debt-to-Equity', impact: 0.24, trend: 'stable' },
        { name: 'Revenue Growth', impact: -0.12, trend: 'down' }
      ]
    },
    explanation: 'The elevated risk score is primarily driven by increased market volatility and higher debt-to-equity ratios. Recent market conditions have created uncertainty in your sector.',
    timestamp: new Date('2024-01-15T14:30:00Z')
  }
];

export const RiskAnalyticsPanel: React.FC = () => {
  const [analyses, setAnalyses] = useState<Analysis[]>(mockAnalyses);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [isRunningAnalysis, setIsRunningAnalysis] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] = useState<Analysis | null>(null);

  const runAnalysis = async () => {
    if (!selectedModel) return;
    
    setIsRunningAnalysis(true);
    
    // Simulate analysis running
    setTimeout(() => {
      const newAnalysis: Analysis = {
        analysisId: Date.now().toString(),
        userId: 'user1',
        orgId: 'org1',
        modelId: selectedModel,
        predictionResults: {
          riskScore: Math.round((Math.random() * 40 + 40) * 10) / 10,
          category: Math.random() > 0.5 ? 'Medium Risk' : 'Medium-High Risk',
          confidence: Math.round((Math.random() * 20 + 80) * 10) / 10,
          factors: [
            { name: 'Market Conditions', impact: Math.random() * 0.4 - 0.2, trend: Math.random() > 0.5 ? 'up' : 'down' },
            { name: 'Financial Health', impact: Math.random() * 0.4 - 0.2, trend: Math.random() > 0.5 ? 'up' : 'stable' },
            { name: 'Operational Efficiency', impact: Math.random() * 0.4 - 0.2, trend: Math.random() > 0.5 ? 'stable' : 'down' },
            { name: 'Regulatory Environment', impact: Math.random() * 0.3 - 0.15, trend: 'stable' }
          ]
        },
        explanation: 'Analysis completed successfully. The risk assessment considers multiple factors including current market conditions, your organization\'s financial metrics, and industry trends.',
        timestamp: new Date()
      };
      
      setAnalyses([newAnalysis, ...analyses]);
      setIsRunningAnalysis(false);
    }, 3000);
  };

  const viewAnalysisDetails = (analysis: Analysis) => {
    setSelectedAnalysis(analysis);
    setIsModalOpen(true);
  };

  const riskScoreData = [
    {
      name: 'Risk Score',
      value: analyses[0]?.predictionResults.riskScore || 0,
      fill: analyses[0]?.predictionResults.riskScore > 70 ? '#ef4444' : analyses[0]?.predictionResults.riskScore > 50 ? '#f97316' : '#22c55e'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Risk Analytics</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Run predictive risk analyses using AI-powered models
          </p>
        </div>
      </div>

      {/* Quick Analysis */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Run New Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Risk Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
              >
                <option value="">Choose a model...</option>
                {mockModels.filter(m => m.isSubscribed).map(model => (
                  <option key={model.modelId} value={model.modelId}>
                    {model.name} (v{model.version})
                  </option>
                ))}
              </select>
            </div>
            <Button
              onClick={runAnalysis}
              disabled={!selectedModel || isRunningAnalysis}
              className="w-full sm:w-auto"
            >
              {isRunningAnalysis ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run Analysis
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Latest Analysis Results */}
      {analyses.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Latest Risk Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={200}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={riskScoreData}>
                    <RadialBar dataKey="value" cornerRadius={10} fill={riskScoreData[0].fill} />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold fill-current">
                      {riskScoreData[0].value}
                    </text>
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center mt-4">
                <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  {analyses[0].predictionResults.category}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Confidence: {analyses[0].predictionResults.confidence}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Risk Factor Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyses[0].predictionResults.factors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {factor.name}
                        </span>
                        <div className="flex items-center gap-1">
                          {factor.trend === 'up' && <TrendingUp className="w-3 h-3 text-red-500" />}
                          {factor.trend === 'down' && <TrendingUp className="w-3 h-3 text-green-500 rotate-180" />}
                          {factor.trend === 'stable' && <div className="w-3 h-0.5 bg-gray-400"></div>}
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {Math.abs(factor.impact * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                        <div
                          className={`h-2 rounded-full ${
                            factor.impact > 0 ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.abs(factor.impact) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Analysis History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Analyses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analyses.map((analysis) => {
              const model = mockModels.find(m => m.modelId === analysis.modelId);
              return (
                <div key={analysis.analysisId} className="flex items-center justify-between p-4 border rounded-lg dark:border-gray-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                        {model?.name || 'Unknown Model'}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        analysis.predictionResults.riskScore > 70
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : analysis.predictionResults.riskScore > 50
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      }`}>
                        Risk Score: {analysis.predictionResults.riskScore}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {analysis.timestamp.toLocaleString()}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => viewAnalysisDetails(analysis)}>
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Details Modal */}
      {selectedAnalysis && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Analysis Details"
        >
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                <span className="text-2xl font-bold text-blue-600">
                  {selectedAnalysis.predictionResults.riskScore}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {selectedAnalysis.predictionResults.category}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Confidence: {selectedAnalysis.predictionResults.confidence}%
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">AI Explanation</h4>
              <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                {selectedAnalysis.explanation}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">Risk Factors</h4>
              <div className="space-y-3">
                {selectedAnalysis.predictionResults.factors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="font-medium">{factor.name}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${factor.impact > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {factor.impact > 0 ? '+' : ''}{(factor.impact * 100).toFixed(1)}%
                      </span>
                      {factor.trend === 'up' && <TrendingUp className="w-4 h-4 text-red-500" />}
                      {factor.trend === 'down' && <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />}
                      {factor.trend === 'stable' && <div className="w-4 h-0.5 bg-gray-400"></div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};