import React, { useState, useEffect } from 'react'

const TARGET = new Date('2025-05-02T08:00:00')

function pad(n) { return String(n).padStart(2, '0') }

export default function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft())

  function getTimeLeft() {
    const diff = TARGET - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000)  / 60000),
      seconds: Math.floor((diff % 60000)    / 1000),
    }
  }

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days',    value: pad(time.days)    },
    { label: 'Hours',   value: pad(time.hours)   },
    { label: 'Minutes', value: pad(time.minutes) },
    { label: 'Seconds', value: pad(time.seconds) },
  ]

  return (
    <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
      {units.map((u, i) => (
        <React.Fragment key={u.label}>
          <div className="countdown-digit flex flex-col items-center px-4 py-3 min-w-[70px]">
            <span className="font-nature text-4xl sm:text-5xl text-gradient-ocean leading-none">
              {u.value}
            </span>
            <span className="text-aqua-light/70 text-xs uppercase tracking-widest mt-1 font-body">
              {u.label}
            </span>
          </div>
          {i < 3 && (
            <span className="text-aqua-mid text-3xl font-light opacity-60 self-start mt-2">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}