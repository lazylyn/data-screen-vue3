import type { BadgeType } from '../badge/types'

export interface MapPopupRow {
  label: string
  value: string | number
}

export interface MapPopupProps {
  /** 是否显示，默认 true */
  visible?: boolean
  /** 标题 */
  title?: string
  /** 状态文案，显示在标题右侧 */
  status?: string
  /** 状态配色 */
  statusType?: BadgeType
  /** 信息行 */
  rows?: MapPopupRow[]
  /** 横坐标百分比 0-100 */
  x?: number
  /** 纵坐标百分比 0-100 */
  y?: number
  /** 宽度（px），默认 260 */
  width?: number
  /** 是否显示关闭按钮，默认 true */
  closable?: boolean
}
