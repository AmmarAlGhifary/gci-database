import { GCIAnomaly } from '../types';
import CatalogDataCard from './CatalogDataCard';

interface CatalogDataGridProps {
  anomalies: GCIAnomaly[];
  onClickCard: (anomaly: GCIAnomaly) => void;
}

export default function CatalogDataGrid({ anomalies, onClickCard }: CatalogDataGridProps) {
  if (anomalies.length === 0) {
    return (
      <div className="text-center p-8 border border-dashed border-gci-border bg-gci-main rounded-none">
        <p className="text-gci-textMuted uppercase tracking-widest text-sm font-bold">No anomalies match current parameters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {anomalies.map(anomaly => (
        <CatalogDataCard key={anomaly.id} anomaly={anomaly} onClick={onClickCard} />
      ))}
    </div>
  );
}
