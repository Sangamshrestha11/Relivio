import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import ThemeProvider from './app/ThemeProvider'
import AuthProvider from './modules/auth/AuthProvider'
import DataProvider from './shared/data/DataProvider'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <RouterProvider router={router} />
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}