import type { ServiceId } from '@/domain/money/types'
import type { NavigationItem } from '@/types/navigation'

export const navigation: NavigationItem[] = [
  {
    label: 'Overview',
    path: '/dashboard',
    description: 'Your connected world at a glance',
  },
  {
    label: 'Money',
    path: '/money',
    description: 'Subaccounts, transfers, savings and cards',
    services: ['personal'],
  },
  {
    label: 'Payments',
    path: '/payments',
    description: 'Send, request, bills and scheduled payments',
    services: ['personal'],
  },
  {
    label: 'International',
    path: '/international',
    description: 'Card checkout, remittance and M-Pesa payouts',
    services: ['personal', 'creator', 'professional'],
  },
  {
    label: 'Wishlist',
    path: '/wishlist',
    description: 'Gifts, goals and shared lists',
    services: ['personal', 'creator'],
  },
  {
    label: 'Privacy & controls',
    path: '/controls',
    description: 'Shield, identity, rules, provenance and circles',
  },
  {
    label: 'Connections',
    path: '/connections',
    description: 'People and conversations',
    services: ['personal', 'creator'],
  },
  {
    label: 'Work & Shop',
    path: '/work',
    description: 'Creator Studio, business tools and storefront',
    services: ['creator', 'business', 'commerce'],
  },
  {
    label: 'Insights',
    path: '/insights',
    description: 'Cash flow, budgets and financial reports',
    services: ['personal', 'creator', 'business'],
  },
  {
    label: 'Discover',
    path: '/discover',
    description: 'Find people, products and opportunities',
  },
  {
    label: 'Account',
    path: '/account',
    description: 'Identity, services, security and preferences',
  },
]

export function isNavigationItemEnabled(
  item: NavigationItem,
  enabledServices: ServiceId[],
): boolean {
  if (!item.services || item.services.length === 0) return true
  return item.services.some((service) => enabledServices.includes(service))
}

export function visibleNavigation(enabledServices: ServiceId[]): NavigationItem[] {
  return navigation.filter((item) =>
    isNavigationItemEnabled(item, enabledServices),
  )
}
