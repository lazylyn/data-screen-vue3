import PointMarker from './PointMarker.vue'
import { withInstall } from '../../shared/install'

export const DvPointMarker = withInstall(PointMarker, 'DvPointMarker')
export default DvPointMarker
export type { PointMarkerProps, PointMarkerVariant } from './types'
