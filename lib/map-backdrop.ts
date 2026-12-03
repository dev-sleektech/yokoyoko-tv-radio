import type { CSSProperties } from "react";

/**
 * A near-transparent world map watermark (public/world-map.svg, generated from
 * Natural Earth 1:110m land, Antarctica dropped), applied as a CSS
 * background-image rather than a positioned element so it always sits behind
 * the element's own content with no z-index/stacking-context fighting. The
 * low alpha is baked into the SVG's fill-opacity, since background-image has
 * no opacity property of its own. Replaced the South African flag watermark.
 */
export const mapBackdropStyle: CSSProperties = {
  backgroundImage: 'url("/world-map.svg")',
  backgroundAttachment: "fixed",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};
