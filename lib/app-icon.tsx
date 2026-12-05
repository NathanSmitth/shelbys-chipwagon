import { ImageResponse } from "next/og";
import { getLogo } from "./images";
import { ogFonts } from "./og";

/**
 * Favicon from the logo badge. Before the file exists, a plain pink "S" tile.
 */
export async function appIcon(size: number) {
  const logo = getLogo();
  // The badge fills the tile edge to edge: its own background is the tile colour.
  const src = logo ? await logo.dataUrl(size * 2) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070709",
          color: "#CA8FB5",
          fontFamily: "Big Shoulders",
          fontWeight: 900,
          fontSize: size * 0.82,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
        {src ? <img src={src} alt="" width={size} height={size} /> : "S"}
      </div>
    ),
    { width: size, height: size, fonts: await ogFonts() },
  );
}
