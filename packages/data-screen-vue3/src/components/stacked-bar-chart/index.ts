import StackedBarChart from './StackedBarChart.vue'
import { withInstall } from '../../shared/install'

export const DvStackedBarChart = withInstall(StackedBarChart, 'DvStackedBarChart')
export default DvStackedBarChart
export type { StackedBarChartProps, StackedBarSeries } from './types'
