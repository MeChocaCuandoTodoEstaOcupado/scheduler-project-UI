import { Group } from "./group.interface";
import { Hateoas } from "./hateoas.interface";

export interface Period extends Hateoas<Period>{
  id: number;
  day: string;
  startTime: string;
  endTime: string;
  group?: Group;
}
