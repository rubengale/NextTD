import { StateManager } from "./state-manager/state-manager";
import ToolBar from "./tool-bar/tool-bar";

export default function Home() {
  const stateManager = new StateManager();
  stateManager.subscribe("selected")
  return (
    <main>
      <ToolBar/>
    </main>
  );
}
