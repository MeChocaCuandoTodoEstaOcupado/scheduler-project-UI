import { Group } from "./group";

export interface Period {
    id: number;
    day: string;
    startTime: string;
    endTime: string;
    group?: Group;
}
