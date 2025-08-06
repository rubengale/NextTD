"use client"

import { ToolBarItemDefinition } from "./tool-bar-definitions";
import { DynamicIcon } from 'lucide-react/dynamic';
import Link from "next/link";
import { Url } from "next/dist/shared/lib/router/router";

export default function ToolBarItem({definition}: {definition: ToolBarItemDefinition}) {
    const classString = generateClassNames("place-self-center hover:cursor-pointer hover:fill-violet-400 text-violet-300", { 'fill-violet-400': definition.selected, 'fill-violet-500': !definition.selected })
    return (
        <div className="flex flex-col px-3 py-3">
           <Link href={definition.path as Url}>
                <DynamicIcon name={definition.iconName} height={40} width={40} className={classString} />
           </Link>
        </div>
    )
}

export function generateClassNames(staticNames: string, dynamicNames: {[k in string]: boolean}): string {
    const keys = Object.keys(dynamicNames);
    keys.forEach((key) => {
        if (!dynamicNames[key]) {
           return;  
        }
        staticNames = `${key} ` + staticNames;
    })
    return staticNames;
}
