export type SmallTitleVariant =
  | 'block'
  | 'angle'
  | 'arrow'
  | 'bracket'
  | 'line'
  | 'dotted'
  | 'gradient'
  | 'slash'
  | 'dot'
  | 'date'
  | 'wing'
  | 'split'

export interface SmallTitleProps {
  /** 标题文字 */
  title?: string
  /** 右侧日期/说明 */
  date?: string
  /** 右侧附加文案 */
  extra?: string
  /** 视觉样式，默认 block */
  variant?: SmallTitleVariant
  /** 主题色 */
  color?: string
}
