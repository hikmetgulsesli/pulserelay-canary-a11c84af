import { useEffect } from 'react';
import {
  GameplayPulserelayCanary,
  GameplayPulserelayCanaryActionId,
} from './screens/GameplayPulserelayCanary';
import {
  GameSettingsPulserelayCanary,
  GameSettingsPulserelayCanaryActionId,
} from './screens/GameSettingsPulserelayCanary';
import { usePulseRelayCanary, Screen } from './features/pulserelay-canary/pulserelay-canary.store';
import { exposeApp } from './test/bridge';

export default function App() {
  const { state, actions } = usePulseRelayCanary();

  useEffect(() => {
    exposeApp(state, actions);
  }, [state, actions]);

  const gameplayActions: Partial<Record<GameplayPulserelayCanaryActionId, () => void>> = {
    'pause-1': () => actions.pause(),
    'replay-2': () => actions.replay(),
    'settings-3': () => actions.setScreen('settings'),
    'initiate-routing-4': () => actions.moveLeft(),
    'resume-link-5': () => actions.resume(),
    'abort-sequence-6': () => actions.moveRight(),
  };

  const settingsActions: Partial<Record<GameSettingsPulserelayCanaryActionId, () => void>> = {
    'reset-to-defaults-1': () => actions.resetToDefaults(),
    'return-to-gameplay-2': () => actions.setScreen('gameplay'),
    'save-preferences-3': () => {
      // Save current preferences (settings screen handles its own state internally,
      // but we commit the current store preferences on save)
      actions.savePreferences(state.preferences);
      actions.setScreen('gameplay');
    },
  };

  return (
    <div
      data-setfarm-root="gameplay"
      data-testid="setfarm-app-root"
      className="relative h-screen w-screen overflow-hidden bg-slate-950"
    >
      {state.screen === 'gameplay' && (
        <GameplayPulserelayCanary
          actions={gameplayActions}
          runtime={state.runtime}
        />
      )}
      {state.screen === 'settings' && (
        <GameSettingsPulserelayCanary actions={settingsActions} />
      )}
    </div>
  );
}
