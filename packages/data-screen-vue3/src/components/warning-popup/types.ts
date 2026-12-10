export type WarningLevel = 'info' | 'warning' | 'danger'

export interface WarningPopupProps {
  level?: WarningLevel
  title?: string
  message?: string
  time?: string
  closable?: boolean
}
