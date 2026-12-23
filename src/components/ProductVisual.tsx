import { useState } from 'react';
import type { ProductItem, TechnicalPlateKind } from '../types/catalog';
import { getDivisionLabel } from '../utils/catalog';

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
  priority?: boolean;
}

function TechnicalPlateSVG({
  kind,
  sku,
}: {
  kind: TechnicalPlateKind;
  sku: string;
}) {
  return (
    <div className="relative w-full h-full texture-linen-subtle flex flex-col justify-between p-5 sm:p-6 select-none overflow-hidden">
      {/* Subtle architectural frame hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#521E15]/14"
      />

      {/* Top spec plate label */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#56463F] tracking-wide">
        <span>{sku}</span>
        <span>KADALLA STUDIO SPEC</span>
      </div>

      {/* Bespoke Mahogany-Ink Architectural Line Illustration */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-3">
        {kind === 'pocket-spring-cutaway' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="Zoned pocket spring and Ceylon latex cutaway diagram"
          >
            {/* Top organic cotton quilt */}
            <path
              d="M28 48 Q 52 38, 76 48 T 124 48 T 172 48 T 220 48 T 268 48 T 292 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="28"
              y="48"
              width="264"
              height="20"
              fill="#521E15"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {/* Pin-core ventilation dots */}
            {[46, 70, 94, 118, 142, 166, 190, 214, 238, 262, 278].map((cx) => (
              <circle key={cx} cx={cx} cy="58" r="2.2" fill="#873A29" fillOpacity="0.7" />
            ))}
            {/* Pocket coil array */}
            <rect
              x="28"
              y="68"
              width="264"
              height="68"
              fill="#FFFFFF"
              fillOpacity="0.65"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {[46, 74, 102, 130, 158, 186, 214, 242, 270].map((x) => (
              <g key={x} stroke="#521E15" strokeWidth="1.2" fill="none">
                <rect x={x - 10} y="73" width="20" height="58" rx="4" strokeOpacity="0.35" />
                <path
                  d={`M ${x - 6} 79 C ${x + 8} 84, ${x - 8} 92, ${x + 6} 98 C ${x - 8} 105, ${x + 8} 114, ${x - 6} 122`}
                />
              </g>
            ))}
            {/* Mahogany timber platform base */}
            <rect
              x="20"
              y="136"
              width="280"
              height="16"
              fill="#3A150F"
              fillOpacity="0.88"
            />
            <line x1="28" y1="164" x2="292" y2="164" stroke="#873A29" strokeWidth="0.9" strokeDasharray="3 3" />
            <text x="160" y="176" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              1,200 ZONED POCKET COILS · 24 CM PROFILE
            </text>
          </svg>
        )}

        {kind === 'hybrid-layers' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="Rubberized Ceylon coconut coir and natural latex hybrid layers diagram"
          >
            {/* Isometric layered mattress cutaway */}
            <polygon
              points="44,62 160,28 276,62 160,96"
              fill="#FFFFFF"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <polygon
              points="44,62 160,96 160,114 44,80"
              fill="#F4EBE6"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <polygon
              points="276,62 160,96 160,114 276,80"
              fill="#E5DCD4"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {/* Coir orthopedic core */}
            <polygon
              points="44,80 160,114 160,144 44,110"
              fill="#521E15"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <polygon
              points="276,80 160,114 160,144 276,110"
              fill="#3A150F"
              fillOpacity="0.34"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {/* Coir fiber cross-hatch */}
            <path
              d="M64 94 L144 118 M74 108 L152 132 M176 118 L256 94 M170 132 L248 108"
              stroke="#521E15"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <text x="160" y="168" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              CEYLON COIR CORE + DUNLOP LATEX CROWN
            </text>
          </svg>
        )}

        {kind === 'latex-topper-profile' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="5 cm natural Ceylon latex topper ventilation profile"
          >
            <rect
              x="34"
              y="56"
              width="252"
              height="52"
              rx="10"
              fill="#FFFFFF"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            {/* Vertical airflow channels */}
            {[58, 82, 106, 130, 154, 178, 202, 226, 250, 268].map((x) => (
              <g key={x}>
                <line
                  x1={x}
                  y1="62"
                  x2={x}
                  y2="102"
                  stroke="#873A29"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <circle cx={x} cy="42" r="2" fill="#521E15" fillOpacity="0.4" />
                <path
                  d={`M ${x} 52 L ${x} 46`}
                  stroke="#521E15"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
              </g>
            ))}
            <line x1="34" y1="126" x2="286" y2="126" stroke="#3A150F" strokeWidth="1.2" />
            <text x="160" y="152" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              50 MM OPEN-CELL VERTICAL PIN VENTILATION
            </text>
          </svg>
        )}

        {kind === 'miter-saw-blueprint' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="255 mm dual-bevel compound sliding miter saw elevation blueprint"
          >
            {/* Die-cast base table */}
            <rect
              x="34"
              y="124"
              width="252"
              height="18"
              rx="2"
              fill="#3A150F"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            {/* Sliding dual rails */}
            <line x1="88" y1="54" x2="246" y2="54" stroke="currentColor" strokeWidth="2.2" />
            <line x1="88" y1="64" x2="246" y2="64" stroke="currentColor" strokeWidth="1.4" />
            {/* Saw head and 255mm blade guard */}
            <path
              d="M112 104 A 46 46 0 1 1 204 104 Z"
              fill="#521E15"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="158"
              cy="104"
              r="34"
              fill="none"
              stroke="#873A29"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <circle cx="158" cy="104" r="7" fill="#3A150F" />
            {/* Rear column & handle */}
            <path
              d="M236 124 L236 44 L256 44 L256 124"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M112 80 L76 62 L68 74 L106 94"
              fill="#3A150F"
              fillOpacity="0.82"
            />
            {/* Cut capacity axis */}
            <line x1="48" y1="154" x2="272" y2="154" stroke="#873A29" strokeWidth="1" />
            <text x="160" y="170" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              255 MM BLADE · 1,800 W · 90 × 305 MM CAPACITY
            </text>
          </svg>
        )}

        {kind === 'orbital-sander-spec' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="125 mm brushless random orbital sander technical profile"
          >
            {/* Ergonomic palm dome */}
            <path
              d="M108 66 C 108 38, 192 38, 192 66 L 184 106 L 116 106 Z"
              fill="#521E15"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            {/* Dust port & canister */}
            <path
              d="M188 84 L244 74 L254 96 L184 102 Z"
              fill="#3A150F"
              fillOpacity="0.1"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            {/* 125mm sanding pad */}
            <rect
              x="92"
              y="106"
              width="116"
              height="14"
              rx="2"
              fill="#3A150F"
              fillOpacity="0.85"
            />
            {/* Orbit motion indicators */}
            <ellipse
              cx="150"
              cy="136"
              rx="64"
              ry="10"
              fill="none"
              stroke="#873A29"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text x="160" y="166" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              125 MM PAD · 2.5 MM MICRO-ORBIT · 350 W
            </text>
          </svg>
        )}

        {kind === 'plunge-router-spec' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="1,400W dual-collet plunge router technical elevation"
          >
            {/* Motor housing */}
            <rect
              x="124"
              y="32"
              width="72"
              height="60"
              rx="6"
              fill="#521E15"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            {/* Twin plunge columns */}
            <line x1="104" y1="42" x2="104" y2="128" stroke="currentColor" strokeWidth="2.4" />
            <line x1="216" y1="42" x2="216" y2="128" stroke="currentColor" strokeWidth="2.4" />
            {/* Ergonomic dual handles */}
            <path d="M104 68 C 72 68, 66 96, 86 112 L104 112" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M216 68 C 248 68, 254 96, 234 112 L216 112" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Collet and router bit */}
            <rect x="150" y="92" width="20" height="18" fill="#3A150F" />
            <polygon points="155,110 165,110 162,130 158,130" fill="#873A29" />
            {/* Base plate */}
            <rect
              x="76"
              y="128"
              width="168"
              height="14"
              rx="2"
              fill="#3A150F"
              fillOpacity="0.88"
            />
            <text x="160" y="166" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              1,400 W · 65 MM PLUNGE · 8 / 12 MM COLLETS
            </text>
          </svg>
        )}

        {kind === 'sideboard-elevation' && (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[270px] h-auto text-[#3A150F]"
            role="img"
            aria-label="Solid mahogany dovetail sideboard front elevation"
          >
            <rect
              x="32"
              y="46"
              width="256"
              height="74"
              fill="#521E15"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line x1="118" y1="46" x2="118" y2="120" stroke="currentColor" strokeWidth="1.2" />
            <line x1="202" y1="46" x2="202" y2="120" stroke="currentColor" strokeWidth="1.2" />
            <line x1="52" y1="120" x2="46" y2="148" stroke="currentColor" strokeWidth="2.4" />
            <line x1="268" y1="120" x2="274" y2="148" stroke="currentColor" strokeWidth="2.4" />
            <text x="160" y="168" textAnchor="middle" fill="#56463F" fontSize="9" fontFamily="monospace">
              SOLID MAHOGANY · HAND-CUT THROUGH DOVETAILS
            </text>
          </svg>
        )}
      </div>

      {/* Bottom craft caption */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#56463F]">
        <span>Sri Lanka Studio Edition</span>
        <span className="font-mono">1 : 10</span>
      </div>
    </div>
  );
}

export function ProductVisual({
  product,
  className = '',
  priority = false,
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F5F0EB] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (product.plateKind) {
    return (
      <div className={`relative overflow-hidden bg-[#FAF7F4] ${className}`}>
        <TechnicalPlateSVG kind={product.plateKind} sku={product.sku} />
      </div>
    );
  }

  // Zero-broken-image CSS architectural fallback
  return (
    <div
      className={`relative overflow-hidden texture-linen-subtle flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <span className="text-xs font-mono text-[#56463F] mb-2">{product.sku}</span>
      <span className="font-display text-lg text-[#3A150F]">{product.name}</span>
      <span className="text-xs text-[#56463F] mt-1">
        {getDivisionLabel(product.division)}
      </span>
    </div>
  );
}
