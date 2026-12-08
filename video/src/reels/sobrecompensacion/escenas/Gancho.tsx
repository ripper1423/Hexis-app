import { evolvePath } from "@remotion/paths";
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

const MINI =
  "M 0 60 L 60 60 C 85 60, 95 110, 125 110 C 155 110, 165 85, 180 60 C 195 35, 210 20, 240 20 C 270 20, 290 60, 340 60";

export type GanchoCues = { l1: number; l2: number; sub: number; trazo: [number, number] };

export const Gancho: React.FC<{ c: GanchoCues }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const l1 = spring({ frame: f - c.l1, fps, config: { damping: 200 } });
  const l2 = spring({ frame: f - c.l2, fps, config: { damping: 200 } });
  const sub = ramp(f, c.sub, c.sub + 18);
  const trazo = evolvePath(ramp(f, c.trazo[0], c.trazo[1]), MINI);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: 0.4,
          transform: `scale(${interpolate(f, [0, durationInFrames], [1.15, 1.02])})`,
        }}
      >
        <Img
          src={staticFile("estatuas/estatua_atlas.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${BG}dd 0%, ${BG}66 38%, ${BG}f2 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 70px 140px",
        }}
      >
        <div
          style={{
            fontFamily: PLAYFAIR,
            fontWeight: 900,
            fontSize: 112,
            lineHeight: 1.08,
            color: WHITE,
          }}
        >
          <div style={{ opacity: l1, transform: `translateY(${(1 - l1) * 40}px)` }}>
            ¿Entrenas duro
          </div>
          <div
            style={{
              opacity: l2,
              transform: `translateY(${(1 - l2) * 40}px)`,
              color: GOLD,
            }}
          >
            y no mejoras?
          </div>
        </div>
        <div
          style={{
            marginTop: 70,
            fontFamily: POPPINS,
            fontWeight: 400,
            fontSize: 50,
            color: WHITE,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          Te falta entender esta curva
        </div>
        <svg
          width={680}
          height={260}
          viewBox="0 0 340 130"
          style={{ marginTop: 30, opacity: sub, overflow: "visible" }}
        >
          <line
            x1={0}
            y1={60}
            x2={340}
            y2={60}
            stroke={GREY}
            strokeWidth={1.5}
            strokeDasharray="6 6"
          />
          <path
            d={MINI}
            fill="none"
            stroke={GOLD}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={trazo.strokeDasharray}
            strokeDashoffset={trazo.strokeDashoffset}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
