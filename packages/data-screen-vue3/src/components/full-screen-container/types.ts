export interface FullScreenContainerProps {
  /** 设计稿宽度，默认 1920 */
  width?: number
  /** 设计稿高度，默认 1080 */
  height?: number
  /** 容器背景色 */
  backgroundColor?: string
  /** 是否按容器尺寸等比缩放，默认 true */
  autoScale?: boolean
}
