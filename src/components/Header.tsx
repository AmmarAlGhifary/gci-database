import { Terminal, Lock } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-gci-border pb-4 mb-4 flex justify-between items-end">
      <div className="flex items-center space-x-3">
        <Lock className="w-8 h-8 text-gci-accent" />
        <div>
          <h1 className="text-3xl uppercase tracking-[0.2em] font-bold text-gci-accent flex items-center">
            Global Containment Initiative
          </h1>
          <div className="text-xs text-gci-textMuted tracking-[0.3em] uppercase mt-1 flex items-center">
            Asset Log // Secure Connection
            <span className="w-2 h-4 bg-gci-accent ml-2 animate-blink transform rotate-0 block"></span>
          </div>
        </div>
      </div>
      <div>
        <Terminal className="w-6 h-6 text-gci-textMuted" />
      </div>
    </header>
  );
}
