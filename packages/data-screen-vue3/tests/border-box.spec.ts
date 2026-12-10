import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  DvBorderBox1,
  DvBorderBox2,
  DvBorderBox3,
  DvBorderBox4,
  DvBorderBox5,
  DvBorderBox6,
  DvBorderBox7,
  DvBorderBox8,
  DvBorderBox9,
  DvBorderBox10,
  DvBorderBox11,
  DvBorderBox12,
  DvBorderBox13,
  DvDecoration1,
  DvDecoration2,
  DvDecoration3,
  DvDecoration4,
  DvDecoration5,
  DvDecoration6,
  DvDecoration7,
  DvDecoration8,
  DvDecoration9,
  DvDecoration10,
  DvDecoration11,
  DvDecoration12,
} from '../src'

const borderBoxes = [
  ['DvBorderBox1', DvBorderBox1],
  ['DvBorderBox2', DvBorderBox2],
  ['DvBorderBox3', DvBorderBox3],
  ['DvBorderBox4', DvBorderBox4],
  ['DvBorderBox5', DvBorderBox5],
  ['DvBorderBox6', DvBorderBox6],
  ['DvBorderBox7', DvBorderBox7],
  ['DvBorderBox8', DvBorderBox8],
  ['DvBorderBox9', DvBorderBox9],
  ['DvBorderBox10', DvBorderBox10],
  ['DvBorderBox11', DvBorderBox11],
  ['DvBorderBox12', DvBorderBox12],
  ['DvBorderBox13', DvBorderBox13],
] as const

describe('border boxes', () => {
  it.each(borderBoxes)('%s 渲染插槽内容与主题色', (_name, component) => {
    const wrapper = mount(component, {
      props: { color: ['#ff0000', '#00ff00'] },
      slots: { default: '<p class="inner">内容</p>' },
    })
    expect(wrapper.find('.inner').text()).toBe('内容')
    const root = wrapper.find('div')
    const style = root.attributes('style') ?? ''
    expect(style).toContain('--dv-border-color: #ff0000')
  })

  it('DvBorderBox1 渲染四个角标', () => {
    const wrapper = mount(DvBorderBox1)
    expect(wrapper.findAll('.dv-border-box-1__corner')).toHaveLength(4)
  })

  it('DvBorderBox10 渲染扫描线', () => {
    const wrapper = mount(DvBorderBox10)
    expect(wrapper.find('.dv-border-box-10__scan').exists()).toBe(true)
  })
})

const decorations = [
  ['DvDecoration1', DvDecoration1],
  ['DvDecoration2', DvDecoration2],
  ['DvDecoration3', DvDecoration3],
  ['DvDecoration4', DvDecoration4],
  ['DvDecoration5', DvDecoration5],
  ['DvDecoration6', DvDecoration6],
  ['DvDecoration7', DvDecoration7],
  ['DvDecoration8', DvDecoration8],
  ['DvDecoration9', DvDecoration9],
  ['DvDecoration10', DvDecoration10],
  ['DvDecoration11', DvDecoration11],
  ['DvDecoration12', DvDecoration12],
] as const

describe('decorations', () => {
  it.each(decorations)('%s 可以正常挂载', (_name, component) => {
    const wrapper = mount(component, { props: { color: ['#00c2ff', '#7cf5ff'] } })
    expect(wrapper.element).toBeTruthy()
  })

  it('DvDecoration5 按行列数生成点阵', () => {
    const wrapper = mount(DvDecoration5, { props: { columns: 6, rows: 2 } })
    expect(wrapper.findAll('.dv-decoration-5__cell')).toHaveLength(12)
  })

  it('DvDecoration10 按 bars 生成柱体', () => {
    const wrapper = mount(DvDecoration10, { props: { bars: 10 } })
    expect(wrapper.findAll('.dv-decoration-10__bar')).toHaveLength(10)
  })
})
