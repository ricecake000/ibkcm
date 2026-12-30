import type { SymbolId } from '../../components/svgManifest'
import type { ProductId } from '../../data/products'
import type { Key } from '../../i18n'
import { link, type Page } from '../../lib/router'

export const mallTiles = [
  { product: 'agriculture', label: 'mallAgriculture' },
  { product: 'enterprise', label: 'mallEnterprise' },
  { product: 'staff', label: 'mallStaff' },
  { product: 'grocery', label: 'mallGrocery' },
  { product: 'fishery', label: 'mallFishery' },
  { product: 'foreign', label: 'mallForeign' },
  { product: 'housing', label: 'mallHousing' },
  { product: 'regular', label: 'mallGroup' },
  { product: 'health', label: 'mallHealth' },
] as const satisfies readonly { product: ProductId; label: Key }[]

type SlideContent = { title: Key; description: Key; art: SymbolId }
type ProductSlide = SlideContent & { product: ProductId }
type LinkSlide = SlideContent & { url: string }
export type Slide = ProductSlide | LinkSlide

export const featuredSlides = [
  {
    title: 'loanAgriculture',
    description: 'featAgriculture',
    art: 'art-feat-agriculture',
    product: 'agriculture',
  },
  {
    title: 'loanEnterprise',
    description: 'featEnterprise',
    art: 'art-feat-enterprise',
    product: 'enterprise',
  },
  { title: 'loanRegular', description: 'featRegular', art: 'art-feat-group', product: 'regular' },
] as const satisfies readonly ProductSlide[]

export const highlightSlides = [
  { title: 'hl1Title', description: 'hl1Desc', art: 'art-hl-amount', url: link('navGroup') },
  { title: 'hl2Title', description: 'hl2Desc', art: 'art-hl-term', url: link('commonCalculator') },
  {
    title: 'hl3Title',
    description: 'hl3Desc',
    art: 'art-hl-saving',
    url: link('navGroup', { section: 'comparison' }),
  },
] as const satisfies readonly LinkSlide[]

export const careerSlides = [
  { title: 'officer', description: 'officerLead', art: 'art-careers', url: link('navCareers') },
  { title: 'risk', description: 'riskLead', art: 'art-careers-branch', url: link('navCareers') },
] as const satisfies readonly LinkSlide[]

type Shortcut = { page: Page; label: Key }
export const quickNav = [
  { page: 'navIndividual', label: 'navIndividual' },
  { page: 'navGroup', label: 'navGroup' },
  { page: 'commonCalculator', label: 'commonCalculator' },
  { page: 'navBranches', label: 'quickLocator' },
  { page: 'aml', label: 'aml' },
  { page: 'utilContact', label: 'utilContact' },
] as const satisfies readonly Shortcut[]
export const channels = [
  { art: 'ch-individual', page: 'navIndividual', label: 'navIndividual' },
  { art: 'ch-group', page: 'navGroup', label: 'navGroup' },
  { art: 'ch-calculator', page: 'commonCalculator', label: 'commonCalculator' },
  { art: 'ch-branch', page: 'navBranches', label: 'utilNetwork' },
] as const satisfies readonly (Shortcut & { art: SymbolId })[]
