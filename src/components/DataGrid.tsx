import { GCIAsset } from '../types';
import DataCard from './DataCard';

interface DataGridProps {
  assets: GCIAsset[];
  onClickCard: (asset: GCIAsset) => void;
}

export default function DataGrid({ assets, onClickCard }: DataGridProps) {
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
        <DataCard key={asset.id} asset={asset} onClick={onClickCard} />
      ))}
    </div>
  );
}
