import { useEffect, useState } from 'react'
import { Badge, Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

type LeadItem = {
  id: string
  companyName: string
  trendMatched?: string
  scores?: Array<{ scoreTotal: number }>
}

export function LeadQueuePage() {
  const [projectId, setProjectId] = useState('proj_seed_gym')
  const [leads, setLeads] = useState<LeadItem[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      try {
        const response = await apiFetch<LeadItem[]>(`/projects/${projectId}/leads`)
        setLeads(response)
      } catch (err) {
        setError((err as Error).message)
      }
    }
    void run()
  }, [projectId])

  return (
    <div>
      <SectionTitle
        title="Lead Review Queue"
        description="Human qualification workspace with decision controls and review notes."
      />
      <Card className="space-y-3">
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          value={projectId}
          onChange={(event) => setProjectId(event.target.value)}
          placeholder="Project ID"
        />
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3"
          >
            <div>
              <p className="font-medium">{lead.companyName}</p>
              <p className="text-sm text-slate-600">
                Score: {lead.scores?.[0]?.scoreTotal ?? 'N/A'} • Trend:{' '}
                {lead.trendMatched ?? 'N/A'}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white">
                Relevant
              </button>
              <button className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-medium text-white">
                Maybe
              </button>
              <button className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white">
                Reject
              </button>
              <Badge label="unreviewed" />
            </div>
          </div>
        ))}
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      </Card>
    </div>
  )
}
