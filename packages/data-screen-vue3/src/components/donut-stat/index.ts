import DonutStat from './DonutStat.vue'
import { withInstall } from '../../shared/install'

export const DvDonutStat = withInstall(DonutStat, 'DvDonutStat')
export default DvDonutStat
export type { DonutSegment, DonutStatProps } from './types'
