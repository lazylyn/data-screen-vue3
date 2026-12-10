import Steps from './Steps.vue'
import { withInstall } from '../../shared/install'

export const DvSteps = withInstall(Steps, 'DvSteps')
export default DvSteps
export type { StepItem, StepsProps } from './types'
