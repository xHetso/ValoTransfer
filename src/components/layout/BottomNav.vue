<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAV_ITEMS } from '@/constants/navigation'
</script>

<template>
  <nav class="bottom-nav">
    <RouterLink
      v-for="item in NAV_ITEMS"
      :key="item.routeName"
      :to="{ name: item.routeName }"
      class="bottom-nav__item"
      active-class="bottom-nav__item--active"
    >
      <component :is="item.icon" class="bottom-nav__icon" />
      <span class="bottom-nav__label">{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.bottom-nav {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 10px 8px calc(10px + env(safe-area-inset-bottom));
  background: var(--color-bg-elevated);
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}

.bottom-nav__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.bottom-nav__icon {
  width: 22px;
  height: 22px;
}

.bottom-nav__label {
  font-size: 11px;
  font-weight: 500;
}

.bottom-nav__item--active {
  color: var(--color-primary);
}
</style>
