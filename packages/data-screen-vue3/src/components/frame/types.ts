export type FrameVariant =
  | 'corner'
  | 'notch'
  | 'asym'
  | 'tab'
  | 'segment'
  | 'dotted'
  | 'grid'
  | 'bracket'

export interface FrameProps {
  /** 边框风格，默认 corner */
  variant?: FrameVariant
  /** 可选的顶部标题 */
  title?: string
  /** 主题色 */
  color?: string
}
