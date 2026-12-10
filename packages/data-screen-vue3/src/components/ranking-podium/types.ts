export interface PodiumItem {
  name: string
  value: number
}

export interface RankingPodiumProps {
  /** 前三名数据，按传入顺序取前 3 个 */
  data?: PodiumItem[]
  /** 数值单位 */
  unit?: string
  /** 是否按数值倒序，默认 true */
  sort?: boolean
  /** 领奖台颜色：冠军 / 亚军 / 季军 */
  colors?: string[]
  /** 数值格式化 */
  valueFormatter?: (item: PodiumItem) => string
}
