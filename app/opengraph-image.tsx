import { ImageResponse } from "next/og";

export const alt =
  "MOH — Precizno CNC struženje in serijska proizvodnja. Tier 2 partner v Tier 1 dobavni verigi.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background:
            "linear-gradient(135deg, #0a1118 0%, #0f1e2b 55%, #0a1118 100%)",
          color: "#f1f5f9",
          padding: "72px 96px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* subtle brand glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(26,168,178,0.35) 0%, rgba(26,168,178,0) 70%)",
          }}
        />

        {/* top eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "rgba(241,245,249,0.75)",
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#1aa8b2",
              boxShadow: "0 0 24px #1aa8b2",
            }}
          />
          Precizno CNC struženje &middot; Tier 2 partner
        </div>

        {/* spacer */}
        <div style={{ flex: 1, display: "flex" }} />

        {/* main wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            fontSize: 220,
            fontWeight: 800,
            letterSpacing: -8,
            lineHeight: 1,
          }}
        >
          <span>MOH</span>
          <span style={{ color: "#1aa8b2", fontSize: 220 }}>.</span>
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 44,
            fontWeight: 500,
            lineHeight: 1.15,
            maxWidth: 900,
            color: "rgba(241,245,249,0.9)",
          }}
        >
          Celovita CNC obdelava kovin za zahtevne EU trge.
        </div>

        {/* spacer */}
        <div style={{ flex: 1, display: "flex" }} />

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "rgba(241,245,249,0.6)",
            borderTop: "1px solid rgba(241,245,249,0.12)",
            paddingTop: 22,
          }}
        >
          <span>Škofja Loka &middot; SI &middot; IT &middot; AT &middot; DE</span>
          <span style={{ display: "flex", gap: 16 }}>
            <span>ISO 9001</span>
            <span style={{ color: "rgba(241,245,249,0.3)" }}>·</span>
            <span>ISO 14001</span>
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
