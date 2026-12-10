export interface ProgressListItem {
  label: string
  value: number
  color?: string
  suffix?: string
}

export interface ProgressListProps {
  /** 列表数据 */
  items?: ProgressListItem[]
  /** 归一化最大值 */
  max?: number
  /** 是否显示百分比，默认 true */
  showPercent?: boolean
  /** 进度条高度，默认 8 */
  barHeight?: number
}
