import { memo } from 'react';

export const FeaturesGrid = memo(function FeaturesGrid({ formComponent }: { formComponent: React.ReactNode }) {
  return (
    <div className="w-full mt-10">
      <style>{`
        @keyframes orbit-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes breathe-glow {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px hsl(var(--primary)/0.1); }
          50% { transform: scale(1.05); box-shadow: 0 0 35px hsl(var(--primary)/0.3); }
        }
        @keyframes ripple-expand {
          0% { transform: scale(0.8); opacity: 0.6; border-width: 1px; }
          100% { transform: scale(2.5); opacity: 0; border-width: 0px; }
        }
        @keyframes dot-handoff {
          0%, 100% { opacity: 0.3; r: 2px; fill: hsl(var(--primary)); }
          50% { opacity: 1; r: 3.5px; fill: hsl(var(--primary)); }
        }
        @keyframes flowData {
          0% { stroke-dashoffset: 120; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @keyframes breatheDiamond {
          0%, 100% { transform: rotate(45deg) scale(1); box-shadow: 0 0 30px hsl(var(--primary)/0.3); border-color: hsl(var(--primary)/0.3); }
          50% { transform: rotate(45deg) scale(1.05); box-shadow: 0 0 50px hsl(var(--primary)/0.5); border-color: hsl(var(--primary)/0.6); }
        }
        @keyframes orbitSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes shimmer-lock {
          0%, 100% { opacity: 0.4; border-color: hsl(var(--border)/0.5); transform: scale(1); }
          50% { opacity: 0.8; border-color: hsl(var(--border)); transform: scale(1.05); }
        }
        @keyframes active-pulse {
          0%, 100% { box-shadow: 0 0 20px hsl(var(--primary)/0.4); transform: scale(1); border-color: hsl(var(--primary)/0.1); }
          50% { box-shadow: 0 0 35px hsl(var(--primary)/0.6); transform: scale(1.02); border-color: hsl(var(--primary)/0.5); }
        }
        @keyframes scan-sweep {
          0% { transform: translateY(-150%) rotate(15deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(250%) rotate(15deg); opacity: 0; }
        }
        @keyframes bg-pulse-soft {
          0%, 100% { opacity: 0.15; transform: translate(-50%, -50%) scale(0.9); }
          50% { opacity: 0.25; transform: translate(-50%, -50%) scale(1.1); }
        }
        @keyframes progress-spin { 0% { stroke-dashoffset: 100; } 100% { stroke-dashoffset: 25; } }
        @keyframes drift-vertical-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes drift-vertical-reverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes signal-flow { 0% { stroke-dashoffset: 20; opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.6; } }
        @keyframes signal-pulse {
          0%, 100% { stroke-width: 1; opacity: 0.2; }
          50% { stroke-width: 1.5; opacity: 0.8; stroke: hsl(var(--primary)); }
        }
        @keyframes node-activate {
          0%, 90%, 100% { fill: white; r: 3px; filter: none; }
          92% { fill: hsl(var(--primary)); r: 4.5px; filter: drop-shadow(0 0 8px hsl(var(--primary)/0.8)); }
          95% { fill: hsl(var(--primary)); r: 4px; }
        }
        @keyframes grid-pan-diagonal { 0% { background-position: 0% 0%; } 100% { background-position: 100px 100px; } }
      `}</style>

      {/* Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="w-full h-full flex items-stretch">
          <div className="w-full">
            {formComponent}
          </div>
        </div>
        {/* Card 1: Decentralized Identity */}
        <div className="group flex flex-col overflow-hidden hover:border-primary/50 transition-all duration-500 bg-card border-border border rounded-3xl p-8 relative justify-between h-full">
          <div className="relative h-48 w-full flex items-center justify-center mb-6 overflow-visible">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-50 rounded-full blur-3xl transform scale-75"></div>
            <div className="absolute w-16 h-16 rounded-full border border-primary/30 z-0" style={{ animation: 'ripple-expand 4s cubic-bezier(0, 0, 0.2, 1) infinite' }}></div>

            <svg className="w-full h-full text-primary/20 z-10" viewBox="0 0 200 200" fill="none">
              <g style={{ transformOrigin: '100px 100px', animation: 'orbit-slow 12s linear infinite' }}>
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" className="opacity-30"></circle>
                <circle cx="100" cy="20" r="3" fill="hsl(var(--primary))" className="drop-shadow-[0_0_8px_hsl(var(--primary)/0.8)]"></circle>
                <circle cx="180" cy="100" r="2.5" fill="hsl(var(--primary))" className="opacity-60"></circle>
                <circle cx="20" cy="100" r="2.5" fill="hsl(var(--primary))" className="opacity-60"></circle>
              </g>

              <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1" className="opacity-40"></circle>
              <circle cx="100" cy="50" r="2" fill="hsl(var(--primary))" style={{ animation: 'dot-handoff 3s ease-in-out infinite', animationDelay: '0s' }}></circle>
              <circle cx="150" cy="100" r="2" fill="hsl(var(--primary))" style={{ animation: 'dot-handoff 3s ease-in-out infinite', animationDelay: '1s' }}></circle>
              <circle cx="100" cy="150" r="2" fill="hsl(var(--primary))" style={{ animation: 'dot-handoff 3s ease-in-out infinite', animationDelay: '2s' }}></circle>
              <circle cx="50" cy="100" r="2" fill="hsl(var(--primary))" style={{ animation: 'dot-handoff 3s ease-in-out infinite', animationDelay: '3s' }}></circle>
            </svg>

            <div className="absolute flex items-center justify-center w-16 h-16 bg-background rounded-full border border-border z-20" style={{ animation: 'breathe-glow 4s ease-in-out infinite' }}>
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-sm"></div>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="text-foreground relative z-10">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl font-display font-medium text-foreground text-left">
              Smart Task Automation
            </h3>
            <p className="text-sm font-light text-muted-foreground text-left mt-2">
              Eliminate busywork and ensure projects move forward with intelligent task dependencies and automated agents.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-6">
        {/* Card 2: Blockchain Integration */}
        <div className="group flex flex-col overflow-hidden hover:border-primary/50 transition-all duration-500 bg-card border-border border rounded-3xl p-8 relative justify-between h-full">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-700"></div>

          <div className="relative h-48 w-full flex items-center justify-center mb-6 overflow-visible">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" fill="none" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="flowGradientLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0"></stop>
                  <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1"></stop>
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0"></stop>
                </linearGradient>
                <linearGradient id="flowGradientRight" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0"></stop>
                  <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1"></stop>
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0"></stop>
                </linearGradient>
              </defs>

              <path d="M50 100 L120 100 L150 70" stroke="currentColor" strokeWidth="1" className="text-border"></path>
              <path d="M350 100 L280 100 L250 130" stroke="currentColor" strokeWidth="1" className="text-border"></path>

              <path d="M50 100 L120 100 L150 70" stroke="url(#flowGradientLeft)" strokeWidth="2" strokeLinecap="round" strokeDasharray="120" strokeDashoffset="120" style={{ animation: 'flowData 3s cubic-bezier(0.4, 0, 0.2, 1) infinite' }}></path>
              <path d="M350 100 L280 100 L250 130" stroke="url(#flowGradientRight)" strokeWidth="2" strokeLinecap="round" strokeDasharray="120" strokeDashoffset="120" style={{ animation: 'flowData 3s cubic-bezier(0.4, 0, 0.2, 1) infinite', animationDelay: '1.5s' }}></path>

              <g transform="translate(50 100) rotate(45)">
                <rect x="-10" y="-10" width="20" height="20" className="fill-background stroke-border group-hover:stroke-primary/50 transition-colors duration-300"></rect>
                <circle cx="0" cy="0" r="2" fill="hsl(var(--primary))" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"></circle>
              </g>
              <g transform="translate(350 100) rotate(45)">
                <rect x="-10" y="-10" width="20" height="20" className="fill-background stroke-border group-hover:stroke-primary/50 transition-colors duration-300"></rect>
                <circle cx="0" cy="0" r="2" fill="hsl(var(--primary))" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"></circle>
              </g>
            </svg>

            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-primary blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="w-24 h-24 border border-primary/30 bg-primary/10 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-[0_0_30px_hsl(var(--primary)/0.3)] z-10 relative overflow-hidden" style={{ animation: 'breatheDiamond 4s ease-in-out infinite' }}>
                <div className="w-12 h-12 border border-primary/50 rounded-lg flex items-center justify-center bg-primary/5 relative z-20">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))]"></div>
                </div>
                <div className="absolute inset-0 z-10 opacity-30" style={{ animation: 'orbitSpin 8s linear infinite' }}>
                  <div className="w-full h-full rounded-2xl border-t border-r border-primary/40"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl font-display font-medium text-foreground text-left group-hover:text-primary transition-colors duration-300">
              Seamless App Integration
            </h3>
            <p className="text-sm font-light text-muted-foreground text-left mt-2 transition-colors duration-300">
              Connect via custom endpoints with your existing stack, centralizing data and communication in one place for total visibility.
            </p>
          </div>
        </div>

        {/* Card 3: Asset Management */}
        <div className="group flex flex-col overflow-hidden hover:border-primary/50 transition-all duration-500 bg-card border-border border rounded-3xl p-8 relative justify-between h-full">
          <div className="flex w-full h-48 mb-6 relative items-center justify-center">
            <div className="flex items-center gap-4 relative">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 blur-[60px] rounded-full pointer-events-none" style={{ animation: 'bg-pulse-soft 4s ease-in-out infinite' }}></div>

              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground" style={{ animation: 'shimmer-lock 4s ease-in-out infinite', animationDelay: '0s' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground" style={{ animation: 'shimmer-lock 4s ease-in-out infinite', animationDelay: '1s' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>

              <div className="relative w-20 h-20 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)] z-10 border border-primary/30 ring-4 ring-background" style={{ animation: 'active-pulse 3s ease-in-out infinite' }}>
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="w-full h-1/3 bg-gradient-to-b from-white/0 via-white/40 to-white/0 absolute top-0 left-0" style={{ animation: 'scan-sweep 3s ease-in-out infinite' }}></div>
                </div>

                <svg className="absolute inset-0 w-full h-full -rotate-90 p-1" viewBox="0 0 36 36">
                  <path className="text-primary-foreground/20" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2"></path>
                  <path className="text-primary-foreground drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'progress-spin 1.5s ease-out forwards' }}></path>
                </svg>

                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>

                <div className="absolute -bottom-3 bg-background text-foreground border border-border px-2 py-0.5 rounded-full flex items-center gap-1 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[9px] font-mono tracking-wider font-bold">
                    ACTIVE
                  </span>
                </div>
              </div>

              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground" style={{ animation: 'shimmer-lock 4s ease-in-out infinite', animationDelay: '2s' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground" style={{ animation: 'shimmer-lock 4s ease-in-out infinite', animationDelay: '3s' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl font-display font-medium text-foreground text-left">
              Real-Time Tracking & Health
            </h3>
            <p className="text-sm font-light text-muted-foreground text-left mt-2">
              Monitor project health in real-time, ensuring transparency, accountability, and speed across all teams.
            </p>
          </div>
        </div>

        {/* Card 4: Scalability */}
        <div className="group flex flex-col overflow-hidden hover:border-primary/50 transition-all duration-500 bg-card border-border border rounded-3xl p-8 relative justify-between h-full">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)', backgroundSize: '40px 40px', transform: 'scale(1.5) rotate(15deg)', animation: 'grid-pan-diagonal 60s linear infinite' }}></div>

          <div className="relative h-48 w-full flex items-center justify-center mb-6 z-10">
            <svg className="w-full h-full text-muted-foreground/30" viewBox="0 0 200 200" fill="none">
              <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="1"></line>
              <line x1="60" y1="20" x2="60" y2="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'signal-flow 3s linear infinite' }}></line>
              <line x1="140" y1="20" x2="140" y2="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'signal-flow 4s linear infinite reverse' }}></line>

              <g style={{ animation: 'drift-vertical-slow 7s ease-in-out infinite' }}>
                <path d="M60 80 C 80 80, 80 100, 100 100" stroke="currentColor" strokeWidth="1" style={{ animation: 'signal-pulse 5s ease-in-out infinite 0s' }}></path>
                <circle cx="60" cy="80" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 0.5s' }}></circle>
              </g>

              <g style={{ animation: 'drift-vertical-reverse 8s ease-in-out infinite 1s' }}>
                <path d="M100 60 C 120 60, 120 80, 140 80" stroke="currentColor" strokeWidth="1" style={{ animation: 'signal-pulse 5s ease-in-out infinite 2.5s' }}></path>
                <circle cx="140" cy="80" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 3s' }}></circle>
              </g>

              <g style={{ animation: 'drift-vertical-slow 6s ease-in-out infinite 2s' }}>
                <path d="M100 120 C 80 120, 80 140, 60 140" stroke="currentColor" strokeWidth="1" style={{ animation: 'signal-pulse 5s ease-in-out infinite 1.5s' }}></path>
                <circle cx="60" cy="140" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 5.5s' }}></circle>
              </g>

              <circle cx="100" cy="60" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 0s' }}></circle>
              <circle cx="100" cy="100" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 2s' }}></circle>
              <circle cx="100" cy="150" r="3" fill="hsl(var(--foreground))" style={{ animation: 'node-activate 8s ease-in-out infinite 4s' }}></circle>

              <circle cx="120" cy="40" r="1" fill="hsl(var(--primary))" className="opacity-50" style={{ animation: 'drift-vertical-reverse 10s ease-in-out infinite' }}></circle>
              <circle cx="80" cy="160" r="1" fill="hsl(var(--primary))" className="opacity-50" style={{ animation: 'drift-vertical-slow 9s ease-in-out infinite' }}></circle>
            </svg>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl font-display font-medium text-foreground text-left">
              Enterprise Scalability
            </h3>
            <p className="text-sm font-light text-muted-foreground text-left mt-2">
              The platform expands with you, effortlessly handling thousands of users and vast data queries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
