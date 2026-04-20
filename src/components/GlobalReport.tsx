import { useMemo } from 'react';
import { GCIAnomaly, ContainmentStatus } from '../types';

interface GlobalReportProps {
  anomalies: GCIAnomaly[];
  onSelectAnomaly: (anomaly: GCIAnomaly) => void;
}

const statusOrder: Record<ContainmentStatus, number> = {
  'UNCONTAINED': 0,
  'MONITORED': 1,
  'CONTAINED': 2,
  'PROTECTED': 3,
  'SEALED': 4,
  'NEUTRALIZED': 5,
  'DECEASED': 6,
};

const statusColors: Record<ContainmentStatus, string> = {
  'CONTAINED': 'text-gci-status-contained',
  'UNCONTAINED': 'text-gci-status-uncontained',
  'NEUTRALIZED': 'text-gci-status-neutralized',
  'MONITORED': 'text-gci-status-monitored',
  'PROTECTED': 'text-gci-status-protected',
  'SEALED': 'text-gci-status-sealed',
  'DECEASED': 'text-gci-status-deceased',
};

function buildScalesString(a: GCIAnomaly): string {
  const parts: string[] = [];
  if (a.fractureScale) parts.push(`FRC: ${a.fractureScale}`);
  if (a.velvetScale) parts.push(`VLV: ${a.velvetScale}`);
  if (a.cosmicScale) parts.push(`CSM: ${a.cosmicScale}`);
  if (a.tellerGearsScale) parts.push(`T-G: ${a.tellerGearsScale}`);
  if (a.pScale) parts.push(`P: ${a.pScale}`);
  if (a.solomonScale) parts.push(`SOL: ${a.solomonScale}`);
  if (a.threatLevel && parts.length === 0) parts.push(`THR: ${a.threatLevel}`);
  return parts.length > 0 ? parts.join(' | ') : '—';
}

export default function GlobalReport({ anomalies, onSelectAnomaly }: GlobalReportProps) {
  const totalCount = anomalies.length;
  const activeBreaches = useMemo(() => anomalies.filter(a => a.status === 'UNCONTAINED').length, [anomalies]);
  const neutralized = useMemo(() => anomalies.filter(a => a.status === 'NEUTRALIZED').length, [anomalies]);
  const maxFracture = useMemo(() => {
    let max = 0;
    anomalies.forEach(a => {
      if (a.fractureScale && a.fractureScale > max) max = a.fractureScale;
    });
    return max;
  }, [anomalies]);

  const sortedAnomalies = useMemo(() => {
    const getNum = (id: string) => {
      const m = id.match(/\d+/);
      return m ? parseInt(m[0], 10) : 0;
    };
    return [...anomalies].sort((a, b) => getNum(a.id) - getNum(b.id));
  }, [anomalies]);

  const veilNominal = activeBreaches === 0;

  return (
    <div className="space-y-6">

      {/* A. System Status Header */}
      <div className={`border p-4 flex items-center space-x-3 ${veilNominal ? 'border-gci-status-contained' : 'border-gci-danger'}`}>
        <span className={`inline-block w-2.5 h-2.5 animate-blink ${veilNominal ? 'bg-gci-status-contained' : 'bg-gci-danger'}`}></span>
        {veilNominal ? (
          <span className="text-gci-status-contained uppercase font-bold tracking-widest text-sm">
            VEIL STATUS: NOMINAL
          </span>
        ) : (
          <span className="text-gci-danger uppercase font-bold tracking-widest text-sm animate-blink">
            VEIL STATUS: COMPROMISED - ACTIVE BREACH
          </span>
        )}
      </div>

      {/* B. Threat Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Cataloged ACs" value={String(totalCount)} />
        <StatCard
          label="Active Breaches"
          value={String(activeBreaches)}
          valueClass={activeBreaches > 0 ? 'text-gci-danger' : 'text-gci-textMain'}
        />
        <StatCard label="Neutralized Threats" value={String(neutralized)} />
        <StatCard label="Max Fracture Threat" value={maxFracture > 0 ? `Level ${maxFracture}` : 'N/A'} />
      </div>

      {/* Live Feed Ticker */}
      <div className="border border-gci-border overflow-hidden bg-gci-main">
        <div className="ticker-scroll whitespace-nowrap text-xs text-gci-accent uppercase tracking-widest py-2 font-bold">
          <span className="inline-block px-8">GCI GLOBAL NETWORK SECURE</span>
          <span className="inline-block px-8">//</span>
          <span className="inline-block px-8">REALITY ANCHORS ONLINE</span>
          <span className="inline-block px-8">//</span>
          <span className="inline-block px-8">MONITORING RIFT ZONES</span>
          <span className="inline-block px-8">//</span>
          <span className="inline-block px-8">GCI GLOBAL NETWORK SECURE</span>
          <span className="inline-block px-8">//</span>
          <span className="inline-block px-8">REALITY ANCHORS ONLINE</span>
          <span className="inline-block px-8">//</span>
          <span className="inline-block px-8">MONITORING RIFT ZONES</span>
          <span className="inline-block px-8">//</span>
        </div>
      </div>

      {/* C. Master AC Index */}
      <div className="border border-gci-border bg-gci-panel p-6 shadow-xl">
        <h2 className="text-xl font-bold uppercase text-gci-textMuted border-b border-gci-border pb-2 mb-4 tracking-widest">
          Master AC Index
        </h2>

        {sortedAnomalies.length === 0 ? (
          <div className="text-center p-8 border border-dashed border-gci-border bg-gci-main">
            <p className="text-gci-textMuted uppercase tracking-widest text-sm font-bold">No anomalies in database.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-gci-border text-gci-textMuted text-xs uppercase tracking-widest">
                  <th className="text-left py-3 px-3">Designation</th>
                  <th className="text-left py-3 px-3">Subject Name</th>
                  <th className="text-left py-3 px-3">Category</th>
                  <th className="text-left py-3 px-3">Threat Scales</th>
                  <th className="text-left py-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedAnomalies.map(a => (
                  <tr key={a.id} onClick={() => onSelectAnomaly(a)} className="border-b border-gci-border hover:bg-[#1a1f29] transition-colors cursor-pointer">
                    <td className="py-2.5 px-3 text-gci-accent font-bold uppercase">{a.id}</td>
                    <td className="py-2.5 px-3 text-gci-textMain uppercase">{a.name}</td>
                    <td className="py-2.5 px-3 text-gci-textMuted uppercase">{a.category}</td>
                    <td className="py-2.5 px-3 text-gci-textMuted text-xs uppercase">{buildScalesString(a)}</td>
                    <td className={`py-2.5 px-3 font-bold uppercase tracking-wider ${statusColors[a.status]}`}>
                      {a.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="border border-gci-border bg-gci-panel p-4">
      <p className="text-[10px] uppercase text-gci-textMuted tracking-widest mb-2 font-bold">{label}</p>
      <p className={`text-2xl font-bold ${valueClass || 'text-gci-textMain'}`}>{value}</p>
    </div>
  );
}
