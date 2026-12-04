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

export async function downloadRatingsChart(svg: SVGSVGElement, { title, filename }: { title: string; filename: string }) {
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
  const top = 80
  const margin = 24
  const fullWidth = width + margin * 2
  const fullHeight = top + height + margin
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
  context.font = '750 38px system-ui, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(title, fullWidth / 2, top / 2)

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not create the map PNG.')), 'image/png')
  })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  try {
    link.href = url
    link.download = filename
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    // Give the browser time to start the download before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
}
