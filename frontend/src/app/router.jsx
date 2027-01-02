import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ALLOW_PUBLIC_REGISTRATION } from '../shared/config/features'
import ForgotPassword from '../modules/auth/pages/ForgotPassword'
import Login from '../modules/auth/pages/Login'
import Register from '../modules/auth/pages/Register'
import ResetPassword from '../modules/auth/pages/ResetPassword'
import Dashboard from '../modules/dashboard/pages/Dashboard'
import Disasters from '../modules/disasters/pages/Disasters'
import ComingSoon from './ComingSoon'
import { GuestOnly, RequireAuth, RequireRole } from './guards'
import { navigation } from './navigation'
import WorkspaceLayout from './WorkspaceLayout'

// When a module is ready, add its page here. Everything else shows ComingSoon.
const pages = {
  dashboard: <Dashboard />,
  disasters: <Disasters />,
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  {
    element: <GuestOnly />,
    children: [
      { path: 'login', element: <Login /> },
      ...(ALLOW_PUBLIC_REGISTRATION ? [{ path: 'register', element: <Register /> }] : []),
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: 'reset-password', element: <ResetPassword /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <WorkspaceLayout />,
        children: navigation.map(({ slug, roles }) => ({
          path: slug,
          element: <RequireRole roles={roles}>{pages[slug] ?? <ComingSoon />}</RequireRole>,
        })),
      },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])