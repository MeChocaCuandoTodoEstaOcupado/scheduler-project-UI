import { Period } from "./period.interface";
import { Subject } from "./subject.interface";
import { Teacher } from "./teacher.interface";

export interface Group {
  id: number;
  number: number;
  periods: Period[];
  subject: Subject;
  teacher: Teacher;
}
