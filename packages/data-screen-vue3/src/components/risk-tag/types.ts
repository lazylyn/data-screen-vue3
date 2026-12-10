export type RiskLevel = 'light' | 'heavy'

export interface RiskTagProps {
  /** 风险名称，如「流动风险」 */
  name?: string
  /** 等级，默认 light */
  level?: RiskLevel
  /** 等级文案，默认按等级显示「轻度伤害 / 重度伤害」 */
  levelText?: string
  /** 主题色，默认按等级取色 */
  color?: string
}
