import FullScreenContainer from './FullScreenContainer.vue'
import { withInstall } from '../../shared/install'

export const DvFullScreenContainer = withInstall(FullScreenContainer, 'DvFullScreenContainer')
export default DvFullScreenContainer
export type { FullScreenContainerProps } from './types'
