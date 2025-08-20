
import React from 'react';
import { DisruptionScenario, Phase } from '../types';
import { Icon } from './Icon';

interface ControlPanelProps {
  scenarios: DisruptionScenario[];
  onSimulate: (scenario: DisruptionScenario) => void;
  onReset: () => void;
  activeDisruptionId?: string;
  phases: Phase[];
  currentPhaseId: string;
  onPhaseChange: (phaseId: string) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  scenarios,
  onSimulate,
  onReset,
  activeDisruptionId,
  phases,
  currentPhaseId,
  onPhaseChange,
}) => {
  return (
    <div className="flex flex-col h-full space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-cyan-400 mb-3 border-b-2 border-cyan-400/30 pb-2 flex items-center">
          <Icon name="timeline" className="w-5 h-5 mr-2" />
          Mission Phase
        </h2>
        <div className="space-y-2">
          {phases.map((phase) => (
            <button
              key={phase.id}
              onClick={() => onPhaseChange(phase.id)}
              className={`w-full text-left p-3 rounded-md transition-all duration-200 ${
                currentPhaseId === phase.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500'
                  : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'
              }`}
            >
              <p className="font-bold">{phase.name}</p>
              <p className="text-xs text-gray-400">{phase.year}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-orange-400 mb-3 border-b-2 border-orange-400/30 pb-2 flex items-center">
          <Icon name="warning" className="w-5 h-5 mr-2" />
          Disruption Simulation
        </h2>
        <div className="space-y-2">
          {scenarios.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => onSimulate(scenario)}
              disabled={activeDisruptionId === scenario.id}
              className={`w-full p-3 rounded-md transition-all duration-200 text-left ${
                activeDisruptionId === scenario.id
                  ? 'bg-orange-500/20 text-orange-300 border border-orange-500 cursor-not-allowed'
                  : 'bg-gray-700/50 hover:bg-gray-700'
              }`}
            >
              <p className="font-semibold">{scenario.name}</p>
              <p className="text-sm text-gray-400">{scenario.description}</p>
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-auto pt-4">
        <button
          onClick={onReset}
          className="w-full bg-red-600/80 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Icon name="reset" className="w-5 h-5" />
          <span>Reset Simulation</span>
        </button>
      </div>
    </div>
  );
};
