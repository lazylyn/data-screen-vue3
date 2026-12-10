import Frame from './Frame.vue'
import { withInstall } from '../../shared/install'

export const DvFrame = withInstall(Frame, 'DvFrame')
export default DvFrame
export type { FrameProps, FrameVariant } from './types'
