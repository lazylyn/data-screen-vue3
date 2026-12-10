import Panel from './Panel.vue'
import { withInstall } from '../../shared/install'

export const DvPanel = withInstall(Panel, 'DvPanel')
export default DvPanel
export type { PanelProps, PanelVariant } from './types'
