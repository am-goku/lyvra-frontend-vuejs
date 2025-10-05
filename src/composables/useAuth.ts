import { ref } from 'vue'

// Minimal user shape - expand as needed
export type User = {
  id?: string | number
  role?: string
  [key: string]: any
}

const user = ref<User | null>(null)

export function useAuth() {
  const isAuthenticated = () => !!user.value
  const login = (u: User) => (user.value = u)
  const logout = () => (user.value = null)

  return { user, isAuthenticated, login, logout }
}
