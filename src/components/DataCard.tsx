import { GCIAsset } from '../types';

interface DataCardProps {
  asset: GCIAsset;
  onClick: (asset: GCIAsset) => void;
}

const levelColors: Record<string, string> = {
  'L7': 'border-l-gci-level7 text-gci-level7',
  'L6': 'border-l-gci-level6 text-gci-level6',
  'L5': 'border-l-gci-level5 text-gci-level5',
  'L4': 'border-l-gci-level4 text-gci-level4',
  'L3': 'border-l-gci-level3 text-gci-level3',
  'L2': 'border-l-gci-level2 text-gci-level2',
  'L1': 'border-l-gci-level1 text-gci-level1',
};

export default function DataCard({ asset, onClick }: DataCardProps) {
  const levelStyle = levelColors[asset.level] || 'border-l-gci-border text-white';

  return (
    <div
      onClick={() => onClick(asset)}
      className={`relative bg-gci-main border-y border-r border-l-4 border-y-gci-border border-r-gci-border ${levelStyle.split(' ')[0]} p-4 hover:border-r-gci-accent/50 hover:border-y-gci-accent/50 transition-colors cursor-pointer group`}
    >
      <h3 className="text-lg font-bold mb-1 text-gci-textMain">{asset.title}</h3>
      <div className="flex items-center space-x-2 text-xs mb-3 font-mono">
        <span className={`${levelStyle.split(' ')[1]} font-bold`}>[{asset.level}]</span>
        <span className="text-gci-textMuted">//</span>
        <span className="text-gci-textMuted uppercase">{asset.directorate}</span>
      </div>

      <p className="text-sm text-gci-textMain whitespace-pre-wrap leading-relaxed">
        {asset.description}
      </p>
    </div>
  );
}
