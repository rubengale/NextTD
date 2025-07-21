import { MenuState, PageNameEnum } from "./state-definitions";

export function getDefaultState(): MenuState {
    return {
        selected: PageNameEnum.Home,
    }
}

export class StateManager {
    
    private _previousState: MenuState;
    private _currentState: MenuState;
    
    public constructor() {
        this._previousState = getDefaultState();
        this._currentState = getDefaultState(); 
    }

    public Subscribe() {
            
    }
}