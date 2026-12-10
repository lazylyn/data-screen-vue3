export type RankingVariant = 'default' | 'number' | 'progress' | 'badge'

export interface RankingListItem {
  name: string
  value: number
  color?: string
}

export interface RankingListProps {
  /** 排行数据 */
  data?: RankingListItem[]
  /** 视觉风格，默认 default */
  variant?: RankingVariant
  /** 数值单位 */
  unit?: string
  /** 进度条归一化最大值 */
  max?: number
  /** 是否显示进度条，默认 true */
  showBar?: boolean
  /** 数值格式化 */
  valueFormatter?: (item: RankingListItem, index: number) => string
}
