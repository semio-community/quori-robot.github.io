import { createSiteComponents, siteComponentsFor } from "@semio-community/ecosystem-content-schema";
import { z } from "astro/zod";

/**
 * The site components this site has code for, from the shared registry.
 * A page places one in a `component` section by name, its props are
 * checked against the entry's schema, and `SiteComponent.astro` draws it.
 */
export const siteComponents = siteComponentsFor(createSiteComponents({ z }), "quori");
