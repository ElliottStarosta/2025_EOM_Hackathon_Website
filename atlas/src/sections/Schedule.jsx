import React from 'react'
import WaveDivider from '../components/WaveDivider'

const events = [
  {
    time:  '8:00 AM',
    title: 'Check In',
    body:  'Doors open. Grab your badge, meet your team, and settle in. Opening ceremony with team introductions and theme announcement.',
    icon:  'fa-door-open',
    color: '#38bdf8',
  },
  {
    time:  '9:00 AM',
    title: 'Hacking Begins',
    body:  'The clock starts. Teams receive the prompt and the sprint begins. Mentors are available from the first minute.',
    icon:  'fa-code',
    color: '#a7f3d0',
    highlight: true,
  },
  {
    time:  '10:30 AM',
    title: 'Workshop: Design Basics',
    body:  'Optional 45-min workshop on UI/UX fundamentals. Perfect for non-designers who want their project to look great.',
    icon:  'fa-pen-ruler',
    color: '#c084fc',
    tag:   'Optional',
  },
  {
    time:  '12:00 PM',
    title: 'Lunch',
    body:  'Free lunch provided. A great chance to share early progress, get feedback from mentors, and recharge.',
    icon:  'fa-utensils',
    color: '#fbbf24',
  },
  {
    time:  '1:00 PM',
    title: 'Workshop: APIs & Tools',
    body:  'Optional 45-min deep-dive on popular APIs, Firebase, and rapid prototyping tools to accelerate your build.',
    icon:  'fa-plug',
    color: '#c084fc',
    tag:   'Optional',
  },
  {
    time:  '3:00 PM',
    title: 'Mentor Check-In',
    body:  'Mentors do a round of tables. Teams pitch their current state in 60 seconds and get direct feedback.',
    icon:  'fa-comments',
    color: '#38bdf8',
  },
  {
    time:  '6:00 PM',
    title: 'Presentations Begin',
    body:  'Each team gets 4 minutes to present + 2 minutes Q&A with judges. All participants are encouraged to watch.',
    icon:  'fa-presentation-screen',
    color: '#f97316',
    highlight: true,
  },
  {
    time:  '7:30 PM',
    title: 'Awards Ceremony',
    body:  'Judges announce winners for all prize categories. Special awards, shoutouts, and closing remarks from organizers.',
    icon:  'fa-trophy',
    color: '#fbbf24',
    highlight: true,
  },
  {
    time:  '8:00 PM',
    title: 'Wrap-Up & Goodbye',
    body:  'Final photo ops, collect your swag, and bask in the glow of having shipped something in a day. You did it.',
    icon:  'fa-star',
    color: '#a7f3d0',
  },
]

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="relative py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg, #071e33 0%, #0a2d45 100%)' }}
    >
      {/* Seaweed edges */}
      <img
        src="/images/seaweed-left.png"
        alt=""
        className="absolute left-0 top-1/4 seaweed-sway pointer-events-none opacity-40 hidden lg:block"
        style={{ height: 300, width: 'auto' }}
      />
      <img
        src="/images/seaweed-right.png"
        alt=""
        className="absolute right-0 top-1/3 seaweed-sway-reverse pointer-events-none opacity-40 hidden lg:block"
        style={{ height: 280, width: 'auto' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-teal font-body font-semibold mb-4">
            <i className="fa-solid fa-calendar-days mr-2" />May 2nd Schedule
          </p>
          <h2 className="font-nature text-4xl sm:text-5xl text-sky-blue mb-4">
            Your{' '}
            <span className="text-gradient-ocean">12 hours,</span>{' '}
            mapped out.
          </h2>
          <p className="text-aqua-light/70 font-body text-base max-w-xl mx-auto">
            From first badge to final bow — here's how the day unfolds at Earl of March Secondary School.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(56,189,248,0.5), rgba(56,189,248,0.05))' }}
          />

          <div className="space-y-8 pl-4">
            {events.map((e, i) => (
              <div key={i} className="relative flex gap-6 group">
                {/* Dot */}
                <div
                  className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 mt-1"
                  style={{
                    background: e.highlight ? e.color : 'rgba(7,30,51,0.9)',
                    borderColor: e.color,
                    boxShadow: e.highlight ? `0 0 16px ${e.color}80` : 'none',
                  }}
                >
                  {e.highlight && (
                    <div className="w-2 h-2 rounded-full bg-navy-dark" />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`flex-1 rounded-xl p-5 mb-2 transition-all duration-300 group-hover:translate-x-1 ${
                    e.highlight ? 'card-ocean' : 'bg-white/[0.03] border border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <i
                        className={`fa-solid ${e.icon} text-sm`}
                        style={{ color: e.color }}
                      />
                      <span
                        className="font-nature text-xl"
                        style={{ color: e.color }}
                      >
                        {e.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {e.tag && (
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-body"
                          style={{
                            background: 'rgba(192,132,252,0.15)',
                            color: '#c084fc',
                            border: '1px solid rgba(192,132,252,0.3)',
                          }}
                        >
                          {e.tag}
                        </span>
                      )}
                      <span className="text-aqua-light/50 text-xs font-body font-medium whitespace-nowrap">
                        {e.time}
                      </span>
                    </div>
                  </div>
                  <p className="text-aqua-light/60 font-body text-sm leading-relaxed mt-2">
                    {e.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10">
        <WaveDivider fill="#071e33" />
      </div>
    </section>
  )
}