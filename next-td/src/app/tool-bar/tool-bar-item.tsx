import { ToolBarItemDefinition } from "./tool-bar-definitions";
import { DynamicIcon } from 'lucide-react/dynamic';
export default function ToolBarItem({definition}: {definition: ToolBarItemDefinition}) {

    return (
        <div className="flex flex-col px-3 py-3">
           <DynamicIcon name={definition.iconName} className="fill-violet-500 place-self-center hover:cursor-pointer hover:fill-violet-400" />
            <div className="font-bold text-violet-400">{definition.name}</div>
        </div>
    )
}