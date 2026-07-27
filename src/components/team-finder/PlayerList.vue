<script setup lang="ts">
import type { PlayerListing } from '@/types/player'
import PlayerCard from './PlayerCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import IconGear from '@/components/icons/IconGear.vue'

defineProps<{ players: PlayerListing[] }>()
</script>

<template>
  <div v-if="players.length" class="player-list">
    <PlayerCard v-for="player in players" :key="player.id" :player="player" />
  </div>
  <EmptyState
    v-else
    title="Пока нет объявлений"
    description="У вас ещё нет собственных объявлений. Создайте одно, чтобы найти напарников."
  >
    <template #icon>
      <IconGear />
    </template>
  </EmptyState>
</template>

<style scoped>
.player-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 24px;
}
</style>
