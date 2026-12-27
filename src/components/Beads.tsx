import { cn } from "@/lib/cn";

/**
 * The beads of Bazaar Song, drawn flat in the manner of the logo's garland.
 * They tell the home page's story: loose at the market, then on the thread,
 * then finished with the brass pendant. Decorative, so hidden from assistive
 * tech; the words beside them say the same thing.
 */
export type BeadKind = "coral" | "cobalt" | "mint" | "eye" | "ring" | "leaf" | "brass";

const C = {
  coral: "#d8705c",
  coralDark: "#b24a3a",
  cobalt: "#23409a",
  cobaltLight: "#5f7fd0",
  mint: "#8fc7cb",
  mintDark: "#4f979d",
  red: "#c23a2b",
  orange: "#ee9a3a",
  cream: "#f6e9cf",
  navy: "#26334f",
  leaf: "#4d8a57",
  leafDark: "#2c5c3a",
  brass: "#c79a3b",
  brassDark: "#8d6720",
};

const SHAPES: Record<BeadKind, React.ReactNode> = {
  coral: (
    <>
      <circle cx="20" cy="20" r="18" fill={C.coral} />
      <path d="M4 14c9-6 23-6 32 0M2.500 21c10-6 25-6 35 0M5 29c9-5 21-5 30 0" fill="none" stroke={C.coralDark} strokeWidth="2.200" strokeLinecap="round" />
    </>
  ),
  cobalt: (
    <>
      <rect x="4" y="3" width="32" height="34" rx="9" fill={C.cobalt} />
      <path d="M12 10v13" stroke={C.cobaltLight} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  mint: (
    <>
      <rect x="3" y="7" width="34" height="26" rx="10" fill={C.mint} />
      <path d="M12 27h16" stroke={C.mintDark} strokeWidth="2.500" strokeLinecap="round" />
    </>
  ),
  eye: (
    <>
      <circle cx="20" cy="20" r="18" fill={C.cream} />
      <circle cx="20" cy="20" r="14" fill={C.red} />
      <circle cx="20" cy="20" r="5" fill={C.orange} />
    </>
  ),
  ring: (
    <>
      <ellipse cx="20" cy="20" rx="17" ry="18" fill={C.cream} />
      <ellipse cx="20" cy="20" rx="12.500" ry="14" fill={C.navy} />
    </>
  ),
  leaf: (
    <>
      <circle cx="20" cy="20" r="14" fill={C.leaf} />
      <path d="M20 6v28M12 9c-3 7-3 15 0 22M28 9c3 7 3 15 0 22" fill="none" stroke={C.leafDark} strokeWidth="2" />
    </>
  ),
  brass: <path d="M14 8h12l6 12-6 12H14L8 20z" fill={C.brass} stroke={C.brassDark} strokeWidth="1.500" strokeLinejoin="round" />,
};

export function Bead({ kind, className, style }: { kind: BeadKind; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("bead", className)} style={style} aria-hidden>
      {SHAPES[kind]}
    </svg>
  );
}

/** The brass pendant that ends the strand, crescent-bladed like the real one. */
export function Pendant({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      <rect x="51" y="0" width="18" height="16" rx="5" fill={C.brass} stroke={C.brassDark} strokeWidth="1.500" />
      <path
        d="M60 14 L82 56 Q92 74 114 66 Q112 116 60 146 Q8 116 6 66 Q28 74 38 56 Z"
        fill={C.brass}
        stroke={C.brassDark}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M60 32 L74 62 L60 92 L46 62 Z" fill="none" stroke={C.brassDark} strokeWidth="2" strokeLinejoin="round" />
      <g fill={C.brassDark}>
        <circle cx="60" cy="50" r="2.200" />
        <circle cx="54" cy="62" r="2.200" />
        <circle cx="66" cy="62" r="2.200" />
        <circle cx="60" cy="74" r="2.200" />
      </g>
      <path d="M22 88 Q60 122 98 88" fill="none" stroke={C.brassDark} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** A run of beads threaded one under another. */
export function Run({ beads, className }: { beads: BeadKind[]; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center", className)} aria-hidden>
      {beads.map((b, i) => (
        <Bead key={i} kind={b} className={b === "brass" || b === "leaf" ? "bead-small" : undefined} />
      ))}
    </div>
  );
}
