import { createApp } from 'vue'
import DataScreenVue3 from '@data-screen/vue3'
import '@data-screen/vue3/style.css'
import App from './App.vue'
import { router } from './router'
import './style.css'

createApp(App).use(DataScreenVue3).use(router).mount('#app')
