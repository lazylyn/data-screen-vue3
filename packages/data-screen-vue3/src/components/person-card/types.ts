export interface PersonField {
  label: string
  value: string
}

export interface PersonCardProps {
  /** 姓名 */
  name?: string
  /** 职务 / 单位等副标题 */
  subtitle?: string
  /** 头像地址，留空显示姓名首字 */
  avatar?: string
  /** 信息字段 */
  fields?: PersonField[]
  /** 标签 */
  tags?: string[]
  /** 主题色 */
  color?: string
}
