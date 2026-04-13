import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { setDevUserId } from '../lib/api'

export function LoginPage() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState('owner_demo')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setDevUserId(userId.trim() || 'owner_demo')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
        <p className="text-xs uppercase tracking-wider text-slate-500">TrendLead AI</p>
        <h2 className="mt-1 text-2xl font-semibold">Welcome back</h2>
        <p className="mt-1 text-sm text-slate-600">
          Auth integration is ready for Clerk/Supabase Auth hookup.
        </p>
        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Dev User ID"
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-sky-700 px-3 py-2 font-medium text-white"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}

