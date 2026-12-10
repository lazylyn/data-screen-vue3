import WeatherCard from './WeatherCard.vue'
import { withInstall } from '../../shared/install'

export const DvWeatherCard = withInstall(WeatherCard, 'DvWeatherCard')
export default DvWeatherCard
export type { WeatherCardProps, WeatherItem } from './types'
