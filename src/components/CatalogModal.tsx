import { useState } from 'react';
import { GCIAnomaly, ClearanceLevel, ContainmentStatus, AnomalyCategory } from '../types';

interface CatalogModalProps {
  anomaly: GCIAnomaly;
  onClose: () => void;
  onPurge: (id: string) => void;
  onSave: (updated: GCIAnomaly) => void;
}

const levelColors: Record<string, string> = {
  'L7': 'text-gci-level7',
  'L6': 'text-gci-level6',
  'L5': 'text-gci-level5',
  'L4': 'text-gci-level4',
  'L3': 'text-gci-level3',
  'L2': 'text-gci-level2',
  'L1': 'text-gci-level1',
};

const inputStyle = 'w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent rounded-none';
const selectStyle = 'w-full bg-gci-main border border-gci-border px-3 py-2 text-sm text-gci-textMain focus:outline-none focus:border-gci-accent appearance-none rounded-none';

export default function CatalogModal({ anomaly, onClose, onPurge, onSave }: CatalogModalProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(anomaly.name);
  const [clearance, setClearance] = useState<ClearanceLevel>(anomaly.clearance);
  const [status, setStatus] = useState<ContainmentStatus>(anomaly.status);
  const [category, setCategory] = useState<AnomalyCategory>(anomaly.category);
  const [summary, setSummary] = useState(anomaly.summary);
  const [description, setDescription] = useState(anomaly.description);
  const [containmentProcedures, setContainmentProcedures] = useState(anomaly.containmentProcedures);
  const [threatLevel, setThreatLevel] = useState(anomaly.threatLevel || '');
  const [fractureScale, setFractureScale] = useState(anomaly.fractureScale?.toString() || '');
  const [velvetScale, setVelvetScale] = useState(anomaly.velvetScale || '');
  const [cosmicScale, setCosmicScale] = useState(anomaly.cosmicScale || '');
  const [tellerGearsScale, setTellerGearsScale] = useState(anomaly.tellerGearsScale || '');
  const [pScale, setPScale] = useState(anomaly.pScale || '');
  const [solomonScale, setSolomonScale] = useState(anomaly.solomonScale || '');
  const [flashSaved, setFlashSaved] = useState(false);

  const isHighClearance = ['L5', 'L6', 'L7'].includes(anomaly.clearance);
  const levelStyle = levelColors[anomaly.clearance] || 'text-white';

  const handleSave = () => {
    onSave({
      ...anomaly,
      name, clearance, status, category, summary, description, containmentProcedures,
      threatLevel: threatLevel || undefined,
      fractureScale: fractureScale ? Number(fractureScale) : undefined,
      velvetScale: velvetScale || undefined,
      cosmicScale: cosmicScale || undefined,
      tellerGearsScale: tellerGearsScale || undefined,
      pScale: pScale || undefined,
      solomonScale: solomonScale || undefined,
    });
    setEditing(false);
    setFlashSaved(true);
    setTimeout(() => setFlashSaved(false), 2000);
  };

  const handleCancel = () => {
    setName(anomaly.name);
    setClearance(anomaly.clearance);
    setStatus(anomaly.status);
    setCategory(anomaly.category);
    setSummary(anomaly.summary);
    setDescription(anomaly.description);
    setContainmentProcedures(anomaly.containmentProcedures);
    setThreatLevel(anomaly.threatLevel || '');
    setFractureScale(anomaly.fractureScale?.toString() || '');
    setVelvetScale(anomaly.velvetScale || '');
    setCosmicScale(anomaly.cosmicScale || '');
    setTellerGearsScale(anomaly.tellerGearsScale || '');
    setPScale(anomaly.pScale || '');
    setSolomonScale(anomaly.solomonScale || '');
    setEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-gci-panel border border-gci-accent/50 w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl relative">

        {isHighClearance && (
          <div className="bg-gci-danger/20 border-b border-gci-danger text-gci-danger text-center py-2 uppercase font-bold tracking-widest text-sm animate-blink">
            // WARNING: HIGH CLEARANCE ASSET // UNAUTHORIZED ACCESS IS FATAL
          </div>
        )}

        <div className="p-8 flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-6 border-b border-gci-border pb-4">
            <div>
              <h2 className="text-3xl font-bold text-gci-accent font-mono uppercase tracking-widest mb-1">{anomaly.id}</h2>
              {editing ? (
                <input value={name} onChange={e => setName(e.target.value)} className={`${inputStyle} text-xl font-bold mt-1`} />
              ) : (
                <p className="text-xl text-gci-textMain font-mono uppercase">{name}</p>
              )}
            </div>
            <div className="text-right">
              <span className={`block uppercase font-bold text-lg ${levelStyle}`}>[{anomaly.clearance}]</span>
              <span className="block text-sm text-gci-textMuted uppercase mt-1">STATUS: {anomaly.status}</span>
              <span className="block text-sm text-gci-textMuted uppercase">CLASS: {anomaly.category}</span>
            </div>
          </div>

          {editing ? (
            <div className="space-y-4">
              {/* Dropdowns */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase text-gci-textMuted mb-1">Clearance</label>
                  <select value={clearance} onChange={e => setClearance(e.target.value as ClearanceLevel)} className={selectStyle}>
                    <option value="L7">L7</option><option value="L6">L6</option><option value="L5">L5</option>
                    <option value="L4">L4</option><option value="L3">L3</option><option value="L2">L2</option><option value="L1">L1</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase text-gci-textMuted mb-1">Status</label>
                  <select value={status} onChange={e => setStatus(e.target.value as ContainmentStatus)} className={selectStyle}>
                    <option value="CONTAINED">CONTAINED</option><option value="UNCONTAINED">UNCONTAINED</option>
                    <option value="NEUTRALIZED">NEUTRALIZED</option><option value="MONITORED">MONITORED</option>
                    <option value="PROTECTED">PROTECTED</option><option value="SEALED">SEALED</option><option value="DECEASED">DECEASED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase text-gci-textMuted mb-1">Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value as AnomalyCategory)} className={selectStyle}>
                    <option value="Object">Object</option><option value="Entity">Entity</option><option value="Event">Event</option>
                    <option value="Environment">Environment</option><option value="Awakened">Awakened</option>
                    <option value="P-User">P-User</option><option value="Metahuman">Metahuman</option>
                    <option value="Artifact">Artifact</option><option value="Location">Location</option>
                  </select>
                </div>
              </div>

              {/* Scales */}
              <div className="border border-gci-border bg-gci-main p-4 relative">
                <span className="absolute -top-2.5 left-4 bg-gci-panel px-2 text-[10px] text-gci-textMuted tracking-[0.2em] uppercase font-bold">Threat Matrix</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-1">
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Threat</label><input value={threatLevel} onChange={e => setThreatLevel(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Fracture</label><input type="number" min="1" max="10" value={fractureScale} onChange={e => setFractureScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Velvet</label><input value={velvetScale} onChange={e => setVelvetScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Cosmic</label><input value={cosmicScale} onChange={e => setCosmicScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Teller-Gears</label><input value={tellerGearsScale} onChange={e => setTellerGearsScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">P-Scale</label><input value={pScale} onChange={e => setPScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                  <div><label className="block text-[10px] text-gci-textMuted uppercase mb-1">Solomon</label><input value={solomonScale} onChange={e => setSolomonScale(e.target.value)} className={`${inputStyle} text-xs`} /></div>
                </div>
              </div>

              <div><label className="block text-xs uppercase text-gci-textMuted mb-1">Summary</label><input value={summary} onChange={e => setSummary(e.target.value)} className={inputStyle} /></div>
              <div><label className="block text-xs uppercase text-gci-textMuted mb-1">Description</label><textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className={`${inputStyle} resize-none`} /></div>
              <div><label className="block text-xs uppercase text-gci-textMuted mb-1">Containment Procedures</label><textarea rows={3} value={containmentProcedures} onChange={e => setContainmentProcedures(e.target.value)} className={`${inputStyle} resize-none`} /></div>
            </div>
          ) : (
            <>
              {/* View Mode */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 font-mono">
                <div>
                  <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Primary Summary</h4>
                  <p className="text-gci-textMain text-sm leading-relaxed">{anomaly.summary}</p>
                </div>

                {(anomaly.threatLevel || anomaly.fractureScale || anomaly.velvetScale || anomaly.cosmicScale || anomaly.tellerGearsScale || anomaly.pScale || anomaly.solomonScale) && (
                  <div>
                    <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Recorded Scales</h4>
                    <div className="text-sm space-y-1">
                      {anomaly.threatLevel && <p><span className="text-gci-textMuted w-32 inline-block">THREAT LEVEL:</span> <span className="text-gci-danger font-bold uppercase">{anomaly.threatLevel}</span></p>}
                      {anomaly.fractureScale && <p><span className="text-gci-textMuted w-32 inline-block">FRACTURE:</span> <span className="text-gci-textMain">{anomaly.fractureScale}/10</span></p>}
                      {anomaly.velvetScale && <p><span className="text-gci-textMuted w-32 inline-block">VELVET:</span> <span className="text-gci-textMain uppercase">{anomaly.velvetScale}</span></p>}
                      {anomaly.cosmicScale && <p><span className="text-gci-textMuted w-32 inline-block">COSMIC:</span> <span className="text-gci-textMain uppercase">{anomaly.cosmicScale}</span></p>}
                      {anomaly.tellerGearsScale && <p><span className="text-gci-textMuted w-32 inline-block">TELLER-GEARS:</span> <span className="text-gci-textMain uppercase">{anomaly.tellerGearsScale}</span></p>}
                      {anomaly.pScale && <p><span className="text-gci-textMuted w-32 inline-block">P-SCALE:</span> <span className="text-gci-textMain uppercase">{anomaly.pScale}</span></p>}
                      {anomaly.solomonScale && <p><span className="text-gci-textMuted w-32 inline-block">SOLOMON:</span> <span className="text-gci-textMain uppercase">{anomaly.solomonScale}</span></p>}
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Detailed Description</h4>
                <pre className="text-gci-textMain text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gci-main p-4 border border-gci-border">{anomaly.description}</pre>
              </div>

              <div className="mb-6">
                <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Special Containment Procedures</h4>
                <pre className="text-gci-textMain text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gci-main p-4 border border-gci-border">{anomaly.containmentProcedures}</pre>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gci-border p-4 bg-gci-main flex justify-between items-center">
          <button
            onClick={() => onPurge(anomaly.id)}
            className="border border-gci-danger text-gci-danger px-6 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-danger hover:text-white transition-colors"
          >
            PURGE ASSET
          </button>

          <div className="flex space-x-3">
            {editing ? (
              <>
                <button onClick={handleCancel} className="border border-gci-border text-gci-textMuted px-5 py-2 uppercase font-bold tracking-widest text-sm hover:text-gci-textMain transition-colors">
                  CANCEL
                </button>
                <button onClick={handleSave} className={`border px-6 py-2 uppercase font-bold tracking-widest text-sm transition-colors ${flashSaved ? 'bg-gci-status-contained text-gci-main border-gci-status-contained' : 'border-gci-status-contained text-gci-status-contained hover:bg-gci-status-contained hover:text-gci-main'}`}>
                  {flashSaved ? 'RECORD UPDATED' : 'SAVE CHANGES'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditing(true)} className="border border-gci-status-monitored text-gci-status-monitored px-6 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-status-monitored hover:text-gci-main transition-colors">
                  EDIT
                </button>
                <button onClick={onClose} className="border border-gci-accent text-gci-accent px-8 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-accent hover:text-gci-main transition-colors">
                  CLOSE
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
