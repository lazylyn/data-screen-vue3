import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvAuroraBackground, DvHoloCard, DvPulseRadar } from '../src'

describe('DvHoloCard', () => {
  it('渲染标题与插槽', () => {
    const wrapper = mount(DvHoloCard, {
      props: { title: '实时运行指标' },
      slots: { default: '<div class="holo-content">126.8</div>' },
    })
    expect(wrapper.text()).toContain('实时运行指标')
    expect(wrapper.find('.holo-content').text()).toBe('126.8')
  })
})

describe('DvPulseRadar', () => {
  it('渲染目标点', () => {
    const wrapper = mount(DvPulseRadar, {
      props: {
        blips: [
          { angle: 30, distance: 50, label: 'A' },
          { angle: 120, distance: 40, label: 'B' },
        ],
      },
    })
    expect(wrapper.findAll('.dv-pulse-radar__blip')).toHaveLength(2)
    expect(wrapper.text()).toContain('A')
  })
})

describe('DvAuroraBackground', () => {
  it('渲染内容与光斑', () => {
    const wrapper = mount(DvAuroraBackground, {
      slots: { default: '<div class="aurora-content">内容</div>' },
    })
    expect(wrapper.find('.aurora-content').text()).toBe('内容')
    expect(wrapper.findAll('.dv-aurora__blob')).toHaveLength(3)
  })
})
