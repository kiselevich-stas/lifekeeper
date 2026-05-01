<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import type { ECharts, EChartsOption } from 'echarts'

const props = withDefaults(
  defineProps<{
    option: EChartsOption
    height?: number
  }>(),
  {
    height: 300,
  },
)

const rootRef = ref<HTMLDivElement | null>(null)

let chart: ECharts | null = null
let resizeObserver: ResizeObserver | null = null

function renderChart() {
  if (!rootRef.value) {
    return
  }

  if (!chart) {
    chart = echarts.init(rootRef.value, undefined, {
      renderer: 'canvas',
    })
  }

  chart.setOption(props.option, true)
  chart.resize()
}

onMounted(() => {
  renderChart()

  resizeObserver = new ResizeObserver(() => {
    chart?.resize()
  })

  if (rootRef.value) {
    resizeObserver.observe(rootRef.value)
  }

  window.addEventListener('resize', renderChart)
})

watch(
  () => props.option,
  () => {
    renderChart()
  },
  { deep: true },
)

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('resize', renderChart)
  chart?.dispose()
  chart = null
})
</script>

<template>
  <div
    ref="rootRef"
    class="app-chart"
    :style="{ height: `${height}px` }"
  />
</template>

<style scoped>
.app-chart {
  width: 100%;
  min-width: 0;
}
</style>
