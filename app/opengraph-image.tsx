import { ImageResponse } from "next/og";
import { business } from "@/content/business";
import { getLogo } from "@/lib/images";
import { ogFonts } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shelby's Chipwagon, the pink chip truck in Gravenhurst";

/** Prerendered at build: the logo and fonts are read from disk. Shared by every page. */
export default async function OpengraphImage() {
  const logo = getLogo();
  const badge = logo ? await logo.dataUrl(800) : null;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#070709", color: "#FFFFFF" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 64px 72px",
            width: 720,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Figtree", fontSize: 26, letterSpacing: 4, color: "#CA8FB5" }}>
            CHIP TRUCK · GRAVENHURST, ONTARIO
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Big Shoulders",
              fontWeight: 900,
              fontSize: 104,
              lineHeight: 0.86,
            }}
          >
            <div style={{ display: "flex" }}>FRESH-CUT FRIES</div>
            <div style={{ display: "flex" }}>IN MUSKOKA</div>
            <div style={{ display: "flex", color: "#CA8FB5" }}>SINCE 1998</div>
          </div>
          <div style={{ display: "flex", fontFamily: "Figtree", fontSize: 30, color: "#B5AAB1" }}>
            {`Call to order ${business.phone.display}`}
          </div>
        </div>
        {/* The pink wall, with the logo on a dark panel (it has white details). */}
        <div style={{ display: "flex", flex: 1, background: "#CA8FB5", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              width: 420,
              height: 420,
              borderRadius: 8,
              background: "#070709",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {badge ? (
              <img src={badge} alt="" width={400} height={400} />
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  fontFamily: "Big Shoulders",
                  fontWeight: 900,
                  fontSize: 92,
                  lineHeight: 0.9,
                }}
              >
                <div style={{ display: "flex" }}>SHELBY’S</div>
                <div style={{ display: "flex", fontSize: 48, color: "#CA8FB5" }}>CHIPWAGON</div>
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
