import Marker from './Marker.vue'
import { withInstall } from '../../shared/install'

export const DvMarker = withInstall(Marker, 'DvMarker')
export default DvMarker
export type { MarkerProps, MarkerShape, MarkerType } from './types'
