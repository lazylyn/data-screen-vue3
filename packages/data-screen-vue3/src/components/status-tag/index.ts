import StatusTag from './StatusTag.vue'
import { withInstall } from '../../shared/install'

export const DvStatusTag = withInstall(StatusTag, 'DvStatusTag')
export default DvStatusTag
export type { StatusTagProps, StatusTagType } from './types'
