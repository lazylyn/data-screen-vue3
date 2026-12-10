export interface WeatherItem {
  label: string
  value: string | number
  unit?: string
  icon?: string
}

export interface WeatherCardProps {
  /** 环境指标项 */
  items?: WeatherItem[]
  /** 列数，默认 4 */
  columns?: number
  /** 主题色 */
  color?: string
}
