// Colores y tipografías de la app (src/App.js)
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

export const GOLD = "#C8AA50";
export const BG = "#050505";
export const GREY = "#8a8a8a";
export const WHITE = "#f2efe8";
export const RED = "#c86a6a";
export const TEAL = "#8BA4A0";
export const BEIGE = "#D4C5A9";
export const LINE = "#2a2a2a";

export const { fontFamily: PLAYFAIR } = loadPlayfair("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});
export const { fontFamily: POPPINS } = loadPoppins("normal", {
  weights: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});
