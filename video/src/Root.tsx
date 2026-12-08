import { Composition } from "remotion";
import { HexisIntro, hexisIntroSchema } from "./HexisIntro";
import {
  REEL_DURACION,
  REEL_FPS,
  REEL_VOZ_DURACION,
  ReelSobrecompensacion,
  ReelSobrecompensacionVoz,
} from "./reels/sobrecompensacion/ReelSobrecompensacion";

const defaultProps = {
  titulo: "HEXIS",
  lema: "Fortaleza del cuerpo. Claridad de la mente.",
  imagen: "estatuas/estatua_atlas.jpg",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Horizontal 16:9 (YouTube, web) */}
      <Composition
        id="HexisIntro"
        component={HexisIntro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={hexisIntroSchema}
        defaultProps={defaultProps}
      />
      {/* Vertical 9:16 (Reels, TikTok, Stories) */}
      <Composition
        id="HexisIntroVertical"
        component={HexisIntro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={hexisIntroSchema}
        defaultProps={defaultProps}
      />
      {/* Reel para novatos: sobrecompensación (< 60 s) */}
      <Composition
        id="ReelSobrecompensacion"
        component={ReelSobrecompensacion}
        durationInFrames={REEL_DURACION}
        fps={REEL_FPS}
        width={1080}
        height={1920}
      />
      {/* El mismo reel sincronizado con la locución grabada (56 s) */}
      <Composition
        id="ReelSobrecompensacionVoz"
        component={ReelSobrecompensacionVoz}
        durationInFrames={REEL_VOZ_DURACION}
        fps={REEL_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
