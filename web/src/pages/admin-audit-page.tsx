import { useEffect, useState } from 'react'
import { Badge, Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

type AuditItem = {
  id: string
  action: string
  entityId: string
  actorUserId?: string
  createdAt: string
}

export function AdminAuditPage() {
  const [organizationId, setOrganizationId] = useState('org_seed_trendlead')
  const [items, setItems] = useState<AuditItem[]>([])

  useEffect(() => {
    const run = async () => {
      const result = await apiFetch<AuditItem[]>(
        `/organizations/${organizationId}/audit-logs`,
      )
      setItems(result)
    }
    void run()
  }, [organizationId])

  return (
    <div>
      <SectionTitle
        title="Admin Audit"
        description="Trace every mutation with actor, entity, and timestamp."
      />
      <Card className="space-y-2">
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          value={organizationId}
          onChange={(event) => setOrganizationId(event.target.value)}
          placeholder="Organization ID"
        />
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
          >
            <p className="text-sm">
              {item.action} • {item.entityId} • {item.actorUserId ?? 'system'}
            </p>
            <Badge label={new Date(item.createdAt).toLocaleString()} />
          </div>
        ))}
      </Card>
    </div>
  )
}
