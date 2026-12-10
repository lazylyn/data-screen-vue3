export type BannerTitleVariant = 'line' | 'neon' | 'notch' | 'glow'

export interface BannerTitleProps {
  /** 标题 */
  title?: string
  /** 副标题 */
  subtitle?: string
  /** 造型，默认 neon */
  variant?: BannerTitleVariant
  /** 主题色 */
  color?: string
}
