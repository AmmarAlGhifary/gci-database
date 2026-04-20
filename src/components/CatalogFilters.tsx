import { ContainmentStatus, AnomalyCategory } from '../types';

interface CatalogFiltersProps {
  search: string;
  setSearch: (s: string) => void;
  status: ContainmentStatus | 'ALL';
  setStatus: (s: ContainmentStatus | 'ALL') => void;
  category: AnomalyCategory | 'ALL';
  setCategory: (c: AnomalyCategory | 'ALL') => void;
}

export default function CatalogFilters({ search, setSearch, status, setStatus, category, setCategory }: CatalogFiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <input 
        type="text" 
        placeholder="SEARCH DESIGNATION OR NAME..." 
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none"
      />
      <select 
        value={status} 
        onChange={e => setStatus(e.target.value as ContainmentStatus | 'ALL')}
        className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMuted focus:outline-none focus:border-gci-accent appearance-none rounded-none uppercase"
      >
        <option value="ALL">ALL STATUSES</option>
        <option value="CONTAINED">CONTAINED</option>
        <option value="UNCONTAINED">UNCONTAINED</option>
        <option value="NEUTRALIZED">NEUTRALIZED</option>
        <option value="MONITORED">MONITORED</option>
        <option value="PROTECTED">PROTECTED</option>
        <option value="SEALED">SEALED</option>
        <option value="DECEASED">DECEASED</option>
      </select>
      <select 
        value={category} 
        onChange={e => setCategory(e.target.value as AnomalyCategory | 'ALL')}
        className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMuted focus:outline-none focus:border-gci-accent appearance-none rounded-none uppercase"
      >
        <option value="ALL">ALL CATEGORIES</option>
        <option value="Object">Object</option>
        <option value="Entity">Entity</option>
        <option value="Event">Event</option>
        <option value="Environment">Environment</option>
        <option value="Awakened">Awakened</option>
        <option value="P-User">P-User</option>
        <option value="Metahuman">Metahuman</option>
        <option value="Artifact">Artifact</option>
        <option value="Location">Location</option>
      </select>
    </div>
  );
}
