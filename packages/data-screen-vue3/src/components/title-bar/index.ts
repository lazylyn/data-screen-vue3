import TitleBar from './TitleBar.vue'
import { withInstall } from '../../shared/install'

export const DvTitleBar = withInstall(TitleBar, 'DvTitleBar')
export default DvTitleBar
export type { TitleBarProps, TitleBarVariant } from './types'
