import { Group } from "./group.interface";
import { Hateoas } from "./hateoas.interface";

export interface Teacher extends Hateoas<Teacher>{
  id: number;
  name: string;
  groups?: Group[];
}
