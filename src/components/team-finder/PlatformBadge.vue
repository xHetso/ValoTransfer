<script setup lang="ts">
import { computed } from 'vue'
import type { Platform } from '@/types/player'
import IconMonitor from '@/components/icons/IconMonitor.vue'
import IconGamepad from '@/components/icons/IconGamepad.vue'

const props = defineProps<{ platform: Platform }>()

const label = computed(() => (props.platform === 'pc' ? 'Компьютер' : 'Консоль'))
const icon = computed(() => (props.platform === 'pc' ? IconMonitor : IconGamepad))
</script>

<template>
  <span class="platform-badge">
    <component :is="icon" class="platform-badge__icon" />
    {{ label }}
  </span>
</template>

<style scoped>
.platform-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--color-text-muted);
}

.platform-badge__icon {
  width: 13px;
  height: 13px;
}
</style>
