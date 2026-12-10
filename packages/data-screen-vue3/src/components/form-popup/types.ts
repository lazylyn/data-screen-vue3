export interface FormPopupField {
  label: string
  placeholder?: string
  value?: string
}

export interface FormPopupProps {
  title?: string
  fields?: FormPopupField[]
  confirmText?: string
  color?: string
  closable?: boolean
}
