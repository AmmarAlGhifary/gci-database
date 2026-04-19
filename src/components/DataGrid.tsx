import { GCIAsset } from '../types';
import DataCard from './DataCard';

interface DataGridProps {
  assets: GCIAsset[];
  onPurge: (id: string) => void;
}

export default function DataGrid({ assets, onPurge }: DataGridProps) {
  if (assets.length === 0) {
    return (
      <div className="text-center p-8 border border-dashed border-gci-border bg-gci-main">
        <p className="text-gci-textMuted uppercase tracking-widest text-sm font-bold">No records found matching current parameters.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {assets.map(asset => (
        <DataCard key={asset.id} asset={asset} onPurge={onPurge} />
      ))}
    </div>
  );
}
