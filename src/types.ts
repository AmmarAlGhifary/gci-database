export type ClearanceLevel = 'L7' | 'L6' | 'L5' | 'L4' | 'L3' | 'L2' | 'L1';
export type Directorate =
  'O13 Council' |
  'Executive Command' |
  'Executive Command (Chief of Staff)' |
  'Operations' |
  'Research & Development' |
  'Containment & Site Management' |
  'Intelligence & Information' |
  'Administration' |
  'Logistics & Support' |
  'Internal Oversight' |
  'Special Division' |
  'Specialized Divisions (KILLGOD)' |
  'O, Inc.';

export interface GCIAsset {
  id: string;
  title: string;
  level: ClearanceLevel;
  directorate: Directorate;
  description: string;
  timestamp: number;
}

export type ContainmentStatus = 'CONTAINED' | 'UNCONTAINED' | 'NEUTRALIZED' | 'MONITORED' | 'PROTECTED' | 'SEALED' | 'DECEASED';
export type AnomalyCategory = 'Object' | 'Entity' | 'Event' | 'Environment' | 'Awakened' | 'P-User' | 'Metahuman' | 'Artifact' | 'Location';

export interface GCIAnomaly {
  id: string;
  name: string;
  clearance: ClearanceLevel;
  status: ContainmentStatus;
  category: AnomalyCategory;

  threatLevel?: string;
  fractureScale?: number;
  velvetScale?: string;
  cosmicScale?: string;
  tellerGearsScale?: string;
  pScale?: string;
  solomonScale?: string;

  summary: string;
  description: string;
  containmentProcedures: string;
  timestamp: number;
}
