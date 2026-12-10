import MetricRow from './MetricRow.vue'
import { withInstall } from '../../shared/install'

export const DvMetricRow = withInstall(MetricRow, 'DvMetricRow')
export default DvMetricRow
export type { MetricRowProps, MetricRowVariant } from './types'
