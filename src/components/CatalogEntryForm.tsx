import { useState } from 'react';
import { GCIAnomaly, ClearanceLevel, ContainmentStatus, AnomalyCategory } from '../types';

interface CatalogEntryFormProps {
  onAdd: (anomaly: GCIAnomaly) => void;
}

export default function CatalogEntryForm({ onAdd }: CatalogEntryFormProps) {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [clearance, setClearance] = useState<ClearanceLevel>('L4');
  const [status, setStatus] = useState<ContainmentStatus>('MONITORED');
  const [category, setCategory] = useState<AnomalyCategory>('Object');

  const [threatLevel, setThreatLevel] = useState('');
  const [fractureScale, setFractureScale] = useState('');
  const [velvetScale, setVelvetScale] = useState('');
  const [cosmicScale, setCosmicScale] = useState('');
  const [tellerGearsScale, setTellerGearsScale] = useState('');

  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [containmentProcedures, setContainmentProcedures] = useState('');

  const [flashSaved, setFlashSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: id || `AC-${Math.floor(Math.random() * 10000)}`,
      name,
      clearance,
      status,
      category,
      threatLevel: threatLevel || undefined,
      fractureScale: fractureScale ? Number(fractureScale) : undefined,
      velvetScale: velvetScale || undefined,
      cosmicScale: cosmicScale || undefined,
      tellerGearsScale: tellerGearsScale || undefined,
      summary,
      description,
      containmentProcedures,
      timestamp: Date.now()
    });

    setId('');
    setName('');
    setClearance('L4');
    setStatus('MONITORED');
    setCategory('Object');
    setThreatLevel('');
    setFractureScale('');
    setVelvetScale('');
    setCosmicScale('');
    setTellerGearsScale('');
    setSummary('');
    setDescription('');
    setContainmentProcedures('');

    setFlashSaved(true);
    setTimeout(() => setFlashSaved(false), 2000);
  };

  const inputBaseStyle = 'w-full bg-gci-main border border-gci-border text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none';

  return (
    <div className="border border-gci-border bg-gci-panel p-6 shadow-xl relative top-0 rounded-none">
      <h2 className="text-lg uppercase text-gci-textMuted border-b border-gci-border pb-2 mb-4 font-bold tracking-wider">
        Log New Anomaly
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase text-gci-textMuted mb-1">Designation (ID)</label>
            <input
              type="text" required value={id} onChange={e => setId(e.target.value)}
              pattern="^AC-\d+$" title="Format: AC- followed by numbers (e.g. AC-999)"
              className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase text-gci-textMuted mb-1">Subject Name</label>
            <input
              type="text" required value={name} onChange={e => setName(e.target.value)}
              className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase text-gci-textMuted mb-1">Clearance</label>
            <select value={clearance} onChange={e => setClearance(e.target.value as ClearanceLevel)}
              className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none rounded-none">
              <option value="L7">L7 (Overseer)</option>
              <option value="L6">L6 (Executive)</option>
              <option value="L5">L5 (High)</option>
              <option value="L4">L4 (Mid)</option>
              <option value="L3">L3 (Standard)</option>
              <option value="L2">L2 (Limited)</option>
              <option value="L1">L1 (Basic)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase text-gci-textMuted mb-1">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value as ContainmentStatus)}
              className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none rounded-none">
              <option value="CONTAINED">CONTAINED</option>
              <option value="UNCONTAINED">UNCONTAINED</option>
              <option value="NEUTRALIZED">NEUTRALIZED</option>
              <option value="MONITORED">MONITORED</option>
              <option value="PROTECTED">PROTECTED</option>
              <option value="SEALED">SEALED</option>
              <option value="DECEASED">DECEASED</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase text-gci-textMuted mb-1">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value as AnomalyCategory)}
              className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none rounded-none">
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
        </div>


        <div className="border border-gci-border bg-[#0a0c10] p-5 mt-2 relative">
          <span className="absolute -top-2.5 left-4 bg-gci-panel px-2 text-[10px] text-gci-textMuted tracking-[0.2em] uppercase font-bold">
            Threat Matrix
          </span>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-1">
            <div className="flex flex-col justify-end">
              <label className="block text-[10px] uppercase text-gci-textMuted mb-2 tracking-widest truncate" title="Threat Level">Threat Lvl</label>
              <input type="text" placeholder="e.g. C-5" value={threatLevel} onChange={e => setThreatLevel(e.target.value)} className={`${inputBaseStyle} px-3 py-2 text-xs h-[38px]`} />
            </div>
            <div className="flex flex-col justify-end">
              <label className="block text-[10px] uppercase text-gci-textMuted mb-2 tracking-widest truncate" title="Fracture">Fracture</label>
              <input type="number" placeholder="1-10" min="1" max="10" value={fractureScale} onChange={e => setFractureScale(e.target.value)} className={`${inputBaseStyle} px-3 py-2 text-xs h-[38px]`} />
            </div>
            <div className="flex flex-col justify-end">
              <label className="block text-[10px] uppercase text-gci-textMuted mb-2 tracking-widest truncate" title="Velvet">Velvet</label>
              <input type="text" placeholder="e.g. V-4" value={velvetScale} onChange={e => setVelvetScale(e.target.value)} className={`${inputBaseStyle} px-3 py-2 text-xs h-[38px]`} />
            </div>
            <div className="flex flex-col justify-end">
              <label className="block text-[10px] uppercase text-gci-textMuted mb-2 tracking-widest truncate" title="Cosmic">Cosmic</label>
              <input type="text" placeholder="e.g. C-Omega" value={cosmicScale} onChange={e => setCosmicScale(e.target.value)} className={`${inputBaseStyle} px-3 py-2 text-xs h-[38px]`} />
            </div>
            <div className="flex flex-col justify-end">
              <label className="block text-[10px] uppercase text-gci-textMuted mb-2 tracking-widest truncate" title="Teller-Gears">Teller-Gears</label>
              <input type="text" placeholder="e.g. G-7" value={tellerGearsScale} onChange={e => setTellerGearsScale(e.target.value)} className={`${inputBaseStyle} px-3 py-2 text-xs h-[38px]`} />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1">Summary</label>
          <input type="text" required placeholder="Brief summary of anomaly..." value={summary} onChange={e => setSummary(e.target.value)} className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none" />
        </div>

        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1">Detailed Description</label>
          <textarea rows={3} required placeholder="..." value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent resize-none rounded-none"></textarea>
        </div>

        <div>
          <label className="block text-xs uppercase text-gci-textMuted mb-1">Containment Procedures</label>
          <textarea rows={3} required placeholder="..." value={containmentProcedures} onChange={e => setContainmentProcedures(e.target.value)} className="w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent resize-none rounded-none"></textarea>
        </div>

        <button type="submit" className={`w-full py-3 text-sm font-bold uppercase tracking-widest transition-colors border rounded-none ${flashSaved ? 'bg-gci-accent text-gci-main border-gci-accent' : 'bg-transparent text-gci-accent border-gci-accent hover:bg-gci-accent hover:text-gci-main'}`}>
          {flashSaved ? 'RECORD SAVED' : 'Submit to Catalog'}
        </button>
      </form>
    </div>
  );
}
