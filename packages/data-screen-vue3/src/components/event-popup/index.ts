import EventPopup from './EventPopup.vue'
import { withInstall } from '../../shared/install'

export const DvEventPopup = withInstall(EventPopup, 'DvEventPopup')
export default DvEventPopup
export type { EventPopupField, EventPopupProps, EventPopupStatus } from './types'
