import React from 'react'
import WaveDivider from '../components/WaveDivider'

const reasons = [
  {
    icon:  'fa-bolt',
    title: 'Push Beyond Limits',
    body:  'Tackle real engineering challenges with limited time and unlimited creativity. Discover what you\'re actually capable of when the clock is ticking.',
    color: '#38bdf8',
  },
  {
    icon:  'fa-handshake',
    title: 'Build Real Connections',
    body:  'Meet mentors, industry volunteers, and future collaborators who share your passion for building cool things.',
    color: '#a7f3d0',
  },
  {
    icon:  'fa-trophy',
    title: 'Win Prizes',
    body:  'Compete for cash prizes and special category awards. Recognition that looks great on any portfolio or resume.',
    color: '#fbbf24',
  },
  {
    icon:  'fa-palette',
    title: 'Any Skill Welcome',
    body:  'No coding? No problem. Designers, artists, writers, and entrepreneurs are just as valuable as engineers.',
    color: '#f97316',
  },
  {
    icon:  'fa-burger',
    title: 'Free Food & Fun',
    body:  'We keep the energy high all day. Snacks, music, mini-challenges, and a closing ceremony that celebrates everyone.',
    color: '#fef9c3',
  },
  {
    icon:  'fa-rocket',
    title: 'Ship Something Real',
    body:  'In 12 hours you\'ll go from idea to demo. That momentum — the proof you can do it — stays with you forever.',
    color: '#c084fc',
  },
]

export default function WhyJoin() {
  return (
    <section
      id="why-join"
      className="relative py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg, #0c4a6e 0%, #071e33 100%)' }}
    >
      {/* Bubbles tile overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.06]"
        style={{
          backgroundImage:  'url(/images/bubbles-tile.png)',
          backgroundRepeat: 'repeat',
          backgroundSize:   '400px 400px',
        }}
      />

      {/* Fish school section drift */}
      <img
        src="/images/fish-school.png"
        alt=""
        className="absolute right-0 z-10 pointer-events-none fish-drift opacity-30"
        style={{ width: 200, height: 'auto', top: '30%', animationDelay: '6s' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-teal font-body font-semibold mb-4">
            <i className="fa-solid fa-compass mr-2" />Six Reasons
          </p>
          <h2 className="font-nature text-4xl sm:text-5xl lg:text-6xl text-sky-blue mb-4">
            Dive in{' '}
            <span className="text-gradient-ocean">head-first.</span>
          </h2>
          <p className="text-aqua-light/70 font-body text-lg max-w-2xl mx-auto leading-relaxed">
            ATLAS isn't just a competition. It's 12 hours that can change how you see
            what you're capable of.
          </p>
        </div>

        {/* Card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="card-ocean rounded-2xl p-7 group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 icon-glow"
                style={{
                  background: `${r.color}18`,
                  border: `1px solid ${r.color}40`,
                }}
              >
                <i
                  className={`fa-solid ${r.icon} text-xl`}
                  style={{ color: r.color }}
                />
              </div>

              <h3
                className="font-nature text-2xl mb-3"
                style={{ color: r.color }}
              >
                {r.title}
              </h3>
              <p className="text-aqua-light/70 font-body text-sm leading-relaxed">
                {r.body}
              </p>

              {/* Bottom accent line */}
              <div
                className="mt-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${r.color}, transparent)` }}
              />
            </div>
          ))}
        </div>

        {/* Coral decorations */}
        <div className="relative mt-8 flex justify-between items-end pointer-events-none">
          <img
            src="/images/coral-left.png"
            alt=""
            style={{ height: 180, width: 'auto', opacity: 0.6 }}
          />
          <img
            src="/images/coral-right.png"
            alt=""
            style={{ height: 180, width: 'auto', opacity: 0.6 }}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10">
        <WaveDivider fill="#071e33" />
      </div>
    </section>
  )
}