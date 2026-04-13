import { Card, SectionTitle } from '../components/ui'

export function SettingsPage() {
  return (
    <div>
      <SectionTitle
        title="Settings & Integrations"
        description="Configure Meta credentials, CRM connections, storage, and API keys."
      />
      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <h3 className="font-medium">Meta Integrations</h3>
          <p className="mt-1 text-sm text-slate-600">Scopes and approved API permissions.</p>
        </Card>
        <Card>
          <h3 className="font-medium">CRM Integrations</h3>
          <p className="mt-1 text-sm text-slate-600">HubSpot and Salesforce API tokens.</p>
        </Card>
      </div>
    </div>
  )
}

