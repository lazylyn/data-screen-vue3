import ActiveRingChart from './ActiveRingChart.vue'
import { withInstall } from '../../shared/install'

export const DvActiveRingChart = withInstall(ActiveRingChart, 'DvActiveRingChart')
export default DvActiveRingChart
export type { ActiveRingChartDataItem, ActiveRingChartProps } from './types'
