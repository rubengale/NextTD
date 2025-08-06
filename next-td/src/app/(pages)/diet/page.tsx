import HeaderBar from "@/app/_shared/header-bar/header-bar";
import { PageNameEnum } from "@/common/state-manager/state-definitions";


export default function DietPage() {
    const label = 'Diet Page';

    return (
        <div>
            <HeaderBar selectedToolBarItem={PageNameEnum.FoodTracker} />
           {label} 
        </div>
    )
}