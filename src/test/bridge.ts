import { AppState, AppActions } from '../features/pulserelay-canary/pulserelay-canary.store';

export interface TestBridge {
  state: AppState;
  actions: AppActions;
}

declare global {
  interface Window {
    app?: TestBridge;
  }
}

export function exposeApp(state: AppState, actions: AppActions) {
  window.app = { state, actions };
}

export function getApp(): TestBridge | undefined {
  return window.app;
}
