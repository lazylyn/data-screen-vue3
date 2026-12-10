export type ScrollBoardAlign = 'left' | 'center' | 'right'

export interface ScrollBoardRowData {
  [key: string]: unknown
}

export interface ScrollBoardProps {
  /** 表头，传入后显示表头行 */
  header?: string[]
  /** 行数据，按列顺序排列 */
  data?: Array<Array<string | number>>
  /** 可视行数，默认 5 */
  rowNum?: number
  /** 表头高度（px），默认 36 */
  headerHeight?: number
  /** 行高（px），默认 36 */
  rowHeight?: number
  /** 表头背景色 */
  headerBgc?: string
  /** 奇数行背景色 */
  oddRowBgc?: string
  /** 偶数行背景色 */
  evenRowBgc?: string
  /** 是否显示序号列 */
  showIndex?: boolean
  /** 序号列表头，默认 # */
  indexHeader?: string
  /** 各列宽度，数字按 px 处理，字符串原样使用（如 20%） */
  columnWidth?: Array<number | string>
  /** 各列对齐方式，缺省居中 */
  align?: ScrollBoardAlign[]
  /** 自动滚动间隔（ms），默认 2000 */
  waitTime?: number
  /** 每次滚动单行还是一页，默认 single */
  carousel?: 'single' | 'page'
  /** 鼠标悬停时暂停滚动，默认 true */
  hoverPause?: boolean
  /** 数据为空时的文案 */
  emptyText?: string
}
