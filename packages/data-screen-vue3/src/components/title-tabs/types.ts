export interface TitleTabItem {
  label: string
  value: string | number
}

export interface TitleTabsProps {
  /** 标题 */
  title?: string
  /** 英文 / 副标题 */
  subtitle?: string
  /** 标签项 */
  items?: TitleTabItem[]
  /** 当前值，支持 v-model */
  modelValue?: string | number
  /** 主题色 */
  color?: string
}
