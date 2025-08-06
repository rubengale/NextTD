
export class Observable<T> {
    private _callbackLookUp: LookUp<number, callbackFunction<T>> = {};
    private _currentKey = 0;
    private _pipeSubscriptions: Subscription[] = [];

    private _valueSet = false;
    private _previousValue?: T;
     
    public subscribe(callBack: callbackFunction<T>): Subscription {
        this._callbackLookUp[this._currentKey] = callBack;
        // This means this wont work with empty observables come back to this later.
        // if (this._valueSet && this._previousValue != null) {
        //     callBack(this._previousValue);
        // }
        return new Subscription(this.unsubscribe, this._currentKey++);
    }

    public next(value: T): void {
        this._previousValue = {...value};
        if (!this._valueSet) {
            this._valueSet = true;
        }
        const callbacks = Object.values(this._callbackLookUp);
        callbacks.forEach(callback => callback(value));
    }

    public map<F>(mapFunction: pipeFunction<T,F>): Observable<F> {
        const mappedObservable = new Observable<F>();
        const callbackFunction = ((value: T) => mappedObservable.next(mapFunction(value)));
        this._pipeSubscriptions.push(this.subscribe(callbackFunction));
        return mappedObservable;
    }

    public getCurrentValue(): T {
        // Change this to be more robust
        return this._previousValue as T;
    }

    private unsubscribe(key: number) {
        delete this._callbackLookUp[key];
    }

}

export class Subscription {
    private _unsubscribeFunction: unsubcribeFunction<number>;
    private _key: number;

    constructor(fn: unsubcribeFunction<number>, key: number) {
        this._unsubscribeFunction = fn;
        this._key = key;
    }

    public unsubscribe(): void {
        this._unsubscribeFunction(this._key);
    }

}

type LookUp<K extends string | number, V> = {
    [key in K]: V;
}
type callbackFunction<V> = (value: V) => void;

type pipeFunction<V,F> = (value: V) => F;

type unsubcribeFunction<K extends string | number> = (key: K) => void;
// Observabl<state>
// Things will subscribe to either the entire state or properties for it
// When a consumer subscribes we are saying here is a call back function to trigger when the value for state is updated (can be the same) 
// When a consumer subcribes we give them back a subscription object that they can use to unsubscribe with.