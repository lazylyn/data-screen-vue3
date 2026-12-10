import Loading from './Loading.vue'
import { withInstall } from '../../shared/install'

export const DvLoading = withInstall(Loading, 'DvLoading')
export default DvLoading
export type { LoadingProps } from './types'
