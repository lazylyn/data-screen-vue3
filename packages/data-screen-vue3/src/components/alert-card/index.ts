import AlertCard from './AlertCard.vue'
import { withInstall } from '../../shared/install'

export const DvAlertCard = withInstall(AlertCard, 'DvAlertCard')
export default DvAlertCard
export type { AlertCardProps, AlertStatus } from './types'
