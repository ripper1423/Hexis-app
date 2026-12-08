import { staticFile } from "remotion";
import { Cierre } from "./escenas/Cierre";
import { Curva } from "./escenas/Curva";
import { Descanso } from "./escenas/Descanso";
import { Escenarios } from "./escenas/Escenarios";
import { Formula } from "./escenas/Formula";
import { Gancho } from "./escenas/Gancho";

export const FPS = 30;
export const TRANSICION = 12; // fundido entre escenas, en fotogramas

type Escena = { id: string; inicio: number; el: React.ReactNode }; // inicio: fotograma global
export type Version = { total: number; escenas: Escena[]; audio?: string };

const F = (seg: number) => Math.round(seg * FPS);

// ---------------------------------------------------------------------------
// Sin voz · 57,5 s (tiempos en fotogramas desde el inicio de cada escena)
// ---------------------------------------------------------------------------
export const SIN_VOZ: Version = {
  total: 1725,
  escenas: [
    { id: "gancho", inicio: 0, el: <Gancho c={{ l1: 4, l2: 16, sub: 50, trazo: [62, 120] }} /> },
    {
      id: "curva",
      inicio: 138,
      el: (
        <Curva
          c={{
            base: [15, 50],
            dibujo: [20, 60, 200, 240, 310, 345, 400, 440, 510, 555],
            rotulos: [25, 110, 200, 310, 400, 510, 590],
            insignias: [110, 215, 325, 420],
            estimulo: 110,
            brillo: 425,
            flecha: 595,
          }}
        />
      ),
    },
    {
      id: "escenarios",
      inicio: 786,
      el: (
        <Escenarios
          c={{
            filas: [
              { inicio: 30, fin: 105, veredicto: 100 },
              { inicio: 140, fin: 215, veredicto: 210 },
              { inicio: 250, fin: 325, veredicto: 320 },
            ],
            atenua: 355,
            leyenda: 40,
          }}
        />
      ),
    },
    { id: "descanso", inicio: 1194, el: <Descanso /> },
    { id: "formula", inicio: 1452, el: <Formula c={{ piezas: [10, 35, 60], linea: 85, nota: 105 }} /> },
    { id: "cierre", inicio: 1605, el: <Cierre c={{ titulo: 6, linea: 20, cta: 34 }} /> },
  ],
};

// ---------------------------------------------------------------------------
// Con voz · 56 s. Tiempos en SEGUNDOS del audio (transcripción palabra a palabra)
// ---------------------------------------------------------------------------
const INICIO = { gancho: 0, curva: 4.75, escenarios: 28.4, formula: 46.0, cierre: 51.6 };
const en = (inicioEscena: number) => (seg: number) => F(seg) - F(inicioEscena);

const g = en(INICIO.gancho);
const c = en(INICIO.curva);
const e = en(INICIO.escenarios);
const fo = en(INICIO.formula);
const ci = en(INICIO.cierre);

export const CON_VOZ: Version = {
  total: F(56.0),
  // Locución grabada, normalizada a -14 LUFS. Está en public/voz/ (fuera de git)
  audio: staticFile("voz/sobrecompensacion.m4a"),
  escenas: [
    {
      id: "gancho",
      inicio: F(INICIO.gancho),
      // «¿Entrenas duro y no mejoras?» 1,0 s · «Te falta entender esta curva» 3,0 s
      el: <Gancho c={{ l1: g(0.85), l2: g(1.55), sub: g(2.9), trazo: [g(3.1), g(4.5)] }} />,
    },
    {
      id: "curva",
      inicio: F(INICIO.curva),
      el: (
        <Curva
          c={{
            base: [c(5.0), c(6.2)], // «Esta línea que ves aquí es tu nivel de hoy» 5,3 s
            dibujo: [
              c(5.1), c(6.5), // nivel de hoy
              c(10.2), c(11.4), // «rindes menos» 10,6 s
              c(15.0), c(16.6), // «reparan el músculo» 16,2 s
              c(17.3), c(19.4), // «ahora rindes más que antes» 18,7 s
              c(24.2), c(25.6), // «esa mejora se pierde» 24,9 s
            ],
            rotulos: [c(5.2), c(7.55), c(9.85), c(14.85), c(17.3), c(23.15), c(26.0)],
            insignias: [c(7.8), c(11.0), c(16.3), c(19.3)],
            estimulo: c(7.8), // «Al entrenar» 7,6 s
            brillo: c(19.4),
            flecha: c(27.4), // «…a entrenar en el pico» 27,5 s
            enfasis: { rotulo: 4, en: c(21.44) }, // «supercompensación» 21,4 s
          }}
        />
      ),
    },
    {
      id: "escenarios",
      inicio: F(INICIO.escenarios),
      el: (
        <Escenarios
          c={{
            filas: [
              { inicio: e(29.3), fin: e(31.6), veredicto: e(30.35) }, // «acumularás fatiga» 30,4 s
              { inicio: e(36.1), fin: e(38.2), veredicto: e(36.95) }, // «te quedas igual» 36,9 s
              { inicio: e(40.0), fin: e(43.6), veredicto: e(44.95) }, // «así sí que progresas» 45,0 s
            ],
            atenua: e(44.2),
            leyenda: e(29.8),
            sobreentreno: e(33.0), // «un sobreentreno» 33,0 s
          }}
        />
      ),
    },
    {
      id: "formula",
      inicio: F(INICIO.formula),
      // «Entrenas» 46,7 · «descansa» 47,3 · «progresa» 48,0 · «Y cuando te cueste menos…» 48,7
      el: <Formula c={{ piezas: [fo(46.6), fo(47.3), fo(48.0)], linea: fo(48.7), nota: fo(50.6) }} />,
    },
    {
      id: "cierre",
      inicio: F(INICIO.cierre),
      // «Guárdalo para tu próximo entreno» 52,0 s
      el: <Cierre c={{ titulo: ci(51.65), linea: ci(52.0), cta: ci(52.0) }} />,
    },
  ],
};
