import WaterLevelPond from './WaterLevelPond.vue'
import { withInstall } from '../../shared/install'

export const DvWaterLevelPond = withInstall(WaterLevelPond, 'DvWaterLevelPond')
export default DvWaterLevelPond
export type { WaterLevelPondProps, WaterLevelPondShape } from './types'
