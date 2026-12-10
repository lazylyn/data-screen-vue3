<script setup lang="ts">
const rows = [
  { label: '总体操作水平', value: '98', level: '高', levelType: 'high' as const },
  { label: '设备运行水平', value: '86', level: '中', levelType: 'medium' as const },
  { label: '安全合规水平', value: '92', level: '高', levelType: 'high' as const },
  { label: '风险处置水平', value: '64', level: '低', levelType: 'low' as const },
]
</script>

<template>
  <div class="indicators-page">
    <section class="page-hero">
      <span class="page-hero__eyebrow">ALL INDICATORS · STYLE GALLERY</span>
      <h1>全部指标</h1>
      <p>集中查看现有指标组件与可切换样式，方便对比还缺哪类指标。</p>
    </section>

    <section class="showcase">
      <h2>指标横排 MetricRow</h2>
      <div class="row-grid">
        <DvMetricRow label="城市常住" :value="90" unit="万人" trend="+12.4%" variant="card" />
        <DvMetricRow label="暂住人口" :value="124" unit="万人" trend="+8.2%" variant="default" color="#31e6a8" />
        <DvMetricRow label="今日出动" :value="138" unit="辆" trend="+3.1%" variant="compact" color="#ffc857" />
      </div>
    </section>

    <section class="showcase">
      <h2>图标指标 MetricBadge</h2>
      <div class="badge-row">
        <DvMetricBadge :value="36542" unit="人" label="城市常住人口" shape="hex" color="#00e4ff" trend="+12.4%" />
        <DvMetricBadge :value="124" unit="万人" label="暂住人口" shape="circle" color="#31e6a8" trend="+8.2%" />
        <DvMetricBadge :value="90" unit="万人" label="户籍人口" shape="circle" color="#ffc857" />
      </div>
    </section>

    <section class="showcase">
      <h2>指标卡 StatCard</h2>
      <div class="card-grid">
        <DvStatCard title="今日客流" :value="128456" unit="人次" trend="+12.4%" color="#00e4ff" />
        <DvStatCard title="在线设备" :value="8642" unit="台" trend="+3.1%" color="#31e6a8" />
        <DvStatCard title="平均响应" :value="1.28" :decimals="2" unit="分钟" trend="-8.6%" trend-type="down" color="#ffc857" />
      </div>
    </section>

    <section class="showcase">
      <h2>状态 / 风险标签</h2>
      <div class="tag-row">
        <DvStatusTag type="normal" />
        <DvStatusTag type="offline" />
        <DvStatusTag type="warning" />
        <DvStatusTag type="alarm" />
        <DvStatusTag type="info" />
        <DvRiskTag name="流动风险" level="light" />
        <DvRiskTag name="经营风险" level="heavy" />
      </div>
    </section>

    <section class="showcase">
      <h2>指标表格 MetricTable</h2>
      <DvMetricTable title="操作指标水平" :rows="rows" :columns="2" />
    </section>

    <section class="showcase">
      <h2>仪表盘 / 环形图</h2>
      <div class="ring-row">
        <div class="ring-item">
          <DvGaugeChart :value="76" unit="%" title="完成率" color="#00e4ff" />
          <span>完成率</span>
        </div>
        <div class="ring-item">
          <DvGaugeChart :value="62" unit="%" title="达标率" color="#31e6a8" />
          <span>达标率</span>
        </div>
        <div class="ring-item ring-item--wide">
          <DvActiveRingChart
            :data="[
              { name: '在线', value: 6420 },
              { name: '离线', value: 860 },
              { name: '告警', value: 320 },
            ]"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.indicators-page { max-width: 1120px; }
.showcase { padding: 18px; margin-bottom: 16px; background: #070d1a; border: 1px solid #12213a; border-radius: 10px; }
.showcase h2 { margin: 0 0 14px; font-size: 14px; font-weight: 600; color: #eafcff; letter-spacing: 0.08em; }
.row-grid, .card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.badge-row, .tag-row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.ring-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }
.ring-item { display: flex; flex-direction: column; gap: 4px; align-items: center; width: 180px; height: 190px; }
.ring-item > :first-child { width: 100%; height: 160px; }
.ring-item span { font-size: 11px; color: rgba(216, 243, 255, 0.55); }
.ring-item--wide { width: 320px; }
@media (max-width: 900px) { .row-grid, .card-grid { grid-template-columns: 1fr; } }
</style>
