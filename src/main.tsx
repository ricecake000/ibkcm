import { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Context, Modal, useApp, type Overlay } from './components/shared'
import { SvgSprite } from './components/SvgSprite'
import { Drawer, Footer, Fraud, Header } from './components/Chrome'
import { i18n, type Lang } from './data/labels'
import { useRoute, type Route } from './lib/router'
import { Home } from './pages/Home'
import { Loans, Calculator } from './pages/Loans'
import { Library, Search, Branches } from './pages/Directory'
import { About } from './pages/About'
import { Careers, Contact } from './pages/Contact'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/ibk-theme.css'
import './styles/app.css'

let koreanFonts: Promise<unknown> | undefined

function Page({ route, blocked }: { route: Route, blocked: boolean }) {
  switch (route.page) {
    case 'home': return <Home blocked={blocked} />
    case 'navIndividual':
    case 'navGroup': return <Loans {...route} />
    case 'commonCalculator': return <Calculator {...route} />
    case 'navBranches': return <Branches {...route} />
    case 'aml':
    case 'archive': return <Library {...route} />
    case 'navAbout': return <About {...route} />
    case 'navCareers': return <Careers />
    case 'utilContact': return <Contact />
  }
}
function GlobalOverlay({ overlay }: { overlay: Overlay }) {
  const { t, open } = useApp()
  switch (overlay) {
    case 'drawer': return <Drawer />
    case 'fraud': return <Fraud />
    case 'search': return <Search />
    case 'privacy': return <Modal title={t.privacy} close={() => open(null)}>{t.policy}</Modal>
    default: return null
  }
}
function App() {
  const route = useRoute()
  const [lang, setLang] = useState<Lang>('en')
  const [overlay, open] = useState<Overlay>(null)
  const previous = useRef<Route | undefined>(undefined)
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    if (lang === 'ko') {
      koreanFonts ??= import('@fontsource-variable/noto-sans-kr').catch(() => {
        // Keep the system fallback and allow a retry on the next switch to Korean.
        koreanFonts = undefined
      })
    }
  }, [lang])
  useLayoutEffect(() => {
    document.title = i18n[lang][route.page] + ' | ' + i18n[lang].hero1Eyebrow
  }, [lang, route.page])
  useLayoutEffect(() => {
    open(null)
    const last = previous.current
    previous.current = route
    const section = route.param('section')
    const detail = route.page === 'navBranches' && route.param('office') ? 'office' :
      route.param('product') && route.page !== 'commonCalculator' ? 'detail' : null
    if (detail) document.getElementById(detail)?.scrollIntoView({ block: 'center' })
    else if (section && ['terms', 'comparison', 'documents'].includes(section)) {
      document.getElementById(section)?.scrollIntoView({ block: 'start' })
    } else if (last?.page !== route.page || last.param('section')) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route.hash])
  return <Context.Provider value={{ lang, setLang, open }}>
    <Header page={route.page} />
    <main id="main" tabIndex={-1}><Page route={route} blocked={!!overlay} key={route.page} /></main>
    <Footer />
    <GlobalOverlay overlay={overlay} />
  </Context.Provider>
}
createRoot(document.getElementById('root')!).render(<><SvgSprite /><App /></>)
