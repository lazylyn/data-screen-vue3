import StatCard from './StatCard.vue'
import { withInstall } from '../../shared/install'

export const DvStatCard = withInstall(StatCard, 'DvStatCard')
export default DvStatCard
export type { StatCardProps, StatTrend } from './types'
