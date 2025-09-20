import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { DecisionPlaybook } from '../../types';
import { BookOpen, Play, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';

const mockPlaybooks: DecisionPlaybook[] = [
  {
    playbookId: '1',
    modelId: '1',
    name: 'Financial Risk Mitigation',
    description: 'Comprehensive playbook for addressing elevated financial risk scores',
    steps: [
      {
        title: 'Immediate Cash Flow Assessment',
        description: 'Review current cash position and short-term liquidity needs',
        priority: 'high'
      },
      {
        title: 'Cost Reduction Analysis',
        description: 'Identify non-essential expenses that can be reduced or eliminated',
        priority: 'high'
      },
      {
        title: 'Revenue Stream Diversification',
        description: 'Explore additional revenue opportunities to reduce dependency',
        priority: 'medium'
      },
      {
        title: 'Credit Line Optimization',
        description: 'Review and optimize existing credit facilities',
        priority: 'medium'
      },
      {
        title: 'Stakeholder Communication',
        description: 'Prepare transparent communication plan for key stakeholders',
        priority: 'low'
      }
    ],
    industry: 'Finance'
  },
  {
    playbookId: '2',
    modelId: '2',
    name: 'Operational Risk Response',
    description: 'Action plan for operational disruptions and supply chain issues',
    steps: [
      {
        title: 'Supply Chain Assessment',
        description: 'Evaluate critical supplier relationships and backup options',
        priority: 'high'
      },
      {
        title: 'Resource Reallocation',
        description: 'Redistribute resources to maintain critical operations',
        priority: 'high'
      },
      {
        title: 'Process Optimization',
        description: 'Streamline operations to improve efficiency and reduce bottlenecks',
        priority: 'medium'
      },
      {
        title: 'Quality Control Enhancement',
        description: 'Implement additional quality checks to prevent defects',
        priority: 'medium'
      },
      {
        title: 'Performance Monitoring',
        description: 'Establish enhanced monitoring of key operational metrics',
        priority: 'low'
      }
    ],
    industry: 'Manufacturing'
  },
  {
    playbookId: '3',
    modelId: '3',
    name: 'Regulatory Compliance Action Plan',
    description: 'Steps to address regulatory compliance gaps and requirements',
    steps: [
      {
        title: 'Compliance Gap Analysis',
        description: 'Identify specific areas of non-compliance or risk',
        priority: 'high'
      },
      {
        title: 'Legal Review',
        description: 'Engage legal counsel to assess exposure and requirements',
        priority: 'high'
      },
      {
        title: 'Policy Updates',
        description: 'Update internal policies and procedures to meet requirements',
        priority: 'medium'
      },
      {
        title: 'Staff Training',
        description: 'Train relevant staff on compliance requirements and procedures',
        priority: 'medium'
      },
      {
        title: 'Ongoing Monitoring',
        description: 'Implement systems for continuous compliance monitoring',
        priority: 'low'
      }
    ],
    industry: 'Legal & Compliance'
  }
];

export const PlaybooksPanel: React.FC = () => {
  const [playbooks] = useState<DecisionPlaybook[]>(mockPlaybooks);
  const [selectedPlaybook, setSelectedPlaybook] = useState<DecisionPlaybook | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const viewPlaybookDetails = (playbook: DecisionPlaybook) => {
    setSelectedPlaybook(playbook);
    setIsModalOpen(true);
  };

  const toggleStepCompletion = (stepIndex: number) => {
    const stepId = `${selectedPlaybook?.playbookId}-${stepIndex}`;
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="w-4 h-4" />;
      case 'medium': return <ArrowRight className="w-4 h-4" />;
      case 'low': return <CheckCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Decision Playbooks</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Actionable decision frameworks based on risk analysis results
          </p>
        </div>
      </div>

      {/* Playbooks Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Playbooks</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{playbooks.length}</p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Industries Covered</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {new Set(playbooks.map(p => p.industry)).size}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Completed Steps</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{completedSteps.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Playbooks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {playbooks.map((playbook) => (
          <Card key={playbook.playbookId} variant="elevated">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{playbook.name}</CardTitle>
                  <span className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-2 py-1 rounded-full text-xs font-medium">
                    {playbook.industry}
                  </span>
                </div>
                <BookOpen className="w-6 h-6 text-gray-400" />
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {playbook.description}
              </p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Total Steps:</span>
                  <span className="font-medium">{playbook.steps.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">High Priority:</span>
                  <span className="font-medium text-red-600">
                    {playbook.steps.filter(s => s.priority === 'high').length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Medium Priority:</span>
                  <span className="font-medium text-yellow-600">
                    {playbook.steps.filter(s => s.priority === 'medium').length}
                  </span>
                </div>
              </div>

              <Button
                size="sm"
                onClick={() => viewPlaybookDetails(playbook)}
                className="w-full"
              >
                <Play className="w-4 h-4 mr-2" />
                View Playbook
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Playbook Details Modal */}
      {selectedPlaybook && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedPlaybook.name}
        >
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-medium">
                  {selectedPlaybook.industry}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedPlaybook.steps.length} steps
                </span>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{selectedPlaybook.description}</p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-4">Action Steps</h4>
              <div className="space-y-3">
                {selectedPlaybook.steps.map((step, index) => {
                  const stepId = `${selectedPlaybook.playbookId}-${index}`;
                  const isCompleted = completedSteps.includes(stepId);
                  
                  return (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg transition-colors ${
                        isCompleted
                          ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                          : 'bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleStepCompletion(index)}
                          className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isCompleted
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 dark:border-gray-600'
                          }`}
                        >
                          {isCompleted && <CheckCircle className="w-3 h-3 text-white" />}
                        </button>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h5 className={`font-medium ${
                              isCompleted ? 'line-through text-gray-500' : 'text-gray-900 dark:text-gray-100'
                            }`}>
                              {step.title}
                            </h5>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getPriorityColor(step.priority)}`}>
                              {getPriorityIcon(step.priority)}
                              {step.priority}
                            </span>
                          </div>
                          <p className={`text-sm ${
                            isCompleted ? 'line-through text-gray-400' : 'text-gray-600 dark:text-gray-400'
                          }`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h5 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Progress Summary</h5>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <span className="text-blue-700 dark:text-blue-300">Completed: </span>
                  <span className="font-medium">
                    {selectedPlaybook.steps.filter((_, index) => 
                      completedSteps.includes(`${selectedPlaybook.playbookId}-${index}`)
                    ).length} / {selectedPlaybook.steps.length}
                  </span>
                </div>
                <div className="flex-1 bg-blue-200 dark:bg-blue-800 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(selectedPlaybook.steps.filter((_, index) => 
                        completedSteps.includes(`${selectedPlaybook.playbookId}-${index}`)
                      ).length / selectedPlaybook.steps.length) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};