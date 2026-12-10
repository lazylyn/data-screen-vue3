export type StatusTagType = 'normal' | 'offline' | 'warning' | 'alarm' | 'info'

export interface StatusTagProps {
  /** 状态类型，默认 normal */
  type?: StatusTagType
  /** 文案，默认按类型显示中文 */
  label?: string
  /** 是否显示左侧圆点，默认 true */
  dot?: boolean
  /** 尺寸，默认 md */
  size?: 'sm' | 'md'
}
