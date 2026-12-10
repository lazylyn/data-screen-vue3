import Background from './Background.vue'
import { withInstall } from '../../shared/install'

export const DvBackground = withInstall(Background, 'DvBackground')
export default DvBackground
export type { BackgroundProps } from './types'
