import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

const kpis = [
  { label: 'Active Searches', value: '12' },
  { label: 'Review Queue', value: '46' },
  { label: 'Qualified Leads', value: '128' },
  { label: 'CRM Exports (7d)', value: '73' },
]

export function DashboardPage() {
  const [orgName, setOrgName] = useState('TrendLead Demo Org')
  const [orgs, setOrgs] = useState<Array<{ id: string; name: string }>>([])
  const [message, setMessage] = useState('')

  const loadOrgs = async () => {
    try {
      const response = await apiFetch<Array<{ id: string; name: string }>>(
        '/organizations',
      )
      setOrgs(response)
    } catch (error) {
      setMessage((error as Error).message)
    }
  }

  useEffect(() => {
    void loadOrgs()
  }, [])

  const createOrg = async (event: FormEvent) => {
    event.preventDefault()
    try {
      await apiFetch('/organizations', {
        method: 'POST',
        body: JSON.stringify({ name: orgName }),
      })
      setMessage('Organization created')
      await loadOrgs()
    } catch (error) {
      setMessage((error as Error).message)
    }
  }

  return (
    <div>
      <SectionTitle
        title="Dashboard"
        description="Track trend discovery, lead qualification, and export throughput."
      />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-4">
        <form className="flex flex-wrap items-center gap-2" onSubmit={createOrg}>
          <input
            className="min-w-56 flex-1 rounded-lg border border-slate-300 px-3 py-2"
            value={orgName}
            onChange={(event) => setOrgName(event.target.value)}
            placeholder="Organization name"
          />
          <button className="rounded-lg bg-sky-700 px-3 py-2 text-sm font-medium text-white">
            Create Organization
          </button>
        </form>
        <div className="mt-3 text-sm text-slate-700">
          {orgs.length > 0 ? (
            <ul className="space-y-1">
              {orgs.map((org) => (
                <li key={org.id}>
                  {org.name} ({org.id})
                </li>
              ))}
            </ul>
          ) : (
            <p>No organizations yet for this user.</p>
          )}
        </div>
        {message ? <p className="mt-2 text-xs text-slate-500">{message}</p> : null}
      </Card>
    </div>
  )
}

