import type { AnimalId } from './animalTypes'

interface AnimalIllustrationProps {
  id: AnimalId
  active?: boolean
  className?: string
}

export function AnimalIllustration({ id, active = false, className = '' }: AnimalIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`animal-art ${active ? 'active' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      {renderAnimal(id)}
    </svg>
  )
}

function renderAnimal(id: AnimalId) {
  switch (id) {
    case 'cow':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="34" ry="6" />
          <ellipse className="animal-body" cx="60" cy="72" rx="38" ry="30" fill="#F5F5F5" />
          <ellipse cx="42" cy="78" rx="8" ry="10" fill="#FFB6C1" opacity="0.7" />
          <ellipse cx="78" cy="78" rx="8" ry="10" fill="#FFB6C1" opacity="0.7" />
          <circle className="animal-head" cx="60" cy="42" r="28" fill="#FFFAFA" />
          <ellipse cx="38" cy="38" rx="7" ry="10" fill="#FFB6C1" opacity="0.65" />
          <ellipse cx="82" cy="38" rx="7" ry="10" fill="#FFB6C1" opacity="0.65" />
          <path className="animal-ear" d="M38 22 Q32 8 42 18" fill="#FFB6C1" stroke="#E8A0A0" strokeWidth="2" />
          <path className="animal-ear right" d="M82 22 Q88 8 78 18" fill="#FFB6C1" stroke="#E8A0A0" strokeWidth="2" />
          <circle cx="50" cy="40" r="5" fill="#2D3436" />
          <circle cx="70" cy="40" r="5" fill="#2D3436" />
          <circle cx="51" cy="39" r="1.8" fill="#fff" />
          <circle cx="71" cy="39" r="1.8" fill="#fff" />
          <ellipse cx="60" cy="50" rx="8" ry="6" fill="#FFB6C1" />
          <circle cx="57" cy="49" r="1.5" fill="#E17055" />
          <circle cx="63" cy="49" r="1.5" fill="#E17055" />
        </>
      )
    case 'sheep':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="32" ry="6" />
          <g className="animal-body">
            {[...Array(8)].map((_, i) => (
              <circle
                key={i}
                cx={38 + (i % 4) * 14}
                cy={58 + Math.floor(i / 4) * 14}
                r="11"
                fill="#fff"
                stroke="#E8EEF7"
                strokeWidth="2"
              />
            ))}
          </g>
          <circle className="animal-head" cx="60" cy="42" r="22" fill="#2D3436" />
          <circle cx="52" cy="40" r="4" fill="#fff" />
          <circle cx="68" cy="40" r="4" fill="#fff" />
          <circle cx="53" cy="39" r="1.5" fill="#2D3436" />
          <circle cx="69" cy="39" r="1.5" fill="#2D3436" />
          <ellipse cx="60" cy="50" rx="5" ry="4" fill="#FFB6C1" />
        </>
      )
    case 'pig':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="32" ry="6" />
          <ellipse className="animal-body" cx="60" cy="72" rx="34" ry="28" fill="#FFB7C5" />
          <circle className="animal-head" cx="60" cy="44" r="26" fill="#FFC8D4" />
          <path className="animal-ear" d="M38 28 Q30 14 44 24" fill="#FFB7C5" stroke="#F093A5" strokeWidth="2" />
          <path className="animal-ear right" d="M82 28 Q90 14 76 24" fill="#FFB7C5" stroke="#F093A5" strokeWidth="2" />
          <circle cx="50" cy="42" r="4.5" fill="#2D3436" />
          <circle cx="70" cy="42" r="4.5" fill="#2D3436" />
          <circle cx="51" cy="41" r="1.6" fill="#fff" />
          <circle cx="71" cy="41" r="1.6" fill="#fff" />
          <ellipse cx="60" cy="52" rx="12" ry="9" fill="#FF8FAB" />
          <circle cx="56" cy="52" r="2" fill="#E17055" />
          <circle cx="64" cy="52" r="2" fill="#E17055" />
          <path className="animal-tail" d="M88 68 Q102 58 96 78" fill="none" stroke="#FFB7C5" strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'cat':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="28" ry="6" />
          <ellipse className="animal-body" cx="60" cy="74" rx="28" ry="24" fill="#FFB347" />
          <circle className="animal-head" cx="60" cy="44" r="24" fill="#FFC56E" />
          <path className="animal-ear" d="M42 28 L38 12 L52 24 Z" fill="#FFB347" stroke="#E8952E" strokeWidth="1.5" />
          <path className="animal-ear right" d="M78 28 L82 12 L68 24 Z" fill="#FFB347" stroke="#E8952E" strokeWidth="1.5" />
          <circle cx="50" cy="42" r="5" fill="#2D3436" />
          <circle cx="70" cy="42" r="5" fill="#2D3436" />
          <circle cx="51" cy="41" r="2" fill="#fff" />
          <circle cx="71" cy="41" r="2" fill="#fff" />
          <path d="M54 50 Q60 54 66 50" fill="none" stroke="#E17055" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="48" x2="34" y2="46" stroke="#E8952E" strokeWidth="1.5" />
          <line x1="44" y1="52" x2="34" y2="54" stroke="#E8952E" strokeWidth="1.5" />
          <line x1="76" y1="48" x2="86" y2="46" stroke="#E8952E" strokeWidth="1.5" />
          <line x1="76" y1="52" x2="86" y2="54" stroke="#E8952E" strokeWidth="1.5" />
          <path className="animal-tail" d="M84 72 Q98 58 92 88" fill="none" stroke="#FFB347" strokeWidth="6" strokeLinecap="round" />
        </>
      )
    case 'dog':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="30" ry="6" />
          <ellipse className="animal-body" cx="60" cy="74" rx="30" ry="24" fill="#C68E59" />
          <ellipse className="animal-head" cx="60" cy="44" rx="26" ry="24" fill="#D4A574" />
          <ellipse className="animal-ear" cx="40" cy="36" rx="10" ry="16" fill="#A66B3A" transform="rotate(-15 40 36)" />
          <ellipse className="animal-ear right" cx="80" cy="36" rx="10" ry="16" fill="#A66B3A" transform="rotate(15 80 36)" />
          <circle cx="50" cy="42" r="5" fill="#2D3436" />
          <circle cx="70" cy="42" r="5" fill="#2D3436" />
          <circle cx="51" cy="41" r="2" fill="#fff" />
          <circle cx="71" cy="41" r="2" fill="#fff" />
          <ellipse cx="60" cy="52" rx="10" ry="8" fill="#2D3436" />
          <path d="M56 54 Q60 58 64 54" fill="#E17055" />
          <path className="animal-tail" d="M86 70 Q100 52 94 82" fill="none" stroke="#A66B3A" strokeWidth="6" strokeLinecap="round" />
        </>
      )
    case 'duck':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="30" ry="6" />
          <ellipse className="animal-body" cx="60" cy="72" rx="32" ry="26" fill="#FFE066" />
          <circle className="animal-head" cx="60" cy="42" r="24" fill="#FFEB3B" />
          <circle cx="50" cy="40" r="4.5" fill="#2D3436" />
          <circle cx="70" cy="40" r="4.5" fill="#2D3436" />
          <circle cx="51" cy="39" r="1.6" fill="#fff" />
          <circle cx="71" cy="39" r="1.6" fill="#fff" />
          <path className="animal-beak" d="M60 46 L72 50 Q60 56 48 50 Z" fill="#FF9800" />
          <path d="M34 68 Q20 62 28 78" fill="#FF9800" />
        </>
      )
    case 'lion':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="34" ry="6" />
          <circle className="animal-mane" cx="60" cy="44" r="36" fill="#FFB347" opacity="0.85" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx={60 + Math.cos((deg * Math.PI) / 180) * 34}
              cy={44 + Math.sin((deg * Math.PI) / 180) * 34}
              r="8"
              fill="#FF9800"
            />
          ))}
          <circle className="animal-head" cx="60" cy="44" r="22" fill="#FFD180" />
          <circle cx="52" cy="42" r="4" fill="#2D3436" />
          <circle cx="68" cy="42" r="4" fill="#2D3436" />
          <circle cx="53" cy="41" r="1.5" fill="#fff" />
          <circle cx="69" cy="41" r="1.5" fill="#fff" />
          <path d="M54 50 Q60 54 66 50" fill="none" stroke="#2D3436" strokeWidth="2" strokeLinecap="round" />
          <ellipse className="animal-body" cx="60" cy="78" rx="26" ry="20" fill="#FFD180" />
        </>
      )
    case 'monkey':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="28" ry="6" />
          <ellipse className="animal-body" cx="60" cy="74" rx="26" ry="22" fill="#A67C52" />
          <circle className="animal-head" cx="60" cy="44" r="24" fill="#8B6914" />
          <circle cx="60" cy="50" r="14" fill="#FFDAB9" />
          <circle cx="52" cy="40" r="4" fill="#2D3436" />
          <circle cx="68" cy="40" r="4" fill="#2D3436" />
          <circle cx="53" cy="39" r="1.5" fill="#fff" />
          <circle cx="69" cy="39" r="1.5" fill="#fff" />
          <circle cx="44" cy="52" r="7" fill="#FFDAB9" />
          <circle cx="76" cy="52" r="7" fill="#FFDAB9" />
          <path className="animal-tail" d="M84 76 Q104 60 98 96" fill="none" stroke="#8B6914" strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'frog':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="32" ry="6" />
          <ellipse className="animal-body" cx="60" cy="72" rx="36" ry="28" fill="#6BCB77" />
          <circle className="animal-head" cx="48" cy="44" r="16" fill="#55B86A" />
          <circle className="animal-head" cx="72" cy="44" r="16" fill="#55B86A" />
          <circle cx="44" cy="40" r="7" fill="#fff" />
          <circle cx="76" cy="40" r="7" fill="#fff" />
          <circle cx="45" cy="40" r="3.5" fill="#2D3436" />
          <circle cx="77" cy="40" r="3.5" fill="#2D3436" />
          <path d="M54 56 Q60 62 66 56" fill="none" stroke="#3D9E52" strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'owl':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="28" ry="6" />
          <ellipse className="animal-body" cx="60" cy="72" rx="28" ry="26" fill="#C084FC" />
          <circle className="animal-head" cx="60" cy="44" r="28" fill="#A855F7" />
          <circle cx="48" cy="42" r="12" fill="#F3E8FF" />
          <circle cx="72" cy="42" r="12" fill="#F3E8FF" />
          <circle cx="48" cy="42" r="6" fill="#2D3436" />
          <circle cx="72" cy="42" r="6" fill="#2D3436" />
          <circle cx="49" cy="40" r="2" fill="#fff" />
          <circle cx="73" cy="40" r="2" fill="#fff" />
          <path d="M60 50 L66 58 L54 58 Z" fill="#FFB347" />
          <path className="animal-ear" d="M38 24 L34 10 L46 22 Z" fill="#A855F7" />
          <path className="animal-ear right" d="M82 24 L86 10 L74 22 Z" fill="#A855F7" />
        </>
      )
    case 'bear':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="32" ry="6" />
          <ellipse className="animal-body" cx="60" cy="74" rx="30" ry="24" fill="#8B6914" />
          <circle className="animal-head" cx="60" cy="44" r="26" fill="#A67C52" />
          <circle cx="60" cy="50" r="12" fill="#FFDAB9" />
          <circle className="animal-ear" cx="40" cy="28" r="10" fill="#8B6914" />
          <circle className="animal-ear right" cx="80" cy="28" r="10" fill="#8B6914" />
          <circle cx="50" cy="40" r="4" fill="#2D3436" />
          <circle cx="70" cy="40" r="4" fill="#2D3436" />
          <ellipse cx="60" cy="48" rx="5" ry="4" fill="#2D3436" />
        </>
      )
    case 'bunny':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="26" ry="6" />
          <ellipse className="animal-body" cx="60" cy="76" rx="24" ry="20" fill="#fff" stroke="#F0F0F0" strokeWidth="2" />
          <circle className="animal-head" cx="60" cy="48" r="22" fill="#FFFAFA" stroke="#F0F0F0" strokeWidth="2" />
          <ellipse className="animal-ear" cx="48" cy="18" rx="7" ry="20" fill="#FFFAFA" stroke="#FFB7C5" strokeWidth="2" />
          <ellipse className="animal-ear right" cx="72" cy="18" rx="7" ry="20" fill="#FFFAFA" stroke="#FFB7C5" strokeWidth="2" />
          <ellipse cx="48" cy="18" rx="4" ry="14" fill="#FFB7C5" opacity="0.5" />
          <ellipse cx="72" cy="18" rx="4" ry="14" fill="#FFB7C5" opacity="0.5" />
          <circle cx="52" cy="46" r="4" fill="#2D3436" />
          <circle cx="68" cy="46" r="4" fill="#2D3436" />
          <circle cx="53" cy="45" r="1.5" fill="#fff" />
          <circle cx="69" cy="45" r="1.5" fill="#fff" />
          <ellipse cx="60" cy="54" rx="4" ry="3" fill="#FFB7C5" />
        </>
      )
    case 'fox':
      return (
        <>
          <ellipse className="animal-shadow" cx="60" cy="98" rx="28" ry="6" />
          <ellipse className="animal-body" cx="60" cy="74" rx="26" ry="22" fill="#FF7043" />
          <path className="animal-head" d="M36 52 L60 28 L84 52 L72 58 L48 58 Z" fill="#FF7043" />
          <path d="M48 58 L60 68 L72 58" fill="#FFF3E0" />
          <circle cx="52" cy="46" r="4" fill="#2D3436" />
          <circle cx="68" cy="46" r="4" fill="#2D3436" />
          <circle cx="53" cy="45" r="1.5" fill="#fff" />
          <circle cx="69" cy="45" r="1.5" fill="#fff" />
          <circle cx="60" cy="54" r="3" fill="#2D3436" />
          <path className="animal-tail" d="M82 72 Q98 58 90 90 L82 82 Z" fill="#FF7043" />
          <path d="M82 72 L90 90 L86 78 Z" fill="#fff" />
        </>
      )
    default:
      return null
  }
}
