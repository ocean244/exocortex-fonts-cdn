export interface PuaGlyphRef {
  codepoint: string;
  symbolId: string;
  glyphName: string;
}
export interface FontRegistryEntry {
  slug: string;
  family: string;
  subfamily: string;
  weight: number;
  style: string;
  url: string;
  sri: string;
  hasTnum: boolean;
  features: string[];
  pua: PuaGlyphRef[];
}
export declare const PRIMARY_FAMILY: string;
export declare const FONT_REGISTRY: FontRegistryEntry[];
export declare function loadDistributedFonts(baseUrl?: string): Promise<string[]>;
