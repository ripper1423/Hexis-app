import { GOLD } from "../../brand";

type P = { size: number; color?: string };

export const Mancuerna: React.FC<P> = ({ size, color = GOLD }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g fill={color}>
      <rect x={6} y={36} width={10} height={28} rx={3} />
      <rect x={18} y={24} width={13} height={52} rx={4} />
      <rect x={31} y={45} width={38} height={10} rx={2} />
      <rect x={69} y={24} width={13} height={52} rx={4} />
      <rect x={84} y={36} width={10} height={28} rx={3} />
    </g>
  </svg>
);

export const Luna: React.FC<P> = ({ size, color = GOLD }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs>
      <mask id="hexis-luna">
        <rect width={100} height={100} fill="white" />
        <circle cx={66} cy={36} r={30} fill="black" />
      </mask>
    </defs>
    <circle cx={48} cy={52} r={36} fill={color} mask="url(#hexis-luna)" />
    <g fill={color}>
      <circle cx={80} cy={70} r={3} />
      <circle cx={88} cy={52} r={2} />
    </g>
  </svg>
);

export const Subida: React.FC<P> = ({ size, color = GOLD }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g
      fill="none"
      stroke={color}
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="10,82 36,56 54,68 86,30" />
      <polyline points="64,28 88,26 86,50" />
    </g>
  </svg>
);

export const Guardar: React.FC<P> = ({ size, color = GOLD }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M 26 12 H 74 V 90 L 50 72 L 26 90 Z"
      fill="none"
      stroke={color}
      strokeWidth={8}
      strokeLinejoin="round"
    />
  </svg>
);

export const Flecha: React.FC<P & { dir: "up" | "down" | "flat" }> = ({
  size,
  color = GOLD,
  dir,
}) => {
  const rot = dir === "up" ? -40 : dir === "down" ? 40 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <g
        transform={`rotate(${rot} 20 20)`}
        stroke={color}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1={5} y1={20} x2={33} y2={20} />
        <polyline points="23,10 33,20 23,30" />
      </g>
    </svg>
  );
};
