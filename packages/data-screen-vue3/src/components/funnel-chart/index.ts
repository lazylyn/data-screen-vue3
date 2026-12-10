import FunnelChart from './FunnelChart.vue'
import { withInstall } from '../../shared/install'

export const DvFunnelChart = withInstall(FunnelChart, 'DvFunnelChart')
export default DvFunnelChart
export type { FunnelChartDataItem, FunnelChartProps } from './types'
