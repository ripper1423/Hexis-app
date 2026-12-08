// Configuración de Remotion: https://www.remotion.dev/docs/config
import { Config } from "@remotion/cli/config";

// Reutiliza las imágenes de la app (logo, estatuas...) desde ../public
Config.setPublicDir("../public");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
