import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvIndicatorCard } from '../src'

describe('DvIndicatorCard', () => {
  it('渲染主数值与副指标', () => {
    const wrapper = mount(DvIndicatorCard, {
      props: {
        title: '指标名称',
        value: 126.8,
        decimals: 1,
        secondary: [
          { label: '指标1', value: 2506 },
          { label: '指标2', value: 1635 },
        ],
      },
    })
    expect(wrapper.text()).toContain('126.8')
    expect(wrapper.text()).toContain('2506')
    expect(wrapper.classes()).toContain('is-icon-left')
  })

  it('支持 variant 切换', () => {
    const wrapper = mount(DvIndicatorCard, { props: { variant: 'gradient' } })
    expect(wrapper.classes()).toContain('is-gradient')
  })
})
