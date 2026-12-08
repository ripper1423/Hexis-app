import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BG,
  GOLD,
  GREY,
  LINE,
  POPPINS,
  RED,
  TEAL,
  WHITE,
} from "../../../brand";
import { CLAMP, ramp, ventana } from "../anim";
import { Destaca, Marca, Titulo } from "../comunes";
import { Mancuerna } from "../iconos";

// La curva de la sobrecompensación, por tramos (coordenadas del SVG 900x660)
const BASE = 330;
const TRAMOS = [
  `M 40 ${BASE} L 190 ${BASE}`, // nivel de hoy
  "C 240 330, 260 500, 330 500", // fatiga
  "C 400 500, 430 420, 470 330", // recuperación
  "C 510 240, 540 170, 610 170", // supercompensación
  "C 680 170, 720 330, 860 330", // se pierde
];
const CURVA = TRAMOS.join(" ");
const LARGOS = TRAMOS.map((_, i) => getLength(TRAMOS.slice(0, i + 1).join(" ")));

// Cuándo se dibuja cada tramo (fotogramas)
const DIBUJO_F = [20, 60, 200, 240, 310, 345, 400, 440, 510, 555];
const DIBUJO_L = [0, LARGOS[0], LARGOS[0], LARGOS[1], LARGOS[1], LARGOS[2], LARGOS[2], LARGOS[3], LARGOS[3], LARGOS[4]];

type Rotulo = {
  desde: number;
  hasta: number;
  titulo: string;
  color: string;
  texto?: React.ReactNode;
};

const ROTULOS: Rotulo[] = [
  { desde: 25, hasta: 110, titulo: "Esta línea es tu nivel de hoy", color: WHITE },
  {
    desde: 110,
    hasta: 200,
    titulo: "1 · Entrenas",
    color: GOLD,
    texto: "Le pones un reto a tu cuerpo.",
  },
  {
    desde: 200,
    hasta: 310,
    titulo: "2 · Fatiga",
    color: RED,
    texto: (
      <>
        Justo después rindes <Destaca color={RED}>MENOS</Destaca> que antes. Es normal.
      </>
    ),
  },
  {
    desde: 310,
    hasta: 400,
    titulo: "3 · Recuperación",
    color: TEAL,
    texto: "Comer bien y dormir reparan el músculo.",
  },
  {
    desde: 400,
    hasta: 510,
    titulo: "4 · Supercompensación",
    color: GOLD,
    texto: (
      <>
        Tu cuerpo se prepara de más: ahora rindes <Destaca>MÁS</Destaca> que antes.
      </>
    ),
  },
  {
    desde: 510,
    hasta: 590,
    titulo: "¿Y si no vuelves a entrenar?",
    color: GREY,
    texto: "La mejora se pierde y vuelves al inicio.",
  },
  {
    desde: 590,
    hasta: Infinity,
    titulo: "La clave",
    color: GOLD,
    texto: (
      <>
        Vuelve a entrenar cuando estás en el <Destaca>pico</Destaca>.
      </>
    ),
  },
];

const Insignia: React.FC<{ x: number; y: number; n: number; color: string; desde: number }> = ({
  x,
  y,
  n,
  color,
  desde,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - desde, fps, config: { damping: 11, stiffness: 170 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={27} fill={color} />
      <text
        textAnchor="middle"
        dy={10}
        fontFamily={POPPINS}
        fontWeight={700}
        fontSize={28}
        fill={BG}
      >
        {n}
      </text>
    </g>
  );
};

const PuntaFlecha = "677,166 650,160 670,141";

export const Curva: React.FC = () => {
  const f = useCurrentFrame();

  const largo = interpolate(f, DIBUJO_F, DIBUJO_L, CLAMP);
  const punto = getPointAtLength(CURVA, Math.max(largo, 0.01)) ?? { x: 40, y: BASE };
  const total = LARGOS[LARGOS.length - 1];

  const lineaBase = ramp(f, 15, 50);
  const ejes = ramp(f, 5, 25);
  const pulso = 0.65 + 0.35 * Math.sin(f / 5);
  const brillo = ventana(f, 425, Infinity, 15) * pulso;
  const estimulo = ramp(f, 110, 140);
  const flecha = evolvePath(ramp(f, 595, 625), "M 810 40 Q 760 130 650 160");
  const relleno = `${CURVA} L 860 ${BASE} L 40 ${BASE} Z`;

  return (
    <AbsoluteFill>
      <Marca />
      <Titulo>Tu cuerpo responde así</Titulo>

      {ROTULOS.map((r) => {
        const o = ventana(f, r.desde, r.hasta);
        if (o <= 0) return null;
        const entra = ramp(f, r.desde, r.desde + 12);
        return (
          <div
            key={r.titulo}
            style={{
              position: "absolute",
              top: 440,
              left: 80,
              right: 80,
              textAlign: "center",
              opacity: o,
              transform: `translateY(${(1 - entra) * 22}px)`,
            }}
          >
            <div
              style={{
                fontFamily: POPPINS,
                fontWeight: 700,
                fontSize: 62,
                lineHeight: 1.12,
                color: r.color,
              }}
            >
              {r.titulo}
            </div>
            {r.texto ? (
              <div
                style={{
                  fontFamily: POPPINS,
                  fontWeight: 400,
                  fontSize: 46,
                  lineHeight: 1.3,
                  color: WHITE,
                  marginTop: 18,
                  textWrap: "balance",
                }}
              >
                {r.texto}
              </div>
            ) : null}
          </div>
        );
      })}

      <svg
        width={900}
        height={660}
        viewBox="0 0 900 660"
        style={{ position: "absolute", left: 70, top: 780, overflow: "visible" }}
      >
        <defs>
          <clipPath id="hx-revela">
            <rect x={0} y={0} width={punto.x} height={660} />
          </clipPath>
          <clipPath id="hx-arriba">
            <rect x={0} y={0} width={900} height={BASE} />
          </clipPath>
          <clipPath id="hx-abajo">
            <rect x={0} y={BASE} width={900} height={330} />
          </clipPath>
          <radialGradient id="hx-brillo">
            <stop offset="0%" stopColor={GOLD} stopOpacity={0.55} />
            <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* ejes */}
        <g opacity={ejes} stroke={LINE} strokeWidth={3} fill="none">
          <line x1={40} y1={30} x2={40} y2={610} />
          <line x1={40} y1={610} x2={880} y2={610} />
          <polyline points="866,600 880,610 866,620" />
          <polyline points="30,44 40,30 50,44" />
        </g>
        <text
          opacity={ejes}
          transform="translate(18 330) rotate(-90)"
          textAnchor="middle"
          fontFamily={POPPINS}
          fontSize={24}
          fill={GREY}
        >
          Rendimiento
        </text>
        <text
          opacity={ejes}
          x={880}
          y={648}
          textAnchor="end"
          fontFamily={POPPINS}
          fontSize={24}
          fill={GREY}
        >
          Tiempo
        </text>

        {/* nivel de hoy */}
        <line
          x1={40}
          y1={BASE}
          x2={40 + 820 * lineaBase}
          y2={BASE}
          stroke={GREY}
          strokeWidth={2}
          strokeDasharray="10 10"
        />
        <text
          opacity={lineaBase}
          x={860}
          y={BASE + 38}
          textAnchor="end"
          fontFamily={POPPINS}
          fontSize={26}
          fill={GREY}
        >
          Tu nivel de hoy
        </text>

        {/* áreas: por debajo (fatiga) y por encima (mejora) */}
        <g clipPath="url(#hx-revela)">
          <path d={relleno} fill={RED} opacity={0.18} clipPath="url(#hx-abajo)" />
          <path d={relleno} fill={GOLD} opacity={0.2} clipPath="url(#hx-arriba)" />
        </g>

        <circle cx={610} cy={170} r={95} fill="url(#hx-brillo)" opacity={brillo} />

        {/* curva */}
        <path
          d={CURVA}
          fill="none"
          stroke={GOLD}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={total}
          strokeDashoffset={total - largo}
        />

        {/* estímulo: onda que se expande */}
        <circle
          cx={190}
          cy={BASE}
          r={18 + estimulo * 60}
          fill="none"
          stroke={GOLD}
          strokeWidth={4}
          opacity={estimulo > 0 && estimulo < 1 ? 1 - estimulo : 0}
        />
        <g opacity={ramp(f, 110, 125)} transform="translate(118 362)">
          <Mancuerna size={64} />
        </g>

        {/* punto que recorre la curva */}
        <circle
          cx={punto.x}
          cy={punto.y}
          r={14}
          fill={WHITE}
          stroke={BG}
          strokeWidth={4}
          opacity={ramp(f, 15, 25)}
        />

        <Insignia x={190} y={268} n={1} color={GOLD} desde={110} />
        <Insignia x={330} y={560} n={2} color={RED} desde={215} />
        <Insignia x={525} y={372} n={3} color={TEAL} desde={325} />
        <Insignia x={610} y={108} n={4} color={GOLD} desde={420} />

        {/* flecha final hacia el pico */}
        <path
          d="M 810 40 Q 760 130 650 160"
          fill="none"
          stroke={WHITE}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={flecha.strokeDasharray}
          strokeDashoffset={flecha.strokeDashoffset}
        />
        <polyline
          points={PuntaFlecha}
          fill="none"
          stroke={WHITE}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={ramp(f, 620, 628)}
        />
        <text
          x={815}
          y={22}
          textAnchor="middle"
          fontFamily={POPPINS}
          fontWeight={700}
          fontSize={34}
          fill={WHITE}
          opacity={ramp(f, 595, 610)}
        >
          ¡Aquí!
        </text>
      </svg>
    </AbsoluteFill>
  );
};
