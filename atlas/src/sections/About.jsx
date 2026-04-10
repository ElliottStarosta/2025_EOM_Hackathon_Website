import React from 'react'
import WaveDivider from '../components/WaveDivider'

const stats = [
  { icon: 'fa-clock',       value: '12',       label: 'Hours'           },
  { icon: 'fa-users',       value: '50+',      label: 'Expected Hackers'},
  { icon: 'fa-user-group',  value: '3',        label: 'Per Team'        },
  { icon: 'fa-lightbulb',   value: '∞',        label: 'Ideas'           },
  { icon: 'fa-sun',         value: '8AM–8PM',  label: 'May 2nd'         },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative"
      style={{ background: 'linear-gradient(180deg, #071e33 0%, #0a3352 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: text */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-teal font-body font-semibold mb-4">
              <i className="fa-solid fa-water mr-2" />About ATLAS
            </p>
            <h2 className="font-nature text-4xl sm:text-5xl lg:text-6xl text-sky-blue mb-6 leading-tight">
              Where students build<br />
              <span className="text-gradient-ocean">the future in a day.</span>
            </h2>

            <p className="text-aqua-light/80 font-body text-base sm:text-lg leading-relaxed mb-6">
              ATLAS is Earl of March Secondary School's flagship hackathon — a full 12-hour sprint
              where students from across Kanata come together to create, learn, and compete.
            </p>
            <p className="text-aqua-light/70 font-body text-base leading-relaxed mb-10">
              Whether you're a first-time coder or a seasoned builder, ATLAS is designed to push your
              limits, connect you with mentors, and celebrate the creativity that only happens when
              bright minds tackle real problems under pressure.
            </p>

            {/* Stat grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {stats.map(s => (
                <div key={s.label} className="stat-box">
                  <i className={`fa-solid ${s.icon} text-teal text-xl mb-2 block`} />
                  <div className="font-nature text-3xl text-gradient-ocean">{s.value}</div>
                  <div className="text-aqua-light/60 text-xs uppercase tracking-wider font-body mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: octopus + seaweed decoration */}
          <div className="relative flex justify-center items-end">
            {/* Seaweed edge */}
            <img
              src="/images/seaweed-left.png"
              alt=""
              className="absolute left-0 bottom-0 seaweed-sway pointer-events-none"
              style={{ height: 260, width: 'auto', opacity: 0.55 }}
            />
            <img
              src="/images/seaweed-right.png"
              alt=""
              className="absolute right-0 bottom-0 seaweed-sway-reverse pointer-events-none"
              style={{ height: 220, width: 'auto', opacity: 0.45 }}
            />

            {/* Octopus mascot */}
            <div className="relative z-10">
              <img
                src="/images/octopus.png"
                alt="ATLAS Octopus Mascot"
                className="jelly-float2"
                style={{
                  maxWidth: 'min(420px, 85vw)',
                  width: '100%',
                  height: 'auto',
                  filter: 'drop-shadow(0 0 40px rgba(56,189,248,0.25))',
                }}
              />
            </div>

            {/* Floating hero-bg-2 ring accent */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 60% 60%, rgba(14,165,233,0.08), transparent 70%)' }}
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10">
        <WaveDivider fill="#0c4a6e" />
      </div>
    </section>
  )
}