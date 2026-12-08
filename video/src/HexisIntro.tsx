import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { BG, GOLD, GREY, PLAYFAIR, POPPINS } from "./brand";

export const hexisIntroSchema = z.object({
  titulo: z.string(),
  lema: z.string(),
  imagen: z.string().describe("Ruta dentro de public/ de la app"),
});

export const HexisIntro: React.FC<z.infer<typeof hexisIntroSchema>> = ({
  titulo,
  lema,
  imagen,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const vertical = height > width;
  const base = Math.min(width, height);

  // Estatua: entra con fade y zoom lento (efecto Ken Burns)
  const imgOpacity = interpolate(frame, [0, 30], [0, 0.55], {
    extrapolateRight: "clamp",
  });
  const imgScale = interpolate(frame, [0, durationInFrames], [1.15, 1]);

  // Título: aparece con un spring
  const tituloIn = spring({ frame: frame - 15, fps, config: { damping: 200 } });

  // Línea dorada que se dibuja bajo el título
  const linea = interpolate(frame, [35, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Lema: fade + subida
  const lemaIn = spring({ frame: frame - 55, fps, config: { damping: 200 } });

  // Fundido a negro al final
  const salida = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: salida }}>
      <AbsoluteFill style={{ opacity: imgOpacity, transform: `scale(${imgScale})` }}>
        <Img
          src={staticFile(imagen)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, transparent 0%, ${BG} 75%)`,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: base * 0.08,
        }}
      >
        <div
          style={{
            fontFamily: PLAYFAIR,
            fontWeight: 900,
            fontSize: base * (vertical ? 0.19 : 0.2),
            letterSpacing: base * 0.02,
            // compensa el espacio extra tras la última letra para centrar
            paddingLeft: base * 0.02,
            color: GOLD,
            opacity: tituloIn,
            transform: `translateY(${(1 - tituloIn) * 40}px)`,
          }}
        >
          {titulo}
        </div>
        <div
          style={{
            height: 3,
            width: base * 0.35 * linea,
            backgroundColor: GOLD,
            margin: `${base * 0.03}px 0`,
          }}
        />
        <div
          style={{
            fontFamily: POPPINS,
            fontWeight: 300,
            fontSize: base * 0.045,
            textWrap: "balance",
            color: GREY,
            maxWidth: width * (vertical ? 0.85 : 0.75),
            opacity: lemaIn,
            transform: `translateY(${(1 - lemaIn) * 30}px)`,
          }}
        >
          {lema}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
