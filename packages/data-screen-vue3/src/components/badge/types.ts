export type BadgeType = 'normal' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  /** 文案，也可用默认插槽 */
  text?: string
  /** 状态配色，默认 normal */
  type?: BadgeType
  /** 尺寸，默认 md */
  size?: BadgeSize
  /** 是否显示左侧圆点，默认 true */
  dot?: boolean
  /** 自定义颜色 */
  color?: string
}
