import ProgressList from './ProgressList.vue'
import { withInstall } from '../../shared/install'

export const DvProgressList = withInstall(ProgressList, 'DvProgressList')
export default DvProgressList
export type { ProgressListItem, ProgressListProps } from './types'
