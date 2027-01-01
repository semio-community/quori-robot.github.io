import { SITE_COUNTS, siteCountsFor } from "@semio-community/ecosystem-content-schema";
import { assertCountValues, type CountValues } from "@semio-community/ecosystem-site-core";
import {
	configurator3DConfigurations,
	configurator3DModules,
} from "@/react-pages/platform/sections/configurator3d/spec";
import { siteConfig } from "@/site.config";
import { countProjects, countUpcomingEvents } from "@/utils/collections";

/**
 * The counts this site's pages may show, by name, from the shared
 * registry. Page data names one as `{ "count": "quori.modules" }` instead
 * of typing the figure, so it never goes stale.
 */
export const siteCounts = siteCountsFor(SITE_COUNTS, siteConfig.siteKey);

/**
 * Each count's value for this build. A count that changes with the date
 * also says when it next changes, which the build publishes in
 * `content-version.json` so the site is rebuilt then.
 */
export const siteCountValues = {
	"projects.all": await countProjects(),
	"events.upcoming": await countUpcomingEvents(),
	"quori.configurations": Object.keys(configurator3DConfigurations).length,
	"quori.modules": Object.keys(configurator3DModules).length,
} satisfies CountValues;

assertCountValues(siteCounts, siteCountValues);
