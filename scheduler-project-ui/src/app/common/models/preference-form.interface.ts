
export interface PreferenceForm {
  subjects: number[];
  numberOfSubjects: number;
  prioritizedGroups: prioritizedGroups[] | undefined;
  prioritizeIssue: "INTERSECTIONS" | "GAPS";
}

export interface prioritizedGroups {
  groupId: number;
  subjectId: number;
  level: "PREFERRED" | "REQUIRED";
}