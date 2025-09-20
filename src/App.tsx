import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { DataSourcesPanel } from './components/data-sources/DataSourcesPanel';
import { RiskAnalyticsPanel } from './components/analytics/RiskAnalyticsPanel';
import { ModelMarketplacePanel } from './components/models/ModelMarketplacePanel';
import { PlaybooksPanel } from './components/playbooks/PlaybooksPanel';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'data-sources':
        return <DataSourcesPanel />;
      case 'analytics':
        return <RiskAnalyticsPanel />;
      case 'models':
        return <ModelMarketplacePanel />;
      case 'playbooks':
        return <PlaybooksPanel />;
      case 'reports':
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Reports functionality coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Settings functionality coming soon...</p>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;