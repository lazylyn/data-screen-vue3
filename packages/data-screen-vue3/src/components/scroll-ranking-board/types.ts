export interface RankingItem {
  name: string
  value: number
}

export interface ScrollRankingBoardProps {
  /** 排行数据 */
  data?: RankingItem[]
  /** 可视行数，默认 5 */
  rowNum?: number
  /** 行高（px），默认 40 */
  rowHeight?: number
  /** 自动滚动间隔（ms），默认 2000 */
  waitTime?: number
  /** 每次滚动单行还是一页，默认 single */
  carousel?: 'single' | 'page'
  /** 数值单位 */
  unit?: string
  /** 是否按数值倒序，默认 true */
  sort?: boolean
  /** 进度条渐变色 */
  colors?: string[]
  /** 数值格式化函数 */
  valueFormatter?: (item: RankingItem) => string
  /** 鼠标悬停时暂停滚动，默认 true */
  hoverPause?: boolean
  /** 空数据文案 */
  emptyText?: string
}
