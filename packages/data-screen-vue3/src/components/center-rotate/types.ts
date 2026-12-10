export interface CenterRotateMetric {
  label: string
  value: number
  color?: string
}

export interface CenterRotateProps {
  /** 中心标题 */
  title?: string
  /** 中心数值 */
  value?: string | number
  /** 数值单位 */
  unit?: string
  /** 四周指标，最多显示 4 个 */
  metrics?: CenterRotateMetric[]
  /** 主题色 */
  color?: string
  /** 轨道旋转一圈的秒数，默认 20 */
  speed?: number
}
