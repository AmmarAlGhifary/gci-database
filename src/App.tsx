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

const INITIAL_SEED: GCIAsset[] = [
  { "id": "07-01", "title": "The Prince", "level": "L7", "directorate": "O13 Council", "description": "Chair of the O13 Council; pre‑Veil bloodline; assumed 07‑1 in 1976; strategic direction and external relations.", "timestamp": 1514764800 },
  { "id": "07-02", "title": "The Source (Dr. Miriam Andelson)", "level": "L7", "directorate": "O13 Council", "description": "Last surviving original Philosopher; Triple Threat (Metahuman S‑3, Awakened G‑5, P‑User P‑5); temporal authority.", "timestamp": 1514764800 },
  { "id": "07-03", "title": "The Warden (Stanislav Petrov)", "level": "L7", "directorate": "O13 Council", "description": "Former Soviet officer; global containment oversight and site security.", "timestamp": 1514764800 },
  { "id": "07-04", "title": "[REDACTED]", "level": "L7", "directorate": "O13 Council", "description": "Identity and portfolio sealed by Council order.", "timestamp": 1514764800 },
  { "id": "07-05", "title": "The Spirit (Mr. Kangiten)", "level": "L7", "directorate": "O13 Council", "description": "Japanese Awakened (G‑5); esoteric affairs and GOI liaison for East Asia.", "timestamp": 1514764800 },
  { "id": "07-06", "title": "The Banker (Roberto Calvi)", "level": "L7", "directorate": "O13 Council", "description": "Former Vatican banker; oversees GCI financial operations and black budgets.", "timestamp": 1514764800 },
  { "id": "07-07", "title": "The Weaver (Mei Li Shen)", "level": "L7", "directorate": "O13 Council", "description": "Former PLA intelligence officer; directs Intelligence & Information Directorate and counter‑intelligence.", "timestamp": 1514764800 },
  { "id": "07-08", "title": "The Oracle (Fatima Al‑Ayed)", "level": "L7", "directorate": "O13 Council", "description": "Precognitive Awakened (G‑4); Rift forecasting and WHISPER liaison.", "timestamp": 1514764800 },
  { "id": "07-09", "title": "The Architect (Qian Xuesen)", "level": "L7", "directorate": "O13 Council", "description": "Rocket scientist; oversees paratech development and Aethersphere Orbital Array.", "timestamp": 1514764800 },
  { "id": "07-10", "title": "The Mastermind (William Colby)", "level": "L7", "directorate": "O13 Council", "description": "Former CIA director; commands all field operations and BLACK‑CROWN assets.", "timestamp": 1514764800 },
  { "id": "07-11", "title": "The Surgeon (Dr. Sylvia Vossen)", "level": "L7", "directorate": "O13 Council", "description": "Neurosurgeon and biological anomalies specialist; medical oversight for P‑Users and metahumans.", "timestamp": 1514764800 },
  { "id": "07-12", "title": "The Shepherd (Sir Farras Redwood)", "level": "L7", "directorate": "O13 Council", "description": "Former colonial administrator; oversees Containment & Site Management and Project Ocean‑Shield.", "timestamp": 1514764800 },
  { "id": "07-13", "title": "The Ghost (Howard Hughes)", "level": "L7", "directorate": "O13 Council", "description": "Reclusive industrialist; directs deep cover operations and O, Inc. Media Group.", "timestamp": 1514764800 },
  { "id": "EXEC-01", "title": "Ahmad Lustrfia (AL)", "level": "L6", "directorate": "Executive Command", "description": "Chairperson of the GCI; CEO of O, Inc.; designated heir to the Source.", "timestamp": 1514764800 },
  { "id": "EXEC-02", "title": "Lian Shao", "level": "L6", "directorate": "Executive Command", "description": "Director‑General; oversees inter‑directorate coordination and strategic planning.", "timestamp": 1514764800 },
  { "id": "EXEC-03", "title": "Elias Voss", "level": "L5", "directorate": "Executive Command", "description": "Deputy Director‑General; former RRT‑34 commander; focus on operational readiness.", "timestamp": 1514764800 },
  { "id": "OPS-01", "title": "Robert Strong", "level": "L6", "directorate": "Specialized Divisions (KILLGOD)", "description": "Commander of KILLGOD Division; known as 'The God‑Seeker'.", "timestamp": 1514764800 },
  { "id": "RND-01", "title": "Dr. Robert Zeins (Gears)", "level": "L5", "directorate": "Research & Development", "description": "Senior Researcher; inventor of Reality Anchors; co‑creator of Teller‑Gears Scale.", "timestamp": 1514764800 },
  { "id": "RND-02", "title": "Dr. Mel Buenoviere (Bright)", "level": "L5", "directorate": "Research & Development", "description": "Senior Researcher; bound to AC‑963 (immortal); co‑author of Gunners Protocol.", "timestamp": 1514764800 },
  { "id": "RND-03", "title": "Dr. Miller A.", "level": "L4", "directorate": "Research & Development", "description": "Senior P‑User researcher; refined P‑Scale and Kafka Counters.", "timestamp": 1514764800 },
  { "id": "IID-01", "title": "Mallory Senior", "level": "L4", "directorate": "Intelligence & Information", "description": "Memetic analyst; neutralized GOI‑234 (Hot, Too Hot For You).", "timestamp": 1514764800 },
  { "id": "CSM-01", "title": "Director C.", "level": "L5", "directorate": "Containment & Site Management", "description": "Site Director of Site‑01; oldest active GCI official.", "timestamp": 1514764800 },
  { "id": "ADMIN-01", "title": "Director Z.", "level": "L4", "directorate": "Containment & Site Management", "description": "Site Director of Site‑19; known as 'The Zookeeper'.", "timestamp": 1514764800 },
  { "id": "LOG-01", "title": "Marcus Webb", "level": "L5", "directorate": "Executive Command (Chief of Staff)", "description": "Former Deputy Chief of Staff; manages Executive Command administration.", "timestamp": 1514764800 },
  { "id": "OINC-01", "title": "David O. (deceased)", "level": "L6", "directorate": "O, Inc.", "description": "Founder of O, Inc.; disappeared in AC‑5552 incident (1976).", "timestamp": 1514764800 }
];

const INITIAL_ANOMALIES: GCIAnomaly[] = [
  {
    id: "AC-001", name: "The 'I'", clearance: "L7", status: "CONTAINED", category: "Awakened",
    threatLevel: "Existential", tellerGearsScale: "G-7",
    summary: "Self-aware memetic construct of individual consciousness.",
    description: "A profound cognitive anomaly that alters the perception of self. Its true nature is restricted to O13 Council.",
    containmentProcedures: "Information hazard. Do not perceive directly. Do not record.", timestamp: Date.now()
  },
  {
    id: "AC-666", name: "Azazel", clearance: "L6", status: "NEUTRALIZED", category: "Entity",
    threatLevel: "C-5", cosmicScale: "C-5",
    summary: "Extradimensional entity from the Abyss; primary threat at Jerusalem-7.",
    description: "Hostile extradimensional force responsible for the Rift Era.",
    containmentProcedures: "Neutralized by The Source in 2022. Area monitored via Reality Anchors.", timestamp: Date.now()
  },
  {
    id: "AC-3430", name: "The Creator", clearance: "L7", status: "CONTAINED", category: "Awakened",
    fractureScale: 10,
    summary: "Entity that caused the biblical Flood; contained voluntarily.",
    description: "Reality-warper capable of global ecological reset.",
    containmentProcedures: "Housed in specialized theological containment. Consult Ethics Committee before interaction.", timestamp: Date.now()
  },
  {
    id: "AC-924", name: "Wouldyouliketoplayagame.pptx", clearance: "L4", status: "CONTAINED", category: "Object",
    summary: "Sentient PowerPoint file that induces suicidal ideation.",
    description: "Digital artifact that manipulates local networks and viewer psychology.",
    containmentProcedures: "Kept on an air-gapped terminal at Site-12. No network access permitted.", timestamp: Date.now()
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'PERSONNEL' | 'AC_CATALOG' | 'GLOBAL_REPORT'>('PERSONNEL');

  // Personnel State
  const [assets, setAssets] = useState<GCIAsset[]>(() => {
    const saved = localStorage.getItem('gci-assets-ts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load local storage", e);
      }
    }
    return INITIAL_SEED;
  });
  const [filterLevel, setFilterLevel] = useState<ClearanceLevel | 'ALL'>('ALL');
  const [filterDirectorate, setFilterDirectorate] = useState<Directorate | 'ALL'>('ALL');

  // Anomaly State
  const [anomalies, setAnomalies] = useState<GCIAnomaly[]>(() => {
    const saved = localStorage.getItem('gciAnomalyDatabase');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load local storage", e);
      }
    }
    return INITIAL_ANOMALIES;
  });
  const [acSearch, setAcSearch] = useState('');
  const [acStatus, setAcStatus] = useState<ContainmentStatus | 'ALL'>('ALL');
  const [acCategory, setAcCategory] = useState<AnomalyCategory | 'ALL'>('ALL');
  const [selectedAnomaly, setSelectedAnomaly] = useState<GCIAnomaly | null>(null);

  useEffect(() => {
    localStorage.setItem('gci-assets-ts', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('gciAnomalyDatabase', JSON.stringify(anomalies));
  }, [anomalies]);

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
        <GlobalReport anomalies={anomalies} />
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
