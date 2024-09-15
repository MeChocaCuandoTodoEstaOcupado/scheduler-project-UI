import { Group } from "./group";

export interface Subject {
    id: number;
    name: string;
    groups?: Group[];
}
