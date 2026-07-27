<script setup lang="ts">
import EmptyState from '@/components/common/EmptyState.vue'
import IconShop from '@/components/icons/IconShop.vue'
</script>

<template>
  <div class="shop-view">
    <EmptyState title="Магазин скоро откроется" description="Здесь появятся косметика и подписки.">
      <template #icon><IconShop /></template>
    </EmptyState>
  </div>
</template>
