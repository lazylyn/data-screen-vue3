<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { version } from '@data-screen/vue3'
import { componentDocs } from '../docs/registry'
import { docsByMenu, extraMenuLinks, menuCategories } from '../docs/menu'

const route = useRoute()

const title = computed(() => {
  if (route.name === 'component') {
    const doc = componentDocs.find((item) => item.id === route.params.id)
    return doc?.name ?? '组件详情'
  }
  return (route.meta.title as string | undefined) ?? '概览'
})

const shortName = (name: string): string => name.replace(/^Dv/, '')

interface NavLink {
  label: string
  to: string
}

interface NavGroup {
  title: string
  count?: string
  key?: string
  collapsible?: boolean
  links: NavLink[]
}

const groups = computed<NavGroup[]>(() => [
  {
    title: '开始',
    links: [
      { label: '概览', to: '/' },
      { label: '安装 / 快速开始', to: '/guide' },
    ],
  },
  ...menuCategories.map((category) => {
    const docs = docsByMenu(category.key)
    const extras = extraMenuLinks[category.key] ?? []
    return {
      title: category.label,
      count: String(docs.length + extras.length),
      key: category.key,
      collapsible: true,
      links: [
        ...docs.map((doc) => ({ label: shortName(doc.name), to: `/components/${doc.id}` })),
        ...extras,
      ],
    }
  }),
  {
    title: '示例',
    links: [
      { label: '整屏模板', to: '/template' },
      { label: '综合大屏', to: '/dashboard' },
    ],
  },
])

const expanded = ref<Record<string, boolean>>({})
const mobileOpen = ref(false)

function toggleGroup(key?: string): void {
  if (!key) return
  expanded.value[key] = !expanded.value[key]
}

watch(
  () => route.fullPath,
  () => {
    const active = groups.value.find(
      (group) =>
        group.key &&
        group.links.some((link) => link.to === route.fullPath || link.to === route.path),
    )
    if (active?.key) expanded.value[active.key] = true
    mobileOpen.value = false
  },
  { immediate: true },
)
</script>

<template>
  <div class="docs">
    <div v-if="mobileOpen" class="sidebar-mask" @click="mobileOpen = false" />

    <aside class="sidebar" :class="{ 'is-open': mobileOpen }">
      <router-link to="/" class="brand">
        <span class="brand__mark">
          <img src="/logo.svg" alt="Data Screen UI logo" />
        </span>
        <span class="brand__text">
          <strong>DATA SCREEN <i>UI</i></strong>
          <em>数据大屏组件库</em>
        </span>
      </router-link>

      <nav class="nav">
        <div v-for="group in groups" :key="group.title" class="nav__group">
          <button
            v-if="group.collapsible"
            type="button"
            class="nav__title nav__title--button"
            @click="toggleGroup(group.key)"
          >
            <span>{{ group.title }}</span>
            <em>
              {{ group.count }}
              <i class="nav__chevron">{{ group.key && expanded[group.key] ? '−' : '+' }}</i>
            </em>
          </button>
          <p v-else class="nav__title">
            <span>{{ group.title }}</span>
            <em v-if="group.count">{{ group.count }}</em>
          </p>

          <div v-show="!group.collapsible || (group.key ? expanded[group.key] : true)" class="nav__links">
            <router-link
              v-for="link in group.links"
              :key="link.to"
              :to="link.to"
              class="nav__link"
              :class="{ 'is-active': route.fullPath === link.to }"
            >
              <span>{{ link.label }}</span>
            </router-link>
          </div>
        </div>
      </nav>

      <div class="sidebar__footer">
        <code>npm i @data-screen/vue3</code>
        <span>v{{ version }} · MIT</span>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <button type="button" class="mobile-menu" aria-label="打开菜单" @click="mobileOpen = true">☰</button>
        <div class="crumb">
          <span>组件库</span>
          <span class="crumb__sep">/</span>
          <strong>{{ title }}</strong>
        </div>
        <div class="topbar__right">
          <span class="topbar__tag">Vue 3 · TypeScript</span>
          <a
            href="https://github.com/lazylyn/data-screen-vue3"
            target="_blank"
            rel="noopener noreferrer"
            class="topbar__link"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.docs {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 268px;
  padding: 26px 14px 18px;
  overflow: hidden;
  color: #cfe8ff;
  background:
    radial-gradient(600px 300px at 0 0, rgba(0, 194, 255, 0.16), transparent 65%),
    #0b1220;
  border-right: 1px solid rgba(0, 194, 255, 0.14);
}

.brand {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 2px 6px;
  color: inherit;
  text-decoration: none;
}

.brand__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  overflow: visible;
  filter: drop-shadow(0 0 12px rgba(0, 194, 255, 0.35));
}

.brand__mark img {
  display: block;
  width: 100%;
  height: 100%;
}

.brand__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  line-height: 1.2;
}

.brand__text strong {
  font-size: 13px;
  letter-spacing: 0.1em;
  color: #eafcff;
}

.brand__text strong i {
  font-style: normal;
  color: #38d9ff;
}

.brand__text em {
  font-size: 11px;
  font-style: normal;
  color: rgba(207, 232, 255, 0.45);
}

.nav {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  padding: 2px 2px 16px 0;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.nav::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.nav__group {
  flex: none;
}

.nav__title {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  min-height: 26px;
  margin: 6px 0 4px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(184, 228, 255, 0.42);
  letter-spacing: 0.16em;
  background: transparent;
  border: none;
  border-radius: 0;
  transition: color 0.18s ease;
}

.nav__title:hover {
  color: rgba(234, 252, 255, 0.8);
  background: transparent;
}

.nav__title--button {
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  background: transparent;
  border: none;
}

.nav__title--button:hover {
  color: #eafcff;
}

.nav__title em {
  display: inline-flex;
  flex: none;
  gap: 5px;
  align-items: center;
  padding: 0;
  font-size: 11px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.38);
  letter-spacing: 0;
  background: none;
  border: none;
}

.nav__chevron {
  display: inline-block;
  min-width: 8px;
  font-size: 11px;
  font-weight: 600;
  font-style: normal;
  line-height: 1;
  text-align: center;
  color: rgba(124, 245, 255, 0.45);
}

.nav__links {
  display: flex;
  flex-direction: column;
  margin: 2px 0 2px 15px;
  padding: 0 0 2px 9px;
  border-left: 1px solid rgba(0, 194, 255, 0.16);
}

.nav__link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  margin-bottom: 1px;
  font-size: 13px;
  font-weight: 400;
  color: rgba(207, 232, 255, 0.7);
  text-decoration: none;
  border-radius: 6px;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.nav__link::before {
  position: absolute;
  top: 50%;
  left: -12px;
  display: block;
  width: 4px;
  height: 4px;
  margin-top: -2px;
  background: rgba(0, 194, 255, 0.28);
  border-radius: 50%;
  content: '';
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.nav__link em {
  font-size: 10px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.5);
}

.nav__link:hover {
  color: #eafcff;
  background: rgba(0, 194, 255, 0.07);
}

.nav__link.is-active {
  font-weight: 500;
  color: #eafcff;
  background: linear-gradient(90deg, rgba(0, 194, 255, 0.24), rgba(0, 194, 255, 0.04));
  box-shadow: inset 2px 0 0 #00c2ff;
}

.nav__link.is-active::before {
  background: #00e4ff;
  box-shadow: 0 0 6px rgba(0, 228, 255, 0.8);
}

.sidebar__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 10px 0;
  border-top: 1px solid rgba(0, 194, 255, 0.12);
}

.sidebar__footer code {
  padding: 6px 8px;
  font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
  font-size: 10px;
  color: #7cf5ff;
  background: rgba(0, 194, 255, 0.08);
  border-radius: 4px;
}

.sidebar__footer span {
  font-size: 10px;
  color: rgba(207, 232, 255, 0.35);
}

.main {
  flex: 1;
  min-width: 0;
  margin-left: 268px;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 34px;
  background: rgba(255, 255, 255, 0.86);
  border-bottom: 1px solid #e6edf5;
  backdrop-filter: blur(12px);
}

.crumb {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 13px;
  color: #7b8ca3;
}

.crumb__sep {
  color: #c4d2e3;
}

.crumb strong {
  font-weight: 600;
  color: #1f2d3d;
}

.topbar__right {
  display: flex;
  gap: 16px;
  align-items: center;
}

.topbar__tag {
  padding: 3px 8px;
  font-size: 10px;
  color: #0b7fbe;
  background: #eaf8ff;
  border: 1px solid #cceeff;
  border-radius: 999px;
}

.topbar__link {
  font-size: 12px;
  color: #0b7fbe;
  text-decoration: none;
}

.topbar__link:hover {
  color: #005c8f;
}

.content {
  width: 100%;
  max-width: 1180px;
  padding: 30px 34px 70px;
  margin: 0 auto;
}

.mobile-menu {
  display: none;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  font-size: 17px;
  color: #d8f3ff;
  cursor: pointer;
  background: rgba(0, 194, 255, 0.08);
  border: 1px solid rgba(0, 194, 255, 0.25);
  border-radius: 6px;
}

.sidebar-mask {
  display: none;
}

@media (max-width: 980px) {
  .mobile-menu {
    display: inline-flex;
    flex: none;
  }

  .sidebar {
    z-index: 300;
    display: flex;
    width: min(82vw, 300px);
    transform: translateX(-102%);
    transition: transform 0.24s ease;
  }

  .sidebar.is-open {
    transform: translateX(0);
    box-shadow: 12px 0 40px rgba(0, 0, 0, 0.45);
  }

  .sidebar-mask {
    position: fixed;
    inset: 0;
    z-index: 290;
    display: block;
    background: rgba(2, 8, 18, 0.62);
    backdrop-filter: blur(2px);
  }

  .main {
    margin-left: 0;
  }

  .content {
    padding: 22px 18px 60px;
  }

  .topbar {
    gap: 10px;
    padding: 0 14px;
  }

  .topbar__tag {
    display: none;
  }
}

@media (max-width: 640px) {
  .content {
    padding: 16px 12px 48px;
  }

  .topbar {
    min-width: 0;
  }

  .topbar__link {
    display: none;
  }

  .crumb {
    gap: 5px;
    min-width: 0;
    overflow: hidden;
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
