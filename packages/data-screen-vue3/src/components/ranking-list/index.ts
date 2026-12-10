import RankingList from './RankingList.vue'
import { withInstall } from '../../shared/install'

export const DvRankingList = withInstall(RankingList, 'DvRankingList')
export default DvRankingList
export type { RankingListItem, RankingListProps, RankingVariant } from './types'
