import PageTitle from './PageTitle.vue'
import { withInstall } from '../../shared/install'

export const DvPageTitle = withInstall(PageTitle, 'DvPageTitle')
export default DvPageTitle
export type { PageTitleProps } from './types'
