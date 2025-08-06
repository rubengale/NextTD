import { Observable } from "../../common/observable/observable";
import { MenuState, PageNameEnum } from "./state-definitions";

export function getDefaultState(): MenuState {
    return {
        selected: PageNameEnum.Home,
        username: "Bob", //use username as first test for end point and auth
    }
}

export class StateManager implements IStateManager {
    
    private _previousState: MenuState;
    private _currentState: MenuState;

    private _stateObservable: Observable<MenuState> = new Observable<MenuState>();

    public constructor(initialState: MenuState) {
        this._previousState = initialState;
        this._currentState = initialState; 
        this._stateObservable.next(this._currentState);
    }

    public select<T extends keyof MenuState>(...properties: T[]): Observable<Pick<MenuState, T>> {
        return this._stateObservable.map((state: MenuState) => {
            const returnObject = {} as Pick<MenuState,T>;
            properties.forEach( key => returnObject[key] = state[key]);
            return returnObject;

        });
    }
    public push<T extends keyof MenuState, V extends MenuState[T]>(property: T, value: V): void {
        this._stateObservable.next(
            {
                ...this._currentState,
                [property]: value,
            }
        );      
        console.log(`pushing value ${value} for property ${property}`)
    }
    public getValue<T extends keyof MenuState>(property: T): MenuState[T] {
        const state = this._stateObservable.getCurrentValue();
        return state[property];
    }
}

export interface IStateManager {
     select<T extends keyof MenuState>(...properties: T[]): Observable<Pick<MenuState,T>>
}