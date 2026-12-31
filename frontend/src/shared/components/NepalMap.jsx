// Illustrative map only: the outline and pins are not survey-accurate.
const outline =
  'M34 99 L52 85 62 65 83 64 94 48 111 53 123 33 144 40 156 56 174 59 190 80 202 73 223 86 233 101 255 105 265 120 288 116 303 127 322 120 337 133 354 127 372 144 385 138 405 153 423 146 439 158 458 151 475 161 492 151 513 158 528 150 545 157 554 174 546 190 557 207 547 224 528 217 509 224 490 213 469 215 453 205 432 213 415 200 395 197 372 201 350 185 327 188 308 174 287 172 270 160 244 158 227 142 210 146 189 132 162 132 143 120 122 122 103 112 76 115 57 107 Z'

const pins = [
  { name: 'Kathmandu', x: 326, y: 165, labelX: 278, labelY: 214, color: '#61a5ff' },
  { name: 'Sindhupalchok', x: 367, y: 150, labelX: 334, labelY: 93, color: '#ffba64' },
  { name: 'Sunsari', x: 470, y: 184, labelX: 415, labelY: 245, color: '#ff727c' },
  { name: 'Morang', x: 499, y: 190, labelX: 458, labelY: 127, color: '#ffba64' },
  { name: 'Jhapa', x: 531, y: 197, labelX: 522, labelY: 252, color: '#61a5ff' },
]

const contours = [42, 56, 70, 84, 98, 112, 126, 140, 154]

export default function NepalMap({ dark = false, districts, id = 'nepal' }) {
  const visiblePins = pins.filter(({ name }) => !districts || districts.includes(name))
  return (
    <svg
      role="img"
      aria-label="Illustrative map of Nepal with affected districts"
      viewBox="0 0 592 286"
      className="block w-full"
    >
      <defs>
        <pattern id={`${id}-dots`} width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={dark ? '#5478a8' : '#9fb6d2'} opacity=".38" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <path d={outline} />
        </clipPath>
      </defs>

      <rect width="592" height="286" rx="14" fill={dark ? '#162d50' : '#edf4fd'} />
      <rect width="592" height="286" rx="14" fill={`url(#${id}-dots)`} />
      <path
        d={outline}
        fill={dark ? '#294872' : '#cfdef4'}
        stroke={dark ? '#6791c8' : '#648abc'}
        strokeWidth="1.5"
      />
      <g
        clipPath={`url(#${id}-clip)`}
        fill="none"
        stroke={dark ? '#5376a2' : '#91afd4'}
        strokeWidth="1"
        opacity=".76"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${8 + i * 45} 7 q-24 37 12 63 t-4 75 t17 95 t-10 65`} />
        ))}
        {contours.map((y) => (
          <path key={y} d={`M0 ${y} Q125 ${y - 27} 224 ${y + 42} T591 ${y + 93}`} />
        ))}
      </g>
      <text
        x="19"
        y="263"
        fill={dark ? '#afc6e4' : '#3c587c'}
        fontSize="12"
        letterSpacing="3"
        fontWeight="700"
      >
        N E P A L
      </text>

      {visiblePins.map(({ name, x, y, labelX, labelY, color }) => (
        <g key={name}>
          <path
            d={`M${x} ${y} L${labelX + 17} ${labelY - 6}`}
            stroke={dark ? '#91add3' : '#6583a8'}
            fill="none"
          />
          <circle cx={x} cy={y} r="10" fill={color} opacity=".23" />
          <circle cx={x} cy={y} r="4.5" fill={color} stroke={dark ? '#fff' : '#263445'} strokeWidth="1.2" />
          <rect
            x={labelX - 5}
            y={labelY - 14}
            width={name.length * 7.5 + 11}
            height="20"
            rx="4"
            fill={dark ? '#1a365b' : '#fff'}
          />
          <text x={labelX} y={labelY} fill={dark ? '#edf5ff' : '#233957'} fontSize="13" fontWeight="600">
            {name}
          </text>
        </g>
      ))}
    </svg>
  )
}
