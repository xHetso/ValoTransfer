<script setup lang="ts">
import { storeToRefs } from 'pinia'
import ListingToolbar from '@/components/team-finder/ListingToolbar.vue'
import CategoryTabs from '@/components/team-finder/CategoryTabs.vue'
import PlayerList from '@/components/team-finder/PlayerList.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import IconEvents from '@/components/icons/IconEvents.vue'
import { usePlayersStore } from '@/stores/players'

const store = usePlayersStore()
const { visiblePlayers, activeCategory, showOnlyMine, isRefreshing, totalCount } = storeToRefs(store)
</script>

<template>
  <div class="home-view">
    <ListingToolbar
      :show-only-mine="showOnlyMine"
      :is-refreshing="isRefreshing"
      @toggle-mine="store.toggleOnlyMine"
      @refresh="store.refresh"
    />

    <CategoryTabs
      :active-category="activeCategory"
      :players-count="totalCount"
      @change="store.setCategory"
    />

    <PlayerList v-if="activeCategory === 'players'" :players="visiblePlayers" />
    <EmptyState
      v-else-if="activeCategory === 'groups'"
      title="Группы скоро появятся"
      description="Раздел с поиском групп сейчас в разработке."
    >
      <template #icon><IconEvents /></template>
    </EmptyState>
    <EmptyState
      v-else
      title="Команды скоро появятся"
      description="Раздел с поиском команд сейчас в разработке."
    >
      <template #icon><IconEvents /></template>
    </EmptyState>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
}
</style>
