import WarningPopup from './WarningPopup.vue'
import { withInstall } from '../../shared/install'

export const DvWarningPopup = withInstall(WarningPopup, 'DvWarningPopup')
export default DvWarningPopup
export type { WarningLevel, WarningPopupProps } from './types'
