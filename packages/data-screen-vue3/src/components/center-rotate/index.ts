import CenterRotate from './CenterRotate.vue'
import { withInstall } from '../../shared/install'

export const DvCenterRotate = withInstall(CenterRotate, 'DvCenterRotate')
export default DvCenterRotate
export type { CenterRotateMetric, CenterRotateProps } from './types'
