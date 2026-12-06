import type { ReactNode } from "react";

/*
  SB-01 rev A: a small sensor node seen from above, drawn as a real board.
  Coordinates live in a 720 x 440 viewBox. The board itself spans x 8..596;
  the strip to the right of it is off-board, where the uplink leaves for the cloud.
  Routing is orthogonal with 45 degree bends only.
*/

const C = {
  mask: "var(--board-mask)",
  copper: "var(--board-copper)",
  pad: "var(--board-pad)",
  silk: "var(--board-silk)",
  chip: "var(--board-chip)",
  hole: "var(--background)",
};

// QFP-48: 112 x 112 body, 12 leads per side at 8 pitch
const QFP = { x: 200, y: 150, size: 112, pins: 12, pitch: 8, lead: 18 };

function qfpLeads() {
  const { x, y, size, pins, pitch, lead } = QFP;
  const start = (size - (pins - 1) * pitch) / 2;
  const leads: { x: number; y: number; w: number; h: number }[] = [];
  for (let i = 0; i < pins; i++) {
    const o = start + i * pitch;
    leads.push({ x: x + o - 2, y: y - lead + 2, w: 4, h: lead }); // top
    leads.push({ x: x + o - 2, y: y + size - 2, w: 4, h: lead }); // bottom
    leads.push({ x: x - lead + 2, y: y + o - 2, w: lead, h: 4 }); // left
    leads.push({ x: x + size - 2, y: y + o - 2, w: lead, h: 4 }); // right
  }
  return leads;
}

// Copper traces (on-board). Each draws in once on mount.
const traces = [
  // U2 sensor -> U1 (I2C)
  "M126 122 H140 L180 162 H190",
  "M126 134 H136 L172 170 H190",
  // U2 -> R1 pull-up
  "M58 134 H48 V170 L58 180 H80",
  "M96 180 H124",
  "M58 98 H44",
  // C1 decoupling -> U1
  "M188 100 H212 V136",
  "M164 100 H152",
  // Y1 crystal -> U1
  "M300 136 V120 L308 112 H340",
  "M292 136 V96 H368 V112",
  // U1 -> U3 radio (SPI)
  "M326 178 H346 L396 128 H430",
  "M326 186 H354 L404 136 H430",
  // U3 -> antenna feed + meander
  "M446 110 V72 H468 V44 H480 V72 H492 V44 H504 V72 H516 V44 H528 V72 H540 V44",
  // U1 -> J2 edge connector
  "M326 226 H408 L418 236 H570",
  "M326 234 H392 L412 254 H570",
  "M326 242 H376 L406 272 H570",
  "M326 250 H360 L400 290 H570",
  // U1 -> J1 debug header (SWD)
  "M212 276 V290 L144 358 V376",
  "M220 276 V298 L168 350 V376",
  "M96 376 V404",
  "M120 376 V404",
  // C2 decoupling
  "M284 276 V304",
  "M304 304 H324",
  // U4 LDO -> C2 rail, D1 power LED
  "M442 326 V316 H336 L324 304",
  "M448 356 V362 H488",
  "M504 362 H520",
  "M436 356 V372",
];

const vias: [number, number][] = [
  [44, 98],
  [124, 180],
  [152, 100],
  [324, 304],
  [96, 404],
  [120, 404],
  [520, 362],
  [436, 372],
  // ground stitching
  [220, 404],
  [240, 404],
  [260, 404],
  [280, 404],
  [300, 404],
  [320, 404],
  [380, 196],
  [400, 196],
  [420, 196],
  [512, 120],
  [512, 140],
  [532, 120],
  [532, 140],
];

const mountingHoles: [number, number][] = [
  [36, 36],
  [568, 36],
  [36, 404],
  [568, 404],
];

function Via({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={4.5} fill={C.pad} />
      <circle cx={x} cy={y} r={2} fill={C.mask} />
    </g>
  );
}

// 0603 two-terminal part, horizontal, centered at (x, y)
function Chip0603({ x, y, body = true }: { x: number; y: number; body?: boolean }) {
  return (
    <g>
      <rect x={x - 12} y={y - 5} width={8} height={10} rx={1} fill={C.pad} />
      <rect x={x + 4} y={y - 5} width={8} height={10} rx={1} fill={C.pad} />
      {body && <rect x={x - 5} y={y - 4} width={10} height={8} fill={C.chip} />}
    </g>
  );
}

function Silk({
  x,
  y,
  children,
  small = false,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  small?: boolean;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={C.silk}
      fontSize={small ? 11 : 13}
      fontWeight={small ? 400 : 500}
      opacity={small ? 0.72 : 1}
    >
      {children}
    </text>
  );
}

export default function HeroBoard({ className = "" }: { className?: string }) {
  const leads = qfpLeads();

  return (
    <svg
      viewBox="0 0 720 440"
      role="img"
      aria-label="Illustration of a circuit board"
      className={`block w-full h-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:drop-shadow-none ${className}`}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .hb-trace {
            stroke-dasharray: 1 1;
            stroke-dashoffset: 1;
            animation: hb-draw 900ms cubic-bezier(0.22, 1, 0.36, 1) 250ms forwards;
          }
          .hb-uplink { animation-delay: 700ms; animation-duration: 500ms; }
        }
        @keyframes hb-draw { to { stroke-dashoffset: 0; } }
      `}</style>

      <defs>
        <linearGradient id="hb-mask" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--board-mask-2)" }} />
          <stop offset="1" style={{ stopColor: "var(--board-mask)" }} />
        </linearGradient>
      </defs>

      {/* Board */}
      <rect x={8} y={8} width={588} height={424} rx={16} fill="url(#hb-mask)" />
      <rect
        x={20}
        y={20}
        width={564}
        height={400}
        rx={8}
        fill="none"
        stroke={C.silk}
        strokeOpacity={0.35}
        strokeWidth={1}
      />

      {/* Mounting holes */}
      {mountingHoles.map(([x, y]) => (
        <g key={`mh-${x}-${y}`}>
          <circle cx={x} cy={y} r={14} fill="none" stroke={C.silk} strokeOpacity={0.4} strokeWidth={1} />
          <circle cx={x} cy={y} r={10} fill={C.pad} />
          <circle cx={x} cy={y} r={5.5} fill={C.hole} />
        </g>
      ))}

      {/* Fiducials */}
      {[
        [380, 48],
        [44, 240],
      ].map(([x, y]) => (
        <g key={`fd-${x}`}>
          <circle cx={x} cy={y} r={7} fill={C.mask} stroke={C.silk} strokeOpacity={0.25} strokeWidth={1} />
          <circle cx={x} cy={y} r={3} fill={C.pad} />
        </g>
      ))}

      {/* Antenna keepout */}
      <rect
        x={436}
        y={30}
        width={116}
        height={56}
        rx={2}
        fill="none"
        stroke={C.silk}
        strokeOpacity={0.45}
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      {/* Traces */}
      <g
        fill="none"
        stroke={C.copper}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {traces.map((d) => (
          <path key={d} d={d} pathLength={1} className="hb-trace" />
        ))}
      </g>

      {vias.map(([x, y]) => (
        <Via key={`v-${x}-${y}`} x={x} y={y} />
      ))}

      {/* U1 MCU (QFP-48) */}
      {leads.map((l, i) => (
        <rect key={`l-${i}`} x={l.x} y={l.y} width={l.w} height={l.h} rx={1} fill={C.pad} />
      ))}
      <rect x={QFP.x} y={QFP.y} width={QFP.size} height={QFP.size} rx={4} fill={C.chip} />
      <circle cx={QFP.x + 12} cy={QFP.y + 12} r={4} fill={C.silk} opacity={0.22} />
      <text
        x={QFP.x + QFP.size / 2}
        y={QFP.y + QFP.size / 2 + 2}
        textAnchor="middle"
        fill={C.silk}
        opacity={0.6}
        fontSize={14}
        fontWeight={500}
      >
        MCU
      </text>
      <text
        x={QFP.x + QFP.size / 2}
        y={QFP.y + QFP.size / 2 + 18}
        textAnchor="middle"
        fill={C.silk}
        opacity={0.4}
        fontSize={11}
      >
        nRF52840
      </text>
      {/* silk corner brackets + pin-1 marker */}
      <path
        d="M176 136 V126 H186 M326 126 H336 V136 M336 276 V286 H326 M186 286 H176 V276"
        fill="none"
        stroke={C.silk}
        strokeWidth={1.5}
      />
      <circle cx={188} cy={140} r={2.5} fill={C.silk} />

      {/* U2 sensor (SOIC-8) */}
      {[98, 110, 122, 134].map((y) => (
        <g key={`u2-${y}`}>
          <rect x={56} y={y - 3} width={18} height={6} rx={1} fill={C.pad} />
          <rect x={110} y={y - 3} width={18} height={6} rx={1} fill={C.pad} />
        </g>
      ))}
      <rect x={70} y={90} width={44} height={52} rx={2} fill={C.chip} />
      <circle cx={78} cy={98} r={2.5} fill={C.silk} opacity={0.22} />
      <path d="M66 88 H118 M66 144 H118" stroke={C.silk} strokeWidth={1.5} />

      {/* R1, C1, C2 (0603) */}
      <Chip0603 x={88} y={180} />
      <Chip0603 x={176} y={100} />
      <Chip0603 x={296} y={304} />

      {/* Y1 crystal */}
      <rect x={330} y={104} width={50} height={18} rx={9} fill="none" stroke={C.silk} strokeWidth={1.5} />
      <rect x={334} y={107} width={12} height={12} rx={1} fill={C.pad} />
      <rect x={362} y={107} width={12} height={12} rx={1} fill={C.pad} />

      {/* U3 radio (QFN) */}
      <rect x={430} y={112} width={40} height={40} rx={2} fill={C.chip} />
      {[120, 128, 136, 144].map((p) => (
        <g key={`u3-${p}`}>
          <rect x={426} y={p - 2} width={6} height={4} fill={C.pad} />
          <rect x={468} y={p - 2} width={6} height={4} fill={C.pad} />
          <rect x={p + 318 - 2} y={108} width={4} height={6} fill={C.pad} />
          <rect x={p + 318 - 2} y={150} width={4} height={6} fill={C.pad} />
        </g>
      ))}
      <circle cx={437} cy={119} r={2} fill={C.silk} opacity={0.22} />

      {/* U4 LDO (SOT-23) */}
      <rect x={437} y={320} width={10} height={10} rx={1} fill={C.pad} />
      <rect x={431} y={350} width={10} height={10} rx={1} fill={C.pad} />
      <rect x={443} y={350} width={10} height={10} rx={1} fill={C.pad} />
      <rect x={428} y={330} width={28} height={20} rx={2} fill={C.chip} />

      {/* D1 power LED */}
      <Chip0603 x={496} y={362} body={false} />
      <path d="M478 355 V369" stroke={C.silk} strokeWidth={2} />

      {/* J1 debug header, 1x5, 2.54 mm */}
      <rect x={58} y={362} width={124} height={28} rx={2} fill="none" stroke={C.silk} strokeWidth={1.5} />
      {[72, 96, 120, 144, 168].map((x, i) => (
        <g key={`j1-${x}`}>
          {i === 0 ? (
            <rect x={x - 8} y={368} width={16} height={16} rx={1.5} fill={C.pad} />
          ) : (
            <circle cx={x} cy={376} r={8} fill={C.pad} />
          )}
          <circle cx={x} cy={376} r={3.5} fill={C.hole} />
        </g>
      ))}

      {/* J2 edge connector: gold fingers to the board edge */}
      {[236, 254, 272, 290].map((y) => (
        <rect key={`j2-${y}`} x={566} y={y - 6} width={30} height={12} rx={2} fill={C.pad} />
      ))}

      {/* Designators and labels (silkscreen) */}
      <g className="font-mono">
        <Silk x={180} y={120}>U1</Silk>
        <Silk x={70} y={80}>U2</Silk>
        <Silk x={96} y={80} small>Sensor</Silk>
        <Silk x={430} y={174}>U3</Silk>
        <Silk x={456} y={174} small>Radio</Silk>
        <Silk x={420} y={340} anchor="end">U4</Silk>
        <Silk x={420} y={354} anchor="end" small>3V3</Silk>
        <Silk x={58} y={352}>J1</Silk>
        <Silk x={82} y={352} small>Debug</Silk>
        <Silk x={50} y={381} small anchor="end">1</Silk>
        <Silk x={556} y={222} anchor="end">J2</Silk>
        <Silk x={78} y={202}>R1</Silk>
        <Silk x={160} y={86}>C1</Silk>
        <Silk x={286} y={328}>C2</Silk>
        <Silk x={384} y={100}>Y1</Silk>
        <Silk x={484} y={348}>D1</Silk>
        <Silk x={512} y={382} small>PWR</Silk>
        <Silk x={552} y={100} anchor="end" small>ANT</Silk>
        <Silk x={548} y={402} anchor="end">SB-01 rev A</Silk>
      </g>

      {/* Off-board: mating socket and the uplink to the cloud */}
      <rect x={600} y={226} width={12} height={74} rx={2} fill="none" stroke="var(--muted)" strokeWidth={1.5} />
      <path
        d="M612 263 H696"
        pathLength={1}
        className="hb-trace hb-uplink"
        fill="none"
        stroke={C.copper}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d="M690 257 L696 263 L690 269"
        fill="none"
        stroke={C.copper}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="font-mono">
        <text x={624} y={252} fill="var(--foreground)" fontSize={13} fontWeight={500}>
          Cloud
        </text>
        <text x={624} y={284} fill="var(--muted)" fontSize={11}>
          MQTT/TLS
        </text>
      </g>
    </svg>
  );
}
