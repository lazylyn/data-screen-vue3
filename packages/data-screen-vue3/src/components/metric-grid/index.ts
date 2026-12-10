import MetricGrid from './MetricGrid.vue'
import { withInstall } from '../../shared/install'

export const DvMetricGrid = withInstall(MetricGrid, 'DvMetricGrid')
export default DvMetricGrid
export type { MetricGridItem, MetricGridProps, MetricGridVariant } from './types'
