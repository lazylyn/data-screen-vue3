import LineChart from './LineChart.vue'
import { withInstall } from '../../shared/install'

export const DvLineChart = withInstall(LineChart, 'DvLineChart')
export default DvLineChart
export type { LineChartProps, LineChartSeries } from './types'
