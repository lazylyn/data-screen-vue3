import TitleNav from './TitleNav.vue'
import { withInstall } from '../../shared/install'

export const DvTitleNav = withInstall(TitleNav, 'DvTitleNav')
export default DvTitleNav
export type { TitleNavItem, TitleNavProps } from './types'
