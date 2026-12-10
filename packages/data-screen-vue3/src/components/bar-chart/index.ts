import BarChart from './BarChart.vue'
import { withInstall } from '../../shared/install'

export const DvBarChart = withInstall(BarChart, 'DvBarChart')
export default DvBarChart
export type { BarChartDataItem, BarChartProps } from './types'
