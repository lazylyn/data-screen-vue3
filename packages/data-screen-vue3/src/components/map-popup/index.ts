import MapPopup from './MapPopup.vue'
import { withInstall } from '../../shared/install'

export const DvMapPopup = withInstall(MapPopup, 'DvMapPopup')
export default DvMapPopup
export type { MapPopupProps, MapPopupRow } from './types'
