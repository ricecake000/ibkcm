/// <reference types="vite/client" />
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { SvgSprite } from './components/SvgSprite'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing app root')
createRoot(root).render(
  <>
    <SvgSprite />
    <App />
  </>
)
