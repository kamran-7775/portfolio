import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/lib/data";

/* The preview card shown when the site's link is shared (WhatsApp, LinkedIn, X…) */
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public", profile.photo));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 90px",
          backgroundColor: "#121212",
          // Flame glow, top left
          backgroundImage: "radial-gradient(circle at 12% 8%, rgba(255,79,31,0.45), rgba(255,79,31,0) 45%)",
          color: "#f1ede4",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
        <img
          src={photoSrc}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 9999, objectFit: "cover", objectPosition: "50% 25%", border: "6px solid #ff4f1f" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#ff4f1f" }}>
            ● Available for new projects
          </div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: -4, marginTop: 16, lineHeight: 1 }}>
            {profile.name}
            <span style={{ color: "#ff4f1f" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 20, color: "rgba(241,237,228,0.75)" }}>{profile.role}</div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 28, color: "rgba(241,237,228,0.5)" }}>
            React · Next.js · Node.js · NestJS · MongoDB
          </div>
        </div>
      </div>
    ),
    size,
  );
}
