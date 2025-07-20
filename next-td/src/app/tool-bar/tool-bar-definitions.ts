import { LucideIcon } from "lucide-react";
import { IconName } from "lucide-react/dynamic";

export interface ToolBarItemDefinition {
   id: number;
   name: string;
   iconName: IconName; 
   alt: string;
   tooltip?: string;
}