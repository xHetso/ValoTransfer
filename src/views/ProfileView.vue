<script setup lang="ts">
import EmptyState from '@/components/common/EmptyState.vue'
import IconProfile from '@/components/icons/IconProfile.vue'
</script>

<template>
  <div class="profile-view">
    <EmptyState title="Профиль не заполнен" description="Авторизуйтесь, чтобы управлять своим профилем.">
      <template #icon><IconProfile /></template>
    </EmptyState>
  </div>
</template>
