import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createApp } from 'vue'
import DataScreenVue3, { DvBorderBox1, DvFullScreenContainer, version } from '../src'

describe('DvFullScreenContainer', () => {
  it('按设计稿尺寸渲染并支持插槽', () => {
    const wrapper = mount(DvFullScreenContainer, {
      props: { width: 1600, height: 900, backgroundColor: '#010203' },
      slots: { default: '<div class="screen-content">大屏内容</div>' },
    })
    expect(wrapper.find('.screen-content').text()).toBe('大屏内容')
    expect(wrapper.find('.dv-full-screen-container').attributes('style')).toContain('rgb(1, 2, 3)')
    const screenStyle = wrapper.find('.dv-full-screen-container__screen').attributes('style')
    expect(screenStyle).toContain('width: 1600px')
    expect(screenStyle).toContain('height: 900px')
  })
})

describe('插件安装', () => {
  it('app.use 全量注册所有组件', () => {
    const app = createApp({ render: () => null })
    app.use(DataScreenVue3)
    const registered = Object.keys((app as unknown as { _context: { components: Record<string, unknown> } })._context.components)
    expect(registered).toContain('DvBorderBox1')
    expect(registered.length).toBeGreaterThanOrEqual(84)
    expect(version).toBe('1.0.0')
  })

  it('单组件自带 install', () => {
    expect(typeof DvBorderBox1.install).toBe('function')
  })
})
