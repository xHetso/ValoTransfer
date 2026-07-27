<script setup lang="ts">
import { computed } from 'vue'
import type { PlayerListing } from '@/types/player'
import { genderLabel, pluralizeYears } from '@/utils/format'
import PlayerAvatar from './PlayerAvatar.vue'
import RoleBadge from './RoleBadge.vue'
import RankBadge from './RankBadge.vue'
import PlatformBadge from './PlatformBadge.vue'

const props = defineProps<{ player: PlayerListing }>()

const ageLabel = computed(() => `${props.player.age} ${pluralizeYears(props.player.age)}`)
</script>

<template>
  <article class="player-card" :class="{ 'player-card--featured': player.isTopRated }">
    <header class="player-card__header">
      <div class="player-card__roles">
        <RoleBadge v-for="role in player.roles" :key="role" :role="role" />
      </div>
      <PlatformBadge :platform="player.platform" />
    </header>

    <div class="player-card__body">
      <PlayerAvatar :username="player.username" />

      <div class="player-card__info">
        <p class="player-card__name">
          {{ player.username }}
          <span class="player-card__tag">#{{ player.tag }}</span>
        </p>
        <p class="player-card__meta">{{ genderLabel(player.gender) }} • {{ ageLabel }}</p>
      </div>

      <RankBadge :rank="player.rank" />
    </div>
  </article>
</template>

<style scoped>
.player-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-surface-alt) 100%);
  border: 1px solid var(--color-border);
  position: relative;
  overflow: hidden;
}

.player-card--featured {
  border-color: var(--color-primary-border);
  box-shadow: 0 0 0 1px var(--color-primary-border) inset;
}

.player-card--featured::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120px 80px at 100% 0%, var(--color-primary-soft), transparent 70%);
  pointer-events: none;
}

.player-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.player-card__roles {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  min-width: 0;
}

.player-card__body {
  display: flex;
  align-items: center;
  gap: 12px;
}

.player-card__info {
  flex: 1;
  min-width: 0;
}

.player-card__name {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.player-card__tag {
  font-weight: 600;
  color: var(--color-accent-blue);
  margin-left: 2px;
}

.player-card__meta {
  margin-top: 3px;
  font-size: 12.5px;
  color: var(--color-text-secondary);
}
</style>
