// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Settings - PulseRelay Canary
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Gauge, Keyboard, RefreshCw, Save, Settings, Volume2 } from "lucide-react";


export type GameSettingsPulserelayCanaryActionId = "reset-to-defaults-1" | "return-to-gameplay-2" | "save-preferences-3";

export interface GameSettingsPulserelayCanaryProps {
  actions?: Partial<Record<GameSettingsPulserelayCanaryActionId, () => void>>;

}

export function GameSettingsPulserelayCanary({ actions }: GameSettingsPulserelayCanaryProps) {
  return (
    <>
      {/* Blurred Background simulating gameplay */}
      <div className="absolute inset-0 z-0 grid-bg">
      <div className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-sm" data-alt="A dark, abstract digital landscape representing a cyber-industrial network node. The scene features glowing neon cyan and purple data streams flowing through a monolithic, brutalist server architecture. The lighting is moody and atmospheric, with deep blacks contrasting sharply against the vibrant technological light sources. The aesthetic is purely sci-fi, evoking a sense of high-stakes, real-time data routing." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7xSZKF7lzObNRzUJdMtIXXzCyn6OimxlXzLQVKVWgOi3PQ1S9R-XBAa6UIHweLTiWVXFPYRjHsqjcJSM06tKEwyA2LNsWMU7nhtKrvFEJIOu4XFUmsejvU_KuK4Vppd9bN2kIEBCWRw-vVxNxa4Qv308fRAFNj2OHCHLhKvlDSD7MwsC5GTOQmtVTMwE3jEEHHYY0n8wqHXbj_b8jj8rRZt80_uGss950YdoirCC8xuCzQYNB4HC-0MKVnIkztXaeGx9PNGzvP48')"}}></div>
      {/* Ambient Gameplay Elements (Static for visual) */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary-fixed-dim shadow-[0_0_15px_rgba(0,219,231,0.8)]"></div>
      <div className="absolute top-1/2 right-1/3 w-4 h-4 border-2 border-secondary-fixed-dim shadow-[0_0_10px_rgba(235,178,255,0.5)]"></div>
      <div className="absolute bottom-1/3 left-1/2 w-32 h-0.5 bg-outline-variant/30"></div>
      </div>
      {/* Main Overlay Container */}
      <div className="relative z-50 flex items-center justify-center w-full h-full p-4">
      {/* Settings Modal Panel */}
      <main className="cyber-panel w-full max-w-2xl rounded flex flex-col overflow-hidden relative">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary-fixed-dim/50"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary-fixed-dim/50"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary-fixed-dim/50"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary-fixed-dim/50"></div>
      {/* Header */}
      <header className="border-b border-outline-variant/20 p-6 flex justify-between items-center bg-surface-container/30">
      <div>
      <h1 className="font-headline-md text-headline-md text-surface-tint drop-shadow-[0_0_8px_rgba(0,219,231,0.5)] uppercase tracking-tighter">SURF_GAME_SETTINGS</h1>
      <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">PULSERELAY CANARY // SYSTEM_PREFS</p>
      </div>
      <Settings  style={{fontVariationSettings: "'FILL' 0"}} className="text-outline" aria-hidden={true} focusable="false" />
      </header>
      {/* Content Area */}
      <div className="p-6 md:p-8 flex-grow overflow-y-auto space-y-8">
      {/* Performance Settings */}
      <section className="space-y-6">
      <h2 className="font-label-caps text-label-caps text-secondary-fixed-dim border-b border-outline-variant/20 pb-2 flex items-center gap-2">
      <Gauge className="text-[16px]" aria-hidden={true} focusable="false" />
                              TELEMETRY &amp; PERFORMANCE
                          </h2>
      {/* Transmission Speed */}
      <div className="space-y-3">
      <div className="flex justify-between items-center">
      <label className="font-body-fixed text-body-fixed text-on-surface">TRANSMISSION SPEED</label>
      <span className="font-label-caps text-label-caps text-surface-tint bg-surface-container px-2 py-1" id="speed-value">1.5x</span>
      </div>
      <div className="relative pt-1">
      <input className="w-full" max="2" min="1" step="0.5" type="range" defaultValue="1.5" />
      <div className="flex justify-between font-label-caps text-[10px] text-outline mt-2">
      <span>1x (NOMINAL)</span>
      <span>1.5x (OVERCLOCK)</span>
      <span>2x (CRITICAL)</span>
      </div>
      </div>
      </div>
      {/* Screen Shake Toggle */}
      <div className="flex items-center justify-between py-2">
      <div>
      <label className="font-body-fixed text-body-fixed text-on-surface">HAPTIC FEEDBACK / SCREEN SHAKE</label>
      <p className="font-label-caps text-[10px] text-on-surface-variant mt-1">ENABLE VISUAL DISTORTION ON IMPACT</p>
      </div>
      <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
      <input defaultChecked={true} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-surface-variant border-4 appearance-none cursor-pointer z-10 transition-transform duration-200 ease-in-out focus:outline-none" id="shake-toggle" name="toggle" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-outline-variant/30 cursor-pointer" htmlFor="shake-toggle"></label>
      </div>
      </div>
      {/* Audio Volume */}
      <div className="space-y-3">
      <div className="flex justify-between items-center">
      <label className="font-body-fixed text-body-fixed text-on-surface flex items-center gap-2">
      <Volume2 className="text-[16px]" aria-hidden={true} focusable="false" />
                                      SIGNAL GAIN (AUDIO)
                                  </label>
      <span className="font-label-caps text-label-caps text-surface-tint bg-surface-container px-2 py-1" id="audio-value">75%</span>
      </div>
      <input className="w-full" max="100" min="0" type="range" defaultValue="75" />
      </div>
      </section>
      {/* Input Help Section */}
      <section className="space-y-4">
      <h2 className="font-label-caps text-label-caps text-secondary-fixed-dim border-b border-outline-variant/20 pb-2 flex items-center gap-2">
      <Keyboard className="text-[16px]" aria-hidden={true} focusable="false" />
                              INPUT PROTOCOLS
                          </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-surface-container/50 border border-outline-variant/10 p-3 flex justify-between items-center">
      <span className="font-label-caps text-[10px] text-on-surface-variant">ROUTE SIGNAL</span>
      <div className="flex gap-1">
      <kbd className="px-2 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">↑</kbd>
      <kbd className="px-2 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">↓</kbd>
      <kbd className="px-2 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">←</kbd>
      <kbd className="px-2 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">→</kbd>
      </div>
      </div>
      <div className="bg-surface-container/50 border border-outline-variant/10 p-3 flex justify-between items-center">
      <span className="font-label-caps text-[10px] text-on-surface-variant">FLIP POLARITY</span>
      <kbd className="px-6 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">SPACE</kbd>
      </div>
      <div className="bg-surface-container/50 border border-outline-variant/10 p-3 flex justify-between items-center md:col-span-2">
      <span className="font-label-caps text-[10px] text-on-surface-variant">PAUSE / SYSTEM MENU</span>
      <kbd className="px-3 py-1 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-label-caps">ESC</kbd>
      </div>
      </div>
      </section>
      </div>
      {/* Footer Actions */}
      <footer className="p-6 bg-surface-container-lowest/80 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4">
      <button className="text-outline hover:text-error transition-colors font-label-caps text-label-caps uppercase order-3 md:order-1 flex items-center gap-2" type="button" data-action-id="reset-to-defaults-1" onClick={actions?.["reset-to-defaults-1"]}>
      <RefreshCw className="text-[14px]" aria-hidden={true} focusable="false" />
                          RESET TO DEFAULTS
                      </button>
      <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto order-1 md:order-2">
      <button className="cyber-button px-6 py-3 font-label-caps text-label-caps text-on-surface uppercase w-full md:w-auto text-center border border-outline-variant/30 bg-surface/50" type="button" data-action-id="return-to-gameplay-2" onClick={actions?.["return-to-gameplay-2"]}>
                              RETURN_TO_GAMEPLAY
                          </button>
      <button className="cyber-button-primary px-8 py-3 font-label-caps text-label-caps text-surface-tint uppercase w-full md:w-auto text-center font-bold tracking-widest flex items-center justify-center gap-2" type="button" data-action-id="save-preferences-3" onClick={actions?.["save-preferences-3"]}>
                              SAVE_PREFERENCES
                              <Save className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </footer>
      </main>
      </div>
    </>
  );
}
