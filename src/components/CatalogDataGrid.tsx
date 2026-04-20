import { GCIAnomaly } from '../types';
import CatalogDataCard from './CatalogDataCard';

interface CatalogDataGridProps {
  anomalies: GCIAnomaly[];
  onClickCard: (anomaly: GCIAnomaly) => void;
}

function getAcNumber(id: string): number {
  const match = id.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

export default function CatalogDataGrid({ anomalies, onClickCard }: CatalogDataGridProps) {
  if (anomalies.length === 0) {
    return (
      <div className="text-center p-8 border border-dashed border-gci-border bg-gci-main rounded-none">
        <p className="text-gci-textMuted uppercase tracking-widest text-sm font-bold">No anomalies match current parameters.</p>
      </div>
    );
  }

  const sorted = [...anomalies].sort((a, b) => getAcNumber(a.id) - getAcNumber(b.id));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sorted.map(anomaly => (
        <CatalogDataCard key={anomaly.id} anomaly={anomaly} onClick={onClickCard} />
      ))}
    </div>
  );
}
