export interface LoadingProps {
  /** 是否显示，默认 true；通常配合 v-if 使用 */
  loading?: boolean
  /** 文案，传空字符串隐藏 */
  text?: string
  /** 加载图标尺寸（px），默认 36 */
  size?: number
  /** 主题色 */
  color?: string
  /** 遮罩背景色 */
  background?: string
  /** 绝对定位铺满父容器（父元素需 position: relative） */
  overlay?: boolean
  /** 固定定位铺满整个视口 */
  fullscreen?: boolean
}
