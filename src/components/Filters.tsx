import { ClearanceLevel, Directorate } from '../types';

interface FiltersProps {
  level: ClearanceLevel | 'ALL';
  setLevel: (level: ClearanceLevel | 'ALL') => void;
  directorate: Directorate | 'ALL';
  setDirectorate: (dir: Directorate | 'ALL') => void;
}

export default function Filters({ level, setLevel, directorate, setDirectorate }: FiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <select 
        value={level} 
        onChange={e => setLevel(e.target.value as ClearanceLevel | 'ALL')}
        className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMuted focus:outline-none focus:border-gci-accent appearance-none cursor-pointer uppercase"
      >
        <option value="ALL">ALL CLEARANCES</option>
        <option value="L7">Level 7 (Overseer)</option>
        <option value="L6">Level 6 (Executive)</option>
        <option value="L5">Level 5 (High)</option>
        <option value="L4">Level 4 (Mid)</option>
        <option value="L3">Level 3 (Standard)</option>
        <option value="L2">Level 2 (Limited)</option>
        <option value="L1">Level 1 (Basic)</option>
      </select>
      
      <select 
        value={directorate} 
        onChange={e => setDirectorate(e.target.value as Directorate | 'ALL')}
        className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMuted focus:outline-none focus:border-gci-accent appearance-none cursor-pointer uppercase"
      >
        <option value="ALL">ALL DIRECTORATES</option>
        <option value="O13 Council">O13 Council</option>
        <option value="Executive Command">Executive Command</option>
        <option value="Executive Command (Chief of Staff)">Executive Command (Chief of Staff)</option>
        <option value="Operations">Operations</option>
        <option value="Research & Development">Research & Development</option>
        <option value="Containment & Site Mgmt">Containment & Site Mgmt</option>
        <option value="Intelligence & Information">Intelligence & Information</option>
        <option value="Administration">Administration</option>
        <option value="Logistics & Support">Logistics & Support</option>
        <option value="Internal Oversight">Internal Oversight</option>
        <option value="Special Division">Special Division</option>
        <option value="Specialized Divisions (KILLGOD)">Specialized Divisions (KILLGOD)</option>
        <option value="O, Inc.">O, Inc.</option>
      </select>
    </div>
  );
}
