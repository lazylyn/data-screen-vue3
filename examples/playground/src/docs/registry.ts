import type { ComponentDoc, PropRow } from './types'
import {
  DvActiveRingChart,
  DvAlertCard,
  DvBackground,
  DvBadge,
  DvBannerTitle,
  DvBarChart,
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
  DvButton,
  DvCapsuleChart,
  DvCenterRotate,
  DvHoloCard,
  DvCompanyTitle,
  DvDialog,
  DvEnergyPopup,
  DvEventPopup,
  DvFacePopup,
  DvFormPopup,
  DvProfilePopup,
  DvWarningPopup,
  DvConicalColumnChart,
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
  DvDigitalFlop,
  DvFrame,
  DvPulseRadar,
  DvAuroraBackground,
  DvFunnelChart,
  DvGaugeChart,
  DvIconFrame,
  DvIndicatorCard,
  DvLineChart,
  DvStackedBarChart,
  DvAreaChart,
  DvScatterChart,
  DvLoading,
  DvLoadingBar,
  DvMetricBadge,
  DvMetricGrid,
  DvMetricRow,
  DvMetricTable,
  DvDonutStat,
  DvProgressList,
  DvWeatherCard,
  DvMarker,
  DvGlassButton,
  DvPedestal,
  DvPointMarker,
  DvPlate,
  DvLabel,
  DvMapPopup,
  DvPercentPond,
  DvPanel,
  DvPageTitle,
  DvPersonCard,
  DvPieChart,
  DvCharts,
  DvResult,
  DvSteps,
  DvRiskTag,
  DvRadarChart,
  DvRankingList,
  DvRankingPodium,
  DvScrollBoard,
  DvScrollList,
  DvScrollRankingBoard,
  DvSectionTitle,
  DvSmallTitle,
  DvTechTitle,
  DvStatCard,
  DvStatusTag,
  DvTitleBar,
  DvTitleNav,
  DvTitleTabs,
  DvWaterLevelPond,
} from '@data-screen/vue3'
import { alerts, capsules, hourly, lineOption, ranking, ringData } from './demo-data'

const theme = ['#00c2ff', '#7cf5ff']
const transparent = 'transparent'

const borderProps: PropRow[] = [
  { name: 'color', type: 'string[]', default: "['#00c2ff', '#00c2ff']", description: '主题色数组，第二个颜色用于渐变或流光效果。' },
  { name: 'backgroundColor', type: 'string', default: 'transparent', description: '内容区背景色，默认可透出大屏底图。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '面板内容，组件自带内边距与 overflow: hidden。' },
]

const decorationProps: PropRow[] = [
  { name: 'color', type: 'string[]', default: "['#00c2ff', '#00c2ff']", description: '主题色数组，第二个颜色用于渐变或强调光效。' },
  { name: 'class / style', type: 'string / object', default: '—', description: '作用于根节点，可控制宽高与外边距。' },
  { name: 'columns / rows', type: 'number', default: '24 / 3', description: '仅 DvDecoration5 点阵组件可用。' },
  { name: 'bars', type: 'number', default: '28', description: '仅 DvDecoration10 柱状律动组件可用。' },
]

const scrollBoardProps: PropRow[] = [
  { name: 'header', type: 'string[]', default: '—', description: '表头文案，传入后显示表头行。' },
  { name: 'data', type: 'Array<string | number>[]', default: '[]', description: '按列顺序排列的二维数组。' },
  { name: 'rowNum / rowHeight', type: 'number', default: '5 / 36', description: '可视行数与行高（px）。' },
  { name: 'waitTime', type: 'number', default: '2000', description: '自动滚动间隔（ms）。' },
  { name: 'carousel', type: "'single' | 'page'", default: "'single'", description: '单行滚动或整页滚动。' },
  { name: 'showIndex / columnWidth / align', type: 'boolean / array', default: 'false', description: '序号列、列宽、列对齐方式。' },
  { name: 'row-click', type: '(row, index) => void', default: '—', description: '点击行时触发，index 为原始数据索引。' },
]

const rankingProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '排行数据。' },
  { name: 'rowNum / rowHeight', type: 'number', default: '5 / 40', description: '可视行数与行高。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位，如「人次」。' },
  { name: 'sort', type: 'boolean', default: 'true', description: '是否按数值倒序。' },
  { name: 'colors', type: 'string[]', default: "['#00c2ff', '#7cf5ff']", description: '进度条渐变色。' },
  { name: 'valueFormatter', type: '(item) => string', default: '—', description: '自定义数值文案。' },
]

const digitalFlopProps: PropRow[] = [
  { name: 'value', type: 'number', default: '0', description: '目标数值，变化时自动补间动画。' },
  { name: 'decimals', type: 'number', default: '0', description: '小数位数。' },
  { name: 'duration', type: 'number', default: '1200', description: '动画时长（ms），0 表示直接显示。' },
  { name: 'separator / prefix / suffix', type: 'string', default: "',' / '' / ''", description: '千分位分隔符与前后缀。' },
  { name: 'formatter', type: '(value) => string', default: '—', description: '完全自定义文本，优先级最高。' },
]

const waterProps: PropRow[] = [
  { name: 'value', type: 'number', default: '0', description: '水位百分比 0 - 100。' },
  { name: 'shape', type: "'circle' | 'rect' | 'roundRect'", default: "'circle'", description: '容器形状。' },
  { name: 'colors', type: 'string[]', default: '3 个蓝色', description: '多层波浪颜色。' },
  { name: 'waveCount / waveHeight', type: 'number', default: '3 / 8', description: '波浪数量与振幅。' },
  { name: 'formatter', type: '(value) => string', default: '百分比', description: '中心文字格式化。' },
]

const percentProps: PropRow[] = [
  { name: 'value', type: 'number', default: '0', description: '百分比 0 - 100。' },
  { name: 'color / trackColor', type: 'string', default: '#00c2ff', description: '进度色与轨道色。' },
  { name: 'lineWidth', type: 'number', default: '12', description: '圆环宽度。' },
  { name: 'formatter', type: '(value) => string', default: '百分比', description: '中心文字格式化。' },
]

const ringProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '扇区数据。' },
  { name: 'colors', type: 'string[]', default: '内置 6 色', description: '扇区调色板。' },
  { name: 'activeTime', type: 'number', default: '3000', description: '自动轮播间隔，0 关闭。' },
  { name: 'lineWidth', type: 'number', default: '14', description: '圆环宽度。' },
  { name: 'showLegend', type: 'boolean', default: 'true', description: '是否显示图例。' },
]

const capsuleProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '条形数据。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'colors', type: 'string[]', default: '内置 5 色', description: '胶囊颜色。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '归一化最大值。' },
  { name: 'showValue', type: 'boolean', default: 'true', description: '是否显示右侧数值。' },
]

const conicalProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '柱状数据。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'colors', type: 'string[]', default: '内置 5 色', description: '柱体颜色。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '柱高归一化最大值。' },
  { name: 'showValue', type: 'boolean', default: 'true', description: '是否显示柱顶数值。' },
]

const statCardProps: PropRow[] = [  { name: 'title', type: 'string', default: "'指标名称'", description: '指标名称。' },
  { name: 'value', type: 'string | number', default: '0', description: '指标值，数字自动千分位。' },
  { name: 'decimals', type: 'number', default: '0', description: '数字的小数位数。' },
  { name: 'unit', type: 'string', default: "''", description: '单位。' },
  { name: 'trend / trendType', type: 'string / up | down | flat', default: "'' / 'up'", description: '趋势文案与方向。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: 'icon / extra 插槽', type: 'slot', default: '—', description: '图标与标题右侧内容。' },
]

const indicatorCardProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'指标名称'", description: '指标名称。' },
  { name: 'value / decimals / unit', type: 'string | number / number / string', default: '126.8 / 1 / —', description: '主数值、小数位与单位。' },
  { name: 'trend', type: 'string', default: "''", description: '趋势文案。' },
  { name: 'secondary', type: '{ label, value }[]', default: '[]', description: '副指标，dual / triple 风格使用。' },
  { name: 'variant', type: "'icon-left' | 'icon-top' | 'glass' | 'outline' | 'gradient' | 'dual' | 'triple' | 'ring' | 'bracket'", default: "'icon-left'", description: '视觉风格，共 9 种。' },
  { name: 'color / icon 插槽', type: 'string / slot', default: "'#00c2ff'", description: '主题色与自定义图标。' },
]

const chartProps: PropRow[] = [
  { name: 'option', type: 'EChartsOption', default: '—', description: 'ECharts 配置对象。' },
  { name: 'theme', type: 'string | object', default: '—', description: '主题名或主题对象。' },
  { name: 'autoresize', type: 'boolean', default: 'true', description: '自动 resize。' },
  { name: 'loading / loadingText', type: 'boolean / string', default: 'false', description: '加载状态与文案。' },
  { name: 'notMerge / renderer', type: 'boolean / canvas | svg', default: 'false / canvas', description: '更新策略与渲染器。' },
]

const pieChartProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number; color?: string }[]', default: '[]', description: '扇区数据。' },
  { name: 'colors', type: 'string[]', default: '内置 6 色', description: '调色板。' },
  { name: 'donut', type: 'boolean', default: 'true', description: '环形图 / 实心饼图。' },
  { name: 'innerRadius', type: 'string', default: "'58%'", description: '环形内径。' },
  { name: 'centerTitle / centerValue', type: 'string', default: "'总计' / 自动", description: '环心标题与数值。' },
  { name: 'showLegend / roseType', type: 'boolean', default: 'true / false', description: '图例与玫瑰图。' },
]

const barChartProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number; color?: string }[]', default: '[]', description: '柱状数据。' },
  { name: 'colors', type: 'string[]', default: "['#00e4ff', '#0077ff']", description: '柱体渐变色。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'horizontal', type: 'boolean', default: 'false', description: '横向条形图。' },
  { name: 'showValue / max', type: 'boolean / number', default: 'true / 自动', description: '数值标签与最大值。' },
]

const rankingListProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number; color?: string }[]', default: '[]', description: '排行数据。' },
  { name: 'variant', type: "'default' | 'number' | 'progress' | 'badge'", default: "'default'", description: '排行风格。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '进度条归一化最大值。' },
  { name: 'showBar', type: 'boolean', default: 'true', description: '是否显示进度条。' },
  { name: 'valueFormatter', type: '(item, index) => string', default: '—', description: '自定义数值文案。' },
]

const stackedBarChartProps: PropRow[] = [
  { name: 'xAxis', type: 'string[]', default: '[]', description: 'x 轴分类。' },
  { name: 'series', type: '{ name; data: number[]; color? }[]', default: '[]', description: '多系列数据。' },
  { name: 'stacked / horizontal', type: 'boolean', default: 'true / false', description: '堆叠与横向。' },
  { name: 'unit / stackName', type: 'string', default: "'' / 'total'", description: '单位与堆叠分组。' },
  { name: 'showLegend', type: 'boolean', default: 'true', description: '是否显示图例。' },
]

const areaChartProps: PropRow[] = [
  { name: 'xAxis', type: 'string[]', default: '[]', description: 'x 轴分类。' },
  { name: 'series', type: '{ name; data: number[]; color? }[]', default: '[]', description: '多系列数据。' },
  { name: 'stacked / smooth', type: 'boolean', default: 'false / true', description: '堆叠与平滑曲线。' },
  { name: 'unit / showLegend', type: 'string / boolean', default: "'' / true", description: '单位与图例。' },
]

const scatterChartProps: PropRow[] = [
  { name: 'series', type: '{ name; data: { value: [x, y]; size? }[] }[]', default: '[]', description: '散点系列。' },
  { name: 'xName / yName', type: 'string', default: "''", description: '坐标轴名称。' },
  { name: 'symbolSize', type: 'number', default: '10', description: '默认点大小。' },
  { name: 'unit / showLegend', type: 'string / boolean', default: "'' / true", description: '单位与图例。' },
]

const lineChartProps: PropRow[] = [
  { name: 'xAxis', type: 'string[]', default: '[]', description: 'x 轴分类。' },
  { name: 'series', type: '{ name: string; data: number[]; color?: string; area?: boolean }[]', default: '[]', description: '折线系列。' },
  { name: 'colors', type: 'string[]', default: '内置 4 色', description: '系列调色板。' },
  { name: 'smooth / showArea', type: 'boolean', default: 'true', description: '平滑曲线与面积。' },
  { name: 'showLegend / unit', type: 'boolean / string', default: 'true / 空', description: '图例与单位。' },
]

const funnelChartProps: PropRow[] = [
  { name: 'data', type: '{ name: string; value: number; color?: string }[]', default: '[]', description: '漏斗数据。' },
  { name: 'colors', type: 'string[]', default: '内置 5 色', description: '层级颜色。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'showLabel / gap', type: 'boolean / number', default: 'true / 2', description: '标签与层间距。' },
]

const gaugeChartProps: PropRow[] = [
  { name: 'value', type: 'number', default: '0', description: '当前值。' },
  { name: 'min / max', type: 'number', default: '0 / 100', description: '量程。' },
  { name: 'unit / title', type: 'string', default: "'%' / ''", description: '单位与中心标题。' },
  { name: 'color', type: 'string', default: "'#00e4ff'", description: '进度环颜色。' },
  { name: 'lineWidth', type: 'number', default: '12', description: '圆环宽度。' },
]

const radarChartProps: PropRow[] = [
  { name: 'indicators', type: '{ name: string; max: number }[]', default: '[]', description: '雷达指标轴。' },
  { name: 'series', type: '{ name: string; data: number[]; color?: string }[]', default: '[]', description: '数据系列。' },
  { name: 'colors', type: 'string[]', default: '内置 4 色', description: '系列调色板。' },
  { name: 'showLegend / shape', type: 'boolean / polygon | circle', default: 'true / polygon', description: '图例与雷达形状。' },
]

const loadingProps: PropRow[] = [  { name: 'loading', type: 'boolean', default: 'true', description: '是否显示加载状态。' },
  { name: 'text', type: 'string', default: "'加载中...'", description: '加载文案，传空字符串隐藏。' },
  { name: 'size', type: 'number', default: '36', description: '旋转图标尺寸（px）。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '图标与文字主题色。' },
  { name: 'background', type: 'string', default: 'rgba(5, 11, 24, 0.6)', description: '遮罩背景色。' },
  { name: 'overlay / fullscreen', type: 'boolean', default: 'false', description: '铺满父容器 / 铺满整个视口。' },
]

const resultProps: PropRow[] = [
  { name: 'status', type: "'success' | 'error' | 'warning' | 'info'", default: "'success'", description: '结果状态。' },
  { name: 'title / description', type: 'string', default: '操作成功', description: '标题与描述。' },
]

const stepsProps: PropRow[] = [
  { name: 'steps', type: '{ title: string; description?: string }[]', default: '[]', description: '步骤列表。' },
  { name: 'active', type: 'number', default: '0', description: '当前步骤索引，从 0 开始。' },
  { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: '排列方向。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const buttonProps: PropRow[] = [
  { name: 'variant', type: "'primary' | 'secondary' | 'success' | 'error' | 'default'", default: "'primary'", description: '按钮配色。' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '按钮尺寸。' },
  { name: 'disabled / block', type: 'boolean', default: 'false', description: '禁用 / 撑满父容器。' },
  { name: 'ripple', type: 'boolean', default: 'true', description: 'hover 扫光效果。' },
  { name: 'click', type: '(event: MouseEvent) => void', default: '—', description: '点击事件，禁用时不会触发。' },
]

const loadingBarProps: PropRow[] = [
  { name: 'value', type: 'number', default: '0', description: '进度 0-100。' },
  { name: 'indeterminate', type: 'boolean', default: 'false', description: '不确定进度循环动画。' },
  { name: 'color / height', type: 'string / number', default: "'#00c2ff' / 6", description: '主题色与轨道高度。' },
  { name: 'text', type: 'string', default: "''", description: '右侧文案。' },
]

const scrollListProps: PropRow[] = [
  { name: 'items', type: '{ title, desc?, value?, icon?, color? }[]', default: '[]', description: '列表数据。' },
  { name: 'rowNum / rowHeight', type: 'number', default: '5 / 56', description: '可视行数与行高。' },
  { name: 'waitTime', type: 'number', default: '2200', description: '滚动间隔（ms）。' },
  { name: 'item-click', type: '(item, index) => void', default: '—', description: '点击行事件。' },
]

const podiumProps: PropRow[] = [
  { name: 'data', type: '{ name, value }[]', default: '[]', description: '前三名数据。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'sort', type: 'boolean', default: 'true', description: '是否按数值倒序。' },
  { name: 'colors', type: 'string[]', default: '金 / 银 / 铜', description: '冠亚季军颜色。' },
]

const backgroundProps: PropRow[] = [  { name: 'rain', type: 'boolean', default: 'true', description: 'canvas 雨滴动画。' },
  { name: 'lines', type: 'boolean', default: 'true', description: '虚线流光背景。' },
  { name: 'grid', type: 'boolean', default: 'true', description: '网格底纹。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: 'backgroundColor', type: 'string', default: "'#050b18'", description: '背景色。' },
  { name: 'density / speed', type: 'number', default: '36 / 1', description: '雨滴数量与速度倍率。' },
]

const centerRotateProps: PropRow[] = [
  { name: 'title / value / unit', type: 'string | number', default: '销售总额', description: '中心球体的标题、数值与单位。' },
  { name: 'metrics', type: '{ label: string; value: number; color?: string }[]', default: '4 个 89%', description: '四周指标，最多 4 个。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '轨道主题色。' },
  { name: 'speed', type: 'number', default: '20', description: '轨道旋转一圈的秒数。' },
]

const panelProps: PropRow[] = [
  { name: 'variant', type: "'glow' | 'translucent' | 'titled' | 'corner' | 'cut'", default: "'translucent'", description: '面板风格。' },
  { name: 'title', type: 'string', default: "'面板标题'", description: '仅 titled 风格显示标题栏。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '面板内容。' },
]

const titleBarProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'科技风数据可视化标题栏'", description: '标题文案，也可用默认插槽覆盖。' },
  { name: 'subtitle', type: 'string', default: "''", description: '副标题，main / nav 风格常用。' },
  { name: 'variant', type: "'tech' | 'arrow' | 'capsule' | 'line' | 'gradient' | 'main' | 'nav' | 'glow'", default: "'tech'", description: '标题栏风格，共 8 种。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: 'left / right 插槽', type: 'slot', default: '—', description: 'nav 风格下可放两侧导航内容。' },
]

const smallTitleProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'可视化小标题'", description: '标题文字。' },
  { name: 'date', type: 'string', default: "''", description: '右侧日期/说明。' },
  { name: 'extra', type: 'string', default: "''", description: '右侧附加文案。' },
  { name: 'variant', type: "'block' | 'angle' | 'arrow' | 'bracket' | 'line' | 'dotted' | 'gradient' | 'slash' | 'dot' | 'date' | 'wing' | 'split'", default: "'block'", description: '小标题样式，共 12 种。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '右侧附加内容。' },
]

const techTitleProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'科技风数据可视化标题栏'", description: '标题文字。' },
  { name: 'subtitle', type: 'string', default: "''", description: '副标题。' },
  { name: 'variant', type: "'wing' | 'double' | 'chevron' | 'slant' | 'underline' | 'node' | 'step' | 'arrow'", default: "'wing'", description: '造型，共 8 种。' },
  { name: 'color', type: 'string', default: "'#0b6cff'", description: '主色。' },
]

const pageTitleProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'智慧城市运行监测中心'", description: '主标题。' },
  { name: 'subtitle', type: 'string', default: 'CITY ...', description: '英文 / 副标题。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const sectionTitleProps: PropRow[] = [
  { name: 'title / subtitle', type: 'string', default: '核心指标 / CORE METRICS', description: '主标题与英文副标题。' },
  { name: 'index', type: 'string', default: "''", description: '序号，如 01。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '右侧额外内容。' },
]

const titleTabsProps: PropRow[] = [
  { name: 'title / subtitle', type: 'string', default: '数据看板', description: '标题与英文副标题。' },
  { name: 'items', type: '{ label: string; value: string | number }[]', default: '[]', description: '标签项。' },
  { name: 'modelValue', type: 'string | number', default: "''", description: '当前值，支持 v-model。' },
  { name: 'change / update:modelValue', type: 'event', default: '—', description: '切换标签事件。' },
]

const titleNavProps: PropRow[] = [
  { name: 'title / subtitle', type: 'string', default: '智慧城市运行监测中心', description: '标题与英文副标题。' },
  { name: 'position', type: "'left' | 'center'", default: "'left'", description: '标题布局。' },
  { name: 'items', type: '{ label: string; value: string | number }[]', default: '[]', description: '导航项。' },
  { name: 'modelValue', type: 'string | number', default: "''", description: '当前导航值，支持 v-model。' },
  { name: 'extra', type: 'string', default: "''", description: '右侧时间 / 额外文案。' },
]

const bannerTitleProps: PropRow[] = [
  { name: 'title / subtitle', type: 'string', default: '某某项目数据可视化大屏', description: '标题与副标题。' },
  { name: 'variant', type: "'line' | 'neon' | 'notch' | 'glow'", default: "'neon'", description: '造型。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const companyTitleProps: PropRow[] = [
  { name: 'title / subtitle', type: 'string', default: '数据可视化系统标题', description: '标题与副标题。' },
  { name: 'company / date / time', type: 'string', default: '有限公司 / 日期 / 时间', description: '左侧单位日期、右侧时间。' },
  { name: 'variant', type: "'company' | 'split' | 'nav'", default: "'company'", description: '布局。' },
  { name: 'items / modelValue', type: 'TitleNavItem[] / value', default: '[] / —', description: '导航项与当前值。' },
]

const markerProps: PropRow[] = [
  { name: 'type', type: "'normal' | 'success' | 'warning' | 'danger' | 'info'", default: "'normal'", description: '状态配色。' },
  { name: 'shape', type: "'pin' | 'diamond' | 'bar' | 'dot' | 'cube' | 'cylinder' | 'cone' | 'chevron' | 'ring'", default: "'pin'", description: '标记形状，共 9 种。' },
  { name: 'value / label', type: 'string | number', default: '—', description: '上方数值与下方文案。' },
  { name: 'size', type: 'number', default: '30', description: '整体尺寸（px）。' },
  { name: 'pulse', type: 'boolean', default: 'true', description: '呼吸光圈。' },
]

const pointMarkerProps: PropRow[] = [
  { name: 'variant', type: '1 - 13', default: '1', description: '坐标点样式编号。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: 'label / value', type: 'string | number', default: '—', description: '标签与数值。' },
  { name: 'size', type: 'number', default: '40', description: '尺寸（px）。' },
  { name: 'pulse', type: 'boolean', default: 'true', description: '呼吸光圈。' },
]

const glassButtonProps: PropRow[] = [
  { name: 'text', type: 'string', default: "'BUTTON'", description: '按钮文案，也可用插槽。' },
  { name: 'variant', type: "'glass' | 'outline' | 'solid'", default: "'glass'", description: '质感风格。' },
  { name: 'shape', type: "'slant' | 'rect' | 'hex' | 'arrow' | 'capsule' | 'notch' | 'bracket' | 'step'", default: "'slant'", description: '外形，8 种 × 3 质感 = 24 款。' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '尺寸。' },
  { name: 'color / disabled / block', type: 'string / boolean', default: '#00c2ff', description: '主题色、禁用与撑满。' },
]

const pedestalProps: PropRow[] = [
  { name: 'variant', type: "'orb' | 'dome' | 'hex' | 'ring'", default: "'orb'", description: '底座形态。' },
  { name: 'size', type: 'number', default: '120', description: '整体尺寸（px）。' },
  { name: 'color / label', type: 'string', default: '#00c2ff', description: '主题色与底部文案。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '底座上方的图标 / 内容。' },
]

const plateProps: PropRow[] = [  { name: 'text', type: 'string', default: "'滨江宝龙广场'", description: '牌面内文案。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: 'width', type: 'number', default: '128', description: '牌面最小宽度（px），文案过长会自动撑开。' },
  { name: 'active', type: 'boolean', default: 'false', description: '高亮与呼吸效果。' },
]

const labelProps: PropRow[] = [
  { name: 'text', type: 'string', default: "'标签'", description: '标签文案。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '填充色，文字颜色自动适配。' },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '尺寸。' },
  { name: 'tail', type: 'boolean', default: 'true', description: '尾部斜切。' },
]

const mapPopupProps: PropRow[] = [
  { name: 'visible', type: 'boolean', default: 'true', description: '是否显示。' },
  { name: 'title / status', type: 'string', default: "'点位信息'", description: '标题与状态文案。' },
  { name: 'statusType', type: "'normal' | 'success' | 'warning' | 'danger' | 'info'", default: "'normal'", description: '状态标签配色。' },
  { name: 'rows', type: '{ label, value }[]', default: '[]', description: '信息行。' },
  { name: 'x / y / width', type: 'number', default: '50 / 50 / 260', description: '定位百分比与宽度（px）。' },
  { name: 'close', type: 'event', default: '—', description: '点击关闭触发。' },
]

const badgeProps: PropRow[] = [
  { name: 'text', type: 'string', default: "'正常'", description: '文案，也可用默认插槽。' },
  { name: 'type', type: "'normal' | 'success' | 'warning' | 'danger' | 'info'", default: "'normal'", description: '状态配色。' },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '尺寸。' },
  { name: 'dot', type: 'boolean', default: 'true', description: '是否显示左侧圆点。' },
]

const frameProps: PropRow[] = [  { name: 'variant', type: "'corner' | 'notch' | 'asym' | 'tab' | 'segment' | 'dotted' | 'grid' | 'bracket'", default: "'corner'", description: '边框风格，共 8 种。' },
  { name: 'title', type: 'string', default: "''", description: '顶部标题标签，传空隐藏。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '框内内容。' },
]

const eventPopupProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'事件处理详情'", description: '标题。' },
  { name: 'fields', type: '{ label: string; value: string }[]', default: '4 行示例', description: '详情字段。' },
  { name: 'statusType', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", description: '配色。' },
  { name: 'closable', type: 'boolean', default: 'true', description: '显示关闭按钮。' },
]

const formPopupProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'用户电量使用'", description: '标题。' },
  { name: 'fields', type: '{ label; placeholder; value? }[]', default: '2 个输入项', description: '表单字段。' },
  { name: 'confirmText', type: 'string', default: "'确 定'", description: '确认按钮文案。' },
  { name: 'confirm', type: 'event', default: '—', description: '提交时返回字段值。' },
]

const warningPopupProps: PropRow[] = [
  { name: 'level', type: "'info' | 'warning' | 'danger'", default: "'warning'", description: '告警等级。' },
  { name: 'title / message', type: 'string', default: '一级设备预警', description: '标题与内容。' },
  { name: 'time', type: 'string', default: "'2024/07/23 08:33'", description: '时间。' },
]

const profilePopupProps: PropRow[] = [
  { name: 'name / role', type: 'string', default: '张嘉译 / 电气工程师', description: '姓名与职务。' },
  { name: 'description', type: 'string', default: '—', description: '介绍文字。' },
  { name: 'avatar', type: 'string', default: "''", description: '头像地址，空则显示首字。' },
  { name: 'tags', type: 'string[]', default: "['在岗', '工程师']", description: '标签。' },
]

const facePopupProps: PropRow[] = [
  { name: 'title', type: 'string', default: "'人脸识别中...'", description: '识别状态标题。' },
  { name: 'status', type: 'string', default: "'请正对屏幕'", description: '提示文案。' },
  { name: 'tip', type: 'string', default: '识别成功后自动开门', description: '底部说明。' },
  { name: 'color', type: 'string', default: "'#31e6a8'", description: '主题色。' },
]

const energyPopupProps: PropRow[] = [
  { name: 'label', type: 'string', default: "'用户节电数据'", description: '指标名。' },
  { name: 'value / unit', type: 'string | number', default: '19.88 万元', description: '数值与单位。' },
  { name: 'trend', type: 'string', default: "''", description: '趋势文案。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const holoCardProps: PropRow[] = [
  { name: 'title', type: 'string', default: "''", description: '卡片标题，也可用 title 插槽。' },
  { name: 'color / color2', type: 'string', default: "'#00e4ff' / '#7b61ff'", description: '渐变边框双色。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '卡片内容。' },
]

const pulseRadarProps: PropRow[] = [
  { name: 'blips', type: '{ angle, distance, label?, color? }[]', default: '4 个示例点', description: '目标点角度与距离百分比。' },
  { name: 'color', type: 'string', default: "'#00e4ff'", description: '雷达主题色。' },
  { name: 'speed', type: 'number', default: '4', description: '扫描一圈秒数。' },
  { name: 'showLabels', type: 'boolean', default: 'true', description: '是否显示点位标签。' },
]

const auroraProps: PropRow[] = [
  { name: 'colors', type: 'string[]', default: '青 / 紫 / 绿', description: '极光颜色。' },
  { name: 'backgroundColor', type: 'string', default: "'#030812'", description: '底色。' },
  { name: 'speed', type: 'number', default: '1', description: '动画速度倍率，越大越慢。' },
  { name: 'grid', type: 'boolean', default: 'true', description: '是否显示网格。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '背景之上的内容。' },
]

const dialogProps: PropRow[] = [  { name: 'modelValue', type: 'boolean', default: 'false', description: '是否显示，支持 v-model。' },
  { name: 'title', type: 'string', default: "'提示'", description: '弹窗标题。' },
  { name: 'variant', type: "'primary' | 'success' | 'warning' | 'danger'", default: "'primary'", description: '配色。' },
  { name: 'width', type: 'number | string', default: '520', description: '弹窗宽度。' },
  { name: 'closable / maskClosable', type: 'boolean', default: 'true', description: '关闭按钮 / 点击遮罩关闭。' },
  { name: 'showFooter / autoClose', type: 'boolean', default: 'true', description: '底部按钮 / 确认后自动关闭。' },
  { name: 'confirm / cancel / close', type: 'event', default: '—', description: '确认、取消、关闭事件。' },
  { name: 'inline', type: 'boolean', default: 'false', description: '内联预览：不 Teleport、不锁滚动。' },
]

const alertCardProps: PropRow[] = [
  { name: 'status', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", description: '状态配色。' },
  { name: 'title / description', type: 'string', default: '—', description: '标题与描述。' },
  { name: 'time', type: 'string', default: "''", description: '右上角时间 / 来源。' },
  { name: 'closable', type: 'boolean', default: 'false', description: '是否显示关闭按钮。' },
  { name: 'actions 插槽', type: 'slot', default: '—', description: '底部操作按钮。' },
]

const personCardProps: PropRow[] = [
  { name: 'name / subtitle', type: 'string', default: '李大海', description: '姓名与职务 / 单位。' },
  { name: 'avatar', type: 'string', default: "''", description: '头像地址，留空显示姓名首字。' },
  { name: 'fields', type: '{ label: string; value: string }[]', default: '[]', description: '信息字段。' },
  { name: 'tags', type: 'string[]', default: '[]', description: '标签。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const metricBadgeProps: PropRow[] = [
  { name: 'value / unit', type: 'string | number / string', default: '0 / 空', description: '数值与单位。' },
  { name: 'label', type: 'string', default: "''", description: '指标名称。' },
  { name: 'shape', type: "'circle' | 'hex'", default: "'circle'", description: '外框形状。' },
  { name: 'size', type: 'number', default: '108', description: '尺寸（px）。' },
  { name: 'trend / trendType', type: 'string / up | down | flat', default: "'' / 'up'", description: '趋势文案与方向。' },
  { name: 'icon 插槽', type: 'slot', default: '内置盾牌', description: '自定义图标。' },
]

const statusTagProps: PropRow[] = [
  { name: 'type', type: "'normal' | 'offline' | 'warning' | 'alarm' | 'info'", default: "'normal'", description: '状态类型。' },
  { name: 'label', type: 'string', default: '按类型显示', description: '文案。' },
  { name: 'dot / size', type: 'boolean / sm | md', default: 'true / md', description: '圆点与尺寸。' },
]

const metricRowProps: PropRow[] = [
  { name: 'label / value / unit', type: 'string | number', default: '指标名称 / 0 / 空', description: '指标名称、数值、单位。' },
  { name: 'trend / trendType', type: 'string / up | down | flat', default: "'' / 'up'", description: '趋势文案与方向。' },
  { name: 'variant', type: "'default' | 'card' | 'compact'", default: "'card'", description: '横排风格。' },
  { name: 'image', type: 'string', default: "''", description: '头像 / 图片，替代图标。' },
  { name: 'icon 插槽', type: 'slot', default: '内置盾牌', description: '自定义图标。' },
]

const metricTableProps: PropRow[] = [
  { name: 'rows', type: '{ label; value; level?; levelType? }[]', default: '[]', description: '表格行。' },
  { name: 'title / columns', type: 'string / number', default: "'' / 2", description: '标题与列数。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },
]

const riskTagProps: PropRow[] = [
  { name: 'name', type: 'string', default: "'流动风险'", description: '风险名称。' },
  { name: 'level', type: "'light' | 'heavy'", default: "'light'", description: '等级。' },
  { name: 'levelText', type: 'string', default: '轻度伤害 / 重度伤害', description: '等级文案。' },
  { name: 'color', type: 'string', default: '按等级', description: '自定义颜色。' },
]

const donutStatProps: PropRow[] = [
  { name: 'value / label / unit', type: 'string | number', default: '0 / 总数量 / 空', description: '环心数值、标题与单位。' },
  { name: 'segments', type: '{ label; value; color? }[]', default: '[]', description: '环分段数据。' },
  { name: 'size', type: 'number', default: '140', description: '环尺寸（px）。' },
]

const progressListProps: PropRow[] = [
  { name: 'items', type: '{ label; value; color?; suffix? }[]', default: '[]', description: '进度项。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '归一化最大值。' },
  { name: 'showPercent / barHeight', type: 'boolean / number', default: 'true / 8', description: '百分比与条高。' },
]

const metricGridProps: PropRow[] = [
  { name: 'items', type: '{ label; value; unit?; icon?; color?; trend? }[]', default: '[]', description: '指标项。' },
  { name: 'columns / variant', type: 'number / square | compact | round', default: '4 / square', description: '列数与风格。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '默认主题色。' },
]

const weatherCardProps: PropRow[] = [
  { name: 'items', type: '{ label; value; unit?; icon? }[]', default: '[]', description: '环境指标项。' },
  { name: 'columns / color', type: 'number / string', default: '4 / #00c2ff', description: '列数与主题色。' },
]

const iconFrameProps: PropRow[] = [
  { name: 'label', type: 'string', default: "''", description: '图标下方文案。' },
  { name: 'variant', type: "'pedestal' | 'hex' | 'circle'", default: "'pedestal'", description: '底座风格。' },
  { name: 'size', type: 'number', default: '110', description: '整体尺寸（px）。' },
  { name: 'color', type: 'string', default: "'#00c2ff'", description: '主题色。' },  { name: '默认插槽', type: 'slot', default: '内置云图标', description: '放入任意 SVG / img 图标。' },
]

const borderMeta = [
  { index: 1, component: DvBorderBox1, description: '细线边框 + 四角高亮，最简洁的基础款。' },
  { index: 2, component: DvBorderBox2, description: '细线 + 四角方块节点，带内发光。' },
  { index: 3, component: DvBorderBox3, description: '四边流光沿边框循环移动。' },
  { index: 4, component: DvBorderBox4, description: '斜切角双线框，适合科技面板。' },
  { index: 5, component: DvBorderBox5, description: '双层线框 + 顶部高光。' },
  { index: 6, component: DvBorderBox6, description: '四角与四边中点共 8 个菱形节点。' },
  { index: 7, component: DvBorderBox7, description: '对角斜切，带顶部强调光条。' },
  { index: 8, component: DvBorderBox8, description: '科技感角括号 + 边缘渐变线。' },
  { index: 9, component: DvBorderBox9, description: 'HUD 角标、中心刻度与内层虚线。' },
  { index: 10, component: DvBorderBox10, description: '角括号 + 自上而下的扫描线。' },
  { index: 11, component: DvBorderBox11, description: '流动虚线边框 + 四角实心块。' },
  { index: 12, component: DvBorderBox12, description: '四角辉光 + 顶部菱形缺口。' },
  { index: 13, component: DvBorderBox13, description: '圆角渐变边框，适合卡片式面板。' },
]

const decorationMeta = [
  { index: 1, component: DvDecoration1, description: '标题下划线：虚线 + 中心脉冲圆点。' },
  { index: 2, component: DvDecoration2, description: '折线流光：高亮线段沿路径移动。' },
  { index: 3, component: DvDecoration3, description: '同心圆环：三层虚线环反向旋转。' },
  { index: 4, component: DvDecoration4, description: '粒子流线：多个光点沿直线循环。' },
  { index: 5, component: DvDecoration5, description: '点阵闪烁：行列点阵随机律动。' },
  { index: 6, component: DvDecoration6, description: '旋转方环：三层菱形依次旋转。' },
  { index: 7, component: DvDecoration7, description: '箭头律动：雪佛龙箭头依次点亮。' },
  { index: 8, component: DvDecoration8, description: '旋转弧：多段弧线不同速度旋转。' },
  { index: 9, component: DvDecoration9, description: '雷达扫描：扇形扫描线 + 目标闪烁。' },
  { index: 10, component: DvDecoration10, description: '柱状律动：均衡器式音量条。' },
  { index: 11, component: DvDecoration11, description: '波浪流光：正弦波 + 流动高亮。' },
  { index: 12, component: DvDecoration12, description: '轨道环绕：双轨道光点旋转。' },
]

const borderDocs: ComponentDoc[] = borderMeta.map((item) => ({
  id: `border-box-${item.index}`,
  name: `DvBorderBox${item.index}`,
  title: `边框 ${item.index}`,
  category: 'border',
  description: item.description,
  component: item.component,
  demoProps: { color: theme, backgroundColor: transparent },
  stageHeight: '300px',
  code: `<dv-border-box-${item.index} :color="['#00c2ff', '#7cf5ff']">
  <div class="panel">内容</div>
</dv-border-box-${item.index}>`,
  props: borderProps,
}))

const decorationDocs: ComponentDoc[] = decorationMeta.map((item) => ({
  id: `decoration-${item.index}`,
  name: `DvDecoration${item.index}`,
  title: `装饰 ${item.index}`,
  category: 'decoration',
  description: item.description,
  component: item.component,
  demoProps: { color: theme },
  stageHeight: '160px',
  code: `<dv-decoration-${item.index} :color="['#00c2ff', '#7cf5ff']" />`,
  props: decorationProps,
}))

const dataDocs: ComponentDoc[] = [
  {
    id: 'scroll-board',
    name: 'DvScrollBoard',
    title: '滚动表',
    category: 'data',
    description: '自动滚动表格，支持表头、序号、列宽、对齐、行点击与自定义单元格；数据超出可视行数时无缝循环滚动。',
    component: DvScrollBoard,
    demoProps: {
      header: ['时间', '位置', '类型', '状态'],
      data: alerts,
      rowNum: 6,
      rowHeight: 40,
      waitTime: 2200,
      showIndex: true,
      columnWidth: [82, '1.5fr', '1fr', 78],
    },
    stageHeight: '340px',
    code: `<dv-scroll-board
  :header="['时间', '位置', '类型', '状态']"
  :data="alerts"
  :row-num="6"
  :row-height="40"
  :wait-time="2200"
  show-index
  @row-click="handleRowClick"
/>`,
    props: scrollBoardProps,
  },
  {
    id: 'scroll-ranking-board',
    name: 'DvScrollRankingBoard',
    title: '滚动排行',
    category: 'data',
    description: '带名次徽标、进度条和数值的排行榜，按数值自动排序并无缝滚动。',
    component: DvScrollRankingBoard,
    demoProps: { data: ranking, rowNum: 6, rowHeight: 40, unit: ' 人次', waitTime: 2400 },
    stageHeight: '360px',
    code: `<dv-scroll-ranking-board
  :data="ranking"
  :row-num="6"
  unit=" 人次"
  :sort="true"
  :wait-time="2400"
/>`,
    props: rankingProps,
  },
  {
    id: 'digital-flop',
    name: 'DvDigitalFlop',
    title: '数字翻牌',
    category: 'data',
    description: '数值变化时以 easeOut 缓动补间，支持千分位、小数位、前后缀与自定义 formatter。',
    component: DvDigitalFlop,
    demoProps: { value: 128456, prefix: '¥', suffix: ' 元', fontSize: 46, duration: 900, color: '#7cf5ff' },
    stageHeight: '220px',
    code: `<dv-digital-flop
  :value="128456"
  prefix="¥"
  suffix=" 元"
  :font-size="46"
  :duration="1200"
/>`,
    props: digitalFlopProps,
  },
  {
    id: 'water-level-pond',
    name: 'DvWaterLevelPond',
    title: '水球',
    category: 'data',
    description: '圆形 / 矩形 / 圆角矩形水球，多层波浪，水位随 value 平滑过渡。',
    component: DvWaterLevelPond,
    demoProps: { value: 68, waveCount: 3, fontSize: 24 },
    stageHeight: '300px',
    code: `<dv-water-level-pond
  :value="68"
  shape="circle"
  :colors="['#00c2ff', '#22e3ff', '#0084ff']"
  :wave-count="3"
/>`,
    props: waterProps,
  },
  {
    id: 'percent-pond',
    name: 'DvPercentPond',
    title: '百分比环',
    category: 'data',
    description: '轻量 SVG 进度环，带 stroke 过渡动画与中心文字。',
    component: DvPercentPond,
    demoProps: { value: 86, color: '#00e4a1', lineWidth: 12, fontSize: 24 },
    stageHeight: '300px',
    code: `<dv-percent-pond
  :value="86"
  color="#00e4a1"
  :line-width="12"
/>`,
    props: percentProps,
  },
  {
    id: 'active-ring-chart',
    name: 'DvActiveRingChart',
    title: '活跃环形图',
    category: 'data',
    description: '多扇区环形图，自动轮播高亮当前扇区，中心显示名称与占比。',
    component: DvActiveRingChart,
    demoProps: { data: ringData, activeTime: 3000 },
    stageHeight: '380px',
    code: `<dv-active-ring-chart
  :data="ringData"
  :active-time="3000"
  :show-legend="true"
/>`,
    props: ringProps,
  },
  {
    id: 'capsule-chart',
    name: 'DvCapsuleChart',
    title: '胶囊图',
    category: 'data',
    description: '横向胶囊条形图，按最大值归一化，适合交通方式、渠道占比等场景。',
    component: DvCapsuleChart,
    demoProps: { data: capsules, unit: ' 人次', colors: ['#00e4ff', '#7cf5ff', '#00e4a1', '#ffc857', '#a78bfa'] },
    stageHeight: '320px',
    code: `<dv-capsule-chart
  :data="capsules"
  unit=" 人次"
  :colors="['#00e4ff', '#7cf5ff', '#00e4a1', '#ffc857', '#a78bfa']"
/>`,
    props: capsuleProps,
  },
  {
    id: 'conical-column-chart',
    name: 'DvConicalColumnChart',
    title: '锥形柱图',
    category: 'data',
    description: '带透视质感的 CSS 3D 柱图，柱顶显示数值，适合分时段对比。',
    component: DvConicalColumnChart,
    demoProps: { data: hourly, unit: ' 人', max: 2000 },
    stageHeight: '320px',
    code: `<dv-conical-column-chart
  :data="hourly"
  unit=" 人"
  :max="2000"
/>`,
    props: conicalProps,
  },
  {
    id: 'stat-card',
    name: 'DvStatCard',
    title: '指标卡',
    category: 'data',
    description: '大屏 KPI 指标卡：标题、数值、单位、趋势与四角高亮，适合顶部指标区。',
    component: DvStatCard,
    demoProps: {
      title: '今日客流',
      value: 128456,
      unit: '人次',
      trend: '+12.4%',
      trendType: 'up',
      color: '#00e4ff',
    },
    stageHeight: '220px',
    code: `<dv-stat-card
  title="今日客流"
  :value="128456"
  unit="人次"
  trend="+12.4%"
  color="#00e4ff"
/>`,
    props: statCardProps,
  },
  {
    id: 'indicator-card',
    name: 'DvIndicatorCard',
    title: '指标卡样式',
    category: 'other',
    description: '9 种指标卡布局：图标左/上、玻璃、描边、渐变、双指标、三指标、圆环与角括号。',
    component: DvIndicatorCard,
    demoProps: {
      title: '指标名称',
      value: 126.8,
      decimals: 1,
      variant: 'icon-left',
      color: '#00c2ff',
      secondary: [
        { label: '指标1', value: 2506 },
        { label: '指标2', value: 1635 },
      ],
    },
    stageHeight: '240px',
    code: `<dv-indicator-card
  title="指标名称"
  :value="126.8"
  :decimals="1"
  variant="icon-left"
  :secondary="[
    { label: '指标1', value: 2506 },
    { label: '指标2', value: 1635 },
  ]"
/>`,
    props: indicatorCardProps,
  },
  {
    id: 'pie-chart',
    name: 'DvPieChart',
    title: '饼图 / 环图',
    category: 'data',
    description: 'ECharts 饼图封装：环形 / 实心 / 玫瑰图，环心总量、图例与配色开箱即用。',
    component: DvPieChart,
    demoProps: {
      data: ringData,
      unit: ' 台',
      centerTitle: '设备总数',
      donut: true,
    },
    stageHeight: '380px',
    code: `<dv-pie-chart
  :data="ringData"
  unit=" 台"
  center-title="设备总数"
  :donut="true"
/>`,
    props: pieChartProps,
  },
  {
    id: 'bar-chart',
    name: 'DvBarChart',
    title: '柱状 / 条形图',
    category: 'data',
    description: 'ECharts 柱状图封装：纵向 / 横向、渐变柱体、数值标签与最大值控制。',
    component: DvBarChart,
    demoProps: {
      data: ranking,
      unit: ' 人次',
      horizontal: false,
    },
    stageHeight: '340px',
    code: `<dv-bar-chart
  :data="ranking"
  unit=" 人次"
  :horizontal="false"
/>`,
    props: barChartProps,
  },
  {
    id: 'ranking-list',
    name: 'DvRankingList',
    title: '静态排行',
    category: 'data',
    description: '静态排行榜：大序号、徽章、进度条多种风格，带名次高亮与数值格式化。',
    component: DvRankingList,
    demoProps: { data: ranking, unit: ' 人次', variant: 'default' },
    stageHeight: '360px',
    code: `<dv-ranking-list
  :data="ranking"
  unit=" 人次"
  variant="default"
/>`,
    props: rankingListProps,
  },
  {
    id: 'line-chart',
    name: 'DvLineChart',
    title: '折线 / 面积图',
    category: 'data',
    description: 'ECharts 折线图封装：多系列、平滑曲线、渐变面积、图例与单位。',
    component: DvLineChart,
    demoProps: {
      xAxis: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
      series: [
        { name: '客流量', data: [320, 210, 460, 980, 1320, 1180, 1560, 1240] },
        { name: '告警数', data: [12, 8, 22, 36, 28, 19, 42, 31] },
      ],
      unit: ' 人次',
    },
    stageHeight: '340px',
    code: `<dv-line-chart
  :x-axis="hours"
  :series="series"
  unit=" 人次"
/>`,
    props: lineChartProps,
  },
  {
    id: 'funnel-chart',
    name: 'DvFunnelChart',
    title: '漏斗图',
    category: 'data',
    description: 'ECharts 漏斗图封装：自动降序、层级配色、内部标签与单位。',
    component: DvFunnelChart,
    demoProps: { data: hourly, unit: ' 人' },
    stageHeight: '340px',
    code: `<dv-funnel-chart :data="hourly" unit=" 人" />`,
    props: funnelChartProps,
  },
  {
    id: 'stacked-bar-chart',
    name: 'DvStackedBarChart',
    title: '堆叠柱状图',
    category: 'chart',
    description: 'ECharts 多系列柱状图：堆叠 / 分组、纵向 / 横向、图例与数值单位。',
    component: DvStackedBarChart,
    demoProps: {
      xAxis: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'],
      series: [
        { name: '设备', data: [320, 420, 380, 510, 460, 580] },
        { name: '平台', data: [180, 240, 220, 280, 260, 320] },
        { name: '服务', data: [120, 160, 150, 190, 210, 240] },
      ],
      unit: ' 万',
      stacked: true,
    },
    stageHeight: '340px',
    code: `<dv-stacked-bar-chart
  :x-axis="quarters"
  :series="series"
  unit=" 万"
/>`,
    props: stackedBarChartProps,
  },
  {
    id: 'area-chart',
    name: 'DvAreaChart',
    title: '面积 / 堆叠面积图',
    category: 'chart',
    description: 'ECharts 面积图：多系列、渐变填充、平滑曲线，可切换堆叠面积。',
    component: DvAreaChart,
    demoProps: {
      xAxis: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      series: [
        { name: '客流', data: [320, 480, 390, 620, 780, 920, 860] },
        { name: '车流', data: [180, 220, 260, 310, 420, 520, 460] },
      ],
      unit: ' 人次',
      stacked: false,
    },
    stageHeight: '340px',
    code: `<dv-area-chart :x-axis="days" :series="series" unit=" 人次" />`,
    props: areaChartProps,
  },
  {
    id: 'scatter-chart',
    name: 'DvScatterChart',
    title: '散点 / 气泡图',
    category: 'chart',
    description: 'ECharts 散点图：多系列、气泡大小、坐标轴名称与点击提示。',
    component: DvScatterChart,
    demoProps: {
      xName: '客流量',
      yName: '停留时长',
      unit: ' 分钟',
      series: [
        {
          name: '商圈',
          data: [
            { name: '滨江', value: [1200, 45] },
            { name: '中央', value: [1800, 62] },
            { name: '科技园', value: [900, 38] },
            { name: '南湖', value: [1500, 55] },
          ],
        },
        {
          name: '社区',
          data: [
            { name: '东苑', value: [600, 28] },
            { name: '西城', value: [780, 34] },
            { name: '北岸', value: [520, 22] },
          ],
        },
      ],
    },
    stageHeight: '360px',
    code: `<dv-scatter-chart
  :series="series"
  x-name="客流量"
  y-name="停留时长"
  unit=" 分钟"
/>`,
    props: scatterChartProps,
  },
  {
    id: 'gauge-chart',
    name: 'DvGaugeChart',
    title: '仪表盘',
    category: 'data',
    description: 'ECharts 仪表盘封装：圆弧进度、中心数值、标题与单位，适合完成率 / 达标率。',
    component: DvGaugeChart,
    demoProps: { value: 76, unit: '%', title: '完成率', color: '#00e4ff', lineWidth: 14 },
    stageHeight: '320px',
    code: `<dv-gauge-chart :value="76" unit="%" title="完成率" />`,
    props: gaugeChartProps,
  },
  {
    id: 'radar-chart',
    name: 'DvRadarChart',
    title: '雷达图',
    category: 'data',
    description: 'ECharts 雷达图封装：多指标、多系列、面积填充与图例。',
    component: DvRadarChart,
    demoProps: {
      indicators: [
        { name: '安全', max: 100 },
        { name: '效率', max: 100 },
        { name: '服务', max: 100 },
        { name: '环境', max: 100 },
        { name: '交通', max: 100 },
      ],
      series: [
        { name: '2025', data: [85, 72, 90, 68, 78] },
        { name: '2026', data: [92, 80, 86, 75, 88] },
      ],
    },
    stageHeight: '380px',
    code: `<dv-radar-chart :indicators="indicators" :series="series" />`,
    props: radarChartProps,
  },
  {
    id: 'button',
    name: 'DvButton',
    title: '科幻按钮',
    category: 'other',
    description: '切角科幻按钮，内置发光、hover 扫光与 5 种配色，适合大屏操作区。',
    component: DvButton,
    demoProps: { variant: 'primary', size: 'md' },
    stageHeight: '200px',
    code: `<dv-button variant="primary" @click="handleClick">
  PRIMARY
</dv-button>`,
    props: buttonProps,
  },
  {
    id: 'charts',
    name: 'DvCharts',
    title: 'ECharts 封装',
    category: 'chart',
    description: 'ECharts 通用封装：option 驱动、自动 resize、loading、ready / click 事件，按需动态加载 echarts。',
    component: DvCharts,
    demoProps: {
      option: {
        grid: { top: 24, right: 20, bottom: 28, left: 40 },
        xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
        yAxis: { type: 'value' },
        series: [
          {
            type: 'line',
            smooth: true,
            symbol: 'circle',
            data: [120, 180, 150, 240, 210, 300, 280],
            areaStyle: { opacity: 0.15 },
            lineStyle: { width: 2 },
          },
        ],
      },
    },
    stageHeight: '320px',
    code: `<dv-charts :option="option" @ready="onReady" />`,
    props: chartProps,
  },
  {
    id: 'result',
    name: 'DvResult',
    title: '结果反馈',
    category: 'other',
    description: '操作结果反馈：成功 / 失败 / 警告 / 信息四种状态，带标题与描述。',
    component: DvResult,
    demoProps: { status: 'success', title: '操作成功', description: '数据已提交，可在列表中查看处理进度。' },
    stageHeight: '300px',
    code: `<dv-result status="success" title="操作成功" description="数据已提交" />`,
    props: resultProps,
  },
  {
    id: 'steps',
    name: 'DvSteps',
    title: '步骤条',
    category: 'other',
    description: '横向 / 纵向步骤条，支持当前步骤、描述与主题色。',
    component: DvSteps,
    demoProps: {
      active: 1,
      steps: [
        { title: '数据采集', description: '接入设备' },
        { title: '数据清洗', description: '去除异常' },
        { title: '指标计算', description: '聚合分析' },
        { title: '结果输出', description: '生成报表' },
      ],
    },
    stageHeight: '220px',
    code: `<dv-steps :active="1" :steps="steps" />`,
    props: stepsProps,
  },
  {
    id: 'glass-button',
    name: 'DvGlassButton',
    title: '玻璃按钮',
    category: 'other',
    description: '玻璃质感按钮：斜切外形、玻璃高光、hover 扫光，支持 glass / outline / solid 三种风格。',
    component: DvGlassButton,
    demoProps: { text: 'BUTTON', variant: 'glass', color: '#00c2ff' },
    stageHeight: '200px',
    code: `<dv-glass-button text="BUTTON" variant="glass" color="#00c2ff" />`,
    props: glassButtonProps,
  },
  {
    id: 'background',
    name: 'DvBackground',
    title: '动态背景',
    category: 'other',
    description: '大屏背景：canvas 雨滴、虚线流光、网格与中心辉光，内容通过默认插槽放入。',
    component: DvBackground,
    demoProps: { rain: true, lines: true, grid: true, color: '#00c2ff', backgroundColor: '#050b18' },
    stageHeight: '360px',
    code: `<dv-background :rain="true" :lines="true" :grid="true">
  <div class="screen-content">内容</div>
</dv-background>`,
    props: backgroundProps,
  },
  {
    id: 'center-rotate',
    name: 'DvCenterRotate',
    title: '中心旋转',
    category: 'other',
    description: '中心球体 + 三条 3D 旋转轨道 + 四周百分比指标，适合大屏核心指标展示。',
    component: DvCenterRotate,
    demoProps: {
      title: '销售总额',
      value: 568971401,
      metrics: [
        { label: '同比', value: 89 },
        { label: '完成率', value: 86 },
        { label: '售罄率', value: 72 },
        { label: '折扣率', value: 64 },
      ],
    },
    stageHeight: '420px',
    code: `<dv-center-rotate
  title="销售总额"
  :value="568971401"
  :metrics="metrics"
/>`,
    props: centerRotateProps,
  },
  {
    id: 'panel',
    name: 'DvPanel',
    title: '面板容器',
    category: 'other',
    description: '5 种大屏面板风格：内发光、半透明、标题栏、四角边框与切角面板。',
    component: DvPanel,
    demoProps: { variant: 'translucent', title: '数据面板' },
    stageHeight: '280px',
    code: `<dv-panel variant="translucent">
  <div class="panel-content">内容</div>
</dv-panel>`,
    props: panelProps,
  },
  {
    id: 'frame',
    name: 'DvFrame',
    title: '科技边框',
    category: 'other',
    description: '8 种科技边框 / 内容框：双线角框、切角、非对称、底部标签、分段、点线、网格与角括号。',
    component: DvFrame,
    demoProps: { variant: 'corner', title: '实时数据' },
    stageHeight: '300px',
    code: `<dv-frame variant="corner" title="实时数据">
  <div class="frame-content">内容</div>
</dv-frame>`,
    props: frameProps,
  },
  {
    id: 'small-title',
    name: 'DvSmallTitle',
    title: '小标题',
    category: 'other',
    description: '12 种小标题结构：色块、斜切、箭头、括号、点线、渐变、斜杠、圆点、日期、双翼与右侧色块。',
    component: DvSmallTitle,
    demoProps: { title: '可视化小标题', date: '2026/09/10 12:00', variant: 'block' },
    stageHeight: '180px',
    code: `<dv-small-title title="可视化小标题" date="2026/09/10 12:00" variant="block" />`,
    props: smallTitleProps,
  },
  {
    id: 'tech-title',
    name: 'DvTechTitle',
    title: '科技标题栏（亮蓝）',
    category: 'other',
    description: '8 种亮蓝科技标题：双翼、双线、箭头、斜切、下划线、节点、阶梯与箭尾。',
    component: DvTechTitle,
    demoProps: { title: '科技风数据可视化标题栏', variant: 'wing', color: '#0b6cff' },
    stageHeight: '160px',
    code: `<dv-tech-title title="科技风数据可视化标题栏" variant="wing" />`,
    props: techTitleProps,
  },
  {
    id: 'title-bar',
    name: 'DvTitleBar',
    title: '科技标题栏',
    category: 'other',
    description: '大屏面板标题栏，5 种风格：科技梯形、箭头、胶囊、线条与渐变条。',
    component: DvTitleBar,
    demoProps: { title: '科技风数据可视化标题栏', variant: 'tech' },
    stageHeight: '120px',
    code: `<dv-title-bar title="科技风数据可视化标题栏" variant="tech" />`,
    props: titleBarProps,
  },
  {
    id: 'page-title',
    name: 'DvPageTitle',
    title: '大屏主标题',
    category: 'other',
    description: '大屏顶部主标题：梯形标题带、英文副标题、两侧装饰线与光晕。',
    component: DvPageTitle,
    demoProps: {
      title: '智慧城市运行监测中心',
      subtitle: 'CITY OPERATION MONITORING CENTER',
      color: '#00c2ff',
    },
    stageHeight: '180px',
    code: `<dv-page-title
  title="智慧城市运行监测中心"
  subtitle="CITY OPERATION MONITORING CENTER"
/>`,
    props: pageTitleProps,
  },
  {
    id: 'section-title',
    name: 'DvSectionTitle',
    title: '区块标题',
    category: 'other',
    description: '面板 / 区块标题：序号、竖条、主标题、英文副标题与右侧额外内容。',
    component: DvSectionTitle,
    demoProps: { index: '01', title: '核心指标', subtitle: 'CORE METRICS', color: '#00c2ff' },
    stageHeight: '120px',
    code: `<dv-section-title index="01" title="核心指标" subtitle="CORE METRICS" />`,
    props: sectionTitleProps,
  },
  {
    id: 'title-tabs',
    name: 'DvTitleTabs',
    title: '标题标签页',
    category: 'other',
    description: '标题 + 标签页组合：左侧标题、右侧分段标签，支持 v-model。',
    component: DvTitleTabs,
    demoProps: {
      title: '数据看板',
      subtitle: 'DATA BOARD',
      items: [
        { label: '今日', value: 'day' },
        { label: '本周', value: 'week' },
        { label: '本月', value: 'month' },
      ],
      modelValue: 'day',
    },
    stageHeight: '140px',
    code: `<dv-title-tabs
  v-model="range"
  title="数据看板"
  :items="[{ label: '今日', value: 'day' }]"
/>`,
    props: titleTabsProps,
  },
  {
    id: 'title-nav',
    name: 'DvTitleNav',
    title: '导航标题',
    category: 'other',
    description: '带导航的大标题：左/居中布局、导航项、右侧时间，适合大屏顶部。',
    component: DvTitleNav,
    demoProps: {
      title: '智慧城市运行监测中心',
      subtitle: 'CITY OPERATION MONITORING CENTER',
      position: 'center',
      items: [
        { label: '总览', value: 'overview' },
        { label: '交通', value: 'traffic' },
        { label: '安防', value: 'security' },
        { label: '环保', value: 'env' },
      ],
      modelValue: 'overview',
      extra: '2026-12-09 14:30',
    },
    stageHeight: '180px',
    code: `<dv-title-nav
  v-model="active"
  title="智慧城市运行监测中心"
  position="center"
  :items="items"
  extra="2026-12-09 14:30"
/>`,
    props: titleNavProps,
  },
  {
    id: 'banner-title',
    name: 'DvBannerTitle',
    title: '横幅大标题',
    category: 'other',
    description: '居中式大标题横幅：双线、霓虹、切角、发光下划线 4 种造型。',
    component: DvBannerTitle,
    demoProps: {
      title: '某某项目数据可视化大屏',
      subtitle: 'DATA VISUALIZATION PLATFORM',
      variant: 'neon',
      color: '#00c2ff',
    },
    stageHeight: '160px',
    code: `<dv-banner-title
  title="某某项目数据可视化大屏"
  subtitle="DATA VISUALIZATION PLATFORM"
  variant="neon"
/>`,
    props: bannerTitleProps,
  },
  {
    id: 'company-title',
    name: 'DvCompanyTitle',
    title: '公司标题栏',
    category: 'other',
    description: '公司 / 日期 / 标题 / 时间布局，支持 company、split、nav 三种排列。',
    component: DvCompanyTitle,
    demoProps: {
      title: '数据可视化系统标题',
      company: '有限公司',
      date: '2026-03-17',
      time: '12:37:05',
      variant: 'company',
      items: [
        { label: '总览', value: 'overview' },
        { label: '交通', value: 'traffic' },
        { label: '安防', value: 'security' },
      ],
      modelValue: 'overview',
    },
    stageHeight: '160px',
    code: `<dv-company-title
  title="数据可视化系统标题"
  company="有限公司"
  date="2026-03-17"
  time="12:37:05"
  variant="company"
/>`,
    props: companyTitleProps,
  },
  {
    id: 'dialog',
    name: 'DvDialog',
    title: '科技弹窗',
    category: 'other',
    description: '大屏科技风弹窗：标题栏、四角高亮、遮罩、ESC 关闭与 4 种配色，支持 header / footer 插槽。',
    component: DvDialog,
    demoProps: { modelValue: true, inline: true, title: '实时数据', variant: 'primary' },
    stageHeight: '380px',
    code: `<dv-dialog v-model="visible" title="实时数据" variant="primary">
  <p>弹窗内容</p>
</dv-dialog>`,
    props: dialogProps,
  },
  {
    id: 'alert-card',
    name: 'DvAlertCard',
    title: '告警卡',
    category: 'other',
    description: '状态 / 告警内容卡：info、success、warning、danger 四种状态，适合放进弹窗或面板。',
    component: DvAlertCard,
    demoProps: {
      status: 'warning',
      title: '设备异常告警',
      description: '充电桩设备 01 通讯中断，请及时安排人员现场排查。',
      time: '2026-12-09 10:21',
    },
    stageHeight: '240px',
    code: `<dv-alert-card
  status="warning"
  title="设备异常告警"
  description="充电桩设备 01 通讯中断"
  time="2026-12-09 10:21"
/>`,
    props: alertCardProps,
  },
  {
    id: 'person-card',
    name: 'DvPersonCard',
    title: '人员卡',
    category: 'other',
    description: '人员信息卡：头像、姓名、单位、字段与标签，适合人员详情弹窗。',
    component: DvPersonCard,
    demoProps: {
      name: '李大海',
      subtitle: '物流运输 · 杭州分公司',
      fields: [
        { label: '证件号', value: '330106********0056' },
        { label: '联系电话', value: '138****6721' },
        { label: '所属单位', value: '杭州万泰物流' },
        { label: '岗位', value: '运输调度' },
      ],
      tags: ['重点人员', '已核验'],
    },
    stageHeight: '260px',
    code: `<dv-person-card
  name="李大海"
  subtitle="物流运输 · 杭州分公司"
  :fields="fields"
  :tags="tags"
/>`,
    props: personCardProps,
  },
  {
    id: 'metric-badge',
    name: 'DvMetricBadge',
    title: '图标指标',
    category: 'other',
    description: '图标 + 数值指标徽章：圆形 / 六边形外框、单位、趋势与自定义图标。',
    component: DvMetricBadge,
    demoProps: {
      value: 36542,
      unit: '人',
      label: '城市常住人口',
      shape: 'hex',
      color: '#00e4ff',
      size: 120,
      trend: '+12.4%',
      trendType: 'up',
    },
    stageHeight: '240px',
    code: `<dv-metric-badge
  :value="36542"
  unit="人"
  label="城市常住人口"
  shape="hex"
/>`,
    props: metricBadgeProps,
  },
  {
    id: 'status-tag',
    name: 'DvStatusTag',
    title: '状态标签',
    category: 'other',
    description: '正常 / 离线 / 预警 / 报警状态标签，带呼吸圆点与轻量光晕。',
    component: DvStatusTag,
    demoProps: { type: 'warning', label: '预警' },
    stageHeight: '160px',
    code: `<dv-status-tag type="warning" label="预警" />`,
    props: statusTagProps,
  },
  {
    id: 'metric-row',
    name: 'DvMetricRow',
    title: '指标横排',
    category: 'other',
    description: '图标 + 数值 + 趋势横排指标，支持卡片、默认、紧凑三种风格与头像。',
    component: DvMetricRow,
    demoProps: {
      label: '城市常住',
      value: 90,
      unit: '万人',
      trend: '+12.4%',
      trendType: 'up',
      variant: 'card',
      color: '#00e4ff',
    },
    stageHeight: '220px',
    code: `<dv-metric-row
  label="城市常住"
  :value="90"
  unit="万人"
  trend="+12.4%"
  variant="card"
/>`,
    props: metricRowProps,
  },
  {
    id: 'metric-table',
    name: 'DvMetricTable',
    title: '指标表格',
    category: 'other',
    description: '指标表格：名称、数值、高/中/低等级标签，支持多列与标题。',
    component: DvMetricTable,
    demoProps: {
      title: '操作指标水平',
      columns: 2,
      rows: [
        { label: '总体操作水平', value: '98', level: '高', levelType: 'high' },
        { label: '设备运行水平', value: '86', level: '中', levelType: 'medium' },
        { label: '安全合规水平', value: '92', level: '高', levelType: 'high' },
        { label: '风险处置水平', value: '64', level: '低', levelType: 'low' },
      ],
    },
    stageHeight: '280px',
    code: `<dv-metric-table
  title="操作指标水平"
  :columns="2"
  :rows="rows"
/>`,
    props: metricTableProps,
  },
  {
    id: 'risk-tag',
    name: 'DvRiskTag',
    title: '风险等级',
    category: 'other',
    description: '风险等级标签：流动风险 / 经营风险，轻度伤害 / 重度伤害。',
    component: DvRiskTag,
    demoProps: { name: '流动风险', level: 'light' },
    stageHeight: '160px',
    code: `<dv-risk-tag name="流动风险" level="light" />`,
    props: riskTagProps,
  },
  {
    id: 'donut-stat',
    name: 'DvDonutStat',
    title: '环心指标',
    category: 'data',
    description: '环形占比 + 环心总量：分段配色、百分比图例，适合基金/设备/人口结构。',
    component: DvDonutStat,
    demoProps: {
      value: 985,
      label: '基金总数',
      unit: '个',
      size: 160,
      segments: [
        { label: '企业', value: 560 },
        { label: '机构', value: 220 },
        { label: '个人', value: 150 },
        { label: '其他', value: 55 },
      ],
    },
    stageHeight: '320px',
    code: `<dv-donut-stat
  :value="985"
  label="基金总数"
  unit="个"
  :segments="segments"
/>`,
    props: donutStatProps,
  },
  {
    id: 'progress-list',
    name: 'DvProgressList',
    title: '进度指标列表',
    category: 'data',
    description: '多行进度指标：标签、数值、百分比与彩色进度条。',
    component: DvProgressList,
    demoProps: {
      max: 100,
      items: [
        { label: '正常数据', value: 75, suffix: '%' },
        { label: '异常数据', value: 25, suffix: '%', color: '#ffc857' },
        { label: '已处理', value: 68, suffix: '%', color: '#31e6a8' },
        { label: '待处理', value: 32, suffix: '%', color: '#ff7a45' },
      ],
    },
    stageHeight: '280px',
    code: `<dv-progress-list :items="items" :max="100" />`,
    props: progressListProps,
  },
  {
    id: 'metric-grid',
    name: 'DvMetricGrid',
    title: '指标组',
    category: 'data',
    description: '图标指标组：方形大数字、紧凑横排、圆形图标三种布局，可配 2-6 列。',
    component: DvMetricGrid,
    demoProps: {
      columns: 4,
      variant: 'square',
      items: [
        { label: '用户数量', value: 5890, icon: '👤' },
        { label: '订单数量', value: 1568, icon: '📦' },
        { label: '设备数量', value: 669, icon: '🖥' },
        { label: '访问数量', value: 1805, icon: '📈' },
      ],
    },
    stageHeight: '240px',
    code: `<dv-metric-grid
  :columns="4"
  variant="square"
  :items="items"
/>`,
    props: metricGridProps,
  },
  {
    id: 'weather-card',
    name: 'DvWeatherCard',
    title: '环境指标',
    category: 'data',
    description: '天气 / 环境指标卡：温度、湿度、PM2.5、CO₂ 等，图标 + 数值 + 单位。',
    component: DvWeatherCard,
    demoProps: {
      columns: 4,
      items: [
        { label: '温度', value: 26, unit: '℃' },
        { label: '湿度', value: 62, unit: '%' },
        { label: 'PM2.5', value: 35, unit: 'μg/m³' },
        { label: 'CO2', value: 420, unit: 'ppm' },
      ],
    },
    stageHeight: '220px',
    code: `<dv-weather-card :columns="4" :items="items" />`,
    props: weatherCardProps,
  },
  {
    id: 'icon-frame',
    name: 'DvIconFrame',
    title: '图标底座',
    category: 'other',
    description: '科技风图标底座：悬浮光效、3D 圆台、六边形与圆环三种形态，图标通过默认插槽传入。',
    component: DvIconFrame,
    demoProps: { label: '云服务', variant: 'pedestal', size: 120 },
    stageHeight: '300px',
    code: `<dv-icon-frame label="云服务" variant="pedestal" :size="120">
  <svg viewBox="0 0 48 48">...</svg>
</dv-icon-frame>`,
    props: iconFrameProps,
  },
  {
    id: 'marker',
    name: 'DvMarker',
    title: '地标标记',
    category: 'other',
    description: '科技风地图标记：18 种形状、4 种状态色，支持数值、标签、图标与呼吸光圈。',
    component: DvMarker,
    demoProps: { type: 'normal', shape: 'pin', value: 128, label: '监测点', size: 40 },
    stageHeight: '220px',
    code: `<dv-marker type="normal" shape="pin" :value="128" label="监测点" />`,
    props: markerProps,
  },
  {
    id: 'point-marker',
    name: 'DvPointMarker',
    title: '坐标点',
    category: 'other',
    description: '13 种大屏地图坐标点样式：圆环、V 形、底座、齿轮、5G、城市标签、告警三角等。',
    component: DvPointMarker,
    demoProps: { variant: 1, color: '#00c2ff', label: '坐标点', value: 6689, size: 42 },
    stageHeight: '240px',
    code: `<dv-point-marker :variant="1" label="坐标点" :value="6689" color="#00c2ff" />`,
    props: pointMarkerProps,
  },
  {
    id: 'plate',
    name: 'DvPlate',
    title: '发光标题牌',
    category: 'other',
    description: '地图 / 场景标题牌：发光描边矩形 + 内嵌文案，支持 4 种状态色与高亮呼吸。',
    component: DvPlate,
    demoProps: { text: '滨江宝龙广场', color: '#00c2ff' },
    stageHeight: '200px',
    code: `<dv-plate text="滨江宝龙广场" color="#00c2ff" />`,
    props: plateProps,
  },
  {
    id: 'pedestal',
    name: 'DvPedestal',
    title: '3D 底座',
    category: 'other',
    description: '3D 数据底座：圆台 orb、半球 dome、六边形 hex、双环 ring，内容通过默认插槽放置。',
    component: DvPedestal,
    demoProps: { variant: 'orb', size: 140, color: '#00c2ff', label: '数据底座' },
    stageHeight: '320px',
    code: `<dv-pedestal variant="orb" :size="140" label="数据底座">
  <span>ICON</span>
</dv-pedestal>`,
    props: pedestalProps,
  },
  {
    id: 'label',
    name: 'DvLabel',
    title: '色带标签',
    category: 'other',
    description: '色带标签：渐变填充 + 尾部斜切，文字颜色按背景亮度自动切换深/浅。',
    component: DvLabel,
    demoProps: { text: '滨江宝龙广场', color: '#00c2ff' },
    stageHeight: '160px',
    code: `<dv-label text="滨江宝龙广场" color="#00c2ff" />`,
    props: labelProps,
  },
  {
    id: 'map-popup',
    name: 'DvMapPopup',
    title: '地图弹窗',
    category: 'other',
    description: '点位信息弹窗：标题、状态标签、信息行与关闭按钮，按百分比坐标定位在地图上。',
    component: DvMapPopup,
    demoProps: {
      visible: true,
      title: '滨江站',
      status: '正常',
      statusType: 'success',
      x: 50,
      y: 62,
      rows: [
        { label: '设备数量', value: '128 台' },
        { label: '在线率', value: '98.6%' },
        { label: '今日告警', value: '2 条' },
      ],
    },
    stageHeight: '320px',
    code: `<dv-map-popup
  :visible="visible"
  title="滨江站"
  status="正常"
  status-type="success"
  :rows="rows"
  :x="50"
  :y="62"
/>`,
    props: mapPopupProps,
  },
  {
    id: 'badge',
    name: 'DvBadge',
    title: '状态标签',
    category: 'other',
    description: '状态标签：正常 / 成功 / 告警 / 危险 / 信息 5 种配色，适合表格、告警列表与卡片状态。',
    component: DvBadge,
    demoProps: { text: '正常', type: 'normal' },
    stageHeight: '180px',
    code: `<dv-badge text="正常" type="normal" />`,
    props: badgeProps,
  },
  {
    id: 'loading-bar',
    name: 'DvLoadingBar',
    title: '加载进度条',
    category: 'other',
    description: '线形加载进度：支持确定进度与不确定循环动画，可带右侧文案。',
    component: DvLoadingBar,
    demoProps: { value: 68, text: '68%', height: 7 },
    stageHeight: '140px',
    code: `<dv-loading-bar :value="68" text="68%" />`,
    props: loadingBarProps,
  },
  {
    id: 'scroll-list',
    name: 'DvScrollList',
    title: '滚动列表',
    category: 'other',
    description: '自动滚动列表：图标、标题、描述与右侧数值，适合告警、工单、消息流。',
    component: DvScrollList,
    demoProps: {
      items: [
        { title: '滨江站', desc: '设备 128 台', value: '正常', icon: 'A', color: '#00c2ff' },
        { title: '中央公园', desc: '设备 86 台', value: '告警', icon: 'B', color: '#ffc857' },
        { title: '科技园区', desc: '设备 42 台', value: '离线', icon: 'C', color: '#ff4d5e' },
        { title: '南湖片区', desc: '设备 16 台', value: '正常', icon: 'D', color: '#31e6a8' },
        { title: '高铁新城', desc: '设备 64 台', value: '正常', icon: 'E', color: '#7cf5ff' },
      ],
      rowNum: 5,
      rowHeight: 54,
    },
    stageHeight: '320px',
    code: `<dv-scroll-list :items="items" :row-num="5" :row-height="54" />`,
    props: scrollListProps,
  },
  {
    id: 'ranking-podium',
    name: 'DvRankingPodium',
    title: 'Top3 领奖台',
    category: 'other',
    description: '冠亚季军领奖台：前三名柱体高低排列，适合排行榜首屏。',
    component: DvRankingPodium,
    demoProps: {
      data: [
        { name: '滨江商务区', value: 9860 },
        { name: '中央公园', value: 8420 },
        { name: '高铁新城', value: 7360 },
      ],
      unit: ' 人次',
    },
    stageHeight: '320px',
    code: `<dv-ranking-podium :data="data" unit=" 人次" />`,
    props: podiumProps,
  },
  {
    id: 'loading',
    name: 'DvLoading',
    title: '加载中',
    category: 'other',
    description: '大屏加载状态：旋转图标 + 文案，支持局部遮罩、父容器绝对定位与全屏加载。',
    component: DvLoading,
    demoProps: { loading: true, text: '数据加载中...', size: 40 },
    stageHeight: '220px',
    code: `<dv-loading :loading="true" text="数据加载中..." />

<!-- 铺满父容器（父元素需 position: relative） -->
<dv-loading overlay :loading="loading" />

<!-- 铺满整个视口 -->
<dv-loading fullscreen :loading="loading" />`,
    props: loadingProps,
  },
  {
    id: 'event-popup',
    name: 'DvEventPopup',
    title: '事件详情弹窗',
    category: 'other',
    description: '事件处理详情弹窗：标题、字段列表、状态配色与关闭按钮。',
    component: DvEventPopup,
    demoProps: {
      title: '事件处理详情',
      statusType: 'info',
      fields: [
        { label: '事发地点', value: '陕西省西安市未央区东华小区' },
        { label: '事件编号', value: '#02165896233' },
        { label: '事发时间', value: '2023年11月3日 09:58' },
        { label: '处理结果', value: '处理中' },
      ],
    },
    stageHeight: '300px',
    code: `<dv-event-popup
  title="事件处理详情"
  :fields="fields"
  status-type="info"
/>`,
    props: eventPopupProps,
  },
  {
    id: 'form-popup',
    name: 'DvFormPopup',
    title: '表单弹窗',
    category: 'other',
    description: '带输入项与确认按钮的表单弹窗，提交时返回字段值。',
    component: DvFormPopup,
    demoProps: { title: '用户电量使用', color: '#00c2ff' },
    stageHeight: '300px',
    code: `<dv-form-popup
  title="用户电量使用"
  :fields="[{ label: '姓名', placeholder: '请输入姓名' }]"
  @confirm="handleConfirm"
/>`,
    props: formPopupProps,
  },
  {
    id: 'warning-popup',
    name: 'DvWarningPopup',
    title: '告警弹窗',
    category: 'other',
    description: '一级设备预警 / 告警提示弹窗，带等级图标、时间与内容。',
    component: DvWarningPopup,
    demoProps: { level: 'warning', title: '一级设备预警', message: 'N3225型号设备发生故障，请立即检修' },
    stageHeight: '220px',
    code: `<dv-warning-popup
  level="warning"
  title="一级设备预警"
  message="N3225型号设备发生故障，请立即检修"
/>`,
    props: warningPopupProps,
  },
  {
    id: 'profile-popup',
    name: 'DvProfilePopup',
    title: '人员介绍弹窗',
    category: 'other',
    description: '人员信息弹窗：头像、姓名、职务、介绍与标签。',
    component: DvProfilePopup,
    demoProps: { name: '张嘉译', role: '电气工程师', tags: ['在岗', '工程师'] },
    stageHeight: '280px',
    code: `<dv-profile-popup
  name="张嘉译"
  role="电气工程师"
  :tags="['在岗', '工程师']"
  description="天氧圈用来表示某一个区域..."
/>`,
    props: profilePopupProps,
  },
  {
    id: 'face-popup',
    name: 'DvFacePopup',
    title: '人脸识别弹窗',
    category: 'other',
    description: '人脸识别中弹窗：扫描线、人物剪影与状态提示。',
    component: DvFacePopup,
    demoProps: { title: '人脸识别中...', status: '请正对屏幕', tip: '识别成功后自动开门' },
    stageHeight: '320px',
    code: `<dv-face-popup title="人脸识别中..." status="请正对屏幕" />`,
    props: facePopupProps,
  },
  {
    id: 'energy-popup',
    name: 'DvEnergyPopup',
    title: '能耗数据弹窗',
    category: 'other',
    description: '节电 / 能耗数据小弹窗：指标名、数值、单位与趋势。',
    component: DvEnergyPopup,
    demoProps: { label: '用户节电数据', value: '19.88', unit: '万元' },
    stageHeight: '220px',
    code: `<dv-energy-popup label="用户节电数据" value="19.88" unit="万元" />`,
    props: energyPopupProps,
  },
  {
    id: 'holo-card',
    name: 'DvHoloCard',
    title: '全息玻璃卡',
    category: 'other',
    description: 'AI 生成的全息卡片：旋转渐变边框、扫描线、网格与四角高亮，内容走默认插槽。',
    component: DvHoloCard,
    demoProps: { title: '实时运行指标', color: '#00e4ff', color2: '#7b61ff' },
    stageHeight: '320px',
    code: `<dv-holo-card title="实时运行指标">
  <div class="content">内容</div>
</dv-holo-card>`,
    props: holoCardProps,
  },
  {
    id: 'pulse-radar',
    name: 'DvPulseRadar',
    title: '雷达扫描',
    category: 'other',
    description: 'AI 生成的雷达扫描：旋转扫描线、同心刻度、目标点呼吸光圈与标签。',
    component: DvPulseRadar,
    demoProps: {
      blips: [
        { angle: 35, distance: 62, label: 'A' },
        { angle: 128, distance: 44, label: 'B' },
        { angle: 238, distance: 72, label: 'C' },
        { angle: 312, distance: 30, label: 'D' },
      ],
    },
    stageHeight: '380px',
    code: `<dv-pulse-radar :blips="blips" :speed="4" />`,
    props: pulseRadarProps,
  },
  {
    id: 'aurora-background',
    name: 'DvAuroraBackground',
    title: '极光背景',
    category: 'other',
    description: 'AI 生成的极光背景：三团流动光斑、网格与暗角，内容通过默认插槽叠加。',
    component: DvAuroraBackground,
    demoProps: { speed: 1, grid: true },
    stageHeight: '360px',
    code: `<dv-aurora-background :speed="1" :grid="true">
  <div class="screen-content">内容</div>
</dv-aurora-background>`,
    props: auroraProps,
  },
]

export const componentDocs: ComponentDoc[] = [...borderDocs, ...decorationDocs, ...dataDocs]

export const docsByCategory = {
  border: borderDocs,
  decoration: decorationDocs,
  data: dataDocs.filter((doc) => doc.category === 'data'),
  chart: dataDocs.filter((doc) => doc.category === 'chart'),
  other: dataDocs.filter((doc) => doc.category === 'other'),
}
