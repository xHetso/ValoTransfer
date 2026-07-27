<script setup lang="ts">
import AppLogo from '@/components/common/AppLogo.vue'
import IconButton from '@/components/common/IconButton.vue'
import IconHeadset from '@/components/icons/IconHeadset.vue'
import IconMenu from '@/components/icons/IconMenu.vue'
</script>

<template>
  <header class="app-header">
    <AppLogo />
    <div class="app-header__actions">
      <IconButton :icon="IconHeadset" ariaLabel="Поддержка" />
      <IconButton :icon="IconMenu" ariaLabel="Меню" />
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
