import HoloCard from './HoloCard.vue'
import { withInstall } from '../../shared/install'

export const DvHoloCard = withInstall(HoloCard, 'DvHoloCard')
export default DvHoloCard
export type { HoloCardProps } from './types'
