import { Group } from "./group.interface";
import { Hateoas } from "./hateoas.interface";

export interface Subject extends Hateoas<Subject>{
  id: number;
  name: string;
  groups?: Group[];
}
