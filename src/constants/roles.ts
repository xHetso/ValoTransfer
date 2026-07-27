import type { Component } from 'vue'
import type { PlayerRole } from '@/types/player'
import IconDuelist from '@/components/icons/IconDuelist.vue'
import IconController from '@/components/icons/IconController.vue'
import IconInitiator from '@/components/icons/IconInitiator.vue'
import IconSentinel from '@/components/icons/IconSentinel.vue'
import IconSpecialist from '@/components/icons/IconSpecialist.vue'

interface RoleMeta {
  label: string
  icon: Component
}

export const ROLE_META: Record<PlayerRole, RoleMeta> = {
  duelist: { label: 'Дуэлянт', icon: IconDuelist },
  controller: { label: 'Контроллер', icon: IconController },
  initiator: { label: 'Инициатор', icon: IconInitiator },
  sentinel: { label: 'Страж', icon: IconSentinel },
  specialist: { label: 'Специалист', icon: IconSpecialist },
}
