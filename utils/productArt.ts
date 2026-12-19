import type { PetType } from '../types'

function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`
}

function escapeXml(str = ''): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const PET_ICONS: Record<PetType, string> = {
  kedi: `<g transform="translate(150, 215)"><ellipse cx="0" cy="18" rx="34" ry="26" fill="currentColor" opacity="0.16"/><circle cx="0" cy="-4" r="22" fill="currentColor" opacity="0.22"/><polygon points="-20,-14 -14,-34 -3,-20" fill="currentColor" opacity="0.28"/><polygon points="20,-14 14,-34 3,-20" fill="currentColor" opacity="0.28"/></g>`,
  kopek: `<g transform="translate(150, 215)"><ellipse cx="0" cy="18" rx="36" ry="25" fill="currentColor" opacity="0.16"/><circle cx="0" cy="-4" r="22" fill="currentColor" opacity="0.22"/></g>`,
  akvaryum: `<g transform="translate(150, 215)"><ellipse cx="-4" cy="4" rx="28" ry="16" fill="currentColor" opacity="0.28"/><polygon points="20,4 38,-10 38,18" fill="currentColor" opacity="0.32"/></g>`,
  kus: `<g transform="translate(150, 215)"><ellipse cx="0" cy="8" rx="22" ry="24" fill="currentColor" opacity="0.24"/><circle cx="0" cy="-14" r="15" fill="currentColor" opacity="0.3"/></g>`,
  kemirgen: `<g transform="translate(150, 215)"><ellipse cx="-12" cy="-28" rx="6" ry="18" fill="currentColor" opacity="0.28"/><ellipse cx="12" cy="-28" rx="6" ry="18" fill="currentColor" opacity="0.28"/><circle cx="0" cy="0" r="22" fill="currentColor" opacity="0.22"/></g>`
}

export function createPetStoryImage({
  title = 'Minik Dost',
  bg = '#fce9e9',
  accent = '#e31e24',
  petType = 'kedi',
  tag = ''
}: {
  title?: string
  bg?: string
  accent?: string
  petType?: PetType
  tag?: string
}): string {
  const safeTitle = escapeXml(title)
  const safeTag = escapeXml(tag)
  const petSvg = PET_ICONS[petType] || PET_ICONS.kedi
  return toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220">
      <rect width="360" height="220" rx="12" fill="${bg}"/>
      <circle cx="180" cy="96" r="64" fill="#ffffff" opacity="0.72"/>
      <g transform="translate(30,-118)" color="${accent}">${petSvg}</g>
      ${safeTag ? `<rect x="16" y="16" width="118" height="26" rx="13" fill="${accent}"/><text x="75" y="33" text-anchor="middle" font-family="Poppins,sans-serif" font-size="11" font-weight="600" fill="#ffffff">${safeTag}</text>` : ''}
      <rect x="0" y="172" width="360" height="48" fill="#1A1A1A" opacity="0.06"/>
      <text x="180" y="201" text-anchor="middle" font-family="Poppins,sans-serif" font-size="14" font-weight="700" fill="#1A1A1A">${safeTitle}</text>
    </svg>
  `)
}
