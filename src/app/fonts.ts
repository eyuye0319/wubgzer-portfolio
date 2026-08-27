import { Archivo, JetBrains_Mono } from "next/font/google";

/**
 * Two families, not three. Archivo is variable on both weight and width, so it
 * covers display (expanded, bold) and body (normal, regular) on its own —
 * pairing it with a second neo-grotesque added a download and no contrast.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});
