import { Group } from "./group.interface";

export interface Subject {
  id: number;
  name: string;
  groups?: Group[];
}
