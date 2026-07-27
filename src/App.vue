<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
</script>

<template>
  <div class="app-shell">
    <div class="app-frame">
      <AppHeader />
      <main class="app-frame__content">
        <RouterView />
      </main>
      <BottomNav />
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  justify-content: center;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
}

.app-frame {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: var(--shell-max-width);
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
  position: relative;
}

.app-frame__content {
  flex: 1;
  overflow-y: auto;
}

@media (min-width: 560px) {
  .app-shell {
    padding: 32px 16px;
    align-items: center;
  }

  .app-frame {
    min-height: min(880px, calc(100vh - 64px));
    max-height: min(880px, calc(100vh - 64px));
    border-radius: 32px;
    border: 1px solid var(--color-border);
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
    overflow: hidden;
  }
}
</style>
