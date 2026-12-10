import PieChart from './PieChart.vue'
import { withInstall } from '../../shared/install'

export const DvPieChart = withInstall(PieChart, 'DvPieChart')
export default DvPieChart
export type { PieChartDataItem, PieChartProps } from './types'
