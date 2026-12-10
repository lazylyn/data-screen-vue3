import ScrollBoard from './ScrollBoard.vue'
import { withInstall } from '../../shared/install'

export const DvScrollBoard = withInstall(ScrollBoard, 'DvScrollBoard')
export default DvScrollBoard
export type { ScrollBoardAlign, ScrollBoardProps, ScrollBoardRowData } from './types'
