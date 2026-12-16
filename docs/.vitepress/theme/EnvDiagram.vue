<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ src: string }>()

const frame = ref<HTMLIFrameElement | null>(null)
const height = ref<number>(200)
let observer: ResizeObserver | null = null

function contentDocument(): Document | null {
  try {
    return frame.value?.contentDocument ?? null
  } catch {
    return null
  }
}

function measure(): void {
  const doc = contentDocument()
  if (doc) {
    height.value = Math.max(doc.body?.scrollHeight ?? 0, 50) + 16
  }
}

function onLoad(): void {
  measure()
  const body = contentDocument()?.body
  if (body && typeof ResizeObserver !== 'undefined') {
    observer?.disconnect()
    observer = new ResizeObserver(() => measure())
    observer.observe(body)
  }
}

onMounted(() => {
  const doc = contentDocument()
  if (doc?.readyState === 'complete' && doc.URL !== 'about:blank') {
    onLoad()
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <iframe
    ref="frame"
    class="env-diagram"
    :src="withBase(props.src)"
    loading="lazy"
    title="Diagrama de ambiente"
    :style="{ height: `${height}px` }"
    @load="onLoad"
  />
</template>
