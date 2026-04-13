import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Badge, Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

type LeadDetail = {
  id: string
  companyName: string
  website?: string
  trendMatched?: string
  scores?: Array<{ scoreTotal: number }>
}

export function LeadDetailPage() {
  const { leadId } = useParams()
  const [lead, setLead] = useState<LeadDetail | null>(null)

  useEffect(() => {
    if (!leadId) {
      return
    }
    const run = async () => {
      const result = await apiFetch<LeadDetail>(`/leads/${leadId}`)
      setLead(result)
    }
    void run()
  }, [leadId])

  return (
    <div>
      <SectionTitle
        title={`Lead Detail: ${leadId ?? 'sample'}`}
        description="Review provenance, score breakdown, enrichment state, and outreach drafts."
      />
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Company</p>
          <p className="text-lg font-semibold">{lead?.companyName ?? 'Loading...'}</p>
          <p className="mt-2 text-sm text-slate-600">
            Website: {lead?.website ?? 'N/A'}
          </p>
          <div className="mt-3 flex gap-2">
            <Badge label="qualified" tone="good" />
            <Badge label={`score ${lead?.scores?.[0]?.scoreTotal ?? 'N/A'}`} />
          </div>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Outreach Notes</p>
          <p className="mt-1 text-sm">
            Pain point hypothesis: slow follow-up on inquiry volume from current campaign.
          </p>
        </Card>
      </div>
    </div>
  )
}
