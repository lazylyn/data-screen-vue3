import FormPopup from './FormPopup.vue'
import { withInstall } from '../../shared/install'

export const DvFormPopup = withInstall(FormPopup, 'DvFormPopup')
export default DvFormPopup
export type { FormPopupField, FormPopupProps } from './types'
