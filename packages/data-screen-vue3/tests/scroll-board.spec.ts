import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { DvScrollBoard } from '../src'

const data = [
  ['告警 A', '严重'],
  ['告警 B', '一般'],
  ['告警 C', '提示'],
]

describe('DvScrollBoard', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('渲染表头与全部行（含补位行）', () => {
    const wrapper = mount(DvScrollBoard, {
      props: { header: ['名称', '级别'], data, rowNum: 2, rowHeight: 30 },
    })
    expect(wrapper.findAll('.dv-scroll-board__header .dv-scroll-board__cell')).toHaveLength(2)
    expect(wrapper.findAll('.dv-scroll-board__row')).toHaveLength(5)
  })

  it('按 waitTime 自动上移一行', async () => {
    const wrapper = mount(DvScrollBoard, {
      props: { data, rowNum: 2, rowHeight: 30, waitTime: 1000 },
    })
    await vi.advanceTimersByTimeAsync(1000)
    await nextTick()
    expect(wrapper.find('.dv-scroll-board__rows').attributes('style')).toContain('translateY(-30px)')
  })

  it('点击行时派发 row-click 与原始索引', async () => {
    const wrapper = mount(DvScrollBoard, {
      props: { data, rowNum: 2, rowHeight: 30, waitTime: 100000 },
    })
    await wrapper.findAll('.dv-scroll-board__row')[1].trigger('click')
    expect(wrapper.emitted('row-click')?.[0]?.[1]).toBe(1)
  })

  it('无数据时显示空状态', () => {
    const wrapper = mount(DvScrollBoard, { props: { data: [] } })
    expect(wrapper.find('.dv-scroll-board__empty').text()).toBe('暂无数据')
  })
})
