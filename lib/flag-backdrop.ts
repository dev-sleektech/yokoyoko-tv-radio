import type { CSSProperties } from "react";

/**
 * A near-transparent South African flag watermark, applied as a CSS
 * background-image (not a separate positioned element) so it's guaranteed
 * to sit behind an element's own content with no z-index/stacking-context
 * fighting. Colors carry their final low alpha baked in (8-digit hex),
 * rather than relying on a wrapping opacity, since background-image has no
 * separate opacity property of its own.
 */
const FLAG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
<path d="M0 0 L900 0 L900 225 L400 225 Z" fill="#E1392D1A"/>
<path d="M0 600 L900 600 L900 375 L400 375 Z" fill="#0023951A"/>
<path d="M0 0 L415 260 L900 260 L900 340 L415 340 L0 600 Z" fill="#007A4D1A"/>
<path d="M0 150 L0 450 L330 300 Z" fill="#FFB61226"/>
<path d="M0 190 L0 410 L280 300 Z" fill="#0000001A"/>
</svg>`;

const FLAG_DATA_URI = `data:image/svg+xml,${encodeURIComponent(FLAG_SVG)}`;

export const flagBackdropStyle: CSSProperties = {
  backgroundImage: `url("${FLAG_DATA_URI}")`,
  backgroundAttachment: "fixed",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};
