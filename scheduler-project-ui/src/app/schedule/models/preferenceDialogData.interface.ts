import { ListItem } from "../../common/models/list-item.interface";
import { PreferenceForm } from "../../common/models/preference-form.interface";

export interface preferenceDialogData {
  preferences: PreferenceForm,
  offer: ListItem[]
}