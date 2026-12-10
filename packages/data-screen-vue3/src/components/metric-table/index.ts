import MetricTable from './MetricTable.vue'
import { withInstall } from '../../shared/install'

export const DvMetricTable = withInstall(MetricTable, 'DvMetricTable')
export default DvMetricTable
export type { MetricLevelType, MetricTableProps, MetricTableRow } from './types'
