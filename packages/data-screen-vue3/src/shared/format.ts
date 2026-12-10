/** 千分位 + 小数位格式化，大屏数字统一入口 */
export function formatNumber(value: number, decimals = 0, separator = ','): string {
  if (!Number.isFinite(value)) return '--'
  const safeDecimals = Math.min(20, Math.max(0, Math.trunc(decimals)))
  const fixed = value.toFixed(safeDecimals)
  const [integerPart, decimalPart] = fixed.split('.')
  const sign = integerPart.startsWith('-') ? '-' : ''
  const digits = sign ? integerPart.slice(1) : integerPart
  const grouped = separator ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : digits
  return `${sign}${grouped}${decimalPart ? `.${decimalPart}` : ''}`
}

/** 数值约束到 [min, max] */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** 缓动函数：easeOutCubic */
export function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - progress, 3)
}
