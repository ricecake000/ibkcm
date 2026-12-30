import { svgMarkup } from './svgManifest'

export function SvgSprite() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: svgMarkup }} />
}
