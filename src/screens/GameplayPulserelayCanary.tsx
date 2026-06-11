// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Gameplay - PulseRelay Canary
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Pause, Power, RefreshCcw, Settings, Wifi } from "lucide-react";


export type GameplayPulserelayCanaryActionId = "pause-1" | "replay-2" | "settings-3" | "initiate-routing-4" | "resume-link-5" | "abort-sequence-6";

export interface GameplayPulserelayCanaryProps {
  actions?: Partial<Record<GameplayPulserelayCanaryActionId, () => void>>;
  runtime?: { player?: { lane?: number; position?: number }; obstacles?: Array<{ lane?: number; position?: number }>; shards?: Array<{ lane?: number; position?: number }>; score?: number; energy?: number; lives?: number; paused?: boolean };

}

export function GameplayPulserelayCanary({ actions, runtime }: GameplayPulserelayCanaryProps) {
  void runtime;
  return (
    <>
      {/* 1. Background Layer (Grid & Base Void) */}
      <div className="absolute inset-0 grid-bg pointer-events-none z-0"></div>
      {/* Optional: Atmospheric ambient glow behind everything */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-fixed-dim/5 rounded-full blur-[120px] pointer-events-none z-0 w-[calc(100vw-48px)] max-w-[360px] aspect-square md:w-[800px] md:h-[800px] md:max-w-none"></div>
      {/* 2. Playfield Canvas (The 'Game') */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 800" width="100%">
      <defs>
      <filter height="200%" id="neon-glow" width="200%" x="-50%" y="-50%">
      <feGaussianBlur in="SourceGraphic" result="blur1" stddeviation="4"></feGaussianBlur>
      <feGaussianBlur in="SourceGraphic" result="blur2" stddeviation="8"></feGaussianBlur>
      <feMerge>
      <feMergeNode in="blur2"></feMergeNode>
      <feMergeNode in="blur1"></feMergeNode>
      <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
      </filter>
      <filter height="200%" id="neon-glow-secondary" width="200%" x="-50%" y="-50%">
      <feGaussianBlur in="SourceGraphic" result="blur1" stddeviation="4"></feGaussianBlur>
      <feGaussianBlur in="SourceGraphic" result="blur2" stddeviation="8"></feGaussianBlur>
      <feMerge>
      <feMergeNode in="blur2"></feMergeNode>
      <feMergeNode in="blur1"></feMergeNode>
      <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
      </filter>
      </defs>
      {/* Inactive/Background Rails */}
      <path className="text-surface-variant/40" d="M 100,400 L 300,400 L 450,250 L 800,250 L 950,400 L 1100,400" fill="none" stroke="currentColor" strokeWidth="2"></path>
      <path className="text-surface-variant/40" d="M 300,400 L 450,550 L 600,550 L 650,500" fill="none" stroke="currentColor" strokeWidth="2"></path>
      <path className="text-surface-variant/40" d="M 800,250 L 900,150 L 1100,150" fill="none" stroke="currentColor" strokeWidth="2"></path>
      <path className="text-surface-variant/40" d="M 600,550 L 800,550 L 950,400" fill="none" stroke="currentColor" strokeWidth="2"></path>
      {/* Active Rails (Base Lines) */}
      <path className="text-primary-fixed-dim/30" d="M 100,400 L 300,400 L 450,550 L 600,550" fill="none" filter="url(#neon-glow)" stroke="currentColor" strokeWidth="4"></path>
      <path className="text-secondary-fixed-dim/30" d="M 600,550 L 800,550 L 950,400 L 1100,400" fill="none" filter="url(#neon-glow-secondary)" stroke="currentColor" strokeWidth="4"></path>
      {/* Active Signals (Moving Packets) */}
      <path className="text-primary-fixed-dim signal-pulse" d="M 100,400 L 300,400 L 450,550 L 600,550" fill="none" filter="url(#neon-glow)" stroke="currentColor" strokeLinecap="round" strokeWidth="4"></path>
      <path className="text-secondary-fixed-dim signal-pulse-fast" d="M 600,550 L 800,550 L 950,400 L 1100,400" fill="none" filter="url(#neon-glow-secondary)" stroke="currentColor" strokeLinecap="round" strokeWidth="4"></path>
      {/* Junction Nodes */}
      {/* Inactive Nodes */}
      <rect className="text-surface-variant transform origin-[300px_400px] rotate-45" fill="currentColor" height="16" width="16" x="292" y="392"></rect>
      <rect className="text-surface-variant transform origin-[800px_250px] rotate-45" fill="currentColor" height="16" width="16" x="792" y="242"></rect>
      <rect className="text-surface-variant transform origin-[950px_400px] rotate-45" fill="currentColor" height="16" width="16" x="942" y="392"></rect>
      {/* Active Nodes (Glowing/Breathing) */}
      <rect className="text-primary-fixed-dim node-breath transform origin-[450px_550px]" fill="currentColor" height="16" width="16" x="442" y="542"></rect>
      <rect className="text-secondary-fixed-dim node-breath-delay transform origin-[600px_550px]" fill="currentColor" height="16" width="16" x="592" y="542"></rect>
      <rect className="text-secondary-fixed-dim node-breath transform origin-[800px_550px]" fill="currentColor" height="16" width="16" x="792" y="542"></rect>
      {/* End Points */}
      <circle className="text-primary-fixed-dim" cx="100" cy="400" fill="currentColor" filter="url(#neon-glow)" r="6"></circle>
      <circle className="text-secondary-fixed-dim" cx="1100" cy="400" fill="currentColor" filter="url(#neon-glow-secondary)" r="6"></circle>
      </svg>
      </div>
      {/* 3. TopAppBar (Shared Component JSON definition used here for frame) */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-edge h-16 bg-surface/10 backdrop-blur-md border-b border-outline-variant/15">
      <div className="font-display-lg text-headline-md tracking-tighter text-surface-tint drop-shadow-[0_0_8px_rgba(0,219,231,0.5)]">
                  PULSERELAY_CANARY
              </div>
      <div className="flex items-center gap-unit">
      <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-primary/10 hover:text-primary-fixed-dim transition-colors duration-300 pointer-events-auto active:scale-95" id="btn-pause" type="button" aria-label="Pause" data-action-id="pause-1" onClick={actions?.["pause-1"]}>
      <Pause  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-primary/10 hover:text-primary-fixed-dim transition-colors duration-300 pointer-events-auto active:scale-95" type="button" aria-label="Replay" data-action-id="replay-2" onClick={actions?.["replay-2"]}>
      <RefreshCcw  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-primary/10 hover:text-primary-fixed-dim transition-colors duration-300 pointer-events-auto active:scale-95" type="button" aria-label="Settings" data-action-id="settings-3" onClick={actions?.["settings-3"]}>
      <Settings  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* 4. HUD Panels (Corners) */}
      <div className="absolute inset-0 z-40 pointer-events-none">
      {/* Top Left: Score & Progress */}
      <div className="absolute top-[88px] left-margin-edge bg-surface-container-lowest/40 backdrop-blur-lg border border-outline-variant/30 rounded-lg p-hud-padding flex flex-col gap-2 pointer-events-auto shadow-lg min-w-[180px]">
      <div className="flex justify-between items-center w-full">
      <span className="font-label-caps text-label-caps text-tertiary-fixed-dim tracking-widest">STAGE: 04</span>
      <div className="w-2 h-2 rounded-sm bg-tertiary-fixed-dim animate-pulse shadow-[0_0_8px_rgba(255,186,32,0.6)]"></div>
      </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant/60">SCORE</span>
      <span className="font-stats-lg text-stats-lg text-primary-fixed-dim drop-shadow-[0_0_5px_rgba(0,219,231,0.6)] tracking-tight">12,450</span>
      </div>
      {/* Micro stats */}
      <div className="flex justify-between border-t border-outline-variant/20 pt-2 mt-1">
      <span className="font-label-caps text-label-caps text-on-surface-variant">MULTIPLIER</span>
      <span className="font-label-caps text-label-caps text-secondary-fixed-dim">x4.2</span>
      </div>
      </div>
      {/* Top Right: Signal Health */}
      <div className="absolute top-[88px] right-margin-edge bg-surface-container-lowest/40 backdrop-blur-lg border border-outline-variant/30 rounded-lg p-hud-padding flex flex-col gap-2 pointer-events-auto shadow-lg w-[220px]">
      <div className="flex justify-between items-center w-full">
      <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">SIGNAL STABILITY</span>
      <Wifi className="text-surface-tint text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      {/* Meter */}
      <div className="w-full h-[6px] bg-surface-variant rounded-full overflow-hidden mt-1 relative">
      {/* Glitch/noise effect could go here */}
      <div className="absolute top-0 left-0 h-full bg-surface-tint w-[78%] shadow-[0_0_10px_rgba(0,219,231,0.8)] transition-colors duration-500 ease-out"></div>
      </div>
      <div className="flex justify-between items-end">
      <span className="font-body-fixed text-[10px] text-on-surface-variant/50">NOMINAL</span>
      <span className="font-label-caps text-label-caps text-primary-fixed-dim">78%</span>
      </div>
      </div>
      {/* Bottom Center: Controls Hint */}
      <div className="absolute bottom-margin-edge left-1/2 -translate-x-1/2 flex items-center gap-gutter">
      <div className="bg-surface-container/60 backdrop-blur-md border border-outline-variant/40 rounded-full px-4 py-2 flex items-center gap-3 shadow-lg pointer-events-auto">
      <div className="flex items-center gap-1">
      <kbd className="bg-surface-variant/80 text-on-surface font-label-caps text-label-caps px-2 py-1 rounded shadow-inner border-b border-surface-bright">SPACE</kbd>
      <span className="font-label-caps text-label-caps text-on-surface-variant ml-1">FLIP JUNCTION</span>
      </div>
      <div className="w-px h-4 bg-outline-variant/50"></div>
      <div className="flex items-center gap-1">
      <kbd className="bg-surface-variant/80 text-on-surface font-label-caps text-label-caps px-2 py-1 rounded shadow-inner border-b border-surface-bright">R</kbd>
      <span className="font-label-caps text-label-caps text-on-surface-variant ml-1">RESTART</span>
      </div>
      </div>
      </div>
      </div>
      {/* 5. Game State Overlays (Start / Pause) */}
      {/* Start Screen Overlay (Visible initially to meet 'Start Game idle' requirement) */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md z-[100] flex flex-col items-center justify-center transition-opacity duration-500" id="start-overlay">
      <div className="font-label-caps text-label-caps text-secondary-fixed-dim tracking-[0.3em] mb-4">NODE CONNECTION LOST</div>
      <h1 className="font-display-lg text-[64px] leading-none text-surface-tint drop-shadow-[0_0_15px_rgba(0,219,231,0.4)] tracking-tighter mb-12">SYSTEM STANDBY</h1>
      <button className="btn-cyber relative border border-surface-tint/50 bg-surface-tint/5 text-surface-tint font-label-caps text-label-caps text-[14px] px-8 py-4 rounded-sm tracking-widest overflow-hidden group" id="btn-start" type="button" data-action-id="initiate-routing-4" onClick={actions?.["initiate-routing-4"]}>
      <span className="relative z-10 flex items-center gap-2">
      <Power className="text-[18px]" aria-hidden={true} focusable="false" />
                      INITIATE_ROUTING
                  </span>
      {/* scanline effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-tint/20 to-transparent -translate-y-full group-hover:animate-[scan_1s_ease-in-out_infinite]"></div>
      </button>
      </div>
      {/* Pause Screen Overlay (Hidden initially) */}
      <div className="hidden absolute inset-0 bg-background/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center" id="pause-overlay">
      <h2 className="font-display-lg text-display-lg text-on-surface tracking-widest mb-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">PAUSED</h2>
      <div className="flex flex-col gap-4 w-64">
      <button className="btn-cyber w-full border border-surface-tint/30 bg-surface/50 text-surface-tint font-label-caps text-label-caps py-3 rounded-sm tracking-widest" id="btn-resume" type="button" data-action-id="resume-link-5" onClick={actions?.["resume-link-5"]}>
                      RESUME_LINK
                  </button>
      <button className="btn-cyber w-full border border-outline-variant/30 bg-surface/50 text-on-surface font-label-caps text-label-caps py-3 rounded-sm tracking-widest hover:border-error hover:text-error hover:shadow-[0_0_10px_rgba(255,180,171,0.3)]" type="button" data-action-id="abort-sequence-6" onClick={actions?.["abort-sequence-6"]}>
                      ABORT_SEQUENCE
                  </button>
      </div>
      </div>
      
    </>
  );
}
