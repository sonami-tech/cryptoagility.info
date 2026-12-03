import { chainLogo } from '../data/chainLogos'
import { ecosystems } from '../data/ecosystems'
import { CHART_LEVELS, chainInitials, chartRows } from '../data/ratingsChart'
import { LEVEL_INFO } from '../data/status'
import type { Ecosystem } from '../data/types'

const FONT = 'Inter, system-ui, sans-serif'
const NAME_FONT = `500 16px ${FONT}`
const LEVEL_COLORS: Record<keyof typeof LEVEL_INFO, string> = {
  None: '#94a3b8', L3: '#fbbf24', L2: '#38bdf8', L1: '#34d399',
}
const MARGIN = 28
const LABEL_WIDTH = 180
const INSET = 12
const LOGO = 22
const NAME_OFFSET = LOGO + 8
const LINE = 30
const GRID_TOP = 198

async function loadLogo(member: Ecosystem) {
  const url = chainLogo(member)
  if (!url) return undefined
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = url
  try {
    await image.decode()
    return image
  } catch {
    return undefined
  }
}

function drawMember(
  ctx: CanvasRenderingContext2D, member: Ecosystem, image: HTMLImageElement | undefined, x: number, y: number,
) {
  ctx.fillStyle = image ? '#e2e8f0' : '#334155'
  ctx.beginPath()
  ctx.arc(x + LOGO / 2, y, LOGO / 2, 0, 2 * Math.PI)
  ctx.fill()
  if (image) {
    const scale = LOGO / Math.max(image.naturalWidth, image.naturalHeight)
    const w = image.naturalWidth * scale
    const h = image.naturalHeight * scale
    ctx.drawImage(image, x + (LOGO - w) / 2, y - h / 2, w, h)
  } else {
    const initials = chainInitials(member.name)
    ctx.font = `700 10px ${FONT}`
    ctx.fillStyle = '#f1f5f9'
    ctx.textAlign = 'center'
    ctx.fillText(initials, x + LOGO / 2, y, LOGO - 4)
    ctx.textAlign = 'left'
  }
  ctx.font = NAME_FONT
  ctx.fillStyle = '#f1f5f9'
  ctx.fillText(member.name, x + NAME_OFFSET, y)
}

async function savePng(canvas: HTMLCanvasElement) {
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(result => result ? resolve(result) : reject(new Error('Could not create the ratings PNG.')), 'image/png')
  })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  try {
    link.href = url
    link.download = 'crypto-agility-ratings.png'
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    // Let the browser start reading the download before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
}

export async function downloadRatingsChart(rows: Ecosystem[]): Promise<void> {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable. Could not draw the ratings chart.')

  const grid = chartRows(rows)
  const tracks = grid.some(row => row.cells.some(cell => cell.members.length > 8)) ? 2 : 1
  ctx.font = NAME_FONT
  const nameWidth = Math.max(0, ...rows.map(member => ctx.measureText(member.name).width))
  const trackWidth = NAME_OFFSET + Math.ceil(nameWidth) + INSET
  const cellWidth = Math.max(174, tracks * trackWidth + INSET * 2)
  const heights = grid.map(({ cells }) => {
    const lines = Math.ceil(Math.max(...cells.map(cell => cell.members.length)) / tracks)
    return Math.max(52, 36 + lines * LINE)
  })
  const gridX = MARGIN + LABEL_WIDTH
  const width = gridX + CHART_LEVELS.length * cellWidth + MARGIN
  const height = GRID_TOP + heights.reduce((sum, h) => sum + h, 0) + 50
  canvas.width = width
  canvas.height = height
  ctx.fillStyle = '#020617'
  ctx.fillRect(0, 0, width, height)
  ctx.textBaseline = 'middle'

  const text = (value: string, x: number, y: number, size: number, color: string, weight = 500) => {
    ctx.font = `${weight} ${size}px ${FONT}`
    ctx.fillStyle = color
    ctx.fillText(value, x, y)
  }

  text('Crypto Agility and Progress', MARGIN, 35, 32, '#f8fafc', 700)
  const scope = rows.length === ecosystems.length
    ? `This chart shows all ${rows.length} rated ecosystems.`
    : `This filtered chart shows ${rows.length} of ${ecosystems.length} rated ecosystems.`
  text(scope, MARGIN, 68, 16, '#cbd5e1')
  text('Level rates what the design allows. Progress tracks each ecosystem’s own roadmap.', MARGIN, 93, 16, '#cbd5e1')
  text('Crypto Agility →', gridX + INSET, 125, 17, '#f1f5f9', 700)
  text('Progress ↑', MARGIN + INSET, GRID_TOP - 22, 17, '#f1f5f9', 700)
  CHART_LEVELS.forEach((level, i) => {
    const x = gridX + i * cellWidth
    const color = LEVEL_COLORS[level]
    ctx.fillStyle = color
    ctx.fillRect(x + 1, 145, cellWidth - 2, 3)
    text(LEVEL_INFO[level].label, x + INSET, 164, 17, color, 700)
    text(LEVEL_INFO[level].short, x + INSET, 185, 14, '#cbd5e1')
  })

  const logos = new Map(await Promise.all(rows.map(async member => [member, await loadLogo(member)] as const)))
  let y = GRID_TOP
  grid.forEach(({ state, cells }, i) => {
    const h = heights[i]
    ctx.fillStyle = '#0f172a'
    ctx.fillRect(MARGIN, y, LABEL_WIDTH - 2, h - 2)
    text(state, MARGIN + INSET, y + h / 2, 17, '#e2e8f0', 600)
    cells.forEach(({ level, members }) => {
      const x = gridX + CHART_LEVELS.indexOf(level) * cellWidth
      ctx.fillStyle = '#0f172a'
      ctx.fillRect(x, y, cellWidth - 2, h - 2)
      text(`${members.length} ${members.length === 1 ? 'Chain' : 'Chains'}`, x + INSET, y + 17, 14, '#94a3b8', 700)
      members.forEach((member, index) => {
        drawMember(ctx, member, logos.get(member), x + INSET + (index % tracks) * trackWidth,
          y + 36 + Math.floor(index / tracks) * LINE + LOGO / 2)
      })
    })
    y += h
  })
  text('The ratings come from cryptoagility.info.', MARGIN, y + 25, 15, '#7dd3fc')
  await savePng(canvas)
}
