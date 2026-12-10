import { componentDocs } from './registry'

export type MenuKey =
  | 'title'
  | 'border'
  | 'decoration'
  | 'metric'
  | 'marker'
  | 'dialog'
  | 'chart'
  | 'data'
  | 'button'
  | 'loading'
  | 'scroll'
  | 'ranking'
  | 'other'

export interface MenuCategory {
  key: MenuKey
  label: string
}

export const menuCategories: MenuCategory[] = [
  { key: 'title', label: '标题' },
  { key: 'border', label: '边框' },
  { key: 'decoration', label: '装饰' },
  { key: 'metric', label: '指标' },
  { key: 'marker', label: '地标' },
  { key: 'dialog', label: '弹窗' },
  { key: 'chart', label: '图表' },
  { key: 'data', label: '数据组件' },
  { key: 'button', label: '按钮' },
  { key: 'loading', label: 'loading加载' },
  { key: 'scroll', label: '轮播表' },
  { key: 'ranking', label: '排名轮播表' },
  { key: 'other', label: '其他组件' },
]

const categoryByDocId: Record<string, MenuKey> = {
  'title-bar': 'title',
  'small-title': 'title',
  'tech-title': 'title',
  'page-title': 'title',
  'section-title': 'title',
  'title-tabs': 'title',
  'title-nav': 'title',
  'banner-title': 'title',
  'company-title': 'title',

  'frame': 'border',
  'panel': 'border',
  'holo-card': 'border',

  'stat-card': 'metric',
  'indicator-card': 'metric',
  'digital-flop': 'metric',
  'gauge-chart': 'metric',
  'percent-pond': 'metric',
  'water-level-pond': 'metric',
  'active-ring-chart': 'metric',
  'metric-badge': 'metric',
  'metric-row': 'metric',
  'donut-stat': 'data',
  'progress-list': 'data',
  'metric-grid': 'data',
  'weather-card': 'data',

  'marker': 'marker',
  'point-marker': 'marker',
  'plate': 'marker',
  'label': 'marker',
  'pedestal': 'marker',
  'badge': 'marker',
  'map-popup': 'dialog',
  'dialog': 'dialog',
  'alert-card': 'dialog',
  'person-card': 'dialog',
  'event-popup': 'dialog',
  'form-popup': 'dialog',
  'warning-popup': 'dialog',
  'profile-popup': 'dialog',
  'face-popup': 'dialog',
  'energy-popup': 'dialog',
  'status-tag': 'dialog',
  'metric-table': 'dialog',
  'risk-tag': 'dialog',

  'pulse-radar': 'chart',
  'pie-chart': 'chart',
  'bar-chart': 'chart',
  'line-chart': 'chart',
  'funnel-chart': 'chart',
  'stacked-bar-chart': 'chart',
  'area-chart': 'chart',
  'scatter-chart': 'chart',
  'radar-chart': 'chart',

  'capsule-chart': 'data',
  'conical-column-chart': 'data',
  'ranking-list': 'ranking',
  'ranking-podium': 'ranking',

  'button': 'button',
  'glass-button': 'button',
  'charts': 'chart',
  'result': 'other',
  'steps': 'other',
  'loading': 'loading',
  'loading-bar': 'loading',
  'scroll-board': 'scroll',
  'scroll-list': 'scroll',
  'scroll-ranking-board': 'ranking',
}

/** 未归类的组件统一进「其他组件」 */
export function menuKeyFor(docId: string): MenuKey {
  if (docId.startsWith('border-box-')) return 'border'
  if (docId.startsWith('decoration-')) return 'decoration'
  return categoryByDocId[docId] ?? 'other'
}

export function menuLabelFor(docId: string): string {
  const key = menuKeyFor(docId)
  return menuCategories.find((item) => item.key === key)?.label ?? '其他组件'
}

/** 没有独立组件文档页、但属于该分类的入口 */
export const extraMenuLinks: Partial<Record<MenuKey, Array<{ label: string; to: string }>>> = {
  other: [{ label: 'FullScreenContainer', to: '/guide#fullscreen' }],
}

export function docsByMenu(key: MenuKey) {
  return componentDocs.filter((doc) => menuKeyFor(doc.id) === key)
}
