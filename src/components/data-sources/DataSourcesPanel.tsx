import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { DataSource } from '../../types';
import { Database, Plus, CheckCircle, AlertCircle, Settings } from 'lucide-react';

const mockDataSources: DataSource[] = [
  {
    sourceId: '1',
    name: 'Salesforce CRM',
    type: 'CRM',
    connectionDetails: { endpoint: 'salesforce.com' },
    credentialsHash: 'hashed',
    isConnected: true,
    lastSync: new Date('2024-01-15T10:30:00Z')
  },
  {
    sourceId: '2',
    name: 'SAP ERP',
    type: 'ERP',
    connectionDetails: { endpoint: 'sap-system.company.com' },
    credentialsHash: 'hashed',
    isConnected: true,
    lastSync: new Date('2024-01-15T09:45:00Z')
  },
  {
    sourceId: '3',
    name: 'Market Data API',
    type: 'External',
    connectionDetails: { endpoint: 'api.marketdata.com' },
    credentialsHash: 'hashed',
    isConnected: false
  },
  {
    sourceId: '4',
    name: 'HR Information System',
    type: 'HRIS',
    connectionDetails: { endpoint: 'hr-system.company.com' },
    credentialsHash: 'hashed',
    isConnected: true,
    lastSync: new Date('2024-01-15T08:15:00Z')
  }
];

export const DataSourcesPanel: React.FC = () => {
  const [dataSources, setDataSources] = useState<DataSource[]>(mockDataSources);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSource, setNewSource] = useState({
    name: '',
    type: '',
    endpoint: '',
    apiKey: ''
  });

  const handleAddDataSource = () => {
    if (newSource.name && newSource.type && newSource.endpoint) {
      const source: DataSource = {
        sourceId: Date.now().toString(),
        name: newSource.name,
        type: newSource.type,
        connectionDetails: { endpoint: newSource.endpoint },
        credentialsHash: 'hashed_' + Date.now(),
        isConnected: Math.random() > 0.3, // Simulate connection success/failure
      };
      
      setDataSources([...dataSources, source]);
      setNewSource({ name: '', type: '', endpoint: '', apiKey: '' });
      setIsModalOpen(false);
    }
  };

  const toggleConnection = (sourceId: string) => {
    setDataSources(sources =>
      sources.map(source =>
        source.sourceId === sourceId
          ? { ...source, isConnected: !source.isConnected, lastSync: source.isConnected ? undefined : new Date() }
          : source
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Data Sources</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Connect and manage your business data sources for comprehensive risk analysis
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Data Source
        </Button>
      </div>

      {/* Connection Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Sources</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{dataSources.length}</p>
              </div>
              <Database className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Connected</p>
                <p className="text-2xl font-bold text-green-600">
                  {dataSources.filter(s => s.isConnected).length}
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Issues</p>
                <p className="text-2xl font-bold text-red-600">
                  {dataSources.filter(s => !s.isConnected).length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Sources List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {dataSources.map((source) => (
          <Card key={source.sourceId} variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <Database className="w-5 h-5" />
                  {source.name}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {source.isConnected ? (
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600">Connected</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-600">Disconnected</span>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Type:</span>
                  <span className="text-sm font-medium">{source.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Endpoint:</span>
                  <span className="text-sm font-mono">{source.connectionDetails.endpoint}</span>
                </div>
                {source.lastSync && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Last Sync:</span>
                    <span className="text-sm">{source.lastSync.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant={source.isConnected ? 'destructive' : 'primary'}
                    onClick={() => toggleConnection(source.sourceId)}
                  >
                    {source.isConnected ? 'Disconnect' : 'Connect'}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Settings className="w-4 h-4 mr-1" />
                    Configure
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Data Source Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Data Source"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddDataSource}>
              Add Source
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Data Source Name"
            value={newSource.name}
            onChange={(e) => setNewSource({ ...newSource, name: e.target.value })}
            placeholder="e.g., Production Database"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Source Type
            </label>
            <select
              value={newSource.type}
              onChange={(e) => setNewSource({ ...newSource, type: e.target.value })}
              className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            >
              <option value="">Select a type...</option>
              <option value="CRM">CRM System</option>
              <option value="ERP">ERP System</option>
              <option value="Database">Database</option>
              <option value="API">External API</option>
              <option value="File">File Upload</option>
              <option value="HRIS">HR Information System</option>
            </select>
          </div>
          <Input
            label="Endpoint/Connection URL"
            value={newSource.endpoint}
            onChange={(e) => setNewSource({ ...newSource, endpoint: e.target.value })}
            placeholder="e.g., https://api.example.com"
          />
          <Input
            label="API Key (if required)"
            type="password"
            value={newSource.apiKey}
            onChange={(e) => setNewSource({ ...newSource, apiKey: e.target.value })}
            placeholder="Enter API key or leave blank"
          />
        </div>
      </Modal>
    </div>
  );
};