import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PERSON, SITE } from "@/lib/content";

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori supports a flexbox subset only: no grid, no oklch, no Tailwind.
// These hexes are the sRGB equivalents of the site's void / accent tokens.
const VOID = "#08090b";
const ACCENT = "#f7a745";
const MUTED = "#9c9ea4";
const LINE = "#282a2e";

export default async function OpengraphImage() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_og/Archivo-Regular.ttf")),
    readFile(join(process.cwd(), "src/app/_og/Archivo-Bold.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: VOID,
        color: "#f0f2f4",
        fontFamily: "Archivo",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 21,
          letterSpacing: 3,
          color: MUTED,
          textTransform: "uppercase",
        }}
      >
        <span>{SITE.shortName}</span>
        <span>{PERSON.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.02 }}>
          Building
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1.02,
            color: ACCENT,
          }}
        >
          Intelligent Software
        </div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.02 }}>
          for the Future
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: `1px solid ${LINE}`,
          paddingTop: 28,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 34, fontWeight: 700 }}>{PERSON.name}</span>
          <span style={{ fontSize: 23, color: MUTED }}>
            Software Engineer · AI · Cybersecurity Research
          </span>
        </div>
        <div style={{ display: "flex", width: 120, height: 4, background: ACCENT }} />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Archivo", data: regular, style: "normal", weight: 400 },
        { name: "Archivo", data: bold, style: "normal", weight: 700 },
      ],
    },
  );
}
