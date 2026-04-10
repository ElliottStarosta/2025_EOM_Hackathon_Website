import React, { useEffect, useRef } from 'react'

/* ── tiny scroll-reveal helper (no deps) ── */
function useReveal(selector, options = {}) {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    const io  = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('sr-visible')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12, ...options })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [selector])
}

const stats = [
  { icon: 'fa-clock',       value: '12',       label: 'Hours'           },
  { icon: 'fa-users',       value: '50+',      label: 'Expected Hackers'},
  { icon: 'fa-user-group',  value: '3',        label: 'Per Team'        },
  { icon: 'fa-lightbulb',   value: '∞',        label: 'Ideas'           },
  { icon: 'fa-sun',         value: '8AM–8PM',  label: 'May 2nd'         },
]

export default function About() {
  const sectionRef  = useRef(null)
  const octRef      = useRef(null)
  const bubblesRef  = useRef(null)

  /* scroll reveal */
  useReveal('.sr-fade')
  useReveal('.sr-slide-left')
  useReveal('.sr-slide-right')
  useReveal('.sr-stagger > *')

  /* gentle parallax on the octopus */
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current || !octRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const progress = -rect.top / (rect.height || 1)
      octRef.current.style.transform = `translateY(${progress * -40}px) rotate(${progress * 3}deg)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* random bubble positions (stable) */
  const bubbles = React.useMemo(() =>
    Array.from({ length: 14 }, (_, i) => ({
      size:  Math.random() * 22 + 8,
      left:  Math.random() * 90 + 5,
      dur:   Math.random() * 8  + 8,
      delay: Math.random() * 12,
      top:   Math.random() * 80 + 10,
    }))
  , [])

  return (
    <>
      {/* ── inline styles injected once ── */}
      <style>{`
        /* scroll-reveal base */
        .sr-fade,
        .sr-slide-left,
        .sr-slide-right,
        .sr-stagger > * {
          opacity: 0;
          transition: opacity 0.85s cubic-bezier(0.22,1,0.36,1),
                      transform 0.85s cubic-bezier(0.22,1,0.36,1);
        }
        .sr-fade        { transform: translateY(32px); }
        .sr-slide-left  { transform: translateX(-48px); }
        .sr-slide-right { transform: translateX(48px); }
        .sr-stagger > * { transform: translateY(28px); }

        .sr-visible,
        .sr-stagger > .sr-visible { opacity: 1 !important; transform: none !important; }

        /* stagger children delays */
        .sr-stagger > *:nth-child(1) { transition-delay: 0.05s; }
        .sr-stagger > *:nth-child(2) { transition-delay: 0.15s; }
        .sr-stagger > *:nth-child(3) { transition-delay: 0.25s; }
        .sr-stagger > *:nth-child(4) { transition-delay: 0.35s; }
        .sr-stagger > *:nth-child(5) { transition-delay: 0.45s; }

        /* about bubbles */
        @keyframes aboutBubble {
          0%   { transform: translateY(0) translateX(0) scale(1); opacity:0.5; }
          33%  { transform: translateY(-28vh) translateX(6px) scale(1.06); }
          66%  { transform: translateY(-56vh) translateX(-4px) scale(1.1); }
          100% { transform: translateY(-105vh) scale(1.15); opacity:0; }
        }
        .about-bubble {
          animation: aboutBubble var(--ab-dur,10s) ease-in var(--ab-delay,0s) infinite;
        }

        /* glowing stat box pulse */
        @keyframes statGlow {
          0%,100% { box-shadow: 0 0 12px rgba(56,189,248,0.15); }
          50%     { box-shadow: 0 0 28px rgba(56,189,248,0.38); }
        }
        .stat-pulse { animation: statGlow 3.5s ease-in-out infinite; }

        /* water ripple on octopus container */
        @keyframes rippleRing {
          0%   { transform: scale(0.7); opacity: 0.5; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .ripple-ring {
          position:absolute; inset:-20%; border-radius:50%;
          border: 1.5px solid rgba(56,189,248,0.3);
          animation: rippleRing 3s ease-out infinite;
          pointer-events:none;
        }
        .ripple-ring:nth-child(2) { animation-delay: 1s; }
        .ripple-ring:nth-child(3) { animation-delay: 2s; }

        /* text shimmer on hero label */
        @keyframes shimmerText {
          0%,100% { opacity:0.7; }
          50%     { opacity:1; }
        }
        .shimmer-label { animation: shimmerText 2.5s ease-in-out infinite; }

        /* floating particles */
        @keyframes particleDrift {
          0%   { transform:translateY(0) translateX(0); opacity:0.6; }
          50%  { transform:translateY(-18px) translateX(8px); opacity:1; }
          100% { transform:translateY(-4px)  translateX(-4px); opacity:0.6; }
        }
        .particle { animation: particleDrift var(--p-dur,4s) ease-in-out var(--p-delay,0s) infinite; }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #071e33 0%, #07233f 40%, #0a3352 80%, #0c4a6e 100%)',
          paddingBottom: 0,
        }}
      >
        {/* ── Ambient bubbles ── */}
        <div ref={bubblesRef} className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
          {bubbles.map((b, i) => (
            <div key={i} className="absolute rounded-full about-bubble"
              style={{
                width:  b.size, height: b.size,
                left:   `${b.left}%`, top: `${b.top}%`,
                '--ab-dur':   `${b.dur}s`,
                '--ab-delay': `${b.delay}s`,
                background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.5), transparent 60%)',
                border: '1px solid rgba(125,211,252,0.3)',
              }} />
          ))}
        </div>

        {/* ── Floating particles ── */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute particle"
              style={{
                width: 4, height: 4, borderRadius: '50%',
                background: `rgba(56,189,248,${0.3 + Math.random()*0.4})`,
                left:  `${10 + i*11}%`,
                top:   `${15 + (i % 4)*20}%`,
                '--p-dur':   `${3 + i * 0.7}s`,
                '--p-delay': `${i * 0.5}s`,
                boxShadow: '0 0 6px rgba(56,189,248,0.6)',
              }} />
          ))}
        </div>

        {/* ── Bubbles-tile texture ── */}
        <div className="absolute inset-0 pointer-events-none" style={{
          zIndex: 0,
          backgroundImage:  'url(/images/bubbles-tile.png)',
          backgroundRepeat: 'repeat',
          backgroundSize:   '300px 300px',
          opacity: 0.035,
        }} />

        {/* ── Main content ── */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-24 lg:py-36" style={{ zIndex: 2 }}>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* ──────── LEFT: text ──────── */}
            <div>
              <p className="sr-fade shimmer-label text-xs uppercase tracking-[0.28em] font-body font-semibold mb-4"
                style={{ color: '#38bdf8' }}>
                <i className="fa-solid fa-water mr-2" />About ATLAS
              </p>

              <h2 className="sr-fade font-nature leading-tight mb-6"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  color: '#e0f7ff',
                  textShadow: '0 0 40px rgba(14,165,233,0.3)',
                  transitionDelay: '0.1s',
                }}>
                Where students build<br />
                <span style={{
                  background: 'linear-gradient(135deg, #7dd3fc 0%, #38bdf8 45%, #a7f3d0 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  the future in a day.
                </span>
              </h2>

              <p className="sr-fade text-base sm:text-lg leading-relaxed mb-5 font-body"
                style={{ color: 'rgba(125,211,252,0.82)', transitionDelay: '0.18s' }}>
                ATLAS is Earl of March Secondary School's flagship hackathon — a full 12-hour sprint
                where students from across Kanata come together to create, learn, and compete.
              </p>
              <p className="sr-fade text-base leading-relaxed mb-10 font-body"
                style={{ color: 'rgba(125,211,252,0.65)', transitionDelay: '0.26s' }}>
                Whether you're a first-time coder or a seasoned builder, ATLAS is designed to push your
                limits, connect you with mentors, and celebrate the creativity that only happens when
                bright minds tackle real problems under pressure.
              </p>

              {/* Stats */}
              <div className="sr-stagger grid grid-cols-2 sm:grid-cols-3 gap-4" style={{ transitionDelay: '0.3s' }}>
                {stats.map((s, i) => (
                  <div key={s.label} className="stat-pulse rounded-2xl text-center p-5 group cursor-default"
                    style={{
                      background: 'rgba(3,105,161,0.2)',
                      border: '1px solid rgba(56,189,248,0.22)',
                      backdropFilter: 'blur(8px)',
                      animationDelay: `${i * 0.4}s`,
                      transition: 'transform 0.3s, background 0.3s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.background='rgba(3,105,161,0.35)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.background='rgba(3,105,161,0.2)' }}
                  >
                    <i className={`fa-solid ${s.icon} text-xl mb-2 block`} style={{ color: '#0ea5e9' }} />
                    <div className="font-nature text-3xl"
                      style={{
                        background: 'linear-gradient(135deg,#7dd3fc,#38bdf8,#a7f3d0)',
                        WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
                      }}>
                      {s.value}
                    </div>
                    <div className="text-xs uppercase tracking-wider mt-1 font-body"
                      style={{ color: 'rgba(125,211,252,0.55)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ──────── RIGHT: octopus + decorations ──────── */}
            <div className="sr-slide-right relative flex justify-center items-center min-h-[420px]" style={{ transitionDelay: '0.15s' }}>
              {/* Deep glow background circle */}
              <div style={{
                position: 'absolute',
                width: '70%', paddingTop: '70%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
                top: '50%', left: '50%',
                transform: 'translate(-50%,-50%)',
              }} />

              {/* Seaweed behind octopus */}
              <img src="/images/seaweed-left.png"  alt="" className="seaweed-sway absolute pointer-events-none"
                style={{ height: 280, width: 'auto', opacity: 0.5, left: '-4%', bottom: 0 }} />
              <img src="/images/seaweed-right.png" alt="" className="seaweed-sway-reverse absolute pointer-events-none"
                style={{ height: 240, width: 'auto', opacity: 0.4, right: '-4%', bottom: 0 }} />

              {/* Ripple rings */}
              <div style={{ position: 'absolute', width: '55%', paddingTop: '55%', top: '22%', left: '22%', pointerEvents: 'none' }}>
                <div className="ripple-ring" />
                <div className="ripple-ring" />
                <div className="ripple-ring" />
              </div>

              {/* Avatar ring frame around octopus */}
              <div style={{ position: 'relative', zIndex: 5 }}>
                <img src="/images/avatar-frame.png" alt="" className="absolute pointer-events-none"
                  style={{
                    width: '115%', height: '115%',
                    top: '-7.5%', left: '-7.5%',
                    opacity: 0.65,
                    filter: 'drop-shadow(0 0 18px rgba(56,189,248,0.4))',
                    animation: 'spin 30s linear infinite',
                  }} />

                {/* Octopus mascot */}
                <div ref={octRef} className="will-change-transform">
                  <img
                    src="/images/octopus.png"
                    alt="ATLAS Octopus Mascot"
                    className="jelly-float2"
                    style={{
                      maxWidth: 'min(380px, 82vw)',
                      width: '100%',
                      height: 'auto',
                      filter: 'drop-shadow(0 0 50px rgba(56,189,248,0.3))',
                    }}
                  />
                </div>
              </div>

              {/* Mini jellyfish accent */}
              <img src="/images/jelly-teal.png" alt="" className="jelly-float absolute pointer-events-none"
                style={{ width: 70, right: '2%', top: '10%', opacity: 0.7, filter: 'drop-shadow(0 0 10px rgba(56,189,248,0.4))' }} />
              <img src="/images/jelly-pink.png" alt="" className="jelly-float3 absolute pointer-events-none"
                style={{ width: 55, left: '3%', top: '18%', opacity: 0.6, filter: 'drop-shadow(0 0 10px rgba(255,105,180,0.35))' }} />

              {/* Crab peeking in from bottom */}
              <img src="/images/crab.png" alt="" className="jelly-float3 absolute pointer-events-none"
                style={{ width: 90, bottom: 0, right: '10%', opacity: 0.85, filter: 'drop-shadow(0 0 14px rgba(249,115,22,0.35))', animationDelay: '2s' }} />
            </div>
          </div>

          {/* ──────── BOTTOM: coral + fish panorama ──────── */}
          <div className="sr-fade relative mt-20 rounded-3xl overflow-hidden" style={{ transitionDelay: '0.4s' }}>
            {/* Ocean floor scene */}
            <div style={{
              background: 'linear-gradient(180deg, rgba(7,30,51,0) 0%, rgba(4,15,26,0.7) 100%)',
              border: '1px solid rgba(56,189,248,0.1)',
              borderRadius: '1.5rem',
              padding: '2rem 1.5rem 0',
              position: 'relative',
              overflow: 'hidden',
              minHeight: 220,
            }}>
              {/* Faint background scene */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 50% 100%, rgba(10,51,82,0.8) 0%, transparent 70%)',
              }} />

              {/* Fish school drifting through */}
              <img src="/images/fish-school.png" alt="" className="fish-drift absolute pointer-events-none"
                style={{ width: 200, bottom: '30%', opacity: 0.5, animationDelay: '4s', filter: 'drop-shadow(0 0 6px rgba(56,189,248,0.3))' }} />

              {/* Coral + seaweed floor */}
              <div className="relative flex justify-between items-end" style={{ zIndex: 3 }}>
                <img src="/images/coral-left.png"  alt="" className="seaweed-sway"  style={{ height: 160, width: 'auto', opacity: 0.9 }} />
                <img src="/images/seaweed-left.png" alt="" className="seaweed-sway" style={{ height: 190, width: 'auto', opacity: 0.55, marginLeft: 16 }} />

                {/* Hourglass centre decoration */}
                <div className="flex flex-col items-center" style={{ flex: 1 }}>
                  <img src="/images/hourglass.png" alt="" className="jelly-float2"
                    style={{ height: 100, width: 'auto', filter: 'drop-shadow(0 0 16px rgba(56,189,248,0.4))', opacity: 0.85 }} />
                  <p className="font-nature text-center mt-2 mb-4"
                    style={{ color: 'rgba(125,211,252,0.7)', fontSize: '1.1rem', letterSpacing: '0.05em' }}>
                    Time is ticking, diver.
                  </p>
                </div>

                <img src="/images/seaweed-right.png" alt="" className="seaweed-sway-reverse" style={{ height: 200, width: 'auto', opacity: 0.55, marginRight: 16 }} />
                <img src="/images/coral-right.png" alt="" className="seaweed-sway-reverse" style={{ height: 150, width: 'auto', opacity: 0.9 }} />
              </div>

              {/* Floor gradient */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
                background: 'linear-gradient(to top, rgba(4,15,26,0.9), transparent)',
                zIndex: 4,
              }} />
            </div>
          </div>
        </div>

        {/* ── Bottom blend wave into WhyJoin ── */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none" style={{ zIndex: 10 }}>
          <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none" style={{ display:'block', width:'100%', height:100 }}>
            <path d="M0,50 C300,100 600,10 900,55 C1100,85 1300,20 1440,50 L1440,100 L0,100 Z"
              fill="#0c4a6e" />
          </svg>
        </div>
      </section>
    </>
  )
}