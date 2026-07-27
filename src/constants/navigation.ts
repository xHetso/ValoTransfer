import type { Component } from 'vue'
import IconHome from '@/components/icons/IconHome.vue'
import IconEvents from '@/components/icons/IconEvents.vue'
import IconShop from '@/components/icons/IconShop.vue'
import IconProfile from '@/components/icons/IconProfile.vue'

export interface NavItem {
  label: string
  routeName: string
  icon: Component
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Главная', routeName: 'home', icon: IconHome },
  { label: 'События', routeName: 'events', icon: IconEvents },
  { label: 'Магазин', routeName: 'shop', icon: IconShop },
  { label: 'Профиль', routeName: 'profile', icon: IconProfile },
]
