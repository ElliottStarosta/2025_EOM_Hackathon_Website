import React, { useEffect, useRef, useState } from 'react'
import CountdownTimer from '../components/CountdownTimer'

export default function Hero() {
  const sectionRef = useRef(null)
  const bgLayer1   = useRef(null)
  const bgLayer2   = useRef(null)
  const bgLayer3   = useRef(null)
  const bgLayer4   = useRef(null)
  const jelliesRef = useRef(null)
  const contentRef = useRef(null)
  const fishRef    = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 120)
    return () => clearTimeout(t)
  }, [])

  /* ── Parallax on scroll ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (bgLayer1.current)   bgLayer1.current.style.transform   = `translateY(${y * 0.55}px)`
      if (bgLayer2.current)   bgLayer2.current.style.transform   = `translateY(${y * 0.35}px)`
      if (bgLayer3.current)   bgLayer3.current.style.transform   = `translateY(${y * 0.22}px)`
      if (bgLayer4.current)   bgLayer4.current.style.transform   = `translateY(${y * 0.12}px)`
      if (jelliesRef.current) jelliesRef.current.style.transform = `translateY(${y * 0.18}px)`
      if (contentRef.current) contentRef.current.style.transform = `translateY(${y * 0.28}px)`
      if (fishRef.current)    fishRef.current.style.transform    = `translateY(${y * 0.15}px)`
      /* fade hero out as user scrolls */
      if (sectionRef.current) {
        const opacity = Math.max(0, 1 - y / 600)
        contentRef.current && (contentRef.current.style.opacity = opacity)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jellies = [
    { src: '/images/jelly-pink.png',     cls: 'jelly-float',  w: 170, style: { right: '4%',  top: '10%' }, delay: '0s'   },
    { src: '/images/jelly-teal.png',     cls: 'jelly-float2', w: 140, style: { right: '19%', top: '52%' }, delay: '1.8s' },
    { src: '/images/jelly-gold__1_.png', cls: 'jelly-float3', w: 120, style: { left: '4%',   top: '56%' }, delay: '3.1s' },
  ]

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: 80 }}
    >
      {/* ═══════════════ PARALLAX BACKGROUND LAYERS ═══════════════ */}

      {/* Layer 1 – surface light (moves fastest / furthest) */}
      <div ref={bgLayer1} className="absolute inset-0 will-change-transform" style={{ zIndex: 0 }}>
        <img src="/images/hero-bg-1.png" alt="" className="w-full h-full object-cover" style={{ opacity: 0.75 }} />
      </div>

      {/* Layer 2 – mid-water texture */}
      <div ref={bgLayer2} className="absolute inset-0 will-change-transform" style={{ zIndex: 1 }}>
        <img src="/images/hero-bg-2.png" alt="" className="w-full h-full object-cover"
          style={{ opacity: 0.35, mixBlendMode: 'screen' }} />
      </div>

      {/* Layer 3 – deep dark floor */}
      <div ref={bgLayer3} className="absolute inset-0 will-change-transform" style={{ zIndex: 2 }}>
        <img src="/images/hero-bg-3.png" alt="" className="w-full h-full object-cover"
          style={{ opacity: 0.45, mixBlendMode: 'multiply' }} />
      </div>

      {/* Layer 4 – colour-dodge glow */}
      <div ref={bgLayer4} className="absolute inset-0 will-change-transform" style={{ zIndex: 3 }}>
        <img src="/images/hero-bg-4.png" alt="" className="w-full h-full object-cover"
          style={{ opacity: 0.2, mixBlendMode: 'color-dodge' }} />
      </div>

      {/* Radial depth vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        zIndex: 4,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(7,30,51,0.1) 0%, rgba(7,30,51,0.65) 80%)',
      }} />

      {/* Bottom blend into About section */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none" style={{
        zIndex: 5,
        height: '35%',
        background: 'linear-gradient(to bottom, transparent 0%, #071e33 100%)',
      }} />

      {/* ═══════════════ LIGHT RAYS ═══════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
        {[
          { left: '10%', h: '60%', rot: 3,  delay: '0s',   dur: '4s'   },
          { left: '25%', h: '70%', rot: -4, delay: '1.4s', dur: '5s'   },
          { left: '42%', h: '75%', rot: 2,  delay: '0.7s', dur: '3.6s' },
          { left: '60%', h: '62%', rot: -3, delay: '2.1s', dur: '4.5s' },
          { left: '76%', h: '55%', rot: 4,  delay: '0.4s', dur: '5.5s' },
          { left: '89%', h: '48%', rot: -2, delay: '1.9s', dur: '4.2s' },
        ].map((r, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: r.left,
            top: 0,
            width: '1.5px',
            height: r.h,
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)',
            transform: `rotate(${r.rot}deg)`,
            transformOrigin: 'top center',
            animation: `rayShimmer ${r.dur} ease-in-out ${r.delay} infinite`,
          }} />
        ))}
      </div>

      {/* ═══════════════ SEAWEED ═══════════════ */}
      <img src="/images/seaweed-left.png"  alt="" className="seaweed-sway  absolute bottom-0 left-0  pointer-events-none" style={{ zIndex: 8,  height: '40vh', width: 'auto', maxWidth: 110 }} />
      <img src="/images/seaweed-right.png" alt="" className="seaweed-sway-reverse absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 8, height: '38vh', width: 'auto', maxWidth: 110 }} />

      {/* ═══════════════ CORAL ═══════════════ */}
      <img src="/images/coral-left.png"  alt="" className="absolute bottom-0 left-6  pointer-events-none hidden sm:block" style={{ zIndex: 9,  height: '22vh', width: 'auto', opacity: 0.9 }} />
      <img src="/images/coral-right.png" alt="" className="absolute bottom-0 right-6 pointer-events-none hidden sm:block" style={{ zIndex: 9, height: '22vh', width: 'auto', opacity: 0.9 }} />

      {/* ═══════════════ JELLYFISH ═══════════════ */}
      <div ref={jelliesRef} className="absolute inset-0 pointer-events-none will-change-transform" style={{ zIndex: 10 }}>
        {jellies.map((j, i) => (
          <img key={i} src={j.src} alt="" className={`absolute ${j.cls}`}
            style={{
              width: j.w, height: 'auto',
              ...j.style,
              animationDelay: j.delay,
              filter: 'drop-shadow(0 0 22px rgba(56,189,248,0.4))',
            }} />
        ))}
      </div>

      {/* ═══════════════ FISH SCHOOL ═══════════════ */}
      <div ref={fishRef} className="absolute pointer-events-none will-change-transform"
        style={{ zIndex: 11, bottom: '28%', width: '100%', left: 0 }}>
        <img src="/images/fish-school.png" alt="" className="fish-drift"
          style={{ width: 260, height: 'auto', opacity: 0.75, filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.3))' }} />
      </div>

      {/* ═══════════════ HERO CONTENT ═══════════════ */}
      <div
        ref={contentRef}
        className="relative flex flex-col items-center text-center px-4 sm:px-8 max-w-4xl mx-auto will-change-transform"
        style={{
          zIndex: 20,
          opacity:   loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}
      >
        <div className="flex items-center gap-2 mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1.1s ease 0.15s, transform 1.1s ease 0.15s',
          }}>
          <span className="text-xs uppercase tracking-[0.25em] text-aqua-light/80 font-body font-medium"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}>
            <i className="fa-solid fa-location-dot mr-2 text-teal" />
            Earl of March Secondary · Kanata, ON
          </span>
        </div>

        {/* Atlas logo */}
        <img
          src="/images/atlas-white.png"
          alt="ATLAS"
          className="hero-atlas-logo animate-pulse-glow"
          style={{
            maxWidth: 'min(440px, 82vw)',
            width: '100%',
            height: 'auto',
            filter: 'drop-shadow(0 0 50px rgba(56,189,248,0.6))',
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(16px)',
            transition: 'opacity 1s ease 0.2s, transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.2s',
            marginBottom: '1rem',
          }}
        />

        {/* Date badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5"
          style={{
            background: 'rgba(3,105,161,0.35)',
            border: '1px solid rgba(56,189,248,0.45)',
            backdropFilter: 'blur(10px)',
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 0.35s, transform 1s ease 0.35s',
          }}>
          <i className="fa-solid fa-calendar-days text-aqua-mid text-sm" />
          <span className="text-sky-blue font-body font-semibold tracking-wide text-sm">
            May 2nd, 2025 · 8 AM – 8 PM
          </span>
        </div>

        {/* Tagline */}
        <p className="font-nature text-3xl sm:text-4xl md:text-5xl text-sky-blue mb-3 leading-tight"
          style={{
            textShadow: '0 0 50px rgba(14,165,233,0.6)',
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 1s ease 0.45s, transform 1s ease 0.45s',
          }}>
          12 hours. One Saturday.
        </p>
        <p className="font-nature text-2xl sm:text-3xl md:text-4xl text-gradient-ocean mb-6 leading-tight"
          style={{
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 1s ease 0.55s, transform 1s ease 0.55s',
          }}>
          Unlimited ideas.
        </p>
        <p className="hero-subtitle text-aqua-light/80 font-body text-base sm:text-lg max-w-xl mb-10 leading-relaxed"
          style={{
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 0.65s, transform 1s ease 0.65s',
          }}>
          Dive in and build something the world hasn't seen yet.
        </p>

        {/* Countdown */}
        <div className="mb-10"
          style={{
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 0.75s, transform 1s ease 0.75s',
          }}>
          <p className="text-xs uppercase tracking-[0.2em] text-aqua-light/60 font-body mb-4 flex items-center justify-center gap-2">
            <img src="/images/hourglass.png" alt="" style={{ height: 22, width: 'auto', display: 'inline' }} />
            Countdown to dive-in
          </p>
          <CountdownTimer />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center"
          style={{
            opacity:   loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 0.88s, transform 1s ease 0.88s',
          }}>
          <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer"
            className="btn-primary text-base px-8 py-4">
            <span><i className="fa-solid fa-fish mr-2" />Register Now — It's Free</span>
          </a>
          <a href="#about" className="btn-outline text-base px-8 py-4">
            <i className="fa-solid fa-circle-info mr-2" />Learn More
          </a>
        </div>
      </div>

      {/* ═══════════════ SMOOTH BLEND INTO ABOUT ═══════════════ */}
      {/* Organic wave blend — no hard SVG cut, just a deep gradient melt */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none" style={{ zIndex: 22 }}>
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 120 }}>
          <defs>
            <linearGradient id="waveBlend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="100%" stopColor="#071e33" />
            </linearGradient>
          </defs>
          <path d="M0,60 C200,120 400,20 600,70 C800,120 1000,30 1200,65 C1320,88 1380,50 1440,60 L1440,120 L0,120 Z"
            fill="#071e33" fillOpacity="0.9" />
          <path d="M0,80 C240,40 480,100 720,70 C960,40 1200,90 1440,75 L1440,120 L0,120 Z"
            fill="#071e33" fillOpacity="0.6" />
        </svg>
      </div>
    </section>
  )
}