import GaugeChart from './GaugeChart.vue'
import { withInstall } from '../../shared/install'

export const DvGaugeChart = withInstall(GaugeChart, 'DvGaugeChart')
export default DvGaugeChart
export type { GaugeChartProps } from './types'
