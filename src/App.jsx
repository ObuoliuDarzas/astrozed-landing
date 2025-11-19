import { useEffect, useState } from 'react'
import logo from './assets/logo.png' // or .svg / .webp depending on your file
import dartIcon from './assets/dart.svg'
import starIcon from './assets/star.svg'
import heroPalm from './assets/palm-hero.png'
import clockIcon from "./assets/clock.svg";
import scanIcon from "./assets/scan.svg";
import giftIcon from "./assets/gift.svg";


const badges = [
  {
    label: 'RATED BY REAL USERS',
    value: '93.4% Accuracy',
icon: (
  <img src={dartIcon} alt="" className="h-4 w-4" />
),
  },
  {
    label: "60M USERS' CHOICE",
    value: '4.8 Satisfaction Score',
icon: <img src={starIcon} alt="" className="h-4 w-4" />,
  },
]

const features = [
  {
    label: '1-min Quiz',
    icon: <img src={clockIcon} alt="" className="h-4 w-4" />,
  },
  {
    label: 'Palm scan',
    icon: <img src={scanIcon} alt="" className="h-4 w-4" />,
  },
  {
    label: 'Personalized guide',
    icon: <img src={giftIcon} alt="" className="h-4 w-4" />,
  },
]

const heroImage = heroPalm
const phrases = [
  'Discover your fate',
  'Find your happines',
  'Transform your life',
]
const ANIMATION_DURATION = 600
const ROTATION_INTERVAL = 3000

function App() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
    }, ROTATION_INTERVAL)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!isAnimating) return

    const timeout = setTimeout(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
      setIsAnimating(false)
    }, ANIMATION_DURATION)

    return () => clearTimeout(timeout)
  }, [isAnimating])

  const nextPhraseIndex = (phraseIndex + 1) % phrases.length

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <main className="mx-auto flex w-full max-w-md flex-col items-center gap-6 rounded-[32px] bg-white px-5 pb-8 pt-6 shadow-[0_24px_60px_rgba(73,41,128,0.15)]">
        <div className="flex w-full flex-col items-center gap-5">
<div className="flex justify-center pt-2">
  <img 
    src={logo} 
    alt="Brand logo" 
    className="h-5 object-contain"
  />
</div>
          <div className="grid w-full gap-3 grid-cols-2">
            {badges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-1 rounded-lg border border-[#d4c5ff] bg-white px-1.5 py-0.5"
              >
                {badge.icon}
                <div>
                  <p className="text-[5.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                    {badge.label}
                  </p>
                  <p className="text-[7.5px] font-semibold text-ink">{badge.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-xl bg-[#F4F5FA]">
          <img
            src={heroImage}
            alt="Palmistry guide illustration"
            className="aspect-[4/3] w-full object-contain"
          />
        </div>

        <div className="text-center">
          <div className="slot-wrapper">
            <p
              className={`slot-text font-philosopher text-2xl font-bold text-brand-purple whitespace-nowrap ${
                isAnimating ? 'slot-text--exit' : 'slot-text--current'
              }`}
            >
              {phrases[phraseIndex]}
            </p>
            {isAnimating && (
              <p className="slot-text slot-text--enter font-philosopher text-2xl font-bold text-brand-purple whitespace-nowrap">
                {phrases[nextPhraseIndex]}
              </p>
            )}
          </div>
          <p className="font-philosopher text-xl font-semibold text-ink">with palmistry guide</p>
        </div>

<div className="flex w-full items-center justify-center gap-1 whitespace-nowrap">
  {features.map((feature) => (
    <div
      key={feature.label}
      className="flex items-center gap-1 rounded-md bg-[#F4F5FA] px-1.5 py-0.5 text-[7.5px] font-semibold text-brand-purple"
    >
      <span className="flex items-center justify-center flex-shrink-0 h-3 w-3">
        <img src={feature.icon.props.src} alt="" className="h-3 w-3" />
      </span>
      <span className="whitespace-nowrap">{feature.label}</span>
    </div>
  ))}
</div>

        <button className="w-full rounded-xl bg-brand-purple py-4 text-lg font-semibold text-white transition hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple">
          Let’s begin
        </button>

        <p className="text-center text-xs text-slate-500">
          By clicking the button above and continuing you agree to the{' '}
          <a href="#" className="text-brand-purple underline underline-offset-2">
            Privacy policy
          </a>{' '}
          ,{' '}
          <a href="#" className="text-brand-purple underline underline-offset-2">
            Terms of use
          </a>{' '}
          and to the use of cookies and tracking technologies, that require your consent (e.g. Meta
          Pixel).
        </p>

        <p className="text-center text-[11px] text-slate-600">
          MB Momentha, J. Janonio 12a-1, LT-92252, Klaipeda, Lithuania
        </p>
      </main>
    </div>
  )
}

export default App
