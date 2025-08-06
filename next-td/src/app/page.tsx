"use client";
import { MenuState } from "@/common/state-manager/state-definitions";
import HeaderBar from "./_shared/header-bar/header-bar";
import { getDefaultState, StateManager } from "@/common/state-manager/state-manager";

export function isNull<T>(value: T | null | undefined): value is null | undefined {
  return value !== null; 
} 

export function initializeStateManager(initialState?: MenuState): StateManager {
  const state = isNull(initialState) ? getDefaultState() : initialState; 
  return new StateManager(state)
}

export default function Home() {
  const stateManager = initializeStateManager();
  return (
    <main>
      <HeaderBar stateManager={stateManager}/>
       </main>
  );
}
