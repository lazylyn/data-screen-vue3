import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvLoadingBar, DvRankingPodium, DvScrollList } from '../src'

describe('DvLoadingBar', () => {
  it('渲染进度与文案', () => {
    const wrapper = mount(DvLoadingBar, { props: { value: 68, text: '68%' } })
    expect(wrapper.find('.dv-loading-bar__fill').attributes('style')).toContain('68%')
    expect(wrapper.text()).toContain('68%')
  })
})

describe('DvScrollList', () => {
  it('渲染列表并派发点击', async () => {
    const wrapper = mount(DvScrollList, {
      props: {
        items: [
          { title: 'A', value: 1 },
          { title: 'B', value: 2 },
        ],
        rowNum: 2,
        rowHeight: 40,
      },
    })
    expect(wrapper.text()).toContain('A')
    await wrapper.find('.dv-scroll-list__row').trigger('click')
    expect(wrapper.emitted('item-click')?.[0]?.[0]).toMatchObject({ title: 'A' })
  })
})

describe('DvRankingPodium', () => {
  it('渲染前三名', () => {
    const wrapper = mount(DvRankingPodium, {
      props: {
        data: [
          { name: 'A', value: 100 },
          { name: 'B', value: 80 },
          { name: 'C', value: 60 },
        ],
      },
    })
    expect(wrapper.text()).toContain('A')
    expect(wrapper.text()).toContain('C')
    expect(wrapper.findAll('.dv-podium__col')).toHaveLength(3)
  })
})
