export interface TitleNavItem {
  label: string
  value: string | number
}

export interface TitleNavProps {
  /** 标题 */
  title?: string
  /** 英文 / 副标题 */
  subtitle?: string
  /** 布局，默认 left */
  position?: 'left' | 'center'
  /** 导航项 */
  items?: TitleNavItem[]
  /** 当前导航值，支持 v-model */
  modelValue?: string | number
  /** 右侧时间 / 额外文案 */
  extra?: string
  /** 主题色 */
  color?: string
}
