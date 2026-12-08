import { fade } from "@remotion/transitions/fade";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Html5Audio } from "remotion";
import { BG } from "../../brand";
import { Fondo } from "./comunes";
import { CON_VOZ, FPS, SIN_VOZ, TRANSICION, type Version } from "./versiones";

// Reel 9:16 para novatos: la sobrecompensación (bloque "Fundamentos y carga")
const Reel: React.FC<{ version: Version }> = ({ version }) => {
  const { escenas, total, audio } = version;
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Fondo />
      <TransitionSeries>
        {escenas.flatMap((esc, i) => {
          const siguiente = escenas[i + 1];
          const dur = siguiente ? siguiente.inicio - esc.inicio + TRANSICION : total - esc.inicio;
          const items = [
            <TransitionSeries.Sequence key={esc.id} durationInFrames={dur}>
              {esc.el}
            </TransitionSeries.Sequence>,
          ];
          if (siguiente) {
            items.push(
              <TransitionSeries.Transition
                key={`${esc.id}-t`}
                presentation={fade()}
                timing={linearTiming({ durationInFrames: TRANSICION })}
              />,
            );
          }
          return items;
        })}
      </TransitionSeries>
      {audio ? <Html5Audio src={audio} /> : null}
    </AbsoluteFill>
  );
};

export const REEL_FPS = FPS;
export const REEL_DURACION = SIN_VOZ.total;
export const REEL_VOZ_DURACION = CON_VOZ.total;

export const ReelSobrecompensacion: React.FC = () => <Reel version={SIN_VOZ} />;
export const ReelSobrecompensacionVoz: React.FC = () => <Reel version={CON_VOZ} />;
