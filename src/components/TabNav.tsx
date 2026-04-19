type TabId = 'PERSONNEL' | 'AC_CATALOG' | 'GLOBAL_REPORT';

interface TabNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'PERSONNEL', label: 'Personnel Assets' },
  { id: 'AC_CATALOG', label: 'AC Catalog' },
  { id: 'GLOBAL_REPORT', label: 'Global Report' },
];

export default function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <div className="flex space-x-6 border-b border-gci-border mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`pb-2 uppercase font-bold tracking-widest text-sm transition-colors ${
            activeTab === tab.id
              ? 'text-gci-accent border-b-2 border-gci-accent glow-bottom'
              : 'text-gci-textMuted hover:text-gci-textMain'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
