import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import ThemeProvider from './app/ThemeProvider'
import AuthProvider from './modules/auth/AuthProvider'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  )
}
