import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { DvAlertCard, DvBackground, DvBadge, DvBannerTitle, DvButton, DvCenterRotate, DvCompanyTitle, DvDialog, DvFrame, DvIconFrame, DvMarker, DvMetricBadge, DvMetricRow, DvMetricTable, DvPageTitle, DvPanel, DvPersonCard, DvRankingList, DvResult, DvRiskTag, DvScreenLayout, DvSectionTitle, DvSmallTitle, DvStatCard, DvStatusTag, DvSteps, DvTitleBar, DvTitleNav, DvTitleTabs } from '../src'

describe('DvButton', () => {
  it('渲染文案并派发点击事件', async () => {
    const wrapper = mount(DvButton, { slots: { default: 'PRIMARY' } })
    expect(wrapper.text()).toContain('PRIMARY')
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('禁用后不派发点击事件', async () => {
    const wrapper = mount(DvButton, { props: { disabled: true } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('按 variant 注入主题色', () => {
    const wrapper = mount(DvButton, { props: { variant: 'secondary' } })
    expect(wrapper.attributes('style')).toContain('#ff2e93')
  })
})

describe('DvBackground', () => {
  it('渲染插槽与背景层', () => {
    const wrapper = mount(DvBackground, {
      props: { rain: false },
      slots: { default: '<div class="bg-content">内容</div>' },
    })
    expect(wrapper.find('.bg-content').text()).toBe('内容')
    expect(wrapper.findAll('.dv-background__path').length).toBeGreaterThan(0)
  })
})

describe('DvCenterRotate', () => {
  it('渲染中心数值与四周指标', () => {
    const wrapper = mount(DvCenterRotate, {
      props: {
        title: '销售总额',
        value: 568971401,
        metrics: [
          { label: '同比', value: 89 },
          { label: '完成率', value: 86 },
        ],
      },
    })
    expect(wrapper.text()).toContain('销售总额')
    expect(wrapper.text()).toContain('568,971,401')
    expect(wrapper.text()).toContain('89%')
    expect(wrapper.text()).toContain('完成率')
    expect(wrapper.findAll('.dv-center-rotate__orbit')).toHaveLength(3)
  })
})

describe('DvPanel', () => {
  it('titled 风格渲染标题与插槽', () => {
    const wrapper = mount(DvPanel, {
      props: { variant: 'titled', title: '数据面板' },
      slots: { default: '<div class="panel-content">内容</div>' },
    })
    expect(wrapper.text()).toContain('数据面板')
    expect(wrapper.find('.panel-content').exists()).toBe(true)
  })

  it('corner 风格渲染四个角标', () => {
    const wrapper = mount(DvPanel, { props: { variant: 'corner' } })
    expect(wrapper.findAll('.dv-panel__corner')).toHaveLength(4)
  })
})

describe('DvTitleBar', () => {
  it('渲染标题与风格类名', () => {
    const wrapper = mount(DvTitleBar, {
      props: { title: '科技标题栏', subtitle: '数据更新时间 14:22', variant: 'main' },
    })
    expect(wrapper.text()).toContain('科技标题栏')
    expect(wrapper.text()).toContain('数据更新时间 14:22')
    expect(wrapper.classes()).toContain('is-main')
  })
})

describe('DvFrame', () => {
  it('渲染标题、插槽与风格类名', () => {
    const wrapper = mount(DvFrame, {
      props: { variant: 'grid', title: '实时数据' },
      slots: { default: '<div class="frame-body">内容</div>' },
    })
    expect(wrapper.text()).toContain('实时数据')
    expect(wrapper.find('.frame-body').exists()).toBe(true)
    expect(wrapper.classes()).toContain('is-grid')
  })
})

describe('DvDialog', () => {
  it('v-model 打开时渲染，关闭按钮派发 update', async () => {
    const wrapper = mount(DvDialog, {
      props: { modelValue: true, title: '实时数据' },
      global: { stubs: { teleport: true } },
      slots: { default: '<div class="dialog-body">内容</div>' },
    })
    expect(wrapper.find('.dv-dialog').exists()).toBe(true)
    expect(wrapper.text()).toContain('实时数据')

    await wrapper.find('.dv-dialog__close').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
  })

  it('点击确认派发 confirm', async () => {
    const wrapper = mount(DvDialog, {
      props: { modelValue: true },
      global: { stubs: { teleport: true } },
    })
    const buttons = wrapper.findAll('.dv-dialog__footer button')
    await buttons[buttons.length - 1].trigger('click')
    expect(wrapper.emitted('confirm')).toHaveLength(1)
  })
})

describe('DvIconFrame', () => {
  it('渲染图标插槽与文案', () => {
    const wrapper = mount(DvIconFrame, {
      props: { label: '云服务', variant: 'hex' },
      slots: { default: '<svg class="custom-icon" viewBox="0 0 24 24" />' },
    })
    expect(wrapper.find('.custom-icon').exists()).toBe(true)
    expect(wrapper.text()).toContain('云服务')
    expect(wrapper.classes()).toContain('is-hex')
  })
})

describe('DvStatCard', () => {
  it('渲染指标、单位与趋势', () => {
    const wrapper = mount(DvStatCard, {
      props: { title: '今日客流', value: 128456, unit: '人次', trend: '+12.4%', color: '#00e4ff' },
    })
    expect(wrapper.text()).toContain('今日客流')
    expect(wrapper.text()).toContain('128,456')
    expect(wrapper.text()).toContain('人次')
    expect(wrapper.text()).toContain('+12.4%')
  })
})

describe('DvScreenLayout', () => {
  it('渲染标题与三栏插槽', () => {
    const wrapper = mount(DvScreenLayout, {
      props: { title: '智慧城市', subtitle: 'CITY', background: false },
      slots: {
        left: '<div class="left-slot">左</div>',
        default: '<div class="center-slot">中</div>',
        right: '<div class="right-slot">右</div>',
      },
    })
    expect(wrapper.text()).toContain('智慧城市')
    expect(wrapper.find('.left-slot').exists()).toBe(true)
    expect(wrapper.find('.center-slot').exists()).toBe(true)
    expect(wrapper.find('.right-slot').exists()).toBe(true)
  })
})

describe('DvMarker / DvBadge', () => {
  it('渲染标记数值、文案与形状类名', () => {
    const wrapper = mount(DvMarker, {
      props: { type: 'warning', shape: 'diamond', value: 128, label: '监测点' },
    })
    expect(wrapper.text()).toContain('128')
    expect(wrapper.text()).toContain('监测点')
    expect(wrapper.classes()).toContain('is-diamond')
    expect(wrapper.classes()).toContain('is-warning')
  })

  it('渲染状态标签', () => {
    const wrapper = mount(DvBadge, { props: { text: '告警', type: 'danger' } })
    expect(wrapper.text()).toContain('告警')
    expect(wrapper.classes()).toContain('is-danger')
  })
})

describe('DvRankingList', () => {
  it('渲染排行行与首位高亮', () => {
    const wrapper = mount(DvRankingList, {
      props: {
        data: [
          { name: '滨江商务区', value: 9860 },
          { name: '中央公园', value: 8420 },
        ],
        unit: ' 人次',
      },
    })
    expect(wrapper.findAll('.dv-ranking-list__row')).toHaveLength(2)
    expect(wrapper.findAll('.dv-ranking-list__rank')[0].classes()).toContain('is-top-1')
    expect(wrapper.text()).toContain('9,860 人次')
  })
})

describe('DvAlertCard', () => {
  it('渲染状态、标题与描述', () => {
    const wrapper = mount(DvAlertCard, {
      props: { status: 'warning', title: '设备异常', description: '通讯中断', time: '10:21' },
    })
    expect(wrapper.classes()).toContain('is-warning')
    expect(wrapper.text()).toContain('设备异常')
    expect(wrapper.text()).toContain('通讯中断')
  })
})

describe('DvPersonCard', () => {
  it('渲染姓名、字段与标签', () => {
    const wrapper = mount(DvPersonCard, {
      props: {
        name: '李大海',
        subtitle: '物流运输',
        fields: [{ label: '岗位', value: '调度' }],
        tags: ['重点人员'],
      },
    })
    expect(wrapper.text()).toContain('李大海')
    expect(wrapper.text()).toContain('调度')
    expect(wrapper.text()).toContain('重点人员')
  })
})

describe('DvMetricBadge', () => {
  it('渲染数值、单位与形状', () => {
    const wrapper = mount(DvMetricBadge, {
      props: { value: 36542, unit: '人', label: '常住人口', shape: 'hex' },
    })
    expect(wrapper.classes()).toContain('is-hex')
    expect(wrapper.text()).toContain('36,542')
    expect(wrapper.text()).toContain('常住人口')
  })
})

describe('DvStatusTag', () => {
  it('渲染状态文案与配色类名', () => {
    const wrapper = mount(DvStatusTag, { props: { type: 'alarm', label: '报警' } })
    expect(wrapper.classes()).toContain('is-alarm')
    expect(wrapper.text()).toContain('报警')
  })
})

describe('DvMetricRow', () => {
  it('渲染指标、单位与趋势', () => {
    const wrapper = mount(DvMetricRow, {
      props: { label: '城市常住', value: 90, unit: '万人', trend: '+12.4%', variant: 'card' },
    })
    expect(wrapper.classes()).toContain('is-card')
    expect(wrapper.text()).toContain('城市常住')
    expect(wrapper.text()).toContain('90')
    expect(wrapper.text()).toContain('+12.4%')
  })
})

describe('DvMetricTable', () => {
  it('渲染行与等级标签', () => {
    const wrapper = mount(DvMetricTable, {
      props: {
        title: '操作指标',
        rows: [{ label: '总体水平', value: '98', level: '高', levelType: 'high' }],
      },
    })
    expect(wrapper.text()).toContain('总体水平')
    expect(wrapper.text()).toContain('高')
  })
})

describe('DvRiskTag', () => {
  it('渲染风险名称与等级', () => {
    const wrapper = mount(DvRiskTag, { props: { name: '流动风险', level: 'heavy' } })
    expect(wrapper.classes()).toContain('is-heavy')
    expect(wrapper.text()).toContain('流动风险')
    expect(wrapper.text()).toContain('重度伤害')
  })
})

describe('DvSteps', () => {
  it('渲染步骤并高亮当前项', () => {
    const wrapper = mount(DvSteps, {
      props: {
        active: 1,
        steps: [{ title: '发现告警' }, { title: '派单处置' }, { title: '现场处理' }],
      },
    })
    expect(wrapper.text()).toContain('发现告警')
    expect(wrapper.findAll('.dv-steps__item')[1].classes()).toContain('is-active')
  })
})

describe('DvResult', () => {
  it('渲染结果状态与标题', () => {
    const wrapper = mount(DvResult, { props: { status: 'error', title: '提交失败', description: '网络超时' } })
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.text()).toContain('提交失败')
  })
})

describe('DvPageTitle', () => {
  it('渲染主标题与副标题', () => {
    const wrapper = mount(DvPageTitle, { props: { title: '智慧城市', subtitle: 'CITY' } })
    expect(wrapper.text()).toContain('智慧城市')
    expect(wrapper.text()).toContain('CITY')
  })
})

describe('DvSectionTitle', () => {
  it('渲染序号与标题', () => {
    const wrapper = mount(DvSectionTitle, { props: { index: '01', title: '核心指标' } })
    expect(wrapper.text()).toContain('01')
    expect(wrapper.text()).toContain('核心指标')
  })
})

describe('DvTitleTabs', () => {
  it('渲染标签并派发切换事件', async () => {
    const wrapper = mount(DvTitleTabs, {
      props: { title: '数据看板', items: [{ label: '今日', value: 'day' }, { label: '本周', value: 'week' }], modelValue: 'day' },
    })
    expect(wrapper.findAll('.dv-title-tabs__tab')).toHaveLength(2)
    await wrapper.findAll('.dv-title-tabs__tab')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['week'])
  })
})

describe('DvTitleNav', () => {
  it('渲染标题、导航与时间', () => {
    const wrapper = mount(DvTitleNav, {
      props: {
        title: '智慧城市',
        items: [{ label: '总览', value: 'overview' }, { label: '交通', value: 'traffic' }],
        modelValue: 'overview',
        extra: '14:30',
      },
    })
    expect(wrapper.text()).toContain('智慧城市')
    expect(wrapper.findAll('.dv-title-nav__item')).toHaveLength(2)
    expect(wrapper.text()).toContain('14:30')
  })
})

describe('DvSmallTitle', () => {
  it('渲染小标题与右侧文案', () => {
    const wrapper = mount(DvSmallTitle, { props: { title: '核心指标', variant: 'gradient', extra: '查看全部' } })
    expect(wrapper.classes()).toContain('is-gradient')
    expect(wrapper.text()).toContain('核心指标')
    expect(wrapper.text()).toContain('查看全部')
  })
})

describe('DvBannerTitle', () => {
  it('渲染横幅标题、副标题与造型类名', () => {
    const wrapper = mount(DvBannerTitle, { props: { title: '可视化大屏', subtitle: 'DASHBOARD', variant: 'notch' } })
    expect(wrapper.classes()).toContain('is-notch')
    expect(wrapper.text()).toContain('可视化大屏')
    expect(wrapper.text()).toContain('DASHBOARD')
  })
})

describe('DvCompanyTitle', () => {
  it('渲染公司、标题与时间', () => {
    const wrapper = mount(DvCompanyTitle, {
      props: { title: '系统标题', company: '有限公司', date: '2026-03-17', time: '12:37:05' },
    })
    expect(wrapper.text()).toContain('有限公司')
    expect(wrapper.text()).toContain('系统标题')
    expect(wrapper.text()).toContain('12:37:05')
  })
})
