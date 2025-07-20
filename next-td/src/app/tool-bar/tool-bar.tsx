import { LucideDumbbell, LucideHouse, LucideIcon } from "lucide-react";
import { ToolBarItemDefinition } from "./tool-bar-definitions";
import ToolBarItem from "./tool-bar-item";

const toolBarDefinitions: ToolBarItemDefinition[] = [
    {
        id: 0,
        name: 'Home',
        iconName: 'house',
        alt: 'Go Home'
    },
    {
        id: 1,
        name: 'Workout',
        iconName: 'dumbbell',
        alt: 'Workout'
    },
]

export default function ToolBar() {
    let toolBarContent = toolBarDefinitions.map(item => {
        return (
            <ToolBarItem key={item.id} definition={item}/>
        )
    });

    return (
        <div className="flex flex-row">
            {toolBarContent}
        </div>
    );
}