import AreaChart from './AreaChart.vue'
import { withInstall } from '../../shared/install'

export const DvAreaChart = withInstall(AreaChart, 'DvAreaChart')
export default DvAreaChart
export type { AreaChartProps, AreaChartSeries } from './types'
