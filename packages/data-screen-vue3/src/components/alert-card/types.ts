export type AlertStatus = 'info' | 'success' | 'warning' | 'danger'

export interface AlertCardProps {
  /** 状态，默认 info */
  status?: AlertStatus
  /** 标题 */
  title?: string
  /** 描述 */
  description?: string
  /** 时间 / 来源等辅助信息 */
  time?: string
  /** 是否显示关闭按钮，默认 false */
  closable?: boolean
}
