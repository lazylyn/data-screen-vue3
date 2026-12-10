import Pedestal from './Pedestal.vue'
import { withInstall } from '../../shared/install'

export const DvPedestal = withInstall(Pedestal, 'DvPedestal')
export default DvPedestal
export type { PedestalProps, PedestalVariant } from './types'
