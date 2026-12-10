import BannerTitle from './BannerTitle.vue'
import { withInstall } from '../../shared/install'

export const DvBannerTitle = withInstall(BannerTitle, 'DvBannerTitle')
export default DvBannerTitle
export type { BannerTitleProps, BannerTitleVariant } from './types'
