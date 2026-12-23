const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')

export type RelayProfile = {
  stage_name: string
  display_name: string | null
  bio: string | null
  profile_kind: 'personal' | 'creator' | 'professional'
  verification_status: string
  is_visible: boolean
}

export type RelayPaymentMethod = {
  key: 'card' | 'bank_transfer' | 'mobile_money' | 'relay'
  label: string
  status: 'available' | 'review_required' | 'sandbox' | 'not_supported'
  countries: string[]
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || `Relay API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export const relayApi = {
  getProfile: () => request<RelayProfile>('/api/v1/profile'),
  getPaymentMethods: () =>
    request<RelayPaymentMethod[]>('/api/v1/payment-methods'),
  getAccounts: () => request('/api/v1/accounts'),
  getWishlists: () => request('/api/v1/wishlists'),
}
