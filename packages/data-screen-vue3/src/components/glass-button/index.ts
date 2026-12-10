import GlassButton from './GlassButton.vue'
import { withInstall } from '../../shared/install'

export const DvGlassButton = withInstall(GlassButton, 'DvGlassButton')
export default DvGlassButton
export type { GlassButtonProps, GlassButtonVariant } from './types'
