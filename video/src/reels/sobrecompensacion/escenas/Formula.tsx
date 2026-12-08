import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GOLD, GREY, PLAYFAIR, POPPINS, WHITE } from "../../../brand";
import { ramp } from "../anim";
import { Destaca, Marca, Titulo } from "../comunes";
import { Luna, Mancuerna, Subida } from "../iconos";

const PIEZAS = [
  { Icono: Mancuerna, texto: "Entrena" },
  { Icono: Luna, texto: "Descansa" },
  { Icono: Subida, texto: "Progresa" },
];

export type FormulaCues = { piezas: [number, number, number]; linea: number; nota: number };

export const Formula: React.FC<{ c: FormulaCues }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const linea = ramp(f, c.linea, c.linea + 18);
  const nota = ramp(f, c.nota, c.nota + 15);

  return (
    <AbsoluteFill>
      <Marca />
      <Titulo>La fórmula</Titulo>

      <div
        style={{
          position: "absolute",
          top: 560,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 26,
        }}
      >
        {PIEZAS.map(({ Icono, texto }, i) => {
          const s = spring({ frame: f - c.piezas[i], fps, config: { damping: 12, stiffness: 160 } });
          const op = ramp(f, c.piezas[i] - 8, c.piezas[i] + 4);
          return (
            <div key={texto} style={{ display: "flex", alignItems: "center", gap: 26 }}>
              {i > 0 ? (
                <div
                  style={{
                    fontFamily: PLAYFAIR,
                    fontWeight: 900,
                    fontSize: 90,
                    color: GREY,
                    opacity: op,
                    marginTop: -70,
                  }}
                >
                  {i === 1 ? "+" : "="}
                </div>
              ) : null}
              <div
                style={{
                  width: 220,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `scale(${s})`,
                }}
              >
                <Icono size={170} color={i === 2 ? GOLD : WHITE} />
                <div
                  style={{
                    fontFamily: POPPINS,
                    fontWeight: 600,
                    fontSize: 42,
                    color: i === 2 ? GOLD : WHITE,
                    marginTop: 14,
                  }}
                >
                  {texto}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 1000,
          left: 90,
          right: 90,
          textAlign: "center",
          fontFamily: POPPINS,
          fontSize: 54,
          lineHeight: 1.3,
          color: WHITE,
          opacity: linea,
          transform: `translateY(${(1 - linea) * 24}px)`,
        }}
      >
        Y cuando te cueste menos,
        <br />
        <Destaca>sube un poco la carga.</Destaca>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1200,
          width: "100%",
          textAlign: "center",
          fontFamily: POPPINS,
          fontSize: 36,
          color: GREY,
          opacity: nota,
        }}
      >
        Se llama sobrecarga progresiva.
      </div>
    </AbsoluteFill>
  );
};
