import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import plantImage from './assets/hero-plant.jpg'
import './styles/index.css'
import './styles/redesign.css'

const audienceTitles = {
  plant: 'Operations Advisory',
  oem: 'Plant Optimisation',
}
const motionPreference = '(prefers-reduced-motion: reduce)'

function AnimatedHeroTitle({ audience }) {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(motionPreference).matches)
  const [typedText, setTypedText] = useState('')
  const title = audienceTitles[audience]
  const isTyping = !reducedMotion && typedText !== title

  useEffect(() => {
    const query = window.matchMedia(motionPreference)
    const updatePreference = (event) => setReducedMotion(event.matches)
    query.addEventListener('change', updatePreference)
    return () => query.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (!isTyping) return

    const deleting = !title.startsWith(typedText)
    const nextText = deleting ? typedText.slice(0, -1) : title.slice(0, typedText.length + 1)
    const delay = deleting ? 38 : typedText ? 72 : 180
    const timer = window.setTimeout(() => setTypedText(nextText), delay)
    return () => window.clearTimeout(timer)
  }, [isTyping, title, typedText])

  return (
    <h1 aria-label={`Mineral Processing ${title}`}>
      <span aria-hidden="true">Mineral Processing</span>
      <span className="hero__title-accent hero__title-rotator" aria-hidden="true">
        {Object.values(audienceTitles).map((option) => <span className="hero__title-sizer" key={option}>{option}</span>)}
        <span className={`hero__title-current${isTyping ? ' hero__title-current--typing' : ''}`}>
          {reducedMotion ? title : typedText}
        </span>
      </span>
    </h1>
  )
}

createRoot(document.getElementById('root')).render(<App heroImage={plantImage} HeroTitle={AnimatedHeroTitle} />)
