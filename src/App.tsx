import { useEffect } from 'react'
import { KageLandingPage } from '@designcodeio/threeui'
import '@designcodeio/threeui/style.css'

export default function App() {
  useEffect(() => {
    const frame = document.querySelector<HTMLIFrameElement>('.shader-frame iframe')
    const sandbox = frame?.getAttribute('sandbox')
    if (!frame || !sandbox || sandbox.includes('allow-popups-to-escape-sandbox')) return

    frame.setAttribute('sandbox', `${sandbox} allow-popups-to-escape-sandbox`)
    frame.src = frame.src
  }, [])

  return (
    <main className="shader-frame">
      <KageLandingPage
        headingFont="onest"
        bodyFont="onest"
        headingWeight="400"
        bodyWeight="300"
        primaryColor="#e0231c"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
      />
    </main>
  )
}
