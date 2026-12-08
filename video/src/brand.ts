// Colores y tipografías de la app (src/App.js)
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

export const GOLD = "#C8AA50";
export const BG = "#050505";
export const GREY = "#8a8a8a";

export const { fontFamily: PLAYFAIR } = loadPlayfair("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});
export const { fontFamily: POPPINS } = loadPoppins("normal", {
  weights: ["300", "500"],
  subsets: ["latin"],
});
