"use client";

import { LucideDumbbell, LucideHouse, LucideIcon } from "lucide-react";
import { ToolBarItemDefinition } from "./tool-bar-definitions";
import ToolBarItem from "./tool-bar-item";
import { useState } from "react";
import { MenuState, PageNameEnum } from "@/common/state-manager/state-definitions";
import { StateManager } from "@/common/state-manager/state-manager";

const toolBarDefinitions: ToolBarItemDefinition[] = [
    {
        id: 0,
        name: PageNameEnum.Home,
        iconName: 'house',
        alt: 'Go Home',
        selected: true,
        path: `/`,
    },
    {
        id: 1,
        name: PageNameEnum.Workout,
        iconName: 'dumbbell',
        alt: 'Workout',
        selected: false,
        path: `/workout`,
    }, 
    {
        id: 2,
        name: PageNameEnum.FoodTracker,
        iconName: 'apple',
        alt: 'Food Tracker',
        selected: false,
        path: `/diet`,
    },
]

export default function ToolBar({stateManager}: {stateManager: StateManager}) {
    // TODO Change this /understand useRedux to trigger a render
    const [value, setValue] = useState(0);
    const selectedToolBarItem = stateManager.getValue("selected");
    stateManager.select("selected").subscribe(() => setValue((v) => v + 1));
    const toolBarContent = toolBarDefinitions.map(item => {
        if (item.name === selectedToolBarItem) {
            item.selected = true;
        } else {
            item.selected = false;
        }
        return (
            <ToolBarItem key={item.id} definition={item} stateManager={stateManager} />
        )
    });

    return (
        <div className="flex flex-row">
            {toolBarContent}
        </div>
    );
}



function provideState<K extends keyof MenuState, T extends MenuState[K]>(setFn: reactStateSetter<T>, getFn: () => T): T {
    const currentValue = getFn();
    const [val, setVal] = useState(currentValue);
    setFn(setVal);
    return val;

}

type reactStateSetter<T> = (setter: (value:T) => void) => void;