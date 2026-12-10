import PulseRadar from './PulseRadar.vue'
import { withInstall } from '../../shared/install'

export const DvPulseRadar = withInstall(PulseRadar, 'DvPulseRadar')
export default DvPulseRadar
export type { PulseRadarProps, RadarBlip } from './types'
