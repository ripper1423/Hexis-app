# HEXIS · Vídeo (Remotion)

Vídeos programáticos con [Remotion](https://www.remotion.dev) escritos en React.
Es un proyecto aparte de la app (tiene su propio `package.json`), así que no
afecta al build de la app ni al deploy en Vercel.

Usa las imágenes de la app directamente: `staticFile("estatuas/estatua_atlas.jpg")`
lee de `../public` (configurado en `remotion.config.ts`).

## Uso

```bash
cd video
npm install
npm run studio        # editor visual en http://localhost:3000
npm run render        # out/hexis-intro.mp4          (1920x1080, 16:9)
npm run render:story  # out/hexis-intro-vertical.mp4 (1080x1920, Reels/TikTok)
npm run still         # out/hexis-intro.png          (un fotograma)
npm run render:reel   # out/reel-sobrecompensacion.mp4 (reel 9:16, 57 s, sin voz)
npm run render:reel:voz  # out/reel-sobrecompensacion-voz.mp4 (con locución, 56 s)
```

## Reels

### Sobrecompensación (para novatos)

`ReelSobrecompensacion` · 1080x1920 · 30 fps · 57,5 s · sin música (añádela en
Instagram/TikTok). Basado en el bloque «Fundamentos y carga» de las fichas de
estudio:

1. Gancho: «¿Entrenas duro y no mejoras?»
2. La curva paso a paso: entreno → fatiga → recuperación → supercompensación → se pierde
3. Cuándo volver a entrenar: demasiado pronto / demasiado tarde / en el momento justo
4. Cuánto descansar: sprints 5–8 h, cardio 24–48 h, fuerza 24–72 h (Bompa)
5. La fórmula: entrena + descansa = progresa (sobrecarga progresiva)
6. Cierre HEXIS + «Guárdalo para tu próximo entreno»

Hay dos versiones (`src/reels/sobrecompensacion/versiones.tsx`):

- `ReelSobrecompensacion`: sin voz, 57,5 s, incluye «¿Cuánto descansar?».
- `ReelSobrecompensacionVoz`: con la locución grabada, 56 s. El audio va en
  `public/voz/sobrecompensacion.m4a` (normalizado a -14 LUFS) y **no se sube a
  git** porque el repo es público: cópialo ahí antes de renderizar. Cada animación está puesta en el segundo exacto en que se
  dice la frase (transcripción palabra a palabra). La locución no incluye la
  parte de los tiempos de descanso, así que esa escena no aparece.

Si regrabas la voz, cambia ese archivo y ajusta los segundos de `CON_VOZ` en
`versiones.tsx` (cada uno lleva al lado la frase que lo marca).

Las escenas están en `src/reels/sobrecompensacion/escenas/`. Todo el texto queda dentro de la zona
segura de Reels (lejos de la barra inferior y los iconos de la derecha).

La primera vez que renderiza, Remotion descarga su propio Chrome Headless Shell.
Si la red no lo permite, usa un Chrome/Chromium que ya tengas:
`npx remotion render HexisIntro out/x.mp4 --browser-executable=/ruta/a/chrome`.

## Estructura

```
video/
├── remotion.config.ts   → config (public dir = ../public)
└── src/
    ├── index.ts         → registerRoot
    ├── Root.tsx         → composiciones (16:9 y 9:16)
    ├── HexisIntro.tsx   → intro: estatua + título + lema
    ├── reels/           → un reel por carpeta
    └── brand.ts         → colores y fuentes de la app (dorado #C8AA50, Playfair, Poppins)
```

Los textos y la imagen (`titulo`, `lema`, `imagen`) son props editables desde
el panel derecho del Studio, o desde la línea de comandos:

```bash
npx remotion render HexisIntro out/hercules.mp4 \
  --props='{"titulo":"HÉRCULES","lema":"12 semanas","imagen":"estatuas/estatua_hercules_v3.jpg"}'
```

## Licencia

Remotion es gratis para particulares y empresas de hasta 3 personas; a partir de
ahí requiere licencia de empresa: https://www.remotion.dev/license
