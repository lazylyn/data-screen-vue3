export type ResultStatus = 'success' | 'error' | 'warning' | 'info'

export interface ResultProps {
  /** 结果状态，默认 success */
  status?: ResultStatus
  /** 标题 */
  title?: string
  /** 描述 */
  description?: string
}
