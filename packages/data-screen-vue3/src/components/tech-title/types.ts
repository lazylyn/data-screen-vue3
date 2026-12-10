export type TechTitleVariant =
  | 'wing'
  | 'double'
  | 'chevron'
  | 'slant'
  | 'underline'
  | 'node'
  | 'step'
  | 'arrow'

export interface TechTitleProps {
  /** 标题 */
  title?: string
  /** 副标题 */
  subtitle?: string
  /** 造型，默认 wing */
  variant?: TechTitleVariant
  /** 主色 */
  color?: string
}
