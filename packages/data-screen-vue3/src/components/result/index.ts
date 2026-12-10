import Result from './Result.vue'
import { withInstall } from '../../shared/install'

export const DvResult = withInstall(Result, 'DvResult')
export default DvResult
export type { ResultProps, ResultStatus } from './types'
