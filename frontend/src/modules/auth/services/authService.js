import { ALLOW_PUBLIC_REGISTRATION } from '../../../shared/config/features'
import { readStorage, writeStorage } from '../../../shared/utils/storage'

// DEMO ONLY. Accounts live in the browser as plain text and are NOT secure.
// When FastAPI is ready, replace the inside of these functions with API calls.
// The pages can stay as they are because the functions are already async.

export const DEMO_PASSWORD = 'Relivio123!'

export const demoAccounts = [
  { id: 'U-1', role: 'admin', label: 'Admin', name: 'Sangam Shrestha', email: 'admin@relivio.com' },
  { id: 'U-2', role: 'operations', label: 'Operations Coordinator', name: 'Prakash Thapa', email: 'operations@relivio.com' },
  { id: 'U-3', role: 'warehouse', label: 'Warehouse Officer', name: 'Sujan Rai', email: 'warehouse@relivio.com' },
  { id: 'U-4', role: 'field', label: 'Field Officer', name: 'Nima Tamang', email: 'field@relivio.com' },
  { id: 'U-5', role: 'user', label: 'General User', name: 'Maya Gurung', email: 'user@relivio.com' },
].filter((account) => ALLOW_PUBLIC_REGISTRATION || account.role !== 'user')

const clean = (email) => email.trim().toLowerCase()
const publicUser = ({ id, role, name, email }) => ({ id, role, name, email })

function getUsers() {
  const users = readStorage(localStorage, 'users', null)
  const list = users ?? demoAccounts.map((account) => ({ ...account, password: DEMO_PASSWORD }))
  return ALLOW_PUBLIC_REGISTRATION ? list : list.filter((user) => user.role !== 'user')
}

export const countUsers = () => getUsers().length

export function getCurrentUser() {
  const id =
    readStorage(sessionStorage, 'session', null) ?? readStorage(localStorage, 'session', null)
  const user = getUsers().find((item) => item.id === id)
  return user ? publicUser(user) : null
}

export async function login({ email, password, remember }) {
  const user = getUsers().find((item) => item.email === clean(email) && item.password === password)
  if (!user) throw new Error('Email or password is incorrect.')
  // "Remember me" survives closing the browser. Otherwise it lasts for this tab only.
  writeStorage(sessionStorage, 'session', user.id)
  writeStorage(localStorage, 'session', remember ? user.id : null)
  return publicUser(user)
}

export function logout() {
  writeStorage(sessionStorage, 'session', null)
  writeStorage(localStorage, 'session', null)
}

export async function register({ name, email, password }) {
  const users = getUsers()
  if (!name.trim()) throw new Error('Enter your full name.')
  if (users.some((user) => user.email === clean(email))) {
    throw new Error('This email address is already registered.')
  }
  const user = { id: `U-${Date.now()}`, role: 'user', name: name.trim(), email: clean(email), password }
  writeStorage(localStorage, 'users', [...users, user])
}

export async function requestPasswordReset(email) {
  if (!getUsers().some((user) => user.email === clean(email))) {
    throw new Error('No demo account matches this email.')
  }
  writeStorage(sessionStorage, 'resetEmail', clean(email))
}

export async function resetPassword(password) {
  const email = readStorage(sessionStorage, 'resetEmail', null)
  if (!email) throw new Error('Start from the Forgot password page first.')
  const users = getUsers().map((user) => (user.email === email ? { ...user, password } : user))
  writeStorage(localStorage, 'users', users)
  writeStorage(sessionStorage, 'resetEmail', null)
}
