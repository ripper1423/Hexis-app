import { fade } from "@remotion/transitions/fade";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import { BG } from "../../brand";
import { Fondo } from "./comunes";
import { Cierre } from "./escenas/Cierre";
import { Curva } from "./escenas/Curva";
import { Descanso } from "./escenas/Descanso";
import { Escenarios } from "./escenas/Escenarios";
import { Formula } from "./escenas/Formula";
import { Gancho } from "./escenas/Gancho";

// Reel 9:16 para novatos: la sobrecompensación (bloque "Fundamentos y carga")
const ESCENAS = [
  { id: "gancho", dur: 150, C: Gancho },
  { id: "curva", dur: 660, C: Curva },
  { id: "escenarios", dur: 420, C: Escenarios },
  { id: "descanso", dur: 270, C: Descanso },
  { id: "formula", dur: 165, C: Formula },
  { id: "cierre", dur: 120, C: Cierre },
];
const TRANSICION = 12;

export const REEL_FPS = 30;
export const REEL_DURACION =
  ESCENAS.reduce((s, e) => s + e.dur, 0) - TRANSICION * (ESCENAS.length - 1);

export const ReelSobrecompensacion: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <Fondo />
    <TransitionSeries>
      {ESCENAS.flatMap(({ id, dur, C }, i) => {
        const items = [
          <TransitionSeries.Sequence key={id} durationInFrames={dur}>
            <C />
          </TransitionSeries.Sequence>,
        ];
        if (i < ESCENAS.length - 1) {
          items.push(
            <TransitionSeries.Transition
              key={`${id}-t`}
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSICION })}
            />,
          );
        }
        return items;
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
