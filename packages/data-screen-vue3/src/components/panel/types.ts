export type PanelVariant = 'glow' | 'translucent' | 'titled' | 'corner' | 'cut'

export interface PanelProps {
  /** 面板风格，默认 translucent */
  variant?: PanelVariant
  /** titled 风格的标题 */
  title?: string
  /** 主题色 */
  color?: string
}
