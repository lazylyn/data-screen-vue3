import ScrollList from './ScrollList.vue'
import { withInstall } from '../../shared/install'

export const DvScrollList = withInstall(ScrollList, 'DvScrollList')
export default DvScrollList
export type { ScrollListItem, ScrollListProps } from './types'
