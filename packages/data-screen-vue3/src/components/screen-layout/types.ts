export interface ScreenLayoutProps {
  /** 顶部标题 */
  title?: string
  /** 标题副文案 */
  subtitle?: string
  /** 主题色 */
  color?: string
  /** 左侧栏宽度（px），默认 420 */
  leftWidth?: number
  /** 右侧栏宽度（px），默认 420 */
  rightWidth?: number
  /** 是否显示动态背景，默认 true */
  background?: boolean
}
