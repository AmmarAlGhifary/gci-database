import { useState, useEffect } from 'react';
import Header from './components/Header';
import TabNav from './components/TabNav';
import EntryForm from './components/EntryForm';
import Filters from './components/Filters';
import DataGrid from './components/DataGrid';
import CatalogEntryForm from './components/CatalogEntryForm';
import CatalogFilters from './components/CatalogFilters';
import CatalogDataGrid from './components/CatalogDataGrid';
import CatalogModal from './components/CatalogModal';
import GlobalReport from './components/GlobalReport';
import { GCIAsset, ClearanceLevel, Directorate, GCIAnomaly, ContainmentStatus, AnomalyCategory } from './types';
import { GCIStorage, StorageKeys } from './data/storage';
import { PERSONNEL_SEED } from './data/personnelSeed';
import { ANOMALY_SEED } from './data/anomalySeed';

export default function App() {
  const [activeTab, setActiveTab] = useState<'PERSONNEL' | 'AC_CATALOG' | 'GLOBAL_REPORT'>('PERSONNEL');

  // Personnel State
  const [assets, setAssets] = useState<GCIAsset[]>(() =>
    GCIStorage.load<GCIAsset[]>(StorageKeys.PERSONNEL, PERSONNEL_SEED)
  );
  const [filterLevel, setFilterLevel] = useState<ClearanceLevel | 'ALL'>('ALL');
  const [filterDirectorate, setFilterDirectorate] = useState<Directorate | 'ALL'>('ALL');

  // Anomaly State
  const [anomalies, setAnomalies] = useState<GCIAnomaly[]>(() =>
    GCIStorage.load<GCIAnomaly[]>(StorageKeys.ANOMALIES, ANOMALY_SEED)
  );
  const [acSearch, setAcSearch] = useState('');
  const [acStatus, setAcStatus] = useState<ContainmentStatus | 'ALL'>('ALL');
  const [acCategory, setAcCategory] = useState<AnomalyCategory | 'ALL'>('ALL');
  const [selectedAnomaly, setSelectedAnomaly] = useState<GCIAnomaly | null>(null);

  useEffect(() => GCIStorage.save(StorageKeys.PERSONNEL, assets), [assets]);
  useEffect(() => GCIStorage.save(StorageKeys.ANOMALIES, anomalies), [anomalies]);

  // Personnel Handlers
  const handleAddAsset = (asset: GCIAsset) => setAssets(prev => [...prev, asset]);
  const handlePurgeAsset = (id: string) => setAssets(prev => prev.filter(a => a.id !== id));

  // Anomaly Handlers
  const handleAddAnomaly = (anomaly: GCIAnomaly) => setAnomalies(prev => [...prev, anomaly]);
  const handlePurgeAnomaly = (id: string) => {
    setAnomalies(prev => prev.filter(a => a.id !== id));
    setSelectedAnomaly(null);
  };

  // Personnel Filtering
  const filteredAssets = assets.filter(a => {
    const levelMatch = filterLevel === 'ALL' || a.level === filterLevel;
    const dirMatch = filterDirectorate === 'ALL' || a.directorate === filterDirectorate;
    return levelMatch && dirMatch;
  });
  const sortedAssets = [...filteredAssets].sort((a, b) => {
    if (a.level !== b.level) {
      return b.level.localeCompare(a.level);
    }
    return b.timestamp - a.timestamp;
  });

  // Anomaly Filtering
  const filteredAnomalies = anomalies.filter(a => {
    const statusMatch = acStatus === 'ALL' || a.status === acStatus;
    const categoryMatch = acCategory === 'ALL' || a.category === acCategory;
    const searchMatch = !acSearch ||
      a.name.toLowerCase().includes(acSearch.toLowerCase()) ||
      a.id.toLowerCase().includes(acSearch.toLowerCase());
    return statusMatch && categoryMatch && searchMatch;
  });

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-4">
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'PERSONNEL' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <EntryForm onAdd={handleAddAsset} />
          </div>
          <div className="lg:col-span-8 space-y-4 border border-gci-border bg-gci-panel p-6 shadow-xl">
            <h2 className="text-xl font-bold uppercase text-gci-textMuted border-b border-gci-border pb-2 mb-4 tracking-widest">
              Database Viewer
            </h2>
            <Filters
              level={filterLevel}
              setLevel={setFilterLevel}
              directorate={filterDirectorate}
              setDirectorate={setFilterDirectorate}
            />
            <DataGrid assets={sortedAssets} onPurge={handlePurgeAsset} />
          </div>
        </div>
      )}

      {activeTab === 'AC_CATALOG' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <CatalogEntryForm onAdd={handleAddAnomaly} />
          </div>
          <div className="lg:col-span-8 space-y-4 border border-gci-border bg-gci-panel p-6 shadow-xl">
            <h2 className="text-xl font-bold uppercase text-gci-textMuted border-b border-gci-border pb-2 mb-4 tracking-widest">
              Anomaly Containment Directory
            </h2>
            <CatalogFilters
              search={acSearch} setSearch={setAcSearch}
              status={acStatus} setStatus={setAcStatus}
              category={acCategory} setCategory={setAcCategory}
            />
            <CatalogDataGrid anomalies={filteredAnomalies} onClickCard={setSelectedAnomaly} />
          </div>
        </div>
      )}

      {activeTab === 'GLOBAL_REPORT' && (
        <GlobalReport anomalies={anomalies} onSelectAnomaly={setSelectedAnomaly} />
      )}

      {selectedAnomaly && (
        <CatalogModal
          anomaly={selectedAnomaly}
          onClose={() => setSelectedAnomaly(null)}
          onPurge={handlePurgeAnomaly}
        />
      )}
    </div>
  );
}
