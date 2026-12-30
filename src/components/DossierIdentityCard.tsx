import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const NODE_POSITIONS = [
  { x: 34, y: 66 },
  { x: 108, y: 66 },
  { x: 184, y: 66 },
  { x: 256, y: 46 },
  { x: 326, y: 46 },
] as const;

export function DossierIdentityCard() {
  const { content } = useLanguage();
  const card = content.hero.identityCard;
  const defaultIdx = Math.max(
    0,
    card.nodes.findIndex((n) => n.active)
  );
  const [selectedIdx, setSelectedIdx] = useState<number>(defaultIdx);

  const inspectedNode = card.nodes[selectedIdx] ?? card.nodes[defaultIdx];

  return (
    <aside
      aria-label={card.header}
      className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      {/* Top Rail Pass Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-primary)]">
          {card.header}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)]">
            {card.statusLabel}
          </span>
          <span
            className="inline-block h-2.5 w-2.5 bg-[var(--accent-red)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Minimalist Swiss Transit Schematic SVG */}
      <div className="border-b border-[var(--border-hairline)] px-4 py-5 sm:px-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="font-mono text-[10px] tracking-[0.11em] text-[var(--text-muted)]">
            {card.schematicCaption}
          </span>
          <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)]">
            IN → DE → FR → ∞
          </span>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-4">
          <svg
            viewBox="0 0 420 116"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="Schematic transit line from Purulia to Jena, Mosbach, Karlsruhe, Paris, and next stop"
          >
            {/* Subtle horizontal architectural elevation rules */}
            <line
              x1="16"
              y1="96"
              x2="404"
              y2="96"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            {[34, 108, 184, 256, 326, 392].map((x) => (
              <line
                key={x}
                x1={x}
                y1="93"
                x2={x}
                y2="99"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
            ))}

            {/* Primary route polyline: PRR -> JNA -> MOS */}
            <line
              x1={NODE_POSITIONS[0].x}
              y1={NODE_POSITIONS[0].y}
              x2={NODE_POSITIONS[2].x}
              y2={NODE_POSITIONS[2].y}
              stroke="var(--text-primary)"
              strokeWidth="1.75"
            />

            {/* Swiss orthogonal branch shift: MOS -> KAE -> PAR (Hackathon spur) */}
            <polyline
              points={`${NODE_POSITIONS[2].x},${NODE_POSITIONS[2].y} ${NODE_POSITIONS[2].x + 28},${NODE_POSITIONS[2].y} ${NODE_POSITIONS[2].x + 48},${NODE_POSITIONS[3].y} ${NODE_POSITIONS[4].x},${NODE_POSITIONS[4].y}`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="1.75"
            />

            {/* Dashed continuation from PAR -> infinity */}
            <line
              x1={NODE_POSITIONS[4].x + 7}
              y1={NODE_POSITIONS[4].y}
              x2={384}
              y2={NODE_POSITIONS[4].y}
              stroke="var(--accent-red)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Interactive station nodes */}
            {card.nodes.map((node, i) => {
              const pos = NODE_POSITIONS[i];
              const isSelected = selectedIdx === i;
              const isBase = Boolean(node.active);
              const labelY = pos.y - 16;

              return (
                <g
                  key={node.code}
                  className="cursor-pointer"
                  onMouseEnter={() => setSelectedIdx(i)}
                  onClick={() => setSelectedIdx(i)}
                >
                  {/* Invisible generous hit area */}
                  <circle cx={pos.x} cy={pos.y} r="18" fill="transparent" />

                  {/* Vertical hairline tick down to scale */}
                  <line
                    x1={pos.x}
                    y1={pos.y + 8}
                    x2={pos.x}
                    y2="96"
                    stroke="var(--border-hairline)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />

                  {/* Active/Selected outer ring */}
                  {(isSelected || isBase) && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 9.5 : 8}
                      fill="none"
                      stroke={isBase || isSelected ? 'var(--accent-red)' : 'var(--text-primary)'}
                      strokeWidth="1.25"
                    />
                  )}

                  {/* Station core dot */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="4.5"
                    fill={
                      isBase
                        ? 'var(--accent-red)'
                        : isSelected
                          ? 'var(--text-primary)'
                          : 'var(--bg-primary)'
                    }
                    stroke={isBase ? 'var(--accent-red)' : 'var(--text-primary)'}
                    strokeWidth="1.75"
                  />

                  {/* Station 3-letter transit code */}
                  <text
                    x={pos.x}
                    y={labelY}
                    textAnchor="middle"
                    fill={isSelected || isBase ? 'var(--text-primary)' : 'var(--text-muted)'}
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fontWeight={isSelected || isBase ? '500' : '400'}
                    letterSpacing="0.08em"
                  >
                    {node.code}
                  </text>
                </g>
              );
            })}

            {/* Terminal Infinity Node */}
            <g>
              <circle
                cx="392"
                cy={NODE_POSITIONS[4].y}
                r="6.5"
                fill="var(--bg-primary)"
                stroke="var(--accent-red)"
                strokeWidth="1.25"
                strokeDasharray="2.5 2"
              />
              <text
                x="392"
                y={NODE_POSITIONS[4].y + 3.5}
                textAnchor="middle"
                fill="var(--accent-red)"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="500"
              >
                ∞
              </text>
              <text
                x="392"
                y={NODE_POSITIONS[4].y - 16}
                textAnchor="middle"
                fill="var(--accent-red)"
                fontFamily="var(--font-mono)"
                fontSize="9"
                letterSpacing="0.08em"
              >
                {card.nextNodeLabel}
              </text>
            </g>

            {/* Scale timeline ticks */}
            <text
              x="34"
              y="110"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              2024
            </text>
            <text
              x="108"
              y="110"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              2025
            </text>
            <text
              x="184"
              y="110"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              2026
            </text>
            <text
              x="291"
              y="110"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              NOV 26
            </text>
          </svg>

          {/* Telemetry readout for inspected station */}
          <div className="mt-3 flex flex-col gap-0.5 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <div className="flex items-center gap-2">
              <span className="shrink-0 font-medium text-[var(--accent-red)]">
                {inspectedNode.code}
              </span>
              <span className="text-[var(--text-primary)]">{inspectedNode.city}</span>
            </div>
            <span className="text-[10px] leading-snug text-[var(--text-muted)] sm:text-right">
              {inspectedNode.note}
            </span>
          </div>
        </div>
      </div>

      {/* 2x2 Monospace Metadata Grid */}
      <div className="grid grid-cols-2 border-b border-[var(--border-hairline)]">
        {card.metadata.map((item, idx) => (
          <div
            key={item.label}
            className={`px-4 py-3.5 sm:px-5 ${
              idx % 2 === 0 ? 'border-r border-[var(--border-hairline)]' : ''
            } ${idx < 2 ? 'border-b border-[var(--border-hairline)]' : ''}`}
          >
            <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--text-muted)]">
              {item.label}
            </div>
            <div className="mt-1 font-mono text-[11.5px] font-medium leading-snug text-[var(--text-primary)] sm:text-[12px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Swiss Registration Footer Bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-2.5">
        {/* Minimalist registration bar pattern (pure vector) */}
        <svg
          width="54"
          height="12"
          viewBox="0 0 54 12"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="0" y="1" width="2" height="10" fill="var(--text-primary)" />
          <rect x="4" y="1" width="1" height="10" fill="var(--text-muted)" />
          <rect x="7" y="1" width="3" height="10" fill="var(--text-primary)" />
          <rect x="12" y="1" width="1" height="10" fill="var(--text-muted)" />
          <rect x="16" y="1" width="2" height="10" fill="var(--text-primary)" />
          <rect x="20" y="1" width="1" height="10" fill="var(--text-muted)" />
          <rect x="24" y="1" width="4" height="10" fill="var(--accent-red)" />
          <rect x="31" y="1" width="1" height="10" fill="var(--text-primary)" />
          <rect x="34" y="1" width="2" height="10" fill="var(--text-muted)" />
          <rect x="39" y="1" width="2" height="10" fill="var(--text-primary)" />
          <rect x="43" y="1" width="1" height="10" fill="var(--text-muted)" />
          <rect x="47" y="1" width="3" height="10" fill="var(--text-primary)" />
          <rect x="52" y="1" width="2" height="10" fill="var(--text-muted)" />
        </svg>

        <span className="font-mono text-[9.5px] tracking-[0.1em] text-[var(--text-muted)]">
          {card.footerCode}
        </span>
      </div>
    </aside>
  );
}
