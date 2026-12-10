import RadarChart from './RadarChart.vue'
import { withInstall } from '../../shared/install'

export const DvRadarChart = withInstall(RadarChart, 'DvRadarChart')
export default DvRadarChart
export type { RadarChartProps, RadarIndicator, RadarSeries } from './types'
