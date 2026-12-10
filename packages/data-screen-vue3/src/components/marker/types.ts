export type MarkerType = 'normal' | 'success' | 'warning' | 'danger' | 'info'

export type MarkerShape =
  | 'pin'
  | 'diamond'
  | 'bar'
  | 'dot'
  | 'cube'
  | 'cylinder'
  | 'cone'
  | 'chevron'
  | 'ring'
  | 'triangle'
  | 'plate'
  | 'square'
  | 'user'
  | 'building'
  | 'parking'
  | 'arrow'
  | 'beacon'
  | 'label'

export interface MarkerProps {
  /** 状态配色，默认 normal */
  type?: MarkerType
  /** 形状，默认 pin */
  shape?: MarkerShape
  /** 数值，显示在标记上方 */
  value?: string | number
  /** 标记下方文案 */
  label?: string
  /** 标记内部图标 / 文字 */
  icon?: string
  /** 自定义颜色，优先级高于 type */
  color?: string
  /** 整体尺寸（px），默认 30 */
  size?: number
  /** 是否显示呼吸光圈，默认 true */
  pulse?: boolean
}
