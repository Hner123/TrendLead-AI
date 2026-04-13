import { Badge, Card, SectionTitle } from '../components/ui'

const findings = [
  {
    page: 'PeakForm Fitness Cebu',
    cta: 'Book now',
    status: 'active',
    theme: 'new member discount',
  },
  {
    page: 'SmilePro Dental Manila',
    cta: 'Send message',
    status: 'active',
    theme: 'free consultation',
  },
]

export function AdResearchPage() {
  return (
    <div>
      <SectionTitle
        title="Ad Research Results"
        description="Meta Ad Library findings with structured fields and source trail."
      />
      <div className="space-y-3">
        {findings.map((item) => (
          <Card key={item.page} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{item.page}</p>
              <p className="text-sm text-slate-600">CTA: {item.cta}</p>
            </div>
            <div className="flex gap-2">
              <Badge label={item.status} tone="good" />
              <Badge label={item.theme} tone="neutral" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

