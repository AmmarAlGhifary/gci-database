import { GCIAnomaly } from '../types';

interface CatalogModalProps {
  anomaly: GCIAnomaly;
  onClose: () => void;
  onPurge: (id: string) => void;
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

export default function CatalogModal({ anomaly, onClose, onPurge }: CatalogModalProps) {
  const isHighClearance = ['L5', 'L6', 'L7'].includes(anomaly.clearance);
  const levelStyle = levelColors[anomaly.clearance] || 'text-white';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-gci-panel border border-gci-accent/50 w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl relative">
        
        {isHighClearance && (
          <div className="bg-gci-danger/20 border-b border-gci-danger text-gci-danger text-center py-2 uppercase font-bold tracking-widest text-sm animate-blink">
            // WARNING: HIGH CLEARANCE ASSET // UNAUTHORIZED ACCESS IS FATAL
          </div>
        )}

        <div className="p-8 flex-1">
          <div className="flex justify-between items-start mb-6 border-b border-gci-border pb-4">
            <div>
              <h2 className="text-3xl font-bold text-gci-accent font-mono uppercase tracking-widest mb-1">{anomaly.id}</h2>
              <p className="text-xl text-gci-textMain font-mono uppercase">{anomaly.name}</p>
            </div>
            <div className="text-right">
              <span className={`block uppercase font-bold text-lg ${levelStyle}`}>[{anomaly.clearance}]</span>
              <span className="block text-sm text-gci-textMuted uppercase mt-1">STATUS: {anomaly.status}</span>
              <span className="block text-sm text-gci-textMuted uppercase">CLASS: {anomaly.category}</span>
            </div>
          </div>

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
            <pre className="text-gci-textMain text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gci-main p-4 border border-gci-border">
              {anomaly.description}
            </pre>
          </div>

          <div className="mb-6">
            <h4 className="text-gci-textMuted text-xs uppercase tracking-widest mb-2 border-b border-gci-border pb-1">Special Containment Procedures</h4>
            <pre className="text-gci-textMain text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gci-main p-4 border border-gci-border">
              {anomaly.containmentProcedures}
            </pre>
          </div>
        </div>

        <div className="border-t border-gci-border p-4 bg-gci-main flex justify-between items-center">
          <button 
            onClick={() => onPurge(anomaly.id)}
            className="border border-gci-danger text-gci-danger px-6 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-danger hover:text-white transition-colors"
          >
            PURGE ASSET
          </button>
          
          <button 
            onClick={onClose}
            className="border border-gci-accent text-gci-accent px-8 py-2 uppercase font-bold tracking-widest text-sm hover:bg-gci-accent hover:text-gci-main transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
