import { GCIAnomaly } from '../types';

interface CatalogDataCardProps {
  anomaly: GCIAnomaly;
  onClick: (anomaly: GCIAnomaly) => void;
}

const statusColors: Record<string, string> = {
  'CONTAINED': 'text-gci-status-contained border-gci-status-contained',
  'UNCONTAINED': 'text-gci-status-uncontained border-gci-status-uncontained',
  'NEUTRALIZED': 'text-gci-status-neutralized border-gci-status-neutralized',
  'MONITORED': 'text-gci-status-monitored border-gci-status-monitored',
  'PROTECTED': 'text-gci-status-protected border-gci-status-protected',
  'SEALED': 'text-gci-status-sealed border-gci-status-sealed',
  'DECEASED': 'text-gci-status-deceased border-gci-status-deceased',
};

const levelColors: Record<string, string> = {
  'L7': 'text-gci-level7',
  'L6': 'text-gci-level6',
  'L5': 'text-gci-level5',
  'L4': 'text-gci-level4',
  'L3': 'text-gci-level3',
  'L2': 'text-gci-level2',
  'L1': 'text-gci-level1',
};

export default function CatalogDataCard({ anomaly, onClick }: CatalogDataCardProps) {
  const statusColor = statusColors[anomaly.status] || 'text-white border-white';
  const levelStyle = levelColors[anomaly.clearance] || 'text-white';

  return (
    <div 
      onClick={() => onClick(anomaly)}
      className="bg-gci-main border border-gci-border p-4 hover:border-gci-accent/50 cursor-pointer transition-colors flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gci-accent tracking-wider font-mono uppercase">{anomaly.id}</h3>
          <span className={`text-xs px-2 py-0.5 border uppercase font-bold tracking-widest ${statusColor}`}>
            {anomaly.status}
          </span>
        </div>
        <p className="text-gci-textMain font-bold mb-2 uppercase">{anomaly.name}</p>
        <div className="flex space-x-3 text-xs mb-3 font-mono">
          <span className={`${levelStyle} font-bold`}>[{anomaly.clearance}]</span>
          <span className="text-gci-textMuted uppercase">{anomaly.category}</span>
        </div>
      </div>
    </div>
  );
}
