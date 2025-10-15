import { Workout, WorkoutRequest } from "../types/workout";

export class WorkoutService {

    private _baseUrl: string;
    private _routeUrl =`/workout`;

    constructor(baseUrl: string) {
        this._baseUrl = baseUrl;
    }

    public async getWorkouts(): Promise<Workout[]>{
        const resp = await fetch('http://localhost:4000/api/workout')
        const data: WorkoutRequest = await resp.json(); 
        return data.workouts;
    }
}

