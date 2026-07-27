<script setup lang="ts">
import type { Component } from 'vue'

withDefaults(
  defineProps<{
    icon: Component
    ariaLabel: string
    variant?: 'ghost' | 'solid'
    spinning?: boolean
  }>(),
  { variant: 'ghost', spinning: false },
)
</script>

<template>
  <button type="button" class="icon-button" :class="`icon-button--${variant}`" :aria-label="ariaLabel">
    <component :is="icon" class="icon-button__icon" :class="{ 'icon-button__icon--spin': spinning }" />
  </button>
</template>

<style scoped>
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}

.icon-button--ghost {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}

.icon-button--ghost:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.icon-button--solid {
  background: var(--color-primary);
  color: white;
}

.icon-button--solid:hover {
  background: var(--color-primary-hover);
}

.icon-button__icon {
  width: 19px;
  height: 19px;
}

.icon-button__icon--spin {
  animation: icon-spin 0.6s linear infinite;
}

@keyframes icon-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
