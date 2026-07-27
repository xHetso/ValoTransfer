<script setup lang="ts">
import { computed } from 'vue'
import type { PlayerRole } from '@/types/player'
import { ROLE_META } from '@/constants/roles'

const props = defineProps<{ role: PlayerRole }>()

const meta = computed(() => ROLE_META[props.role])
</script>

<template>
  <span class="role-badge">
    <component :is="meta.icon" class="role-badge__icon" />
    <span class="role-badge__label">{{ meta.label }}</span>
  </span>
</template>

<style scoped>
.role-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  font-weight: 500;
}

.role-badge__icon {
  width: 14px;
  height: 14px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
</style>
