import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import {
  DvActiveRingChart,
  DvCapsuleChart,
  DvConicalColumnChart,
  DvDigitalFlop,
  DvPercentPond,
  DvWaterLevelPond,
} from '../src'

describe('DvDigitalFlop', () => {
  it('duration 为 0 时直接呈现格式化后的数值', async () => {
    const wrapper = mount(DvDigitalFlop, {
      props: { value: 1234567.89, decimals: 2, duration: 0, prefix: '¥', suffix: ' 元' },
    })
    await nextTick()
    expect(wrapper.text()).toBe('¥1,234,567.89 元')
  })

  it('支持自定义 formatter 并派发 animation-end', async () => {
    const wrapper = mount(DvDigitalFlop, {
      props: { value: 42, duration: 0, formatter: (value: number) => `${value} 次` },
    })
    await nextTick()
    expect(wrapper.text()).toBe('42 次')
    expect(wrapper.emitted('animation-end')?.[0]?.[0]).toBe(42)
  })
})

describe('DvWaterLevelPond', () => {
  it('渲染水位百分比与波浪数量', () => {
    const wrapper = mount(DvWaterLevelPond, { props: { value: 42, waveCount: 3 } })
    expect(wrapper.findAll('.dv-water-level-pond__wave')).toHaveLength(3)
    expect(wrapper.find('text').text()).toBe('42%')
  })
})

describe('DvPercentPond', () => {
  it('显示格式化后的百分比', () => {
    const wrapper = mount(DvPercentPond, {
      props: { value: 66, formatter: (value: number) => `${Math.round(value)} / 100` },
    })
    expect(wrapper.find('text').text()).toBe('66 / 100')
  })
})

describe('DvActiveRingChart', () => {
  it('渲染图例并自动轮播激活项', async () => {
    const wrapper = mount(DvActiveRingChart, {
      props: {
        data: [
          { name: 'CPU', value: 60 },
          { name: '内存', value: 40 },
        ],
        activeTime: 1000,
        valueFormatter: (item: { value: number }) => `${item.value}%`,
      },
    })
    expect(wrapper.findAll('.dv-active-ring-chart__legend-item')).toHaveLength(2)
    expect(wrapper.find('.dv-active-ring-chart__label').text()).toBe('CPU')
    await new Promise((resolve) => setTimeout(resolve, 1100))
    await nextTick()
    expect(wrapper.find('.dv-active-ring-chart__label').text()).toBe('内存')
  })
})

describe('DvCapsuleChart / DvConicalColumnChart', () => {
  it('胶囊图渲染数据行与数值', () => {
    const wrapper = mount(DvCapsuleChart, {
      props: { data: [{ name: '公交', value: 120 }, { name: '地铁', value: 240 }], unit: ' 万人' },
    })
    expect(wrapper.findAll('.dv-capsule-chart__row')).toHaveLength(2)
    expect(wrapper.text()).toContain('120 万人')
  })

  it('锥形柱图渲染每列名称', () => {
    const wrapper = mount(DvConicalColumnChart, {
      props: { data: [{ name: '一月', value: 10 }, { name: '二月', value: 20 }] },
    })
    expect(wrapper.findAll('.dv-conical-column-chart__col')).toHaveLength(2)
    expect(wrapper.text()).toContain('一月')
  })
})
