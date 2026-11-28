// window.__psx: the room's debug handle, for screenshots and the regression harness (scripts/regress.mjs sits down,
// stands up and strikes lightning through it). Set only in debug mode (src/utils/debug.ts).
import type { Side } from '../scene/monitors';
import type { GameKind, Status } from '../../../types';
import type { WeatherKind } from '../../../services/weather.service';

export interface RoomDebugHandle {
  sitDown(which?: Side): void;
  standUp(how?: 'off'): void;
  /** a lightning strike now, whatever the weather */
  strike(): void;
  /** the debug panel's controls, for scripted recordings: any hour (13.5 = 13:30), a status with its game, a weather */
  setHour(hour: number | null): void;
  setState(state: Status | null, game?: GameKind | null): void;
  setWeather(kind: WeatherKind | null): void;
}

declare global {
  interface Window {
    __psx?: RoomDebugHandle;
  }
}
