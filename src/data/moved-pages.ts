/**
 * Addresses this site used to serve, and where each one leads now. Search
 * results and links shared elsewhere still point at them, so
 * `src/pages/[...moved].astro` answers each one with a redirect. An old
 * address with nothing to show in its place is left out on purpose: the
 * "not found" page is more honest than an unrelated one.
 *
 * A page published at one of these addresses takes over from its redirect.
 * Remove the entry then, because the sitemap leaves out every address here.
 *
 * When this site has no page to offer, the address leads to
 * semio.community, which carries the content of every site. Those entries
 * are written out because content doesn't say which site is home to it. If
 * it comes to, they can be worked out from the content instead, leaving
 * only this site's own moves here.
 */
const communitySite = "https://semio.community";

/** Old path, without slashes at either end, to the address that replaces it. */
export const movedPages: Record<string, string> = {
	about: "/",
	features: "/platform/",
	"hardware/quoriv1": "/hardware/quori-v1/",
	"hardware/quoriv2": "/hardware/quori-v2/",

	"hardware/ommie": `${communitySite}/hardware/ommie/`,
	services: `${communitySite}/services/`,
};
