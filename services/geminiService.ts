
import { GoogleGenAI, Type } from "@google/genai";
import { Node, Link, DisruptionScenario, Insight, Phase } from '../types';

if (!process.env.API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    gnnReport: {
      type: Type.STRING,
      description: "A detailed GNN anomaly detection report in 2-3 sentences. Identify cascading failures and highlight critical nodes/links. Use technical but clear language."
    },
    rlStrategy: {
      type: Type.STRING,
      description: "An optimal rerouting strategy from a Reinforcement Learning agent in 2-3 sentences. Suggest specific, actionable changes to the supply chain network. Be concise and direct."
    }
  },
  required: ['gnnReport', 'rlStrategy'],
};

export const generateInsights = async (
  disruption: DisruptionScenario,
  phase: Phase,
  networkState: { nodes: Node[], links: Link[] }
): Promise<Insight> => {

  const networkStatusString = `
    Nodes: ${networkState.nodes.map(n => `${n.name} (${n.status})`).join(', ')}.
    Links: ${networkState.links.map(l => `${l.source} <-> ${l.target} (${l.type}: ${l.status})`).join(', ')}.
  `;

  const prompt = `
    Analyze an interplanetary supply chain disruption for 'Project Nebula Command'.

    Context:
    - You are the AI core for a logistics monitoring dashboard.
    - The current project phase is "${phase.name} (${phase.year})".
    - The network dataset is based on the "15-year Nexus Prime" milestones.

    Current Network State:
    ${networkStatusString}

    Disruption Event:
    - Name: ${disruption.name}
    - Description: ${disruption.description}
    - Immediate Impact: Status of affected nodes/links changed to ${disruption.status}.

    Task:
    Generate a GNN anomaly detection report and an RL agent's recommended rerouting strategy based on the disruption. Provide the response in JSON format.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    if (parsedJson.gnnReport && parsedJson.rlStrategy) {
      return parsedJson as Insight;
    } else {
      throw new Error("Invalid JSON structure received from API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not generate insights from Gemini API.");
  }
};
