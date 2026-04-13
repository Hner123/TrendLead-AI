import { Badge, Card, SectionTitle } from '../components/ui'

export function PageDiscoveryPage() {
  return (
    <div>
      <SectionTitle
        title="Public Page Discovery"
        description="Approved API-based page results with confidence and contactability hints."
      />
      <Card className="space-y-3">
        <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
          <div>
            <p className="font-medium">BrightSmile Dental</p>
            <p className="text-sm text-slate-600">Category: Dentist • Manila, PH</p>
          </div>
          <Badge label="confidence 0.84" tone="good" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
          <div>
            <p className="font-medium">Cebu Fit Club</p>
            <p className="text-sm text-slate-600">Category: Gym • Cebu, PH</p>
          </div>
          <Badge label="confidence 0.72" tone="warn" />
        </div>
      </Card>
    </div>
  )
}

