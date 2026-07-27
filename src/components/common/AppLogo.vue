<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="app-logo">
    <svg class="app-logo__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 26 16 4l4 7-8 15H4Z" fill="var(--color-primary)" />
      <path d="M16 26 22 15l4 7-2.4 4H16Z" fill="var(--color-primary)" opacity="0.55" />
    </svg>
    <span v-if="!compact" class="app-logo__text">TEAM FINDER</span>
  </div>
</template>

<style scoped>
.app-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.app-logo__mark {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}

.app-logo__text {
  font-size: 17px;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--color-text);
  white-space: nowrap;
}
</style>
