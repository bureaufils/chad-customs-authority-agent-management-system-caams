export function ChadEmblem({ size = 64, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className}>
      {/* Shield */}
      <path d="M50 5 L90 25 L90 60 Q90 85 50 95 Q10 85 10 60 L10 25 Z" fill="#002664" stroke="#FECB00" strokeWidth="2"/>
      {/* Tricolor stripes */}
      <rect x="12" y="27" width="25" height="60" fill="#002664" rx="2"/>
      <rect x="37" y="27" width="26" height="60" fill="#FECB00" rx="0"/>
      <rect x="63" y="27" width="25" height="60" fill="#CE1126" rx="2"/>
      <clipPath id="shield-clip">
        <path d="M50 5 L90 25 L90 60 Q90 85 50 95 Q10 85 10 60 L10 25 Z"/>
      </clipPath>
      <g clipPath="url(#shield-clip)">
        <rect x="10" y="5" width="27" height="95" fill="#002664"/>
        <rect x="37" y="5" width="26" height="95" fill="#FECB00"/>
        <rect x="63" y="5" width="27" height="95" fill="#CE1126"/>
      </g>
      {/* Sun symbol */}
      <circle cx="50" cy="50" r="12" fill="#FECB00" stroke="#002664" strokeWidth="1.5"/>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = 50 + 14 * Math.cos(angle);
        const y1 = 50 + 14 * Math.sin(angle);
        const x2 = 50 + 20 * Math.cos(angle);
        const y2 = 50 + 20 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FECB00" strokeWidth="3" strokeLinecap="round"/>;
      })}
      {/* Border */}
      <path d="M50 5 L90 25 L90 60 Q90 85 50 95 Q10 85 10 60 L10 25 Z" fill="none" stroke="#FECB00" strokeWidth="2.5"/>
    </svg>
  );
}