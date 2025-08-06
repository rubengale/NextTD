import { StateManager } from "@/common/state-manager/state-manager";
import ToolBar from "../tool-bar/tool-bar";
import { PageNameEnum } from "@/common/state-manager/state-definitions";

export default function HeaderBar({selectedToolBarItem}: {selectedToolBarItem: PageNameEnum}) {
    // const username = stateManager.select("username").getCurrentValue().username;
    const username = ""; // temporary while above dosent work
    const appName = "";

    return(
        <div className="flex flex-row flex-1/3">
            <ToolBar selectedToolBarItem={selectedToolBarItem}/>
            <div className="align-middle">{appName}</div> 
            <div className="align-middle">{username}</div>
        </div>
    )
}