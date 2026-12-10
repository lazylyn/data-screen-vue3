import MetricBadge from './MetricBadge.vue'
import { withInstall } from '../../shared/install'

export const DvMetricBadge = withInstall(MetricBadge, 'DvMetricBadge')
export default DvMetricBadge
export type { MetricBadgeProps, MetricBadgeShape } from './types'
