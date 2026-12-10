import ScrollRankingBoard from './ScrollRankingBoard.vue'
import { withInstall } from '../../shared/install'

export const DvScrollRankingBoard = withInstall(ScrollRankingBoard, 'DvScrollRankingBoard')
export default DvScrollRankingBoard
export type { RankingItem, ScrollRankingBoardProps } from './types'
