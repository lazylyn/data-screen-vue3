export type EventPopupStatus = 'info' | 'success' | 'warning' | 'danger'

export interface EventPopupField {
  label: string
  value: string
}

export interface EventPopupProps {
  title?: string
  statusType?: EventPopupStatus
  fields?: EventPopupField[]
  closable?: boolean
}
