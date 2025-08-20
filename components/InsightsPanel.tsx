
import React from 'react';
import { Insight, DisruptionScenario } from '../types';
import { Icon } from './Icon';

interface InsightsPanelProps {
  insights: Insight | null;
  isLoading: boolean;
  error: string | null;
  activeDisruption: DisruptionScenario | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-gray-600 rounded w-3/4"></div>
    <div className="h-4 bg-gray-600 rounded w-full"></div>
    <div className="h-4 bg-gray-600 rounded w-5/6"></div>
  </div>
);

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights, isLoading, error, activeDisruption }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-6">
          <div>
            <h3 className="text-md font-semibold text-gray-400 mb-2 flex items-center">
              <Icon name="brain" className="w-5 h-5 mr-2" />
              GNN Anomaly Detection
            </h3>
            <LoadingSkeleton />
          </div>
          <div>
            <h3 className="text-md font-semibold text-gray-400 mb-2 flex items-center">
              <Icon name="route" className="w-5 h-5 mr-2" />
              RL Rerouting Strategy
            </h3>
            <LoadingSkeleton />
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-red-400 bg-red-900/50 p-4 rounded-lg border border-red-700 flex items-center space-x-3">
          <Icon name="error" className="w-6 h-6 flex-shrink-0" />
          <div>
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      );
    }
    
    if (insights) {
      return (
        <div className="space-y-6">
          <div>
            <h3 className="text-md font-semibold text-green-400 mb-2 flex items-center">
              <Icon name="brain" className="w-5 h-5 mr-2" />
              GNN Anomaly Detection
            </h3>
            <p className="text-gray-300 text-sm">{insights.gnnReport}</p>
          </div>
          <div>
            <h3 className="text-md font-semibold text-blue-400 mb-2 flex items-center">
              <Icon name="route" className="w-5 h-5 mr-2" />
              RL Rerouting Strategy
            </h3>
            <p className="text-gray-300 text-sm">{insights.rlStrategy}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <Icon name="info" className="w-12 h-12 mb-4" />
        <p className="font-semibold">Awaiting Simulation</p>
        <p className="text-sm">Select a disruption scenario to generate AI-powered insights.</p>
      </div>
    );
  };
  
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-lg font-semibold text-gray-200 mb-3 border-b-2 border-gray-700/50 pb-2 flex items-center">
        <Icon name="lightbulb" className="w-5 h-5 mr-2 text-yellow-300" />
        AI-Powered Insights
      </h2>
      <div className="flex-grow pt-2">
        {renderContent()}
      </div>
    </div>
  );
};
