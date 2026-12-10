import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  DvBadge,
  DvBarChart,
  DvFunnelChart,
  DvGaugeChart,
  DvLineChart,
  DvMarker,
  DvPieChart,
  DvRadarChart,
  DvRankingList,
} from '../src'

describe('chart components', () => {
  it('DvPieChart 渲染中心标题', () => {
    const wrapper = mount(DvPieChart, {
      props: {
        data: [
          { name: '在线', value: 60 },
          { name: '离线', value: 40 },
        ],
        centerTitle: '设备',
      },
    })
    expect(wrapper.text()).toContain('设备')
    expect(wrapper.element).toBeTruthy()
  })

  it('DvBarChart 渲染画布', () => {
    const wrapper = mount(DvBarChart, {
      props: {
        data: [
          { name: '滨江', value: 120 },
          { name: '中央公园', value: 80 },
        ],
      },
    })
    expect(wrapper.element).toBeTruthy()
  })

  it('DvLineChart 渲染画布', () => {
    const wrapper = mount(DvLineChart, {
      props: {
        xAxis: ['周一', '周二', '周三'],
        series: [{ name: '客流', data: [10, 20, 30] }],
      },
    })
    expect(wrapper.element).toBeTruthy()
  })

  it('DvFunnelChart 渲染层级', () => {
    const wrapper = mount(DvFunnelChart, {
      props: {
        data: [
          { name: '访问', value: 100 },
          { name: '下单', value: 60 },
        ],
      },
    })
    expect(wrapper.element).toBeTruthy()
  })

  it('DvRankingList 渲染排行', () => {
    const wrapper = mount(DvRankingList, {
      props: {
        data: [
          { name: '滨江', value: 100 },
          { name: '南湖', value: 60 },
        ],
        showBar: true,
      },
    })
    expect(wrapper.text()).toContain('滨江')
  })

  it('DvGaugeChart 渲染画布', () => {
    const wrapper = mount(DvGaugeChart, { props: { value: 68, title: '完成率' } })
    expect(wrapper.element).toBeTruthy()
  })

  it('DvRadarChart 渲染画布', () => {
    const wrapper = mount(DvRadarChart, {
      props: {
        indicators: [
          { name: '设备', max: 100 },
          { name: '事件', max: 100 },
        ],
        series: [{ name: '城区', data: [80, 60] }],
      },
    })
    expect(wrapper.element).toBeTruthy()
  })
})

describe('marker components', () => {
  it('DvMarker 渲染数值与文案', () => {
    const wrapper = mount(DvMarker, { props: { value: 12, label: '告警点' } })
    expect(wrapper.text()).toContain('12')
    expect(wrapper.text()).toContain('告警点')
  })

  it('DvBadge 渲染状态文案', () => {
    const wrapper = mount(DvBadge, { props: { text: '正常', type: 'success' } })
    expect(wrapper.text()).toContain('正常')
    expect(wrapper.classes()).toContain('is-success')
  })
})
