import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name}: engineering leader building AI products, Abu Dhabi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Deterministic waveform path (same shape every build)
function wave(width: number, mid: number, amp: number, f: number, p: number) {
  let d = "";
  for (let x = 0; x <= width; x += 6) {
    const u = x / width;
    const env = Math.pow(Math.sin(Math.PI * u), 1.6);
    const y =
      mid +
      amp * env * (Math.sin(u * f * 6 + p) * 0.55 + Math.sin(u * f * 13.7 - p) * 0.3 + Math.sin(u * f * 29.3 + p * 2) * 0.15);
    d += `${x === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

export default async function OgImage() {
  const dir = join(process.cwd(), "src/app/_fonts");
  const [wide, medium, mono] = await Promise.all([
    readFile(join(dir, "ArchivoExpanded-ExtraBold.ttf")),
    readFile(join(dir, "Archivo-Medium.ttf")),
    readFile(join(dir, "JetBrainsMono-Medium.ttf")),
  ]);

  const W = 1200;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#EEECE6",
          color: "#0F0F0D",
          padding: "56px 64px 48px",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Mono", fontSize: 20, color: "#6b6962", textTransform: "uppercase" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="44" height="44" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="14" fill="#0F0F0D" />
              <rect x="13" y="17" width="7.5" height="30" fill="#EEECE6" />
              <path d="M24 47 33 17h8l9 30h-7.8L37 28.5 31.8 47z" fill="#EEECE6" />
              <circle cx="37" cy="42" r="2.9" fill="#FF4A1C" />
            </svg>
            isaamansari.com
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="#6b6962" strokeWidth="1.1"><circle cx="8" cy="8" r="6.5" /><path d="M1.5 8h13M2.6 4.6h10.8M2.6 11.4h10.8" /><ellipse cx="8" cy="8" rx="2.8" ry="6.5" /></svg>
            Abu Dhabi
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 48, fontSize: 60, lineHeight: 1.02, letterSpacing: "-0.04em", maxWidth: 860 }}>
          <span>I build AI products,</span>
          <span style={{ display: "flex" }}>
            and&nbsp;<span style={{ borderBottom: "5px solid #FF4A1C" }}>the teams that ship them.</span>
          </span>
        </div>

        <svg width={W - 128} height="120" viewBox={`0 0 ${W - 128} 120`} style={{ marginTop: 18 }}>
          <path d={wave(W - 128, 60, 34, 0.9, 4)} stroke="#0F0F0D" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
          <path d={wave(W - 128, 60, 50, 1, 0)} stroke="#0F0F0D" strokeWidth="2.5" fill="none" />
          <path d={wave(W - 128, 60, 36, 1.3, 1.2)} stroke="#FF4A1C" strokeWidth="2.5" fill="none" />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Mono", fontSize: 18, color: "#6b6962", textTransform: "uppercase", borderTop: "1px solid rgba(15,15,13,0.18)", paddingTop: 14 }}>
          <span>Engineering leadership · AI products</span>
          <span>Trillet AI · VECTOR AI</span>
        </div>

        <div style={{ display: "flex", fontFamily: "Wide", fontSize: 108, lineHeight: 0.85, whiteSpace: "nowrap", letterSpacing: "-0.055em", textTransform: "uppercase", marginTop: 20 }}>
          Isaam Ansari
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Wide", data: wide, weight: 800, style: "normal" },
        { name: "Archivo", data: medium, weight: 500, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    }
  );
}
