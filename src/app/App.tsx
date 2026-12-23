import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/app/providers'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { router } from '@/app/router'

export function App() {
  return (
    <AppProviders>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AppProviders>
  )
}
