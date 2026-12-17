<script setup lang="ts">
import type { ClaimsResponse, ClaimSummary, SingleTopicResponse } from "~/types/board";
import { computed, onMounted, ref, watch } from "vue";
import { useAsyncData, useHead, useRoute, useSeoMeta } from "#app";
import { $fetch } from "#build/fetch";
import { ClientOnly, NuxtLink } from "#components";
import ComparisonLinks from "~/components/ComparisonLinks.vue";
import LibraryAction from "~/components/LibraryAction.vue";
import PageBreadcrumbs from "~/components/PageBreadcrumbs.vue";
import ReadingGuideLinks from "~/components/ReadingGuideLinks.vue";
import { useApi } from "~/composables/useApi";
import { useAuth } from "~/composables/useAuth";
import { formatLandscapeSupportLabel } from "~/constants/evidenceLandscape";
import { comparisonsForTopic } from "~/data/comparisons";
import { guidesForTopic } from "~/data/reading-guides";
import { getTopicGuide } from "~/data/topicGuides";
import { sourceBasisLabel } from "~/utils/claim-presentation";
import { formatCountLabel } from "~/utils/format-count";
import { formatSlugTitle } from "~/utils/format-slug-title";
import { serializeJsonLd } from "~/utils/json-ld";
import { verdictMix, verdictTone } from "~/utils/verdict-tone";

interface TopicRouteParams {
	slug?: string | string[];
}

const route = useRoute();
const { apiUrl } = useApi();
const { currentAccount, role } = useAuth();

const slug = computed(() => {
	const value = (route.params as TopicRouteParams).slug;
	return Array.isArray(value)
		? value[0]
		: String(value ?? "");
});
const postedToQueue = computed(() => route.query.posted === "1");

const { data: topicData } = await useAsyncData(`topic-${slug.value}`, () =>
	$fetch<SingleTopicResponse>(apiUrl(`/topics/${slug.value}?includeClaims=true`))
);
const { data: claimsData } = await useAsyncData(`topic-claims-${slug.value}`, () =>
	$fetch<ClaimsResponse>(apiUrl(`/topics/${slug.value}/claims`))
);

const topic = computed(() => topicData.value?.topic);
const guide = computed(() => getTopicGuide(slug.value));
const readingGuides = computed(() => guidesForTopic(slug.value));
const claims = computed<ClaimSummary[]>(() => claimsData.value?.claims ?? []);
const claimsBySlug = computed(() => new Map(claims.value.map(claim => [claim.slug, claim])));
const collectionLanes = computed(() =>
	(claimsData.value?.collections ?? [])
		.map(collection => ({
			...collection,
			claims: collection.claimSlugs
				.map(claimSlug => claimsBySlug.value.get(claimSlug))
				.filter((claim): claim is ClaimSummary => Boolean(claim))
		}))
		.filter(collection => collection.claims.length > 0)
);
const collectionLaneMixes = computed(
	() => new Map(collectionLanes.value.map(collection => [
		collection.slug,
		verdictMix(collection.claims)
	]))
);
const allLanesOpen = ref(false);

function laneElements() {
	return import.meta.client
		? [
				...document.querySelectorAll<HTMLDetailsElement>("details.collection-lane")
			]
		: [];
}

function toggleAllLanes() {
	allLanesOpen.value = !allLanesOpen.value;
	for (const lane of laneElements()) lane.open = allLanesOpen.value;
}

// Subtopic lanes are collapsed by default, so open the one a hash link points at.
function openLaneFromHash(hash: string) {
	if (!hash.startsWith("#collection-")) return;
	const lane = document.getElementById(decodeURIComponent(hash.slice(1)));
	if (lane instanceof HTMLDetailsElement) {
		lane.open = true;
		lane.scrollIntoView({ block: "start" });
	}
}

onMounted(() => openLaneFromHash(route.hash));
watch(
	() => route.hash,
	hash => openLaneFromHash(hash)
);

const ungroupedClaims = computed(() => {
	const groupedSlugs = new Set(collectionLanes.value.flatMap(collection => collection.claimSlugs));
	return claims.value.filter(claim => !groupedSlugs.has(claim.slug));
});
const starterClaims = computed(() => {
	return (guide.value.starterClaimSlugs ?? [])
		.map(starterSlug => claimsBySlug.value.get(starterSlug))
		.filter((claim): claim is ClaimSummary => Boolean(claim));
});
const canEditTopic = computed(() => role.value === "admin" || currentAccount.value?.expertiseStatus === "verified");
const pageUrl = computed(() => `https://isthereconsensus.org/consensus/${slug.value}`);
const topicTitle = computed(() => topic.value?.title || formatSlugTitle(slug.value));
const pageDescription = computed(() => topic.value?.description || guide.value.snapshot);
const breadcrumbStructuredData = computed(() => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	"itemListElement": [
		{
			"@type": "ListItem",
			"position": 1,
			"name": "Home",
			"item": "https://isthereconsensus.org/"
		},
		{
			"@type": "ListItem",
			"position": 2,
			"name": "Browse topics",
			"item": "https://isthereconsensus.org/consensus"
		},
		{
			"@type": "ListItem",
			"position": 3,
			"name": topicTitle.value,
			"item": pageUrl.value
		}
	]
}));
const topicStructuredData = computed(() => ({
	"@context": "https://schema.org",
	"@type": "CollectionPage",
	"description": pageDescription.value,
	"isPartOf": {
		"@type": "WebSite",
		"name": "Is There Consensus",
		"url": "https://isthereconsensus.org"
	},
	"mainEntity": {
		"@type": "ItemList",
		"itemListElement": claims.value.map((entry, index) => ({
			"@type": "ListItem",
			"position": index + 1,
			"url": `https://isthereconsensus.org/consensus/${slug.value}/${entry.slug}`,
			"name": entry.title
		}))
	},
	"name": `${topicTitle.value} topic page | Is There Consensus`,
	"publisher": {
		"@type": "Organization",
		"name": "Is There Consensus",
		"url": "https://isthereconsensus.org"
	},
	"url": pageUrl.value,
	"about": {
		"@type": "Thing",
		"name": topicTitle.value,
		"description": pageDescription.value
	},
	"dateModified": topic.value?.updatedAt
}));

useSeoMeta({
	description: () => pageDescription.value,
	ogDescription: () => pageDescription.value,
	ogSiteName: "Is There Consensus",
	ogTitle: () => `${topicTitle.value} | Is There Consensus`,
	ogType: "website",
	ogUrl: () => pageUrl.value,
	title: () => `${topicTitle.value} - Topic - Is There Consensus?`,
	twitterCard: "summary_large_image",
	twitterDescription: () => pageDescription.value,
	twitterTitle: () => `${topicTitle.value} | Is There Consensus`
});

useHead(() => ({
	link: [
		{
			key: "canonical",
			href: pageUrl.value,
			rel: "canonical"
		}
	],
	script: [breadcrumbStructuredData.value, topicStructuredData.value].map((entry, index) => ({
		innerHTML: serializeJsonLd(entry),
		key: `topic-structured-data-${index}`,
		type: "application/ld+json"
	}))
}));

function formatBandLabel(band?: ClaimSummary["consensusBand"]) {
	if (band === "strong") return "Strong consensus";
	if (band === "broad") return "Broad consensus";
	if (band === "mixed") return "Mixed evidence";
	return "Unclear or still forming";
}

function claimSupportLabel(claim: ClaimSummary) {
	return claim.evidenceLandscape?.supportLabel
		? formatLandscapeSupportLabel(claim.evidenceLandscape.supportLabel)
		: sourceBasisLabel(claim) ?? formatBandLabel(claim.consensusBand);
}
</script>

<template>
	<div class="topic-page">
		<PageBreadcrumbs
			:items="[{ label: 'Home', to: '/' }, { label: 'Browse topics', to: '/consensus' }, { label: topicTitle }]"
		/>

		<section v-if="postedToQueue" class="queue-note">
			Your question was received and added to the queue. Reviewed pages stay separate from community intake.
		</section>

		<header class="topic-page__header">
			<div>
				<p class="eyebrow">
					Topic
				</p>
				<h1>{{ topicTitle }}</h1>
				<p class="topic-page__description">
					{{ topic?.description || guide.snapshot }}
				</p>
			</div>
			<div class="topic-page__actions">
				<LibraryAction v-if="topic?._id" :id="topic._id" kind="topic" />
				<NuxtLink class="button button--primary" :to="{ path: '/ask', query: { topic: slug } }">
					Ask a question
				</NuxtLink>
				<NuxtLink v-if="canEditTopic" class="button button--ghost" to="/account/editorial">
					Open editorial workspace
				</NuxtLink>
			</div>
		</header>

		<section v-if="starterClaims.length" class="start-here">
			<div class="section-heading">
				<div>
					<h2>Recommended starting points</h2>
				</div>
			</div>
			<div class="start-here__grid">
				<NuxtLink
					v-for="claim in starterClaims"
					:key="claim._id"
					class="starter-card"
					:to="`/consensus/${slug}/${claim.slug}`"
				>
					<div class="starter-card__content">
						<h3>{{ claim.title }}</h3>
						<span class="verdict-dot" :data-verdict-tone="verdictTone(claim)">{{
							claimSupportLabel(claim)
						}}</span>
					</div>
					<span class="i-carbon-arrow-right card-arrow" aria-hidden="true" />
				</NuxtLink>
			</div>
		</section>

		<section v-if="collectionLanes.length" class="atlas-lane">
			<div class="section-heading section-heading--split">
				<div>
					<h2>Browse by subtopic</h2>
				</div>
				<div class="atlas-lane__tools">
					<p>
						{{ formatCountLabel(claims.length, "review") }} in
						{{ formatCountLabel(collectionLanes.length, "subtopic") }}.
					</p>
					<ClientOnly>
						<button class="text-button" type="button" :aria-pressed="allLanesOpen" @click="toggleAllLanes">
							{{ allLanesOpen ? "Collapse all" : "Expand all" }}
						</button>
					</ClientOnly>
				</div>
			</div>

			<div class="collection-lanes">
				<details
					v-for="collection in collectionLanes"
					:id="`collection-${collection.slug}`"
					:key="collection.slug"
					class="collection-lane"
				>
					<summary class="collection-lane__heading">
						<h2>{{ collection.title }}</h2>
						<span class="collection-lane__description">{{ collection.description }}</span>
						<span class="collection-lane__meta">
							<span class="verdict-mix" aria-hidden="true">
								<span
									v-for="segment in collectionLaneMixes.get(collection.slug)"
									:key="segment.tone"
									class="verdict-mix__segment"
									:data-verdict-tone="segment.tone"
									:style="{ flexGrow: segment.count }"
									:title="`${segment.label}: ${segment.count}`"
								/>
							</span>
							<span class="collection-lane__count">{{
								formatCountLabel(collection.claims.length, "review")
							}}</span>
							<span class="i-carbon-chevron-down collection-lane__chevron" aria-hidden="true" />
						</span>
					</summary>
					<div class="claim-list">
						<NuxtLink
							v-for="claim in collection.claims"
							:key="claim._id"
							class="claim-row"
							:to="`/consensus/${slug}/${claim.slug}`"
						>
							<div class="claim-row__content">
								<h3>{{ claim.title }}</h3>
								<p class="claim-row__meta">
									<span
										class="claim-row__status verdict-dot"
										:data-verdict-tone="verdictTone(claim)"
									>{{ claimSupportLabel(claim) }}</span>
								</p>
							</div>
							<span class="i-carbon-arrow-right card-arrow" aria-hidden="true" />
						</NuxtLink>
					</div>
				</details>
			</div>
		</section>

		<section v-if="!collectionLanes.length || ungroupedClaims.length" class="claim-lane">
			<div class="section-heading">
				<div>
					<h2>{{ collectionLanes.length ? "Other reviewed claims" : "All reviewed claims" }}</h2>
				</div>
			</div>

			<div v-if="!claims.length" class="empty-state">
				No reviewed claims are published under this topic yet. Use Ask if you need a focused question routed
				into the queue.
			</div>
			<div v-else class="claim-list">
				<NuxtLink
					v-for="claim in collectionLanes.length ? ungroupedClaims : claims"
					:key="claim._id"
					class="claim-row"
					:to="`/consensus/${slug}/${claim.slug}`"
				>
					<div class="claim-row__content">
						<h3>{{ claim.title }}</h3>
						<p class="claim-row__meta">
							<span class="claim-row__status verdict-dot" :data-verdict-tone="verdictTone(claim)">{{
								claimSupportLabel(claim)
							}}</span>
						</p>
					</div>
					<span class="i-carbon-arrow-right card-arrow" aria-hidden="true" />
				</NuxtLink>
			</div>
		</section>

		<ReadingGuideLinks :guides="readingGuides" />
		<ComparisonLinks :comparisons="comparisonsForTopic(slug)" />
	</div>
</template>

<style scoped>
.topic-page {
	display: grid;
	gap: 22px;
}

.queue-note,
.claim-row {
	background: var(--consensus-surface);
	border: 1px solid var(--consensus-soft-line);
	border-radius: 8px;
}

.queue-note {
	padding: 22px;
}

.start-here,
.atlas-lane,
.claim-lane {
	padding: 4px 0 22px;
	border-bottom: 1px solid var(--consensus-soft-line);
}

.claim-lane {
	border-bottom: 0;
}

.topic-page__header {
	display: grid;
	gap: 16px;
	padding: 8px 0 4px;
}

.topic-page__header h1,
.section-heading h2,
.claim-row h3 {
	margin: 0;
	font-family: "Fraunces", serif;
}

.topic-page__header h1 {
	margin: 8px 0 10px;
	font-size: var(--consensus-page-title-size);
	line-height: 1.08;
}

.topic-page__description,
.section-heading p,
.claim-row p,
.empty-state,
.queue-note {
	color: var(--consensus-muted);
	line-height: 1.64;
}

.topic-page__description,
.section-heading p {
	max-width: 68ch;
}

.section-heading {
	display: grid;
	gap: 6px;
	align-items: start;
}

.section-heading--split,
.collection-lane__heading {
	grid-template-columns: minmax(0, 0.8fr) minmax(280px, 1.2fr);
	gap: 18px 32px;
	align-items: end;
}

.topic-page__actions {
	display: flex;
	justify-content: start;
	gap: 12px 16px;
	flex-wrap: wrap;
	align-items: center;
}

.section-heading h2,
.starter-card h3,
.section-heading p {
	margin: 0;
}

.start-here__grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 12px;
	margin-top: 16px;
}

.starter-card {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto;
	align-items: center;
	gap: 12px;
	padding: 17px;
	border: 1px solid var(--consensus-soft-line);
	border-radius: 8px;
	background: var(--consensus-elevated-surface);
	color: var(--consensus-ink);
	text-decoration: none;
	transition: border-color 160ms ease;
}

.starter-card:hover,
.starter-card:focus-visible {
	border-color: var(--consensus-interactive);
}

.starter-card__content {
	display: grid;
	gap: 8px;
}

.starter-card__content > span {
	color: var(--consensus-ink);
	font-size: 0.84rem;
	font-weight: 800;
	letter-spacing: 0;
	line-height: 1.35;
}

.starter-card h3 {
	font-family: "Fraunces", serif;
	margin: 0;
	font-size: 1.18rem;
	font-weight: 600;
	line-height: 1.3;
}

.queue-note {
	background: color-mix(in srgb, var(--consensus-surface) 85%, var(--consensus-community-soft) 15%);
}

.atlas-lane,
.collection-lanes {
	display: grid;
	gap: 24px;
}

.atlas-lane__tools {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: end;
	gap: 8px 16px;
}

.text-button {
	padding: 6px 2px;
	border: 0;
	background: none;
	color: var(--consensus-link);
	font-size: 0.9rem;
	font-weight: 700;
	cursor: pointer;
}

.text-button:hover {
	text-decoration: underline;
}

.collection-lanes {
	gap: 10px;
}

.collection-lane {
	border: 1px solid var(--consensus-soft-line);
	border-radius: 14px;
	background: var(--consensus-surface);
	transition:
		border-color 160ms ease,
		box-shadow 160ms ease;
}

.collection-lane:hover {
	border-color: var(--consensus-line);
}

.collection-lane[open] {
	box-shadow: var(--consensus-shell-shadow);
}

.collection-lane__heading {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto;
	grid-template-areas:
		"title meta"
		"description meta";
	gap: 4px 24px;
	align-items: center;
	padding: 16px 20px;
	cursor: pointer;
	list-style: none;
}

.collection-lane__heading::-webkit-details-marker {
	display: none;
}

.collection-lane__heading h2 {
	grid-area: title;
	margin: 0;
	font-family: "Fraunces", serif;
	font-size: 1.28rem;
	font-weight: 600;
	line-height: 1.25;
}

.collection-lane__description {
	grid-area: description;
	display: -webkit-box;
	overflow: hidden;
	max-width: 70ch;
	color: var(--consensus-muted);
	font-size: 0.93rem;
	line-height: 1.5;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}

.collection-lane[open] .collection-lane__description {
	-webkit-line-clamp: unset;
}

.collection-lane__meta {
	grid-area: meta;
	display: inline-flex;
	align-items: center;
	gap: 14px;
}

.collection-lane__count {
	color: var(--consensus-muted);
	font-size: 0.82rem;
	font-weight: 700;
	white-space: nowrap;
}

.collection-lane__chevron {
	width: 20px;
	height: 20px;
	color: var(--consensus-interactive);
	transition: transform 160ms ease;
}

.collection-lane[open] .collection-lane__chevron {
	transform: rotate(180deg);
}

.collection-lane .claim-list {
	margin: 0;
	padding: 0 12px 12px;
	gap: 8px;
}

.collection-lane .claim-row {
	padding: 14px 16px;
	background: var(--consensus-field-surface);
}

.claim-list {
	display: grid;
	gap: 12px;
	margin-top: 16px;
}

.claim-row {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto;
	align-items: center;
	gap: 14px;
	padding: 18px;
	color: inherit;
	text-decoration: none;
	transition: border-color 160ms ease;
}

.claim-row:hover,
.claim-row:focus-visible {
	border-color: var(--consensus-interactive);
}

.claim-row__content {
	display: grid;
	gap: 7px;
	align-content: start;
}

.claim-row h3 {
	color: var(--consensus-ink);
	font-size: 1.26rem;
	font-weight: 600;
	line-height: 1.3;
}

.claim-row p {
	margin: 0;
}

.claim-row__meta {
	display: flex;
	gap: 8px 12px;
	flex-wrap: wrap;
	font-size: 0.84rem;
	font-weight: 600;
	letter-spacing: 0;
	color: var(--consensus-muted);
}

.claim-row__status {
	color: var(--consensus-ink);
}

.card-arrow {
	width: 20px;
	height: 20px;
	color: var(--consensus-interactive);
}

.button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 11px 18px;
	border-radius: 999px;
	border: 1px solid var(--consensus-line);
	font-weight: 600;
	text-decoration: none;
	cursor: pointer;
	background: transparent;
	color: var(--consensus-ink);
}

.button--primary {
	background: var(--consensus-ember);
	border-color: var(--consensus-ember);
	color: var(--consensus-on-accent);
}

@media (max-width: 820px) {
	.topic-page {
		gap: 18px;
	}

	.queue-note {
		padding: 18px;
		border-radius: 8px;
	}

	.start-here,
	.atlas-lane,
	.claim-lane {
		padding-bottom: 18px;
	}

	.section-heading--split,
	.collection-lane__heading {
		grid-template-columns: 1fr;
		gap: 8px;
		align-items: start;
	}

	.collection-lanes {
		gap: 8px;
	}

	.collection-lane__heading {
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-areas:
			"title meta"
			"description description";
		padding: 14px;
	}

	.verdict-mix {
		display: none;
	}

	.collection-lane .claim-list {
		padding: 0 8px 8px;
	}

	.claim-list {
		gap: 10px;
		margin-top: 14px;
	}

	.start-here__grid {
		grid-template-columns: 1fr;
		gap: 10px;
		margin-top: 14px;
	}

	.claim-row {
		padding: 14px;
		border-radius: 8px;
	}

	.claim-row h3 {
		font-size: 1.12rem;
		line-height: 1.3;
	}

	.claim-row__content {
		gap: 7px;
	}

	.claim-row__meta {
		gap: 6px 8px;
		font-size: 0.74rem;
		letter-spacing: 0;
		line-height: 1.35;
	}

	.starter-card h3 {
		font-size: 1.08rem;
	}

	.topic-page__actions {
		align-items: start;
		justify-content: start;
	}
}
</style>
