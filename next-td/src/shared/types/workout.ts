
export interface Workout {
    id: number;
    definitionId: number;
    startTime: Date;
    endTime?: Date;
}

export interface WorkoutRequest {
    workouts: Workout[];
}