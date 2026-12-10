export interface StepItem {
  title: string
  description?: string
}

export interface StepsProps {
  /** 步骤 */
  steps?: StepItem[]
  /** 当前步骤索引，从 0 开始 */
  active?: number
  /** 方向，默认 horizontal */
  direction?: 'horizontal' | 'vertical'
  /** 主题色 */
  color?: string
}
