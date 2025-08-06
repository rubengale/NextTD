import { StateManager } from "@/common/state-manager/state-manager";
import ToolBar from "../tool-bar/tool-bar";

export default function HeaderBar({stateManager}: {stateManager: StateManager}) {
    // const username = stateManager.select("username").getCurrentValue().username;
    const username = ""; // temporary while above dosent work
    const appName = "";

    return(
        <div className="flex flex-row flex-1/3">
            <ToolBar stateManager={stateManager}/>
            <div className="align-middle">{appName}</div> 
            <div className="align-middle">{username}</div>
        </div>
    )
}