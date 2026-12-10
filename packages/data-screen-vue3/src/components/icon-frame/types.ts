export type IconFrameVariant = 'pedestal' | 'hex' | 'circle'

export interface IconFrameProps {
  /** 图标下方文案 */
  label?: string
  /** 底座风格，默认 pedestal */
  variant?: IconFrameVariant
  /** 整体尺寸（px），默认 110 */
  size?: number
  /** 主题色 */
  color?: string
}
