export interface DigitalFlopProps {
  /** 目标数值 */
  value?: number
  /** 小数位数，默认 0 */
  decimals?: number
  /** 动画时长（ms），默认 1200 */
  duration?: number
  /** 千分位分隔符，默认逗号；传空字符串关闭 */
  separator?: string
  /** 前缀，如 ¥ */
  prefix?: string
  /** 后缀，如 % */
  suffix?: string
  /** 完全自定义文本，优先级高于 prefix/suffix/separator */
  formatter?: (value: number) => string
  /** 数字颜色 */
  color?: string
  /** 字号，数字按 px 处理 */
  fontSize?: number | string
  /** 字重 */
  fontWeight?: number | string
  /** 对齐方式，默认 center */
  textAlign?: 'left' | 'center' | 'right'
}
