import Dialog from './Dialog.vue'
import { withInstall } from '../../shared/install'

export const DvDialog = withInstall(Dialog, 'DvDialog')
export default DvDialog
export type { DialogProps, DialogVariant } from './types'
