import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GOLD, PLAYFAIR, POPPINS, WHITE } from "../../brand";
import { ramp } from "./anim";

/** Marca discreta arriba, dentro de la zona segura de Reels */
export const Marca: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 200,
      width: "100%",
      textAlign: "center",
      fontFamily: POPPINS,
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: 10,
      color: GOLD,
      opacity: 0.75,
    }}
  >
    HEXIS · PARA NOVATOS
  </div>
);

export const Titulo: React.FC<{ children: React.ReactNode; top?: number }> = ({
  children,
  top = 270,
}) => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 18);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontFamily: PLAYFAIR,
        fontWeight: 900,
        fontSize: 76,
        lineHeight: 1.1,
        color: WHITE,
        opacity: t,
        transform: `translateY(${(1 - t) * 24}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const Fondo: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(120% 55% at 50% 0%, #16120a 0%, #050505 62%)",
    }}
  />
);

export const Destaca: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = GOLD,
}) => <span style={{ color, fontWeight: 700 }}>{children}</span>;
