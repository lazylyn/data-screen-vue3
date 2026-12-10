export interface CompanyTitleItem {
  label: string
  value: string | number
}

export type CompanyTitleVariant = 'company' | 'split' | 'nav'

export interface CompanyTitleProps {
  /** 标题 */
  title?: string
  /** 副标题 */
  subtitle?: string
  /** 公司 / 单位 */
  company?: string
  /** 日期 */
  date?: string
  /** 时间 */
  time?: string
  /** 布局，默认 company */
  variant?: CompanyTitleVariant
  /** 导航项（nav 布局） */
  items?: CompanyTitleItem[]
  /** 当前导航值 */
  modelValue?: string | number
  /** 主题色 */
  color?: string
}
