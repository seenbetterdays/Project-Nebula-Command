
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { NetworkGraph } from './components/NetworkGraph';
import { InsightsPanel } from './components/InsightsPanel';
import { INITIAL_NODES, INITIAL_LINKS, DISRUPTION_SCENARIOS, PHASES } from './constants';
import { Node, Link, DisruptionScenario, Insight, Status, Phase } from './types';
import { generateInsights } from './services/geminiService';

const App: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>(INITIAL_NODES);
  const [links, setLinks] = useState<Link[]>(INITIAL_LINKS);
  const [activeDisruption, setActiveDisruption] = useState<DisruptionScenario | null>(null);
  const [currentPhase, setCurrentPhase] = useState<Phase>(PHASES[0]);
  const [insights, setInsights] = useState<Insight | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const updateNetworkForPhase = useCallback((phase: Phase) => {
    const phaseNodes = INITIAL_NODES.filter(n => phase.nodes.includes(n.id));
    const phaseLinks = INITIAL_LINKS.filter(l => phase.nodes.includes(l.source as string) && phase.nodes.includes(l.target as string));
    setNodes(phaseNodes);
    setLinks(phaseLinks);
  }, []);

  useEffect(() => {
    updateNetworkForPhase(currentPhase);
  }, [currentPhase, updateNetworkForPhase]);

  const handleReset = () => {
    updateNetworkForPhase(currentPhase);
    setActiveDisruption(null);
    setInsights(null);
    setError(null);
    setIsLoading(false);
  };
  
  const handleSimulateDisruption = async (scenario: DisruptionScenario) => {
    handleReset();
    setActiveDisruption(scenario);
    setIsLoading(true);

    const newNodes = nodes.map(node => 
      scenario.affectedNodes.includes(node.id) ? { ...node, status: scenario.status } : node
    );
    const newLinks = links.map(link => 
      scenario.affectedLinks.includes(link.id) ? { ...link, status: scenario.status } : link
    );

    setNodes(newNodes);
    setLinks(newLinks);

    try {
      const networkState = { nodes: newNodes, links: newLinks };
      const generatedInsights = await generateInsights(scenario, currentPhase, networkState);
      setInsights(generatedInsights);
    } catch (e) {
      console.error(e);
      setError('Failed to generate AI insights. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhaseChange = (phaseId: string) => {
    const newPhase = PHASES.find(p => p.id === phaseId) || PHASES[0];
    setCurrentPhase(newPhase);
    handleReset();
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col p-4 space-y-4">
      <Header />
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 bg-gray-800/50 p-4 rounded-lg border border-gray-700 backdrop-blur-sm">
          <ControlPanel
            scenarios={DISRUPTION_SCENARIOS}
            onSimulate={handleSimulateDisruption}
            onReset={handleReset}
            activeDisruptionId={activeDisruption?.id}
            phases={PHASES}
            currentPhaseId={currentPhase.id}
            onPhaseChange={handlePhaseChange}
          />
        </div>
        <div className="lg:col-span-2 bg-gray-800/50 p-4 rounded-lg border border-gray-700 flex items-center justify-center backdrop-blur-sm min-h-[500px] lg:min-h-0">
          <NetworkGraph nodes={nodes} links={links} />
        </div>
        <div className="lg:col-span-1 bg-gray-800/50 p-4 rounded-lg border border-gray-700 backdrop-blur-sm">
          <InsightsPanel 
            insights={insights} 
            isLoading={isLoading} 
            error={error}
            activeDisruption={activeDisruption}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
