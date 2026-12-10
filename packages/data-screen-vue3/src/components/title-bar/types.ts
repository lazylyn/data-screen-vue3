export type TitleBarVariant =
  | 'tech'
  | 'arrow'
  | 'capsule'
  | 'line'
  | 'gradient'
  | 'main'
  | 'nav'
  | 'glow'
  | 'wing'
  | 'tabs'
  | 'toolbar'
  | 'diamond'

export interface TitleBarProps {
  /** 标题文本，也可用默认插槽覆盖 */
  title?: string
  /** 副标题，main / nav 风格常用 */
  subtitle?: string
  /** 视觉风格，默认 tech */
  variant?: TitleBarVariant
  /** 主题色 */
  color?: string
}
