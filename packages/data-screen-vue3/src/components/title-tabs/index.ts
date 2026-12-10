import TitleTabs from './TitleTabs.vue'
import { withInstall } from '../../shared/install'

export const DvTitleTabs = withInstall(TitleTabs, 'DvTitleTabs')
export default DvTitleTabs
export type { TitleTabItem, TitleTabsProps } from './types'
