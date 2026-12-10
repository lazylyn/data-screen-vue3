export type MetricLevelType = 'high' | 'medium' | 'low'

export interface MetricTableRow {
  label: string
  value: string
  level?: string
  levelType?: MetricLevelType
}

export interface MetricTableProps {
  /** 表格标题 */
  title?: string
  /** 行数据 */
  rows?: MetricTableRow[]
  /** 列数，默认 2 */
  columns?: number
  /** 主题色 */
  color?: string
}
