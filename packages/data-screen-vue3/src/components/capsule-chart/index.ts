import CapsuleChart from './CapsuleChart.vue'
import { withInstall } from '../../shared/install'

export const DvCapsuleChart = withInstall(CapsuleChart, 'DvCapsuleChart')
export default DvCapsuleChart
export type { CapsuleChartDataItem, CapsuleChartProps } from './types'
