import LoadingBar from './LoadingBar.vue'
import { withInstall } from '../../shared/install'

export const DvLoadingBar = withInstall(LoadingBar, 'DvLoadingBar')
export default DvLoadingBar
export type { LoadingBarProps } from './types'
