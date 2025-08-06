import { LucideIcon } from "lucide-react";
import { IconName } from "lucide-react/dynamic";
import { PageNameEnum } from "@/common/state-manager/state-definitions";

export interface ToolBarItemDefinition {
   id: number;
   name: PageNameEnum;
   iconName: IconName; 
   selected: boolean;
   alt: string;
   tooltip?: string;
   path?: string;
}