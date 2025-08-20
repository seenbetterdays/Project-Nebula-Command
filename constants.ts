
import { Node, Link, DisruptionScenario, Phase, Status, NodeType, LinkType } from './types';

export const INITIAL_NODES: Node[] = [
  { id: 'earth', name: 'SpaceX HQ', type: NodeType.Headquarters, status: Status.Operational, phase: 1 },
  { id: 'iss', name: 'ISS', type: NodeType.Station, status: Status.Operational, phase: 1 },
  { id: 'moon', name: 'Callisto Lunar Base', type: NodeType.Base, status: Status.Operational, phase: 2 },
  { id: 'mars', name: 'Elysium Colony', type: NodeType.Colony, status: Status.Operational, phase: 3 },
];

export const INITIAL_LINKS: Link[] = [
  { id: 'earth-iss-comm', source: 'earth', target: 'iss', type: LinkType.Communication, status: Status.Operational, phase: 1 },
  { id: 'earth-iss-cargo', source: 'earth', target: 'iss', type: LinkType.Cargo, status: Status.Operational, phase: 1 },
  { id: 'earth-moon-comm', source: 'earth', target: 'moon', type: LinkType.Communication, status: Status.Operational, phase: 2 },
  { id: 'earth-moon-cargo', source: 'earth', target: 'moon', type: LinkType.Cargo, status: Status.Operational, phase: 2 },
  { id: 'moon-iss-prop', source: 'moon', target: 'iss', type: LinkType.Propellant, status: Status.Operational, phase: 2 },
  { id: 'earth-mars-comm', source: 'earth', target: 'mars', type: LinkType.Communication, status: Status.Operational, phase: 3 },
  { id: 'moon-mars-prop', source: 'moon', target: 'mars', type: LinkType.Propellant, status: Status.Operational, phase: 3 },
  { id: 'earth-mars-cargo', source: 'earth', target: 'mars', type: LinkType.Cargo, status: Status.Operational, phase: 3 },
];

export const DISRUPTION_SCENARIOS: DisruptionScenario[] = [
  {
    id: 'solar_flare',
    name: 'Solar Flare',
    description: 'High-energy particles disrupt long-range communications.',
    affectedNodes: [],
    affectedLinks: ['earth-mars-comm', 'earth-moon-comm'],
    status: Status.Disrupted,
  },
  {
    id: 'isru_delay',
    name: 'Lunar ISRU Delay',
    description: 'Technical issues at the lunar base delay propellant production.',
    affectedNodes: ['moon'],
    affectedLinks: ['moon-iss-prop', 'moon-mars-prop'],
    status: Status.Delayed,
  },
  {
    id: 'robot_failure',
    name: 'Elysium Robotic Failure',
    description: 'A critical robotic failure halts cargo processing on Mars.',
    affectedNodes: ['mars'],
    affectedLinks: ['earth-mars-cargo'],
    status: Status.Warning,
  },
  {
    id: 'refueling_issue',
    name: 'Orbital Refueling Anomaly',
    description: 'An anomaly with an orbital refueling tanker near the ISS.',
    affectedNodes: ['iss'],
    affectedLinks: ['earth-iss-cargo', 'moon-iss-prop'],
    status: Status.Disrupted,
  },
];

export const PHASES: Phase[] = [
  {
    id: 'phase1',
    name: 'Phase 1: LEO Operations',
    year: 'Year 1-3',
    nodes: ['earth', 'iss'],
  },
  {
    id: 'phase2',
    name: 'Phase 2: Lunar Build-out',
    year: 'Year 4-8',
    nodes: ['earth', 'iss', 'moon'],
  },
  {
    id: 'phase3',
    name: 'Phase 3: Martian Expansion',
    year: 'Year 9-15',
    nodes: ['earth', 'iss', 'moon', 'mars'],
  },
];
