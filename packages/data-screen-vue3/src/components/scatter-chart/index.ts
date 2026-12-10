import ScatterChart from './ScatterChart.vue'
import { withInstall } from '../../shared/install'

export const DvScatterChart = withInstall(ScatterChart, 'DvScatterChart')
export default DvScatterChart
export type { ScatterChartProps, ScatterPoint, ScatterSeries } from './types'
