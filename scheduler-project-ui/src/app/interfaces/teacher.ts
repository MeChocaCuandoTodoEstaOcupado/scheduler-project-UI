import { Group } from "./group";

export interface Teacher {
    id: number;
    name: string;
    groups?: Group[];
}
