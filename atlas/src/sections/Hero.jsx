import React, { useEffect, useRef, useState } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import WaveDivider    from '../components/WaveDivider'

/* Light rays for underwater atmosphere */
const rays = [
  { left: '12%',  height: '55%', delay: '0s',    dur: '4s'  },
  { left: '28%',  height: '65%', delay: '1.5s',  dur: '5s'  },
  { left: '47%',  height: '70%', delay: '0.8s',  dur: '3.5s'},
  { left: '63%',  height: '60%', delay: '2.2s',  dur: '4.5s'},
  { left: '80%',  height: '50%', delay: '0.3s',  dur: '6s'  },
  { left: '91%',  height: '45%', delay: '1.8s',  dur: '4s'  },
]

const jellies = [
  { src: '/images/jelly-pink.png',  cls: 'jelly-float',  size: 160, right: '5%',  top: '12%', delay: '0s'    },
  { src: '/images/jelly-teal.png',  cls: 'jelly-float2', size: 130, right: '18%', top: '55%', delay: '1.5s'  },
  { src: '/images/jelly-gold__1_.png', cls: 'jelly-float3', size: 110, left: '3%', top: '60%', delay: '3s'  },
]

export default function Hero() {
  const heroRef  = useRef(null)
  const layer1   = useRef(null)
  const layer2   = useRef(null)
  const layer3   = useRef(null)
  const [loaded, setLoaded] = useState(false)

  /* Parallax on scroll */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (layer1.current) layer1.current.style.transform = `translateY(${y * 0.18}px)`
      if (layer2.current) layer2.current.style.transform = `translateY(${y * 0.32}px)`
      if (layer3.current) layer3.current.style.transform = `translateY(${y * 0.08}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* ── Background layer 1: hero-bg-1 (surface light) ── */}
      <div ref={layer1} className="absolute inset-0 z-0 will-change-transform">
        <img
          src="/images/hero-bg-1.png"
          alt=""
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      {/* ── Background layer 2: hero-bg-3 (deep dark floor) ── */}
      <div ref={layer2} className="absolute inset-0 z-0 will-change-transform">
        <img
          src="/images/hero-bg-3.png"
          alt=""
          className="w-full h-full object-cover opacity-50"
          style={{ mixBlendMode: 'screen' }}
        />
      </div>

      {/* ── Background layer 3: hero-bg-4 subtle overlay ── */}
      <div ref={layer3} className="absolute inset-0 z-0 will-change-transform">
        <img
          src="/images/hero-bg-4.png"
          alt=""
          className="w-full h-full object-cover opacity-25"
          style={{ mixBlendMode: 'color-dodge' }}
        />
      </div>

      {/* ── Deep navy overlay gradient ── */}
      <div className="absolute inset-0 z-0" style={{
        background: 'linear-gradient(180deg, rgba(7,30,51,0.35) 0%, rgba(7,30,51,0.1) 40%, rgba(7,30,51,0.55) 100%)'
      }} />

      {/* ── Light rays ── */}
      {rays.map((r, i) => (
        <div
          key={i}
          className="absolute z-1 pointer-events-none"
          style={{
            left: r.left,
            top: 0,
            width: '1.5px',
            height: r.height,
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.22), transparent)',
            transform: `rotate(${(i % 2 === 0 ? 4 : -3)}deg)`,
            transformOrigin: 'top center',
            animation: `rayShimmer ${r.dur} ease-in-out ${r.delay} infinite`,
          }}
        />
      ))}

      {/* ── Seaweed bottom left / right ── */}
      <img
        src="/images/seaweed-left.png"
        alt=""
        className="absolute bottom-0 left-0 z-10 seaweed-sway pointer-events-none"
        style={{ height: '38vh', width: 'auto', maxWidth: '120px' }}
      />
      <img
        src="/images/seaweed-right.png"
        alt=""
        className="absolute bottom-0 right-0 z-10 seaweed-sway-reverse pointer-events-none"
        style={{ height: '38vh', width: 'auto', maxWidth: '120px' }}
      />

      {/* ── Coral bottom ── */}
      <img
        src="/images/coral-left.png"
        alt=""
        className="absolute bottom-0 left-8 z-10 pointer-events-none hidden sm:block"
        style={{ height: '22vh', width: 'auto', opacity: 0.85 }}
      />
      <img
        src="/images/coral-right.png"
        alt=""
        className="absolute bottom-0 right-8 z-10 pointer-events-none hidden sm:block"
        style={{ height: '22vh', width: 'auto', opacity: 0.85 }}
      />

      {/* ── Jellyfish ── */}
      {jellies.map((j, i) => (
        <img
          key={i}
          src={j.src}
          alt=""
          className={`absolute z-10 pointer-events-none ${j.cls}`}
          style={{
            width:        j.size,
            height:       'auto',
            right:        j.right,
            left:         j.left,
            top:          j.top,
            animationDelay: j.delay,
            filter: 'drop-shadow(0 0 18px rgba(56,189,248,0.35))',
          }}
        />
      ))}

      {/* ── Fish school drifting ── */}
      <img
        src="/images/fish-school.png"
        alt=""
        className="absolute z-10 pointer-events-none fish-drift"
        style={{
          width: 260,
          height: 'auto',
          bottom: '28%',
          filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.3))',
          opacity: 0.75,
        }}
      />

      {/* ── Hero content ── */}
      <div
        className="relative z-20 flex flex-col items-center text-center px-4 sm:px-8 max-w-4xl mx-auto"
        style={{
          opacity:   loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        {/* Event label */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs uppercase tracking-[0.25em] text-aqua-light/80 font-body font-medium">
            <i className="fa-solid fa-location-dot mr-2 text-teal" />
            Earl of March Secondary · Kanata, ON
          </span>
        </div>

        {/* Atlas logo */}
        <img
          src="/images/atlas-white.png"
          alt="ATLAS"
          className="hero-atlas-logo mb-4 animate-pulse-glow"
          style={{ maxWidth: 'min(420px, 80vw)', width: '100%', height: 'auto',
            filter: 'drop-shadow(0 0 40px rgba(56,189,248,0.5))' }}
        />

        {/* Date badge */}
        <div
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5"
          style={{
            background: 'rgba(3,105,161,0.35)',
            border: '1px solid rgba(56,189,248,0.4)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <i className="fa-solid fa-calendar-days text-aqua-mid text-sm" />
          <span className="text-sky-blue font-body font-semibold tracking-wide text-sm">
            May 2nd, 2025
          </span>
        </div>

        {/* Tagline */}
        <p className="font-nature text-3xl sm:text-4xl md:text-5xl text-sky-blue mb-3 leading-tight"
           style={{ textShadow: '0 0 40px rgba(14,165,233,0.5)' }}>
          12 hours. One Saturday.
        </p>
        <p className="font-nature text-2xl sm:text-3xl md:text-4xl text-gradient-ocean mb-6 leading-tight">
          Unlimited ideas.
        </p>
        <p className="hero-subtitle text-aqua-light/80 font-body text-base sm:text-lg max-w-xl mb-10 leading-relaxed">
          Dive in and build something the world hasn't seen yet.
        </p>

        {/* Countdown */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-aqua-light/60 font-body mb-4 flex items-center justify-center gap-2">
            <img src="/images/hourglass.png" alt="" style={{ height: 22, width: 'auto' }} />
            Countdown to dive-in
          </p>
          <CountdownTimer />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-8 py-4"
          >
            <span><i className="fa-solid fa-fish mr-2" />Register Now — It's Free</span>
          </a>
          <a
            href="#about"
            className="btn-outline text-base px-8 py-4"
          >
            <i className="fa-solid fa-circle-info mr-2" />Learn More
          </a>
        </div>
      </div>

      {/* ── Wave transition out ── */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <WaveDivider fill="#071e33" />
      </div>
    </section>
  )
}