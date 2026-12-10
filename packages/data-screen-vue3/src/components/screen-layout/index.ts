import ScreenLayout from './ScreenLayout.vue'
import { withInstall } from '../../shared/install'

export const DvScreenLayout = withInstall(ScreenLayout, 'DvScreenLayout')
export default DvScreenLayout
export type { ScreenLayoutProps } from './types'
