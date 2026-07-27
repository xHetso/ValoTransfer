<script setup lang="ts">
import { computed } from 'vue'
import { avatarGradient, avatarInitials } from '@/utils/avatar'

const props = withDefaults(defineProps<{ username: string; size?: number }>(), { size: 48 })

const gradient = computed(() => avatarGradient(props.username))
const initials = computed(() => avatarInitials(props.username))
</script>

<template>
  <div
    class="player-avatar"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
    }"
  >
    {{ initials }}
  </div>
</template>

<style scoped>
.player-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 50%;
  color: rgba(0, 0, 0, 0.55);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.01em;
  border: 2px solid rgba(255, 255, 255, 0.08);
}
</style>
