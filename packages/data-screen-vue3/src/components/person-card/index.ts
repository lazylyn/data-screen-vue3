import PersonCard from './PersonCard.vue'
import { withInstall } from '../../shared/install'

export const DvPersonCard = withInstall(PersonCard, 'DvPersonCard')
export default DvPersonCard
export type { PersonCardProps, PersonField } from './types'
