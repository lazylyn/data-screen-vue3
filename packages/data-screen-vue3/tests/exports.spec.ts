import { describe, expect, it } from 'vitest'
import * as library from '../src'

describe('public exports', () => {
  it('暴露 DvCharts 与完整组件集合', () => {
    expect(library.DvCharts).toBeTruthy()
    const components = Object.keys(library).filter((name) => name.startsWith('Dv'))
    expect(components.length).toBeGreaterThanOrEqual(98)
  })

  it('所有组件都带 install 方法', () => {
    const components = Object.entries(library).filter(([name]) => name.startsWith('Dv'))
    for (const [, component] of components) {
      expect(typeof (component as { install?: unknown }).install).toBe('function')
    }
  })
})
