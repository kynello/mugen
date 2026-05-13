'use client'

const logos = [
  'Clandestine','Codecraft_','ennLabs','GlobalBank',
  '45 Degrees°','AlphaWave','Biosynthesia','Boltshift',
  'Clandestine','Codecraft_','ennLabs','GlobalBank',
  '45 Degrees°','AlphaWave','Biosynthesia','Boltshift',
]

export default function Ticker() {
  return (
    <div
      className="overflow-hidden select-none"
      style={{ borderTop: '1px solid #1c1c1c', borderBottom: '1px solid #1c1c1c', padding: '14px 0', background: '#050505' }}
    >
      <div className="flex animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
        {logos.map((name, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 mx-12 text-sm font-medium"
            style={{ color: '#444' }}
          >
            <span
              className="inline-block w-4 h-4 rounded-sm flex-shrink-0"
              style={{ background: '#2a2a2a' }}
            />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
