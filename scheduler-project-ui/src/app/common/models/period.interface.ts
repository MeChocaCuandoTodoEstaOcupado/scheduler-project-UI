import { Group } from "./group.interface";

export interface Period {
  id: number;
  day: string;
  startTime: string;
  endTime: string;
  group?: Group;
}
