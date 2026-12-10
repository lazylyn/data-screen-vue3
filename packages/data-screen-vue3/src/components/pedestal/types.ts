export type PedestalVariant = 'orb' | 'dome' | 'hex' | 'ring'

export interface PedestalProps {
  /** 底座形态，默认 orb */
  variant?: PedestalVariant
  /** 整体尺寸（px），默认 120 */
  size?: number
  /** 主题色 */
  color?: string
  /** 底座下方文案 */
  label?: string
}
