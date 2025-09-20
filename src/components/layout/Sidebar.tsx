import React from 'react';
import { 
  Home, 
  Database, 
  TrendingUp, 
  Brain, 
  ShoppingCart,
  Settings,
  Shield,
  BarChart3
} from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: Home },
  { id: 'data-sources', name: 'Data Sources', icon: Database },
  { id: 'analytics', name: 'Risk Analytics', icon: TrendingUp },
  { id: 'models', name: 'Model Marketplace', icon: Brain },
  { id: 'playbooks', name: 'Decision Playbooks', icon: ShoppingCart },
  { id: 'reports', name: 'Reports', icon: BarChart3 },
  { id: 'settings', name: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-64 bg-gray-900 dark:bg-gray-950 text-white flex flex-col h-full">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-xl font-bold">InsightGuard</h1>
            <p className="text-xs text-gray-400">Risk Intelligence Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={clsx(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">Current Plan</p>
          <p className="text-sm font-medium text-white">Enterprise Pro</p>
          <p className="text-xs text-green-400">✓ All features included</p>
        </div>
      </div>
    </div>
  );
};