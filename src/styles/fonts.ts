import cormorant500 from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2?url";
import cormorant500Woff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff?url";
import cormorant500Ext from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-500-normal.woff2?url";
import cormorant500ExtWoff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-500-normal.woff?url";
import cormorant600 from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2?url";
import cormorant600Woff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff?url";
import cormorant600Ext from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-600-normal.woff2?url";
import cormorant600ExtWoff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-600-normal.woff?url";
import cormorantItalic from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2?url";
import cormorantItalicWoff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff?url";
import cormorantItalicExt from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-500-italic.woff2?url";
import cormorantItalicExtWoff from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-500-italic.woff?url";
import outfit400 from "@fontsource/outfit/files/outfit-latin-400-normal.woff2?url";
import outfit400Woff from "@fontsource/outfit/files/outfit-latin-400-normal.woff?url";
import outfit400Ext from "@fontsource/outfit/files/outfit-latin-ext-400-normal.woff2?url";
import outfit400ExtWoff from "@fontsource/outfit/files/outfit-latin-ext-400-normal.woff?url";
import outfit500 from "@fontsource/outfit/files/outfit-latin-500-normal.woff2?url";
import outfit500Woff from "@fontsource/outfit/files/outfit-latin-500-normal.woff?url";
import outfit500Ext from "@fontsource/outfit/files/outfit-latin-ext-500-normal.woff2?url";
import outfit500ExtWoff from "@fontsource/outfit/files/outfit-latin-ext-500-normal.woff?url";

/** English copy. Preloaded. */
const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";

/** Not preloaded. Downloaded only if a character outside latin is painted. */
const LATIN_EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

type Face = {
  family: string;
  style: "normal" | "italic";
  weight: 400 | 500 | 600;
  range: string;
  woff2: string;
  woff: string;
};

const faces: Face[] = [
  { family: "Cormorant Garamond", style: "normal", weight: 500, range: LATIN, woff2: cormorant500, woff: cormorant500Woff },
  { family: "Cormorant Garamond", style: "normal", weight: 500, range: LATIN_EXT, woff2: cormorant500Ext, woff: cormorant500ExtWoff },
  { family: "Cormorant Garamond", style: "normal", weight: 600, range: LATIN, woff2: cormorant600, woff: cormorant600Woff },
  { family: "Cormorant Garamond", style: "normal", weight: 600, range: LATIN_EXT, woff2: cormorant600Ext, woff: cormorant600ExtWoff },
  { family: "Cormorant Garamond", style: "italic", weight: 500, range: LATIN, woff2: cormorantItalic, woff: cormorantItalicWoff },
  { family: "Cormorant Garamond", style: "italic", weight: 500, range: LATIN_EXT, woff2: cormorantItalicExt, woff: cormorantItalicExtWoff },
  { family: "Outfit", style: "normal", weight: 400, range: LATIN, woff2: outfit400, woff: outfit400Woff },
  { family: "Outfit", style: "normal", weight: 400, range: LATIN_EXT, woff2: outfit400Ext, woff: outfit400ExtWoff },
  { family: "Outfit", style: "normal", weight: 500, range: LATIN, woff2: outfit500, woff: outfit500Woff },
  { family: "Outfit", style: "normal", weight: 500, range: LATIN_EXT, woff2: outfit500Ext, woff: outfit500ExtWoff },
];

function faceCss(face: Face) {
    return `@font-face{font-family:"${face.family}";font-style:${face.style};font-weight:${face.weight};font-display:block;src:url("${face.woff2}") format("woff2"),url("${face.woff}") format("woff");unicode-range:${face.range};}`;
}

/** Latin files the first screen uses. URLs match the @font-face src so the preload is reused. */
export const fontPreloads = [cormorant500, cormorantItalic, outfit400, outfit500];

/**
 * block keeps the face eligible after the file arrives. The layout hides the
 * body until these four latin faces have loaded, so a late file cannot paint
 * a fallback and then swap. optional was dropping Cormorant before paint on
 * a throttled load and leaving the fallback up even after the file arrived.
 */
export const fontFaceCss = `${faces.map(faceCss).join("")}html.fonts-pending body{visibility:hidden}`;
