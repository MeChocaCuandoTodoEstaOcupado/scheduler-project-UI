import { Hateoas } from "./hateoas.interface";

export interface Degree extends Hateoas<Degree>{
  id: number,
  name: string,
  code: string
}
