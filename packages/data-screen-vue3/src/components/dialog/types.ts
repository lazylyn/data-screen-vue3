export type DialogVariant = 'primary' | 'success' | 'warning' | 'danger'

export interface DialogProps {
  /** 是否显示，支持 v-model */
  modelValue?: boolean
  /** 内联预览模式：不 Teleport、不显示遮罩、不锁滚动，用于文档或容器内展示 */
  inline?: boolean
  /** 标题 */
  title?: string
  /** 配色，默认 primary */
  variant?: DialogVariant
  /** 宽度，数字按 px 处理，默认 520 */
  width?: number | string
  /** 是否显示关闭按钮，默认 true */
  closable?: boolean
  /** 点击遮罩关闭，默认 true */
  maskClosable?: boolean
  /** 是否显示底部按钮，默认 true */
  showFooter?: boolean
  /** 确认按钮文案 */
  confirmText?: string
  /** 取消按钮文案 */
  cancelText?: string
  /** 点击确认后自动关闭，默认 true */
  autoClose?: boolean
}
