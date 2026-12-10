import SmallTitle from './SmallTitle.vue'
import { withInstall } from '../../shared/install'

export const DvSmallTitle = withInstall(SmallTitle, 'DvSmallTitle')
export default DvSmallTitle
export type { SmallTitleProps, SmallTitleVariant } from './types'
