import HeaderBar from "@/app/_shared/header-bar/header-bar";
import { PageNameEnum } from "@/common/state-manager/state-definitions";
import WorkoutViewer from "./workout-viewer";

export default function WorkoutPage() {
    const label = 'Work out Page';

    return (
        <div>
            <HeaderBar selectedToolBarItem={PageNameEnum.Workout}/>
           {label} 
           <WorkoutViewer/>
        </div>
    )
}