<script setup lang="ts">
import { CATEGORY_LABELS, CATEGORY_ORDER } from '@/constants/categories'
import type { ListingCategory } from '@/types/player'

defineProps<{
  activeCategory: ListingCategory
  playersCount: number
}>()

const emit = defineEmits<{ change: [category: ListingCategory] }>()
</script>

<template>
  <div class="category-tabs" role="tablist">
    <button
      v-for="category in CATEGORY_ORDER"
      :key="category"
      type="button"
      role="tab"
      class="category-tabs__tab"
      :class="{ 'category-tabs__tab--active': category === activeCategory }"
      :aria-selected="category === activeCategory"
      @click="emit('change', category)"
    >
      {{ CATEGORY_LABELS[category] }}
      <span v-if="category === 'players'" class="category-tabs__count">{{ playersCount }}</span>
    </button>
  </div>
</template>

<style scoped>
.category-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 16px 0;
}

.category-tabs__tab {
  position: relative;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.category-tabs__tab--active {
  background: var(--color-primary);
  color: white;
}

.category-tabs__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  margin-left: 6px;
  border-radius: var(--radius-pill);
  background: rgba(0, 0, 0, 0.25);
  font-size: 11px;
  font-weight: 700;
}

.category-tabs__tab:not(.category-tabs__tab--active) .category-tabs__count {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}
</style>
