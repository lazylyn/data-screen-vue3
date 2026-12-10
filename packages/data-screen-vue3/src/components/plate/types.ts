export interface PlateProps {
  /** 牌面文案 */
  text?: string
  /** 主题色 */
  color?: string
  /** 牌面最小宽度（px），默认 128 */
  width?: number
  /** 是否高亮（更强辉光 + 呼吸） */
  active?: boolean
}
