import { evolvePath } from "@remotion/paths";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BG, GOLD, GREY, POPPINS, RED, WHITE } from "../../../brand";
import { CLAMP, curvaSuave, ramp } from "../anim";
import { Marca, Titulo } from "../comunes";
import { Flecha } from "../iconos";

const ANCHO = 900;
const ALTO = 240;
const T_MAX = 6.4;
const ESCALA = 55;

type Fila = {
  etiqueta: string;
  veredicto: string;
  color: string;
  dir: "up" | "down" | "flat";
  base: number; // y del nivel inicial dentro del gráfico
  puntos: [number, number][]; // (tiempo, nivel)
  estimulos: number[]; // tiempos en los que se vuelve a entrenar
};

/** Tiempos de la escena, en fotogramas desde su inicio */
export type EscenariosCues = {
  filas: { inicio: number; fin: number; veredicto: number }[];
  atenua: number;
  leyenda: number;
  sobreentreno?: number; // etiqueta extra en «Demasiado pronto»
};

const FILAS: Fila[] = [
  {
    etiqueta: "Demasiado pronto",
    veredicto: "Acumulas fatiga",
    color: RED,
    dir: "down",
    base: 50,
    puntos: [[0, 0], [0.9, -1], [1.6, -0.45], [2.5, -1.45], [3.2, -0.9], [4.1, -1.9], [4.8, -1.35], [5.7, -2.35], [6.4, -1.8]],
    estimulos: [0, 1.6, 3.2, 4.8],
  },
  {
    etiqueta: "Demasiado tarde",
    veredicto: "Te quedas igual",
    color: GREY,
    dir: "flat",
    base: 125,
    puntos: [[0, 0], [0.9, -1], [1.9, 0.6], [2.9, 0], [3.4, 0], [4.3, -1], [5.3, 0.6], [6.4, 0]],
    estimulos: [0, 3.4],
  },
  {
    etiqueta: "En el momento justo",
    veredicto: "¡Progresas!",
    color: GOLD,
    dir: "up",
    base: 172,
    puntos: [[0, 0], [0.9, -1], [1.9, 0.6], [2.8, -0.4], [3.8, 1.2], [4.7, 0.2], [5.7, 1.8], [6.4, 1.5]],
    estimulos: [0, 1.9, 3.8, 5.7],
  },
];

const aX = (t: number) => 20 + (t / T_MAX) * (ANCHO - 40);

export const Escenarios: React.FC<{ c: EscenariosCues }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Marca />
      <Titulo>¿Cuándo vuelves a entrenar?</Titulo>

      {FILAS.map((r, i) => {
        const nivelY = (n: number) => r.base - n * ESCALA;
        const d = curvaSuave(r.puntos.map(([t, n]) => [aX(t), nivelY(n)]));
        const t = c.filas[i];
        const p = ramp(f, t.inicio, t.fin);
        const trazo = evolvePath(p, d);
        const etiqueta = ramp(f, t.inicio - 12, t.inicio + 4);
        const veredicto = spring({
          frame: f - t.veredicto,
          fps,
          config: { damping: 14, stiffness: 160 },
        });
        const atenua = i < 2 ? interpolate(f, [c.atenua, c.atenua + 20], [1, 0.3], CLAMP) : 1;
        const sobre =
          i === 0 && c.sobreentreno !== undefined
            ? spring({ frame: f - c.sobreentreno, fps, config: { damping: 12, stiffness: 170 } })
            : 0;
        const top = 530 + i * 310;

        return (
          <div
            key={r.etiqueta}
            style={{ position: "absolute", top, left: 90, width: ANCHO, opacity: atenua }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                height: 64,
              }}
            >
              <div
                style={{
                  fontFamily: POPPINS,
                  fontWeight: 600,
                  fontSize: 46,
                  color: WHITE,
                  opacity: etiqueta,
                }}
              >
                {r.etiqueta}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: POPPINS,
                  fontWeight: 700,
                  fontSize: 40,
                  color: r.color,
                  opacity: Math.min(1, veredicto),
                  transform: `scale(${0.7 + 0.3 * veredicto})`,
                  transformOrigin: "right center",
                }}
              >
                <Flecha size={48} color={r.color} dir={r.dir} />
                {r.veredicto}
              </div>
            </div>
            <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`} style={{ overflow: "visible" }}>
              <line
                x1={20}
                y1={r.base}
                x2={ANCHO - 20}
                y2={r.base}
                stroke={GREY}
                strokeWidth={2}
                strokeDasharray="8 10"
                opacity={etiqueta * 0.7}
              />
              <path
                d={d}
                fill="none"
                stroke={r.color}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={trazo.strokeDasharray}
                strokeDashoffset={trazo.strokeDashoffset}
              />
              {r.estimulos.map((t, k) => {
                const n = r.puntos.find((q) => q[0] === t)?.[1] ?? 0;
                const visible = p >= t / T_MAX - 0.001 && p > 0;
                return (
                  <circle
                    key={k}
                    cx={aX(t)}
                    cy={nivelY(n)}
                    r={11}
                    fill={GOLD}
                    stroke={BG}
                    strokeWidth={4}
                    opacity={visible ? 1 : 0}
                  />
                );
              })}
            </svg>
            {sobre > 0 ? (
              <div
                style={{
                  position: "absolute",
                  top: 64 - 6,
                  right: 20,
                  padding: "2px 20px",
                  borderRadius: 999,
                  border: `2px solid ${RED}`,
                  background: "rgba(200,106,106,0.15)",
                  fontFamily: POPPINS,
                  fontWeight: 700,
                  fontSize: 30,
                  color: RED,
                  opacity: Math.min(1, sobre),
                  transform: `scale(${sobre})`,
                  transformOrigin: "right center",
                }}
              >
                Sobreentreno
              </div>
            ) : null}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          top: 1500,
          width: "100%",
          textAlign: "center",
          fontFamily: POPPINS,
          fontSize: 32,
          color: GREY,
          opacity: ramp(f, c.leyenda, c.leyenda + 20),
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
        }}
      >
        <svg width={26} height={26} viewBox="0 0 26 26">
          <circle cx={13} cy={13} r={9} fill={GOLD} stroke={BG} strokeWidth={3} />
        </svg>
        = día de entreno
      </div>
    </AbsoluteFill>
  );
};
