<script setup lang="ts">
import { computed } from 'vue'
import type { RankTier } from '@/types/player'
import { RANK_META } from '@/constants/ranks'

const props = withDefaults(defineProps<{ rank: RankTier; size?: number }>(), { size: 34 })

const meta = computed(() => RANK_META[props.rank])
</script>

<template>
  <span
    class="rank-badge"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :title="meta.label"
    :aria-label="meta.label"
  >
    <span
      class="rank-badge__gem"
      :style="{ background: `linear-gradient(150deg, ${meta.colorFrom}, ${meta.colorTo})` }"
    />
  </span>
</template>

<style scoped>
.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rank-badge__gem {
  width: 100%;
  height: 100%;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
}
</style>
