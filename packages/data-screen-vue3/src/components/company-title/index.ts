import CompanyTitle from './CompanyTitle.vue'
import { withInstall } from '../../shared/install'

export const DvCompanyTitle = withInstall(CompanyTitle, 'DvCompanyTitle')
export default DvCompanyTitle
export type { CompanyTitleItem, CompanyTitleProps, CompanyTitleVariant } from './types'
