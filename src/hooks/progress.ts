import {defaultProgress,defaultSettings,load,save} from '../utils/game';
import {Progress,Settings} from '../types';
export const readProgress=()=>load('mes-progress-v1',defaultProgress);
export const readSettings=()=>load('mes-settings-v1',defaultSettings);
export const persistProgress=(p:Progress)=>save('mes-progress-v1',p);
export const persistSettings=(s:Settings)=>save('mes-settings-v1',s);
