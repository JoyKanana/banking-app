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

export type InternationalRail = 'card' | 'remittance' | 'mpesa'

export type InternationalRailOption = {
  key: InternationalRail
  label: string
  provider: string
  status: 'review_required' | 'sandbox'
  countries: string[]
  expected_arrival: string
}

export type InternationalQuote = {
  sender_amount: number
  sender_currency: 'KES' | 'USD' | 'EUR' | 'GBP'
  recipient_amount: number
  recipient_currency: 'KES'
  fee_amount: number
  fee_currency: 'KES' | 'USD' | 'EUR' | 'GBP'
  total_charged: number
  fx_rate: number
  expected_arrival: string
  provider_status: string
  quoted_at: string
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
  getInternationalOptions: () =>
    request<InternationalRailOption[]>('/api/v1/international-payments/options'),
  getInternationalQuote: (payload: {
    amount: number
    currency: InternationalQuote['sender_currency']
    rail: InternationalRail
  }) =>
    request<InternationalQuote>('/api/v1/international-payments/quote', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAccounts: () => request('/api/v1/accounts'),
  getWishlists: () => request('/api/v1/wishlists'),
}
