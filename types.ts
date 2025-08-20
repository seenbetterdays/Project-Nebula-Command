
export enum Status {
  Operational = 'OPERATIONAL',
  Delayed = 'DELAYED',
  Disrupted = 'DISRUPTED',
  Warning = 'WARNING',
}

export enum NodeType {
  Headquarters = 'HEADQUARTERS',
  Station = 'STATION',
  Base = 'BASE',
  Colony = 'COLONY',
}

export enum LinkType {
  Communication = 'COMMUNICATION',
  Propellant = 'PROPELLANT',
  Cargo = 'CARGO',
}

export interface Node {
  id: string;
  name: string;
  type: NodeType;
  status: Status;
  phase: number;
}

export interface Link {
  id: string;
  source: string;
  target: string;
  type: LinkType;
  status: Status;
  phase: number;
}

export interface DisruptionScenario {
  id: string;
  name: string;
  description: string;
  affectedNodes: string[];
  affectedLinks: string[];
  status: Status;
}

export interface Phase {
  id: string;
  name: string;
  year: string;
  nodes: string[];
}

export interface Insight {
  gnnReport: string;
  rlStrategy: string;
}
