<script setup lang="ts">
import IconButton from '@/components/common/IconButton.vue'
import IconGear from '@/components/icons/IconGear.vue'
import IconFilter from '@/components/icons/IconFilter.vue'
import IconRefresh from '@/components/icons/IconRefresh.vue'

defineProps<{ showOnlyMine: boolean; isRefreshing: boolean }>()

const emit = defineEmits<{ 'toggle-mine': []; filter: []; refresh: [] }>()
</script>

<template>
  <div class="listing-toolbar">
    <button
      type="button"
      class="listing-toolbar__mine"
      :class="{ 'listing-toolbar__mine--active': showOnlyMine }"
      @click="emit('toggle-mine')"
    >
      <IconGear class="listing-toolbar__mine-icon" />
      Мои объявления
    </button>

    <IconButton :icon="IconFilter" ariaLabel="Фильтры" @click="emit('filter')" />
    <IconButton
      :icon="IconRefresh"
      ariaLabel="Обновить список"
      :spinning="isRefreshing"
      @click="emit('refresh')"
    />
  </div>
</template>

<style scoped>
.listing-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 16px;
}

.listing-toolbar__mine {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: white;
  font-size: 13.5px;
  font-weight: 700;
  transition: background-color 0.15s ease;
  min-width: 0;
}

.listing-toolbar__mine:hover {
  background: var(--color-primary-hover);
}

.listing-toolbar__mine--active {
  background: var(--color-primary-hover);
  box-shadow: 0 0 0 2px var(--color-primary-border);
}

.listing-toolbar__mine-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}
</style>
