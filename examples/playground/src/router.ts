import { createRouter, createWebHistory } from 'vue-router'
import DocsLayout from './layouts/DocsLayout.vue'
import OverviewView from './views/OverviewView.vue'
import GuideView from './views/GuideView.vue'
import ComponentDetailView from './views/ComponentDetailView.vue'
import BordersView from './views/BordersView.vue'
import DecorationsView from './views/DecorationsView.vue'
import DataView from './views/DataView.vue'
import DashboardView from './views/DashboardView.vue'
import TemplateView from './views/TemplateView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: DocsLayout,
      children: [
        { path: '', name: 'overview', component: OverviewView, meta: { title: '概览' } },
        { path: 'guide', name: 'guide', component: GuideView, meta: { title: '安装 / 快速开始' } },
        { path: 'components/:id', name: 'component', component: ComponentDetailView, meta: { title: '组件详情' } },
        { path: 'borders', name: 'borders', component: BordersView, meta: { title: '边框 BorderBox' } },
        { path: 'decorations', name: 'decorations', component: DecorationsView, meta: { title: '装饰 Decoration' } },
        { path: 'data', name: 'data', component: DataView, meta: { title: '数据组件' } },
      ],
    },
    { path: '/dashboard', name: 'dashboard', component: DashboardView, meta: { title: '综合大屏' } },
    { path: '/template', name: 'template', component: TemplateView, meta: { title: '整屏模板' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to) => {
    if (to.hash) return { el: to.hash, top: 78 }
    return { top: 0 }
  },
})
