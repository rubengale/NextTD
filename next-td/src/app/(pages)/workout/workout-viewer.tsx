"use client"
import { WorkoutService } from "@/shared/services/workout.service"
import { Workout } from "@/shared/types/workout";
import { useEffect, useState } from "react";

export default function WorkoutViewer() {
    let [workouts, setWorkouts] = useState<Workout[]>([]);
    let [hasLoaded, setLoaded] = useState(false);

    let content = [(<></>)];

    useEffect(() => {
        if (hasLoaded) return;
        const baseUrl = window.location.origin;
        const workoutService = new WorkoutService(baseUrl); 
        workoutService.getWorkouts().then((apiWorkouts) => {
            setWorkouts(w => apiWorkouts);
            setLoaded(l => !l);
        })
    }, []);

    content = workouts.map((workout) => {
        return (<div key={workout.definitionId}>{workout.definitionId}</div>)
    }) 
    return content;
}