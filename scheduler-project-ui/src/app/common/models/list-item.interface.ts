
export interface ListItem {
  subItems?: ListItem[] | undefined,
  extended: boolean
}

export interface NavListItem extends ListItem {
  href: string,
  icon: string
}

export interface FormListItem extends ListItem {
  label: string,
  value: string,
  isCheckbox?: boolean,
  isRadioButton?: boolean,
  checked?: boolean,
}
