import { Period } from "./period";
import { Subject } from "./subject";
import { Teacher } from "./teacher";

export interface Group {
    id: number;
    number: number;
    periods: Period[];
    subject: Subject;
    teacher: Teacher;
}
