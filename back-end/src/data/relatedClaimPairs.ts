interface ClaimRoute {
	topicSlug: string;
	slug: string;
}

const route = (topicSlug: string, slug: string): ClaimRoute => ({ topicSlug, slug });

export const relatedClaimPairs: [ClaimRoute, ClaimRoute][] = [
	[
		route("climate-and-environment", "does-a-river-stage-of-ten-feet-mean-the-river-is-ten-feet-deep"),
		route("weather-and-forecasting", "does-a-river-gauge-reading-of-10-feet-mean-the-river-is-10-feet-deep")
	],
	[
		route("oceans-and-marine-science", "why-can-a-lakes-water-level-rise-and-fall-after-the-wind-drops"),
		route("oceans-and-marine-science", "why-can-a-lakes-water-level-keep-rising-and-falling-after-a-storm")
	],
	[
		route("economics-and-social-policy", "does-a-pay-rise-guarantee-increased-purchasing-power"),
		route("economics-and-social-policy", "can-a-raise-leave-you-with-less-buying-power")
	],
	[
		route("economics-and-social-policy", "does-the-cpi-track-the-full-cost-of-buying-a-home"),
		route("economics-and-social-policy", "why-is-a-house-purchase-price-not-used-as-us-cpi-shelter-cost")
	],
	[
		route("economics-and-social-policy", "why-can-rents-for-new-tenants-move-differently-from-cpi-rent"),
		route("economics-and-social-policy", "can-new-lease-rents-fall-while-the-official-rent-index-is-still-rising")
	],
	[
		route("exercise-and-sports-science", "is-there-a-narrow-post-workout-anabolic-window-for-protein"),
		route("sports-nutrition-and-supplements", "is-there-a-narrow-30-minute-anabolic-window-for-protein-after-lifting")
	],
	[
		route("physics-and-chemistry", "why-can-a-cracked-windshield-stay-in-one-piece"),
		route("physics-and-chemistry", "why-can-laminated-glass-hold-together-after-it-cracks")
	],
	[
		route("earth-and-geoscience", "why-do-some-sinkholes-open-suddenly"),
		route("earth-and-geoscience", "do-all-karst-sinkholes-form-suddenly")
	],
	[
		route("astronomy-and-space", "why-do-stars-cross-the-sky-earlier-each-night"),
		route("astronomy-and-space", "why-do-stars-rise-about-four-minutes-earlier-each-night")
	],
	[
		route("earth-and-geoscience", "how-can-lava-keep-flowing-under-a-solid-roof"),
		route("earth-and-geoscience", "how-does-a-lava-tube-form-without-water-dissolving-rock")
	],
	[
		route("economics-and-social-policy", "why-can-a-citys-daytime-population-be-larger-than-its-resident-population"),
		route("economics-and-social-policy", "is-commuter-adjusted-population-a-head-count-at-noon")
	],
	[
		route("earth-and-geoscience", "does-a-100-percent-slope-mean-the-ground-is-vertical"),
		route("agriculture-and-food-systems", "does-a-twelve-percent-soil-slope-mean-twelve-degrees")
	],
	[
		route("nutrition-and-diet", "does-a-gluten-free-diet-improve-health-for-people-without-celiac-disease-or-gluten-sensitivity"),
		route("digestive-health", "does-a-gluten-free-diet-help-people-with-celiac-disease")
	],
	[
		route("public-policy-and-safety", "when-do-us-airline-statistics-count-a-flight-as-on-time"),
		route("public-policy-and-safety", "can-a-flight-depart-late-and-still-arrive-on-time")
	],
	[
		route("economics-and-social-policy", "is-national-crop-yield-the-simple-average-of-state-yields"),
		route("economics-and-social-policy", "can-total-crop-production-fall-while-yield-per-acre-rises")
	]
];

const counterpartByRoute = new Map<string, ClaimRoute>();
for (const [first, second] of relatedClaimPairs) {
	counterpartByRoute.set(`${first.topicSlug}/${first.slug}`, second);
	counterpartByRoute.set(`${second.topicSlug}/${second.slug}`, first);
}

export function pairedClaim(topicSlug: string, slug: string) {
	return counterpartByRoute.get(`${topicSlug}/${slug}`);
}
