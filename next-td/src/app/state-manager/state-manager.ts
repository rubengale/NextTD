import { Observable } from "../common/observable/observable";
import { MenuState, PageNameEnum } from "./state-definitions";

export function getDefaultState(): MenuState {
    return {
        selected: PageNameEnum.Home,
    }
}

export class StateManager {
    
    private _previousState: MenuState;
    private _currentState: MenuState;

    private _stateObservable: Observable<MenuState> = new Observable<MenuState>();

    public constructor() {
        this._previousState = getDefaultState();
        this._currentState = getDefaultState(); 
        this._stateObservable.next(this._currentState);
    }

    public subscribe<T extends keyof MenuState>(...properties: T[]): Observable<Pick<MenuState, T>> {
        return this._stateObservable.map((state: MenuState) => {
            const returnObject = {} as Pick<MenuState,T>;
            properties.forEach( key => returnObject[key] = state[key]);
            return returnObject;

        });
    }
}