const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api/v1'

export function getDevUserId(): string | null {
  return localStorage.getItem('trendlead_dev_user_id')
}

export function setDevUserId(userId: string): void {
  if (!userId) {
    localStorage.removeItem('trendlead_dev_user_id')
    return
  }
  localStorage.setItem('trendlead_dev_user_id', userId)
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const devUserId = getDevUserId()
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(devUserId ? { 'x-dev-user-id': devUserId } : {}),
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const body = await response.text()
    throw new Error(`API ${response.status}: ${body}`)
  }

  return (await response.json()) as T
}
