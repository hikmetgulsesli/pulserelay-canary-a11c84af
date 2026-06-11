---
name: PulseRelay Canary
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#ebb2ff'
  on-secondary: '#520071'
  secondary-container: '#ce5dff'
  on-secondary-container: '#480064'
  tertiary: '#fff6ed'
  on-tertiary: '#412d00'
  tertiary-container: '#ffd58c'
  on-tertiary-container: '#7e5900'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ebb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#ffdea8'
  tertiary-fixed-dim: '#ffba20'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5e4200'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  body-fixed:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  stats-lg:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: -0.05em
  headline-md-mobile:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.2'
spacing:
  unit: 4px
  gutter: 16px
  margin-edge: 24px
  hud-padding: 12px
  node-gap: 32px
---

## Brand & Style
The design system embodies a "Cyber-Industrial" aesthetic, blending the clinical precision of network infrastructure with the high-energy pulse of futuristic signal routing. It is designed for a technical, performance-oriented audience that values efficiency, data density, and immersive atmosphere.

The style is a hybrid of **Minimalist Glassmorphism** and **Technical Brutalism**. Interfaces should feel like advanced holographic HUDs—semi-transparent, sharp, and lightweight—layered over a dark, industrial void. Visual motifs are drawn from circuit traces, fiber optic conduits, and server rack telemetry. The emotional response should be one of high-stakes focus, reminiscent of monitoring a critical system under load.

## Colors
The palette is centered on a "Void-Space" background to maximize the luminosity of signal elements.

- **Primary (Neon Cyan):** Used for active data packets, primary actions, and healthy system states.
- **Secondary (Electric Purple):** Used for overclocked signals, rare nodes, or secondary HUD telemetry.
- **Warning (Amber):** Reserved for latency spikes, packet loss, or critical system alerts.
- **Neutral/Background:** A deep, desaturated navy-charcoal that provides the canvas for glassmorphism and glow effects.

Surface colors utilize varying opacities of the primary and neutral shades to create depth without losing the "dark-mode" integrity.

## Typography
Typography is split between **Geist** for structural UI and **JetBrains Mono** for all data-driven content. 

- Use **Geist** for navigation, headers, and modal titles to maintain a clean, contemporary tech feel. 
- Use **JetBrains Mono** for scores, coordinates, latency timers, and any text that simulates a machine read-out.
- High-contrast white is the default for readability, while desaturated grey-blue is used for labels to reduce visual noise in high-density areas.

## Layout & Spacing
The system utilizes a **Fixed Grid** for HUD elements and a **Fluid Playfield** for the signal-routing game area.

- **HUD (Head-Up Display):** Elements are anchored to the corners and edges of the screen with a 24px safety margin. Internally, the HUD uses a tight 4px base unit to allow for high data density.
- **Playfield:** A centralized, clean area where nodes are placed. This area should feel expansive compared to the cramped, technical nature of the HUD.
- **Responsive Behavior:** On mobile, sidebars collapse into a "Terminal View" accessible via a corner toggle, and the playfield zooms to focus on the active routing cluster.

## Elevation & Depth
Depth is achieved through **Glassmorphism** and **Atmospheric Glow** rather than traditional shadows.

- **Base Layer:** The deep navy background.
- **Mid Layer (Glass):** HUD panels use a 5-10% white fill with a 20px backdrop blur and a 1px border at 15% opacity.
- **Top Layer (Signal):** Interactive elements and active signals emit an "Outer Glow" (drop shadow with 0 offset, high spread, and low opacity) in their respective brand color (Cyan or Purple).
- **Lines/Traces:** Grid lines and circuit traces sit at the lowest elevation, slightly above the background but below the glass panels.

## Shapes
The shape language is strictly **Sharp and Angular**. 

- **Corners:** 0px radius for all containers, buttons, and nodes to reinforce the industrial, computer-chip aesthetic.
- **Angled Accents:** Use 45-degree "clipped corners" for decorative panel edges or specialized buttons to simulate military-grade hardware.
- **Borders:** Extremely thin (1px) consistent borders. Active states should "brighten" the border rather than thicken it.

## Components
- **Buttons:** Low-profile, transparent backgrounds with a 1px cyan border. On hover, the background fills with 10% Cyan and the text/border glows.
- **Signal Nodes:** Sharp square or diamond icons. Use a pulsing "breathing" animation for active nodes.
- **Data Chips:** Small, monospaced labels used for telemetry (e.g., "RT: 24ms"). They should have a dark background and sit flush with the grid.
- **Input Fields:** Bottom-border only, using JetBrains Mono. When focused, the border glows Primary Cyan.
- **Connection Lines (Cables):** 2px width. Inactive lines are dark grey; active lines move with a "dash-array" animation to simulate flowing data packets.
- **Status Indicators:** Small 4px squares. Solid for "Online," strobing for "Processing," and hollow for "Offline."