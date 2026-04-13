import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/app-layout'
import { getDevUserId } from './lib/api'
import { AdminAuditPage } from './pages/admin-audit-page'
import { AdResearchPage } from './pages/ad-research-page'
import { CrmExportPage } from './pages/crm-export-page'
import { DashboardPage } from './pages/dashboard-page'
import { LeadDetailPage } from './pages/lead-detail-page'
import { LeadQueuePage } from './pages/lead-queue-page'
import { LoginPage } from './pages/login-page'
import { NewSearchPage } from './pages/new-search-page'
import { PageDiscoveryPage } from './pages/page-discovery-page'
import { SettingsPage } from './pages/settings-page'

function App() {
  const devUserId = getDevUserId()

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={devUserId ? <AppLayout /> : <Navigate to="/login" replace />}
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/search/new" element={<NewSearchPage />} />
        <Route path="/research/ads" element={<AdResearchPage />} />
        <Route path="/research/pages" element={<PageDiscoveryPage />} />
        <Route path="/leads/queue" element={<LeadQueuePage />} />
        <Route path="/leads/:leadId" element={<LeadDetailPage />} />
        <Route path="/crm/export" element={<CrmExportPage />} />
        <Route path="/admin/audit" element={<AdminAuditPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route
        path="*"
        element={<Navigate to={devUserId ? '/' : '/login'} replace />}
      />
    </Routes>
  )
}

export default App
