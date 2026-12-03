async function dataUrl(href: string) {
  const response = await fetch(href)
  if (!response.ok) throw new Error(`Could not load ${href}.`)
  const blob = await response.blob()
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export async function downloadRatingsChart(svg: SVGSVGElement, visible: number, total: number, axisHelp: string, positionHelp: string, labels = {
  title: 'Crypto Agility Map',
  filename: 'crypto-agility-map.png',
  source: 'The ratings come from cryptoagility.info.',
  scope: 'Rated Chains',
}) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable.')
  const [, , width, height] = svg.getAttribute('viewBox')!.split(' ').map(Number)
  svg.setAttribute('width', String(width))
  svg.setAttribute('height', String(height))
  await Promise.all([...svg.querySelectorAll('image')].map(async (image) => {
    image.setAttribute('href', await dataUrl(image.getAttribute('href')!))
  }))
  const image = new Image()
  const source = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' })
  const artwork = URL.createObjectURL(source)
  const top = 134
  const margin = 24
  const fullWidth = width + margin * 2
  const fullHeight = top + height + 47
  canvas.width = fullWidth * 2
  canvas.height = fullHeight * 2
  context.scale(2, 2)
  context.fillStyle = '#0c1423'
  context.fillRect(0, 0, fullWidth, fullHeight)
  try {
    image.src = artwork
    await image.decode()
    context.drawImage(image, margin, top, width, height)
  } finally {
    URL.revokeObjectURL(artwork)
  }
  context.fillStyle = '#f8fafc'
  context.font = '750 33px system-ui, sans-serif'
  context.fillText(labels.title, margin, 44)
  context.fillStyle = '#cbd5e1'
  context.font = '500 16px system-ui, sans-serif'
  const scope = visible === total ? `All ${total} ${labels.scope}` : `${visible} of ${total} ${labels.scope}`
  context.textAlign = 'right'
  context.fillText(scope, fullWidth - margin, 44)
  context.textAlign = 'left'
  context.fillText(axisHelp, margin, 78)
  context.fillText(positionHelp, margin, 105)
  context.fillText(labels.source, margin, top + height + 25)

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not create the map PNG.')), 'image/png')
  })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  try {
    link.href = url
    link.download = labels.filename
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    // Give the browser time to start the download before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
}
