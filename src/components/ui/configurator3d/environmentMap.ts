import { url } from "@/utils/url";

/**
 * The lighting environment for the 3D scenes: the HDRI that drei's "city"
 * preset names, served from this site instead of the third-party CDN the
 * preset loads it from at runtime, so the scenes do not depend on that
 * host being up. The image is from HDRI Haven (now Poly Haven), released
 * as CC0.
 */
export const environmentMapUrl = (): string => url("configurations/hdri/potsdamer_platz_1k.hdr");
