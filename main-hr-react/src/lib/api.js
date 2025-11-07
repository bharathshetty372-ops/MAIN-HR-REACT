import axios from 'axios'

// Change this to your backend base URL (Express, Spring, etc.)
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
})

export async function loginApi({ email, password }) {
  const { data } = await api.post('/api/auth/login', { email, password })
  return data
}
