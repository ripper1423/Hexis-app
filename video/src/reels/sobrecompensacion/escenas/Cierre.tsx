import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BG, GOLD, GREY, PLAYFAIR, POPPINS, WHITE } from "../../../brand";
import { ramp } from "../anim";
import { Guardar } from "../iconos";

export type CierreCues = { titulo: number; linea: number; cta: number };

export const Cierre: React.FC<{ c: CierreCues }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const titulo = spring({ frame: f - c.titulo, fps, config: { damping: 200 } });
  const linea = ramp(f, c.linea, c.linea + 20);
  const cta = ramp(f, c.cta, c.cta + 16);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: 0.32,
          transform: `scale(${interpolate(f, [0, durationInFrames], [1.08, 1])})`,
        }}
      >
        <Img
          src={staticFile("estatuas/estatua_hercules_v3.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{ background: `radial-gradient(circle at 50% 42%, ${BG}55 0%, ${BG} 72%)` }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          paddingBottom: 160,
        }}
      >
        <div
          style={{
            fontFamily: PLAYFAIR,
            fontWeight: 900,
            fontSize: 190,
            letterSpacing: 20,
            paddingLeft: 20,
            color: GOLD,
            opacity: titulo,
            transform: `translateY(${(1 - titulo) * 40}px)`,
          }}
        >
          HEXIS
        </div>
        <div style={{ height: 3, width: 380 * linea, background: GOLD, margin: "26px 0 30px" }} />
        <div style={{ fontFamily: POPPINS, fontWeight: 300, fontSize: 40, color: GREY, opacity: linea }}>
          Fortaleza del cuerpo. Claridad de la mente.
        </div>
        <div
          style={{
            marginTop: 110,
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "22px 40px",
            border: `2px solid ${GOLD}`,
            borderRadius: 999,
            fontFamily: POPPINS,
            fontWeight: 600,
            fontSize: 42,
            color: WHITE,
            opacity: cta,
            transform: `translateY(${(1 - cta) * 20}px)`,
          }}
        >
          <Guardar size={52} />
          Guárdalo para tu próximo entreno
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
