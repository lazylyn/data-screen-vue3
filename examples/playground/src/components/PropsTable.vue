<script setup lang="ts">
import type { PropRow } from '../docs/types'

withDefaults(defineProps<{ rows: PropRow[]; title?: string }>(), {
  title: 'API',
})
</script>

<template>
  <section class="props-table">
    <h3>{{ title }}</h3>
    <div class="props-table__wrap">
      <table>
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.name">
            <td><code>{{ row.name }}</code></td>
            <td><code class="is-type">{{ row.type }}</code></td>
            <td><code class="is-default">{{ row.default }}</code></td>
            <td>{{ row.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.props-table {
  margin-top: 26px;
}

.props-table h3 {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
  color: #1f2d3d;
}

.props-table__wrap {
  overflow: auto;
  background: #ffffff;
  border: 1px solid #e6edf5;
  border-radius: 10px;
}

table {
  width: 100%;
  font-size: 12px;
  border-collapse: collapse;
}

th,
td {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid #eef3f9;
}

th {
  font-size: 11px;
  font-weight: 600;
  color: #7b8ca3;
  letter-spacing: 0.06em;
  background: #f8fbfe;
}

tr:last-child td {
  border-bottom: none;
}

td {
  color: #4a5b70;
}

code {
  padding: 1px 5px;
  font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
  font-size: 11px;
  color: #0b7fbe;
  background: #eef8ff;
  border-radius: 3px;
}

code.is-type {
  color: #8a5cf6;
  background: #f4f0ff;
}

code.is-default {
  color: #a15c00;
  background: #fff7e8;
}
</style>
