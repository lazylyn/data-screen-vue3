export interface DonutSegment {
  label: string
  value: number
  color?: string
}

export interface DonutStatProps {
  /** 环心数值 */
  value?: string | number
  /** 环心标题 */
  label?: string
  /** 单位 */
  unit?: string
  /** 分段数据 */
  segments?: DonutSegment[]
  /** 环尺寸，默认 140 */
  size?: number
}
