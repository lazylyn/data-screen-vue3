import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvSmallTitle } from '../src'

describe('DvSmallTitle', () => {
  it('渲染标题、日期与样式类', () => {
    const wrapper = mount(DvSmallTitle, {
      props: { title: '可视化小标题', date: '2026/09/10 12:00', variant: 'wing' },
    })
    expect(wrapper.text()).toContain('可视化小标题')
    expect(wrapper.text()).toContain('2026/09/10 12:00')
    expect(wrapper.classes()).toContain('is-wing')
  })

  it('支持左右插槽附加内容', () => {
    const wrapper = mount(DvSmallTitle, {
      props: { title: 'A' },
      slots: { default: '<em class="extra">更多</em>' },
    })
    expect(wrapper.find('.extra').text()).toBe('更多')
  })
})
