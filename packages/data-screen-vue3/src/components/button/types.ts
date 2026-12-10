export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'error' | 'default'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  /** 视觉风格，默认 primary */
  variant?: ButtonVariant
  /** 尺寸，默认 md */
  size?: ButtonSize
  /** 是否禁用 */
  disabled?: boolean
  /** 是否撑满父容器宽度 */
  block?: boolean
  /** 是否显示 hover 扫光，默认 true */
  ripple?: boolean
  /** 原生 button type */
  type?: 'button' | 'submit' | 'reset'
}
