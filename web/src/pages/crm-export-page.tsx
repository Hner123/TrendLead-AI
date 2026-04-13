import { useState } from 'react'
import type { FormEvent } from 'react'
import { Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

export function CrmExportPage() {
  const [integration, setIntegration] = useState('hubspot')
  const [leadIdsInput, setLeadIdsInput] = useState('lead_seed_1')
  const [message, setMessage] = useState('')

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    try {
      const leadIds = leadIdsInput
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
      const result = await apiFetch<{ count: number; integration: string }>(
        '/crm/exports',
        {
          method: 'POST',
          body: JSON.stringify({ integration, leadIds }),
        },
      )
      setMessage(
        `Queued ${result.count} records for ${result.integration} export pipeline.`,
      )
    } catch (error) {
      setMessage((error as Error).message)
    }
  }

  return (
    <div>
      <SectionTitle
        title="CRM Export"
        description="Queue lead exports with mapping preview and export status tracking."
      />
      <Card>
        <form className="space-y-3" onSubmit={submit}>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            value={integration}
            onChange={(event) => setIntegration(event.target.value)}
          >
            <option value="hubspot">HubSpot</option>
            <option value="salesforce">Salesforce</option>
            <option value="pipedrive">Pipedrive</option>
        </select>
        <textarea
          className="h-28 w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Lead IDs (comma-separated)"
          value={leadIdsInput}
          onChange={(event) => setLeadIdsInput(event.target.value)}
        />
        <button className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-medium text-white">
          Queue Export
        </button>
        </form>
        {message ? <p className="mt-3 text-sm">{message}</p> : null}
      </Card>
    </div>
  )
}

