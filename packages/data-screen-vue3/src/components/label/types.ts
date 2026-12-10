export interface LabelProps {
  /** 标签文案 */
  text?: string
  /** 主题色 */
  color?: string
  /** 尺寸，默认 md */
  size?: 'sm' | 'md'
  /** 是否显示尾部斜切，默认 true */
  tail?: boolean
}
