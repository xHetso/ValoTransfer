import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { ListingCategory } from '@/types/player'
import { MOCK_PLAYERS } from '@/mocks/players'

const REFRESH_DELAY_MS = 500

export const usePlayersStore = defineStore('players', () => {
  const players = ref(MOCK_PLAYERS)
  const activeCategory = ref<ListingCategory>('players')
  const showOnlyMine = ref(false)
  const isRefreshing = ref(false)

  const visiblePlayers = computed(() =>
    showOnlyMine.value ? players.value.filter((player) => player.isOwn) : players.value,
  )

  const totalCount = computed(() => players.value.length)

  function setCategory(category: ListingCategory) {
    activeCategory.value = category
  }

  function toggleOnlyMine() {
    showOnlyMine.value = !showOnlyMine.value
  }

  async function refresh() {
    if (isRefreshing.value) return
    isRefreshing.value = true
    await new Promise((resolve) => setTimeout(resolve, REFRESH_DELAY_MS))
    players.value = [...players.value].sort(() => Math.random() - 0.5)
    isRefreshing.value = false
  }

  return {
    players,
    activeCategory,
    showOnlyMine,
    isRefreshing,
    visiblePlayers,
    totalCount,
    setCategory,
    toggleOnlyMine,
    refresh,
  }
})
