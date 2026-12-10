export interface ScrollListItem {
  title: string
  desc?: string
  value?: string | number
  icon?: string
  color?: string
}

export interface ScrollListProps {
  /** 列表数据 */
  items?: ScrollListItem[]
  /** 可视行数，默认 5 */
  rowNum?: number
  /** 行高（px），默认 56 */
  rowHeight?: number
  /** 滚动间隔（ms），默认 2200 */
  waitTime?: number
  /** hover 暂停，默认 true */
  hoverPause?: boolean
}
