export interface RgbaColor {
  r: number
  g: number
  b: number
  a: number
}

function clampAlpha(alpha: number): number {
  return Math.min(1, Math.max(0, alpha))
}

/** 解析 #rgb / #rgba / #rrggbb / #rrggbbaa / rgb() / rgba() 颜色 */
export function parseColor(input: string): RgbaColor | null {
  const value = String(input ?? '').trim()
  if (!value) return null

  if (value.startsWith('#')) {
    let hex = value.slice(1)
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split('')
        .map((char) => char + char)
        .join('')
    }
    if (hex.length !== 6 && hex.length !== 8) return null
    const r = Number.parseInt(hex.slice(0, 2), 16)
    const g = Number.parseInt(hex.slice(2, 4), 16)
    const b = Number.parseInt(hex.slice(4, 6), 16)
    const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1
    if ([r, g, b, a].some((part) => Number.isNaN(part))) return null
    return { r, g, b, a }
  }

  const rgbMatch = value.match(/^rgba?\(([^)]+)\)$/i)
  if (rgbMatch) {
    const parts = rgbMatch[1].split(/[,/\s]+/).filter(Boolean)
    if (parts.length < 3) return null
    const channel = (part: string): number =>
      part.endsWith('%') ? (Number.parseFloat(part) / 100) * 255 : Number.parseFloat(part)
    const r = channel(parts[0])
    const g = channel(parts[1])
    const b = channel(parts[2])
    const a = parts[3] === undefined ? 1 : parts[3].endsWith('%') ? Number.parseFloat(parts[3]) / 100 : Number.parseFloat(parts[3])
    if ([r, g, b, a].some((part) => Number.isNaN(part))) return null
    return { r: Math.round(r), g: Math.round(g), b: Math.round(b), a: clampAlpha(a) }
  }

  if (value === 'transparent') return { r: 0, g: 0, b: 0, a: 0 }
  return null
}

/** 给任意 CSS 颜色叠加透明度，解析失败时原样返回，便于安全地传入渐变 */
export function withAlpha(color: string, alpha: number): string {
  const rgba = parseColor(color)
  if (!rgba) return color
  const nextAlpha = clampAlpha(rgba.a * clampAlpha(alpha))
  return `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${Number(nextAlpha.toFixed(3))})`
}
