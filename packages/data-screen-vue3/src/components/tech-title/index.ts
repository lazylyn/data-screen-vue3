import TechTitle from './TechTitle.vue'
import { withInstall } from '../../shared/install'

export const DvTechTitle = withInstall(TechTitle, 'DvTechTitle')
export default DvTechTitle
export type { TechTitleProps, TechTitleVariant } from './types'
