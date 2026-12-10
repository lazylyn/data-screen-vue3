import ProfilePopup from './ProfilePopup.vue'
import { withInstall } from '../../shared/install'

export const DvProfilePopup = withInstall(ProfilePopup, 'DvProfilePopup')
export default DvProfilePopup
export type { ProfilePopupProps } from './types'
