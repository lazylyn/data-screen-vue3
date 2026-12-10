import RiskTag from './RiskTag.vue'
import { withInstall } from '../../shared/install'

export const DvRiskTag = withInstall(RiskTag, 'DvRiskTag')
export default DvRiskTag
export type { RiskLevel, RiskTagProps } from './types'
