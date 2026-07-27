<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description?: string
  }>(),
  { description: '' },
)
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__badge">
      <slot name="icon" />
    </div>
    <p class="empty-state__title">{{ title }}</p>
    <p v-if="description" class="empty-state__description">{{ description }}</p>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 64px 32px;
  color: var(--color-text-secondary);
}

.empty-state__badge {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-primary);
}

.empty-state__badge :deep(svg) {
  width: 26px;
  height: 26px;
}

.empty-state__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
}

.empty-state__description {
  font-size: 13px;
  max-width: 260px;
}
</style>
