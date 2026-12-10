import Button from './Button.vue'
import { withInstall } from '../../shared/install'

export const DvButton = withInstall(Button, 'DvButton')
export default DvButton
export type { ButtonProps, ButtonSize, ButtonVariant } from './types'
