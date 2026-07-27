<script setup lang="ts">
import EmptyState from '@/components/common/EmptyState.vue'
import IconEvents from '@/components/icons/IconEvents.vue'
</script>

<template>
  <div class="events-view">
    <EmptyState
      title="Событий пока нет"
      description="Здесь будут появляться турниры и внутриигровые события."
    >
      <template #icon><IconEvents /></template>
    </EmptyState>
  </div>
</template>
