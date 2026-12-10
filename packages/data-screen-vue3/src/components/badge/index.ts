import Badge from './Badge.vue'
import { withInstall } from '../../shared/install'

export const DvBadge = withInstall(Badge, 'DvBadge')
export default DvBadge
export type { BadgeProps, BadgeSize, BadgeType } from './types'
