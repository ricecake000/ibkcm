import { useState } from 'react'
import { Modal, FraudDialog } from '../components/Dialog'
import { SearchDialog } from '../components/SearchDialog'
import { Drawer } from '../components/layout/Drawer'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import type { Lang } from '../i18n'
import { useRoute, type Route } from '../lib/router'
import { AboutPage } from '../pages/AboutPage'
import { BranchesPage } from '../pages/BranchesPage'
import { CareersPage } from '../pages/CareersPage'
import { ContactPage } from '../pages/ContactPage'
import { LibraryPage } from '../pages/LibraryPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { CalculatorPage } from '../pages/calculator/CalculatorPage'
import { HomePage } from '../pages/home/HomePage'
import { LoansPage } from '../pages/loans/LoansPage'
import { Context, useApp, type Overlay } from './AppContext'
import { useNavigationEffects } from './useNavigationEffects'

function Page({ route, blocked }: { route: Route; blocked: boolean }) {
  switch (route.page) {
    case 'notFound':
      return <NotFoundPage />
    case 'home':
      return <HomePage blocked={blocked} />
    case 'navIndividual':
    case 'navGroup':
      return <LoansPage {...route} />
    case 'commonCalculator':
      return <CalculatorPage {...route} />
    case 'navBranches':
      return <BranchesPage {...route} />
    case 'aml':
    case 'archive':
      return <LibraryPage {...route} />
    case 'navAbout':
      return <AboutPage {...route} />
    case 'navCareers':
      return <CareersPage />
    case 'utilContact':
      return <ContactPage />
  }
}

function GlobalOverlay({ overlay }: { overlay: Overlay }) {
  const { t, open } = useApp()
  switch (overlay) {
    case 'drawer':
      return <Drawer />
    case 'fraud':
      return <FraudDialog />
    case 'search':
      return <SearchDialog />
    case 'privacy':
      return (
        <Modal title={t.privacy} close={() => open(null)}>
          {t.policy}
        </Modal>
      )
    default:
      return null
  }
}

export function App() {
  const route = useRoute()
  const [lang, setLang] = useState<Lang>('en')
  const [overlay, open] = useState<Overlay>(null)
  // Close any global overlay in the same render as a route change, before moving focus.
  const [currentHash, setCurrentHash] = useState(route.hash)
  if (currentHash !== route.hash) {
    setCurrentHash(route.hash)
    open(null)
  }
  useNavigationEffects(route, lang)
  return (
    <Context.Provider value={{ lang, setLang, open }}>
      <Header page={route.page} />
      <main id="main" tabIndex={-1}>
        <Page route={route} blocked={!!overlay} key={route.page} />
      </main>
      <Footer />
      <GlobalOverlay overlay={overlay} />
    </Context.Provider>
  )
}
