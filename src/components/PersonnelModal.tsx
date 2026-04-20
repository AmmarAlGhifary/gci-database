import { useState } from 'react';
import { GCIAsset, ClearanceLevel, Directorate } from '../types';

interface PersonnelModalProps {
  asset: GCIAsset;
  onClose: () => void;
  onPurge: (id: string) => void;
  onSave: (updated: GCIAsset) => void;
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

export default function PersonnelModal({ asset, onClose, onPurge, onSave }: PersonnelModalProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(asset.title);
  const [level, setLevel] = useState<ClearanceLevel>(asset.level);
  const [directorate, setDirectorate] = useState<Directorate>(asset.directorate);
  const [description, setDescription] = useState(asset.description);
  const [flashSaved, setFlashSaved] = useState(false);

  const isHighClearance = ['L5', 'L6', 'L7'].includes(asset.level);
  const levelStyle = levelColors[asset.level] || 'text-white';

  const handleSave = () => {
    onSave({ ...asset, title, level, directorate, description });
    setEditing(false);
    setFlashSaved(true);
    setTimeout(() => setFlashSaved(false), 2000);
  };

  const handleCancel = () => {
    setTitle(asset.title);
    setLevel(asset.level);
    setDirectorate(asset.directorate);
    setDescription(asset.description);
    setEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-gci-panel border border-gci-accent/50 w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl">

        {isHighClearance && (
          <div className="bg-gci-danger/20 border-b border-gci-danger text-gci-danger text-center py-2 uppercase font-bold tracking-widest text-sm animate-blink">
            // WARNING: HIGH CLEARANCE PERSONNEL // UNAUTHORIZED ACCESS IS FATAL
          </div>
        )}

        <div className="p-8 flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-6 border-b border-gci-border pb-4">
            <div>
              <h2 className="text-2xl font-bold text-gci-accent font-mono uppercase tracking-widest mb-1">{asset.id}</h2>
              {editing ? (
                <input value={title} onChange={e => setTitle(e.target.value)} className={`${inputStyle} text-xl font-bold mt-1`} />
              ) : (
                <p className="text-xl text-gci-textMain font-mono uppercase">{title}</p>
              )}
            </div>
            <div className="text-right">
              <span className={`block uppercase font-bold text-lg ${levelStyle}`}>[{asset.level}]</span>
              <span className="block text-sm text-gci-textMuted uppercase mt-1">{asset.directorate}</span>
            </div>
          </div>

          {/* Editable Fields */}
          {editing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase text-gci-textMuted mb-1">Clearance Level</label>
                  <select value={level} onChange={e => setLevel(e.target.value as ClearanceLevel)} className={selectStyle}>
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
                  <label className="block text-xs uppercase text-gci-textMuted mb-1">Directorate</label>
                  <select value={directorate} onChange={e => setDirectorate(e.target.value as Directorate)} className={selectStyle}>
                    <option value="O13 Council">O13 Council</option>
                    <option value="Executive Command">Executive Command</option>
                    <option value="Executive Command (Chief of Staff)">Executive Command (Chief of Staff)</option>
                    <option value="Operations">Operations</option>
                    <option value="Research & Development">Research & Development</option>
                    <option value="Containment & Site Management">Containment & Site Management</option>
                    <option value="Intelligence & Information">Intelligence & Information</option>
                    <option value="Administration">Administration</option>
                    <option value="Logistics & Support">Logistics & Support</option>
                    <option value="Internal Oversight">Internal Oversight</option>
                    <option value="Special Division">Special Division</option>
                    <option value="Specialized Divisions (KILLGOD)">Specialized Divisions (KILLGOD)</option>
                    <option value="O, Inc.">O, Inc.</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase text-gci-textMuted mb-1">Description</label>
                <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} className={`${inputStyle} resize-none`} />
              </div>
            </div>
          ) : (
            <div>
              <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Personnel Dossier</h4>
              <pre className="text-gci-textMain text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gci-main p-4 border border-gci-border">
                {description}
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gci-border p-4 bg-gci-main flex justify-between items-center">
          <button
            onClick={() => onPurge(asset.id)}
            className="border border-gci-danger text-gci-danger px-6 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-danger hover:text-white transition-colors"
          >
            PURGE
          </button>

          <div className="flex space-x-3">
            {editing ? (
              <>
                <button onClick={handleCancel} className="border border-gci-border text-gci-textMuted px-5 py-2 uppercase font-bold tracking-widest text-sm hover:text-gci-textMain transition-colors">
                  CANCEL
                </button>
                <button onClick={handleSave} className={`border px-6 py-2 uppercase font-bold tracking-widest text-sm transition-colors ${flashSaved ? 'bg-gci-status-contained text-gci-main border-gci-status-contained' : 'border-gci-status-contained text-gci-status-contained hover:bg-gci-status-contained hover:text-gci-main'}`}>
                  {flashSaved ? 'SAVED' : 'SAVE'}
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
