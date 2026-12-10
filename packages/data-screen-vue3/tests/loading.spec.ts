import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvLoading } from '../src'

describe('DvLoading', () => {
  it('渲染图标与文案', () => {
    const wrapper = mount(DvLoading, { props: { loading: true, text: '数据加载中...' } })
    expect(wrapper.find('.dv-loading__spinner').exists()).toBe(true)
    expect(wrapper.text()).toContain('数据加载中...')
  })

  it('loading 为 false 时不渲染', () => {
    const wrapper = mount(DvLoading, { props: { loading: false } })
    expect(wrapper.find('.dv-loading').exists()).toBe(false)
  })
})
