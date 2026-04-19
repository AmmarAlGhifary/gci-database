import { useState } from 'react';
import { GCIAsset, ClearanceLevel, Directorate } from '../types';

interface EntryFormProps {
  onAdd: (asset: GCIAsset) => void;
}

export default function EntryForm({ onAdd }: EntryFormProps) {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<ClearanceLevel>('L4');
  const [directorate, setDirectorate] = useState<Directorate>('Executive Command');
  const [description, setDescription] = useState('');
  const [flashSaved, setFlashSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: crypto.randomUUID(),
      title,
      level,
      directorate,
      description,
      timestamp: Date.now()
    });

    setTitle('');
    setLevel('L4');
    setDirectorate('Executive Command');
    setDescription('');

    setFlashSaved(true);
    setTimeout(() => setFlashSaved(false), 2000);
  };

  return (
    <div className="border border-gci-border bg-gci-panel p-6 shadow-xl relative top-0">
      <h2 className="text-lg uppercase text-gci-textMuted border-b border-gci-border pb-2 mb-4 font-bold tracking-wider">
        Add New Document
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1 tracking-wider">Designation / Title</label>
          <input 
            type="text" 
            required 
            placeholder="e.g., Site-12 Director"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent"
          />
        </div>
        
        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1 tracking-wider">Clearance Level</label>
          <select 
            required 
            value={level} 
            onChange={e => setLevel(e.target.value as ClearanceLevel)}
            className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none cursor-pointer"
          >
            <option value="L7">Level 7 (Overseer)</option>
            <option value="L6">Level 6 (Executive)</option>
            <option value="L5">Level 5 (High)</option>
            <option value="L4">Level 4 (Mid)</option>
            <option value="L3">Level 3 (Standard)</option>
            <option value="L2">Level 2 (Limited)</option>
            <option value="L1">Level 1 (Basic)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1 tracking-wider">Directorate / Division</label>
          <select 
            required 
            value={directorate} 
            onChange={e => setDirectorate(e.target.value as Directorate)}
            className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none cursor-pointer"
          >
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

        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1 tracking-wider">Operational Description</label>
          <textarea 
            rows={4} 
            required
            placeholder="Enter role responsibilities..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent resize-none"
          ></textarea>
        </div>

        <button 
          type="submit" 
          className={`w-full py-3 text-sm font-bold uppercase tracking-widest transition-colors border ${
            flashSaved 
              ? 'bg-gci-accent text-gci-main border-gci-accent' 
              : 'bg-transparent text-gci-accent border-gci-accent hover:bg-gci-accent hover:text-gci-main glow-hover'
          }`}
        >
          {flashSaved ? 'RECORD SAVED' : 'Submit to Database'}
        </button>
      </form>
    </div>
  );
}
