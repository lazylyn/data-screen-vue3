import IndicatorCard from './IndicatorCard.vue'
import { withInstall } from '../../shared/install'

export const DvIndicatorCard = withInstall(IndicatorCard, 'DvIndicatorCard')
export default DvIndicatorCard
export type { IndicatorCardProps, IndicatorMetric, IndicatorVariant } from './types'
