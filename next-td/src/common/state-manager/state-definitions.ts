
export interface MenuState {
    selected: PageNameEnum;
    username: string;
}


export enum PageNameEnum {
    None,
    Home,
    Workout,
    FoodTracker,
}