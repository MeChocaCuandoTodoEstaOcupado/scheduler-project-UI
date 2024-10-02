import { Group } from "./group.interface";

export interface Teacher {
  id: number;
  name: string;
  groups?: Group[];
}
