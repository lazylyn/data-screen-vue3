export type GlassButtonVariant = 'glass' | 'outline' | 'solid'
export type GlassButtonShape = 'slant' | 'rect' | 'hex' | 'arrow' | 'capsule' | 'notch' | 'bracket' | 'step'

export interface GlassButtonProps {
  /** 按钮文案 */
  text?: string
  /** 质感，默认 glass */
  variant?: GlassButtonVariant
  /** 外形，默认 slant */
  shape?: GlassButtonShape
  /** 尺寸，默认 md */
  size?: 'sm' | 'md' | 'lg'
  /** 主题色 */
  color?: string
  /** 禁用 */
  disabled?: boolean
  /** 撑满父容器 */
  block?: boolean
}
