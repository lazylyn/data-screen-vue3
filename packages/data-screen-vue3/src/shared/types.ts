/** 边框类组件公共属性 */
export interface BorderBoxProps {
  /** 主题色，至少传入一个；第二个颜色用于渐变 */
  color?: string[]
  /** 内容区背景色，默认透明 */
  backgroundColor?: string
}

/** 装饰类组件公共属性 */
export interface DecorationProps {
  /** 主题色，至少传入一个 */
  color?: string[]
}

/** 点阵装饰组件属性 */
export interface Decoration5Props extends DecorationProps {
  /** 列数，默认 24 */
  columns?: number
  /** 行数，默认 3 */
  rows?: number
}

/** 柱状律动装饰组件属性 */
export interface Decoration10Props extends DecorationProps {
  /** 柱子数量，默认 28 */
  bars?: number
}
