declare module "*.woff2" {
  const content: string;
  export default content;
}

declare module "*.woff" {
  const content: string;
  export default content;
}

declare module "*.ttf" {
  const content: string;
  export default content;
}

declare module "*.otf" {
  const content: string;
  export default content;
}

// Font weight types for Satoshi
export type SatoshiFontWeight = 300 | 400 | 500 | 600 | 700 | 900;

// Font style types
export type FontStyle = "normal" | "italic";

// Font family types
export type FontFamily = "Satoshi" | "system-ui" | "sans-serif";
