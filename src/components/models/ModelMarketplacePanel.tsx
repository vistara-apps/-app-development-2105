import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { RiskModel } from '../../types';
import { Brain, Star, DollarSign, CheckCircle, Plus, TrendingUp } from 'lucide-react';

const mockModels: RiskModel[] = [
  {
    modelId: '1',
    name: 'Financial Risk Predictor',
    description: 'Advanced machine learning model that predicts financial risk based on market conditions, company metrics, and industry trends. Trained on 10+ years of financial data.',
    industry: 'Finance',
    version: '2.1.0',
    performanceMetrics: { accuracy: 94.2, precision: 91.8, recall: 96.1 },
    isSubscribed: true,
    price: 299
  },
  {
    modelId: '2',
    name: 'Operational Risk Monitor',
    description: 'Monitors operational risks across supply chain and internal processes. Identifies bottlenecks, quality issues, and potential disruptions.',
    industry: 'Manufacturing',
    version: '1.8.3',
    performanceMetrics: { accuracy: 89.7, precision: 87.2, recall: 92.4 },
    isSubscribed: true,
    price: 199
  },
  {
    modelId: '3',
    name: 'Regulatory Compliance Tracker',
    description: 'Tracks regulatory changes and assesses compliance risk. Covers financial services regulations, data privacy laws, and industry-specific requirements.',
    industry: 'Legal & Compliance',
    version: '3.0.1',
    performanceMetrics: { accuracy: 96.8, precision: 94.5, recall: 98.2 },
    isSubscribed: false,
    price: 399
  },
  {
    modelId: '4',
    name: 'Cybersecurity Threat Assessment',
    description: 'Real-time cybersecurity risk assessment based on network activity, threat intelligence, and vulnerability scans.',
    industry: 'Technology',
    version: '2.5.0',
    performanceMetrics: { accuracy: 92.1, precision: 89.6, recall: 94.8 },
    isSubscribed: false,
    price: 499
  },
  {
    modelId: '5',
    name: 'Credit Default Predictor',
    description: 'Predicts likelihood of credit defaults using alternative data sources and advanced statistical models.',
    industry: 'Banking',
    version: '1.9.2',
    performanceMetrics: { accuracy: 91.3, precision: 88.7, recall: 93.9 },
    isSubscribed: false,
    price: 349
  },
  {
    modelId: '6',
    name: 'ESG Risk Evaluator',
    description: 'Evaluates Environmental, Social, and Governance risks. Incorporates sustainability metrics and stakeholder sentiment.',
    industry: 'Sustainability',
    version: '1.4.0',
    performanceMetrics: { accuracy: 87.9, precision: 85.3, recall: 90.5 },
    isSubscribed: false,
    price: 249
  }
];

export const ModelMarketplacePanel: React.FC = () => {
  const [models, setModels] = useState<RiskModel[]>(mockModels);
  const [selectedModel, setSelectedModel] = useState<RiskModel | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const industries = ['all', ...new Set(models.map(m => m.industry))];

  const filteredModels = filter === 'all' 
    ? models 
    : models.filter(m => m.industry === filter);

  const subscribeToModel = (modelId: string) => {
    setModels(models.map(model =>
      model.modelId === modelId
        ? { ...model, isSubscribed: true }
        : model
    ));
    setIsModalOpen(false);
  };

  const viewModelDetails = (model: RiskModel) => {
    setSelectedModel(model);
    setIsModalOpen(true);
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 95) return 'text-green-600';
    if (score >= 90) return 'text-blue-600';
    if (score >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Model Marketplace</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Discover and subscribe to industry-specific risk models
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          >
            {industries.map(industry => (
              <option key={industry} value={industry}>
                {industry === 'all' ? 'All Industries' : industry}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Models</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{models.length}</p>
              </div>
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Subscribed</p>
                <p className="text-2xl font-bold text-green-600">
                  {models.filter(m => m.isSubscribed).length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Industries</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {industries.length - 1}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Accuracy</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {(models.reduce((acc, m) => acc + m.performanceMetrics.accuracy, 0) / models.length).toFixed(1)}%
                </p>
              </div>
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <Card key={model.modelId} variant="elevated" className="relative">
            {model.isSubscribed && (
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Subscribed
                </div>
              </div>
            )}
            
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{model.name}</CardTitle>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded-full text-xs font-medium">
                      {model.industry}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      v{model.version}
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {model.description}
              </p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Accuracy:</span>
                  <span className={`font-medium ${getPerformanceColor(model.performanceMetrics.accuracy)}`}>
                    {model.performanceMetrics.accuracy}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Precision:</span>
                  <span className={`font-medium ${getPerformanceColor(model.performanceMetrics.precision)}`}>
                    {model.performanceMetrics.precision}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Recall:</span>
                  <span className={`font-medium ${getPerformanceColor(model.performanceMetrics.recall)}`}>
                    {model.performanceMetrics.recall}%
                  </span>
                </div>
              </div>

              {model.price && (
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      ${model.price}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">/month</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => viewModelDetails(model)}
                  className="flex-1"
                >
                  View Details
                </Button>
                {!model.isSubscribed && (
                  <Button
                    size="sm"
                    onClick={() => subscribeToModel(model.modelId)}
                    className="flex-1"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Subscribe
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Model Details Modal */}
      {selectedModel && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedModel.name}
          footer={
            !selectedModel.isSubscribed ? (
              <>
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => subscribeToModel(selectedModel.modelId)}>
                  Subscribe for ${selectedModel.price}/month
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
            )
          }
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                {selectedModel.industry}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Version {selectedModel.version}
              </span>
              {selectedModel.isSubscribed && (
                <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Subscribed
                </div>
              )}
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Description</h4>
              <p className="text-gray-700 dark:text-gray-300">{selectedModel.description}</p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">Performance Metrics</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedModel.performanceMetrics.accuracy}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Accuracy</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">
                    {selectedModel.performanceMetrics.precision}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Precision</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">
                    {selectedModel.performanceMetrics.recall}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recall</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Key Features</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li>Real-time risk assessment and monitoring</li>
                <li>Industry-specific risk factors and benchmarks</li>
                <li>Explainable AI insights and recommendations</li>
                <li>Integration with existing data sources</li>
                <li>Customizable alerting and reporting</li>
              </ul>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};