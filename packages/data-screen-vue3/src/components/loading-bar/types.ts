export interface LoadingBarProps {
  /** 进度 0-100，indeterminate 时忽略 */
  value?: number
  /** 不确定进度（循环动画） */
  indeterminate?: boolean
  /** 主题色 */
  color?: string
  /** 轨道高度（px），默认 6 */
  height?: number
  /** 右侧文案 */
  text?: string
}
