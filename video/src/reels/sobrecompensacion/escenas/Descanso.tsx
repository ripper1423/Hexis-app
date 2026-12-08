import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BEIGE, GOLD, GREY, LINE, POPPINS, TEAL, WHITE } from "../../../brand";
import { ramp } from "../anim";
import { Marca, Titulo } from "../comunes";

const X0 = 90;
const ANCHO = 900;
const xH = (h: number) => X0 + (h / 72) * ANCHO;

// Tiempos de recuperación orientativos (Bompa, 1993) — fichas de estudio
const BARRAS = [
  { etiqueta: "Sprints de pocos segundos", desde: 5, hasta: 8, texto: "5–8 h", color: TEAL },
  { etiqueta: "Cardio (aeróbico)", desde: 24, hasta: 48, texto: "24–48 h", color: BEIGE },
  { etiqueta: "Fuerza", desde: 24, hasta: 72, texto: "24–72 h", color: GOLD },
];

const TOP = 600;
const PASO = 175;

export const Descanso: React.FC = () => {
  const f = useCurrentFrame();
  const rejilla = ramp(f, 10, 30);
  const fondoRejilla = TOP + BARRAS.length * PASO;

  return (
    <AbsoluteFill>
      <Marca />
      <Titulo>¿Cuánto descansar?</Titulo>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 110,
          right: 110,
          textAlign: "center",
          fontFamily: POPPINS,
          fontSize: 40,
          lineHeight: 1.3,
          color: WHITE,
          textWrap: "balance",
          opacity: ramp(f, 8, 26),
        }}
      >
        Lo que tarda en recuperarse, según lo que entrenes
      </div>

      {/* rejilla de horas */}
      {[0, 24, 48, 72].map((h) => (
        <div key={h} style={{ opacity: rejilla }}>
          {BARRAS.map((b, i) => (
            <div
              key={b.etiqueta}
              style={{
                position: "absolute",
                left: xH(h) - 1,
                top: TOP + i * PASO + 62,
                width: 2,
                height: 70,
                background: LINE,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: xH(h) - 60,
              width: 120,
              top: fondoRejilla + 4,
              textAlign: "center",
              fontFamily: POPPINS,
              fontWeight: 500,
              fontSize: 30,
              color: GREY,
            }}
          >
            {h} h
          </div>
        </div>
      ))}

      {BARRAS.map((b, i) => {
        const inicio = 35 + i * 30;
        const crece = ramp(f, inicio + 8, inicio + 38);
        const aparece = ramp(f, inicio, inicio + 14);
        const top = TOP + i * PASO;
        return (
          <div key={b.etiqueta} style={{ opacity: aparece }}>
            <div
              style={{
                position: "absolute",
                top,
                left: X0,
                width: ANCHO,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: POPPINS,
                fontSize: 42,
              }}
            >
              <span style={{ fontWeight: 600, color: WHITE }}>{b.etiqueta}</span>
              <span style={{ fontWeight: 700, color: b.color }}>{b.texto}</span>
            </div>
            <div
              style={{
                position: "absolute",
                top: top + 72,
                left: X0,
                width: ANCHO,
                height: 50,
                borderRadius: 25,
                background: "#141414",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: top + 72,
                left: xH(b.desde),
                width: Math.max(50, (xH(b.hasta) - xH(b.desde)) * crece),
                height: 50,
                borderRadius: 25,
                background: b.color,
                opacity: crece > 0 ? 1 : 0,
              }}
            />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          top: fondoRejilla + 110,
          left: 100,
          right: 100,
          textAlign: "center",
          fontFamily: POPPINS,
          fontSize: 34,
          lineHeight: 1.4,
          color: GREY,
          opacity: ramp(f, 150, 170),
        }}
      >
        Tiempos orientativos (Bompa).
        <br />
        Cada persona se recupera a su ritmo.
      </div>
    </AbsoluteFill>
  );
};
