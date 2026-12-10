import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvTechTitle } from '../src'

describe('DvTechTitle', () => {
  it('渲染标题、副标题与样式类', () => {
    const wrapper = mount(DvTechTitle, {
      props: { title: '科技风标题', subtitle: 'DATA', variant: 'chevron' },
    })
    expect(wrapper.text()).toContain('科技风标题')
    expect(wrapper.text()).toContain('DATA')
    expect(wrapper.classes()).toContain('is-chevron')
  })

  it('支持 8 种 variant', () => {
    for (const variant of ['wing', 'double', 'chevron', 'slant', 'underline', 'node', 'step', 'arrow'] as const) {
      const wrapper = mount(DvTechTitle, { props: { variant } })
      expect(wrapper.classes()).toContain(`is-${variant}`)
    }
  })
})
