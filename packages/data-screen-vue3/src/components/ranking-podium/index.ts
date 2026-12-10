import RankingPodium from './RankingPodium.vue'
import { withInstall } from '../../shared/install'

export const DvRankingPodium = withInstall(RankingPodium, 'DvRankingPodium')
export default DvRankingPodium
export type { PodiumItem, RankingPodiumProps } from './types'
