let seed = 0

/** 组件实例内稳定且全局唯一的 id，用于 SVG 渐变、clipPath、aria 关联 */
export function useId(prefix = 'dv'): string {
  seed += 1
  return `${prefix}-${seed}`
}
