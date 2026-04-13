import { useState } from 'react'
import type { FormEvent } from 'react'
import { Card, SectionTitle } from '../components/ui'
import { apiFetch } from '../lib/api'

export function NewSearchPage() {
  const [projectId, setProjectId] = useState('proj_seed_gym')
  const [query, setQuery] = useState('gym membership promo')
  const [country, setCountry] = useState('PH')
  const [city, setCity] = useState('Cebu')
  const [language, setLanguage] = useState('en')
  const [competitors, setCompetitors] = useState('Anytime Fitness')
  const [result, setResult] = useState<string>('')

  const runSearch = async (event: FormEvent) => {
    event.preventDefault()
    try {
      const response = await apiFetch<{ id: string; status: string }>(
        `/projects/${projectId}/searches`,
        {
          method: 'POST',
          body: JSON.stringify({
            query,
            country,
            city,
            language,
            competitors: competitors
              .split(',')
              .map((v) => v.trim())
              .filter(Boolean),
          }),
        },
      )
      setResult(`Search queued: ${response.id} (${response.status})`)
    } catch (error) {
      setResult(`Error: ${(error as Error).message}`)
    }
  }

  return (
    <div>
      <SectionTitle
        title="New Trend Search"
        description="Create a compliant search project from niche, keyword, and target geography."
      />
      <Card>
        <form className="space-y-3" onSubmit={runSearch}>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Project ID"
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
          />
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Keyword or trend (e.g., gym membership promo)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="grid gap-3 md:grid-cols-3">
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="City/Region"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Language"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          />
        </div>
        <textarea
          className="h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Optional competitor names (comma-separated)"
          value={competitors}
          onChange={(event) => setCompetitors(event.target.value)}
        />
          <button className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-medium text-white">
            Run Search
          </button>
        </form>
        {result ? <p className="mt-3 text-sm text-slate-700">{result}</p> : null}
      </Card>
    </div>
  )
}

