import { Navigate, createBrowserRouter, redirect } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { AuthPage } from '@/pages/AuthPage'
import { AccountPage } from '@/pages/AccountPage'
import { ConnectionsPage } from '@/pages/ConnectionsPage'
import { CreatorStudioPage } from '@/pages/CreatorStudioPage'
import { DiscoverPage } from '@/pages/DiscoverPage'
import { InsightsPage } from '@/pages/InsightsPage'
import { InternationalPaymentsPage } from '@/pages/InternationalPaymentsPage'
import { LandingPage } from '@/pages/LandingPage'
import { MoneyPage } from '@/pages/MoneyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OverviewPage } from '@/pages/OverviewPage'
import { PaymentsPage } from '@/pages/PaymentsPage'
import { RelayControlsPage } from '@/pages/RelayControlsPage'
import { WishlistPage } from '@/pages/WishlistPage'

const appRoutes = {
  element: <AppLayout />,
  children: [
    { path: 'dashboard', element: <OverviewPage /> },
    { path: 'money', element: <MoneyPage /> },
    { path: 'payments', element: <PaymentsPage /> },
    { path: 'international', element: <InternationalPaymentsPage /> },
    { path: 'controls', element: <RelayControlsPage /> },
    { path: 'wishlist', element: <WishlistPage /> },
    { path: 'connections', element: <ConnectionsPage /> },
    { path: 'work', element: <CreatorStudioPage /> },
    { path: 'insights', element: <InsightsPage /> },
    { path: 'discover', element: <DiscoverPage /> },
    { path: 'account', element: <AccountPage /> },
    { path: 'wallet', element: <Navigate to="/money" replace /> },
    {
      path: 'creator-studio',
      loader: ({ request }: { request: Request }) => {
        const url = new URL(request.url)
        return redirect(`/work${url.search}`)
      },
    },
    { path: 'messages', element: <Navigate to="/connections?tab=conversations" replace /> },
    { path: 'business', element: <Navigate to="/work?section=storefront" replace /> },
    { path: '*', element: <NotFoundPage /> },
  ],
}

const routes = [
  { index: true, element: <LandingPage /> },
  { path: 'login', element: <AuthPage mode="login" /> },
  { path: 'signup', element: <AuthPage mode="signup" /> },
  appRoutes,
]

export const router = createBrowserRouter(routes, {
  basename: '/banking-app',
})
