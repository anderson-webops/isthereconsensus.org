import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:57:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function mediaEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "arts-and-creativity",
		searchDatabases: ["Nielsen audience documentation, Media Rating Council standards and platform measurement definitions"],
		excludedEvidence: ["Exclude comparisons that use different time windows, devices, qualification rules or audience denominators without adjustment."]
	}, checkedAt);
}

export const mediaAudienceClaims = [
	mediaEntry({
		slug: "is-a-tv-rating-the-same-as-a-tv-share",
		title: "Is a TV rating the same as a TV share?",
		bottomLine: "No. A rating uses the total potential audience as its denominator. Share uses the audience watching TV at the time. If 10 of 100 eligible households are watching a program and 40 are watching any TV, the household rating is 10% and the share is 25%.",
		stableCore: ["A rating uses the full measurement universe.", "A share uses the audience active at that time."],
		openQuestions: ["Is the reported denominator households or people?", "How many were using television in the relevant time interval?"],
		whatWouldChangeMinds: ["Compare figures with the same denominator and time window."],
		misconceptions: ["A 25% share need not mean a quarter of all eligible households watched."],
		editorSummary: "A rating uses the full measurement universe.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Is the reported denominator households or people?",
		uncertainty: "The relevant population varies by market, demographic group and report.",
		sources: [
			reference("Ratings Glossary", "Nielsen", "https://tapweb.nielsen.com/help/main/glossary.htm", "Defines ratings, share and reach using their relevant audience denominators."),
			reference("What Are Nielsen Ratings?", "Nielsen", "https://www.nielsen.com/insights/2025/what-are-nielsen-ratings/", "Describes TV ratings and measured audiences.")
		]
	}),
	mediaEntry({
		slug: "-does-one-tv-set-mean-one-viewer",
		title: "Does one TV set showing a program mean one person is watching?",
		bottomLine: "No. Several people may watch together, and a device record alone does not identify who is present. A household rating and a person-level audience estimate can therefore differ. Measurement services can use people panels and statistical estimates to account for co-viewing.",
		stableCore: ["Household or device records do not directly count individual viewers.", "Person-level panels help estimate who watched and how many watched together."],
		openQuestions: ["Is the published estimate for devices, households or people?", "How does it account for shared screens?"],
		whatWouldChangeMinds: ["Check the reported unit and the method for estimating co-viewing."],
		misconceptions: ["One playing screen is not automatically one viewer."],
		editorSummary: "Household or device records do not directly count individual viewers.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Is the published estimate for devices, households or people?",
		uncertainty: "The quality of the estimate depends on the panel and how device records are used.",
		sources: [
			reference("What Is Co-viewing, and Why Should You Care?", "Nielsen", "https://www.nielsen.com/insights/2024/what-is-coviewing-and-why-you-should-care/", "Explains multiple people sharing a television screen and how person-level estimates are constructed."),
			reference("How Big Data Plus People Panels Improves Data Quality", "Nielsen", "https://www.nielsen.com/insights/2025/improve-data-quality-big-data-people-panels/", "Distinguishes large device datasets from panel observations at the person level.")
		]
	}),
	mediaEntry({
		slug: "-is-the-average-minute-audience-everyone-who-tuned-in",
		title: "Is the average-minute audience everyone who tuned in at some point?",
		bottomLine: "No. An average-minute audience estimates how many people were watching in a typical minute of the broadcast. Reach counts distinct people who watched enough to qualify over the specified period. If two equal groups watch different halves of a show, the reach can be twice the average-minute audience.",
		stableCore: ["Average audience measures concurrent viewership averaged over time.", "Reach measures qualifying distinct people across a stated interval."],
		openQuestions: ["What minimum viewing qualifies someone for reach?", "Do the figures use the same program and time window?"],
		whatWouldChangeMinds: ["Compare reach to reach or average audience to average audience."],
		misconceptions: ["An average-minute figure does not count everyone who watched part of an event."],
		editorSummary: "Average audience measures concurrent viewership averaged over time.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "What minimum viewing qualifies someone for reach?",
		uncertainty: "Qualification rules can differ across ratings products.",
		sources: [
			reference("The Comparable Metrics Report: Q1 2016", "Nielsen", "https://develop.nielsen.com/wp-content/uploads/sites/2/2019/04/q1-2016-comparable-metrics-report.pdf#page=2", "Distinguishes average-minute audience from cumulative reach."),
			reference("Ratings Glossary", "Nielsen", "https://tapweb.nielsen.com/help/main/glossary.htm", "Defines ratings, share and reach using their relevant audience denominators.")
		]
	}),
	mediaEntry({
		slug: "-does-a-live-plus-seven-rating-only-measure-viewing-on-the-air-date",
		title: "Does a Live+7 TV rating count only viewing on the original air date?",
		bottomLine: "No. Live+7 combines live viewing and qualifying playback over the following seven days. A live-only or live-plus-same-day figure uses a shorter window. A program can gain viewers in the longer window even though its original live audience stays the same.",
		stableCore: ["Ratings can use different playback windows.", "A longer window includes some viewing that occurs after the live airing."],
		openQuestions: ["Which playback window does the source use?", "Which playback platforms qualify for its rating?"],
		whatWouldChangeMinds: ["Align both time windows and qualifying platforms before comparing two ratings."],
		misconceptions: ["A larger Live+7 audience does not imply the live airing attracted more viewers."],
		editorSummary: "Ratings can use different playback windows.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Which playback window does the source use?",
		uncertainty: "Eligibility varies with the measurement product and distribution method.",
		sources: [
			reference("How Are TV Audiences Measured?", "Nielsen", "https://www.nielsen.com/insights/2023/how-to-measure-tv-audiences/", "Explains live and playback windows, commercial minute ratings, co-viewing and frequency."),
			reference("What Are Nielsen Ratings?", "Nielsen", "https://www.nielsen.com/insights/2025/what-are-nielsen-ratings/", "Describes TV ratings and measured audiences.")
		]
	}),
	mediaEntry({
		slug: "-does-a-c3-rating-measure-the-program-audience",
		title: "Does a C3 rating measure the program audience?",
		bottomLine: "It measures the audience for the program's commercial minutes. Nielsen's C3 metric averages qualifying viewing of those commercial minutes live and for three days of playback. A program audience is based on viewing of the program itself, so commercial and program audiences can differ when some people skip ads or stop watching.",
		stableCore: ["C3 refers to average commercial minutes with a three-day window.", "Program-minute measurements count the program audience instead."],
		openQuestions: ["Does the cited figure measure content or commercials?", "Which playback is eligible in this series?"],
		whatWouldChangeMinds: ["Compare ratings with the same minutes and playback windows."],
		misconceptions: ["C3 is not an automatic substitute for a program's Live+3 rating."],
		editorSummary: "C3 refers to average commercial minutes with a three-day window.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Does the cited figure measure content or commercials?",
		uncertainty: "Qualifying playback and ad eligibility vary by product and reporting period.",
		sources: [
			reference("How Are TV Audiences Measured?", "Nielsen", "https://www.nielsen.com/insights/2023/how-to-measure-tv-audiences/", "Explains live and playback windows, commercial minute ratings, co-viewing and frequency."),
			reference("Total Audience: A Framework for Consistent Measurement", "Nielsen", "https://www.nielsen.com/news-center/2015/total-audience-a-framework-for-consistent-measurement/", "Explains commercial minute ratings and overlap among media audiences.")
		]
	}),
	mediaEntry({
		slug: "-can-a-longer-series-rank-higher-in-streaming-minutes-with-fewer-viewers",
		title: "Can a longer series rank higher in streaming minutes with fewer viewers?",
		bottomLine: "Yes. A ranking by total minutes adds all eligible watch time, including time across a show's episodes. Viewers who watch several long episodes can generate more minutes than a larger audience watching one short episode. A high watch-time rank does not by itself establish higher reach.",
		stableCore: ["Total minutes combine audience size and viewing duration.", "Deep catalogs can accumulate minutes across many episodes."],
		openQuestions: ["How many episodes and services feed the total?", "Is the ranking by minutes or distinct viewers?"],
		whatWouldChangeMinds: ["Use reach for the question of how many people watched."],
		misconceptions: ["First place by minutes is not necessarily first place by number of people."],
		editorSummary: "Total minutes combine audience size and viewing duration.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "How many episodes and services feed the total?",
		uncertainty: "Charts may cover only selected devices, services and territories.",
		sources: [
			reference("Nielsen Streaming Top 10", "Nielsen", "https://www.nielsen.com/data-center/top-ten/", "Specifies total minutes viewed, age range, television device coverage and participating services."),
			reference("Bluey and Squid Game Top Nielsen’s Streaming Charts in First Half of 2025", "Nielsen", "https://www.nielsen.com/news-center/2025/bluey-and-squid-game-top-nielsens-streaming-charts-in-first-half-of-2025/", "Provides examples of series watch time and describes the total-minutes rankings.")
		]
	}),
	mediaEntry({
		slug: "-does-nielsens-streaming-top-ten-include-all-phone-viewing",
		title: "Does Nielsen’s U.S. Streaming Top 10 include all viewing on phones?",
		bottomLine: "No. The U.S. chart specifies viewing through television and lists services with program-level data in its reporting systems. It therefore does not measure all time that viewers spent watching the same show on phones or other screens. It also need not include every streaming service.",
		stableCore: ["The chart's device coverage is part of its definition.", "Provider inclusion depends on the program-level data available."],
		openQuestions: ["Are the programs being compared on covered services?", "Which device and population does the other figure include?"],
		whatWouldChangeMinds: ["Compare the same coverage before treating rankings as interchangeable."],
		misconceptions: ["An omitted program need not have had zero viewers."],
		editorSummary: "The chart's device coverage is part of its definition.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Are the programs being compared on covered services?",
		uncertainty: "Coverage can change as Nielsen adds providers or measurement methods.",
		sources: [
			reference("Nielsen Streaming Top 10", "Nielsen", "https://www.nielsen.com/data-center/top-ten/", "Specifies total minutes viewed, age range, television device coverage and participating services."),
			reference("The Gauge", "Nielsen", "https://www.nielsen.com/data-center/the-gauge/", "Defines a television viewing market measure and distinguishes it from streaming chart coverage.")
		]
	}),
	mediaEntry({
		slug: "-do-netflix-reported-views-count-unique-people",
		title: "Do Netflix’s reported title views count unique people?",
		bottomLine: "No. For its title reports, Netflix divides watch hours by the title's runtime. Ten people each watching half of a one-hour title would contribute five runtime-equivalent views. A repeat watch can add watch time as well. The number cannot establish how many different people finished the title.",
		stableCore: ["The numerator includes qualifying time spent watching.", "Runtime turns total watch time into an equivalent number of full plays."],
		openQuestions: ["Which report and date window does the figure come from?", "Is the reported runtime for a movie, season or other unit?"],
		whatWouldChangeMinds: ["Use a separately defined distinct-viewer or completion measure for those questions."],
		misconceptions: ["Five calculated views do not mean five people finished the title."],
		editorSummary: "The numerator includes qualifying time spent watching.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Which report and date window does the figure come from?",
		uncertainty: "The equivalence is arithmetic, not a description of actual viewing sessions.",
		sources: [
			reference("Top 10 Things About Netflix Top 10", "Netflix", "https://about.netflix.com/en/news/top-10-things-about-netflix-top-10", "Describes the methodology and the updated use of runtime-equivalent views."),
			reference("What We Watched: The Second Half of 2025", "Netflix", "https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2025", "Defines views as watch hours divided by runtime.")
		]
	}),
	mediaEntry({
		slug: "-do-a-million-ad-impressions-mean-a-million-people-saw-the-ad",
		title: "Do a million ad impressions mean a million people saw the ad?",
		bottomLine: "No. Impressions count qualifying ad deliveries under the reporting method. One person can generate multiple impressions, while some delivery measures do not establish that a person actually saw the ad. Reach aims to count distinct exposed audience members over a specified period.",
		stableCore: ["Impressions and reach use different counting units.", "Repeat exposures increase impressions without necessarily increasing reach."],
		openQuestions: ["What qualifies as an impression in this report?", "Is reach measured for people, devices or accounts?"],
		whatWouldChangeMinds: ["Use the distinct reach measure for how many audience members were reached."],
		misconceptions: ["A delivery count is not a head count of people who noticed the ad."],
		editorSummary: "Impressions and reach use different counting units.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "What qualifies as an impression in this report?",
		uncertainty: "Measurement and identity methods can affect reported reach.",
		sources: [
			reference("Digital Audience-Based Measurement Standards", "Media Rating Council", "https://www.mediaratingcouncil.org/sites/default/files/Standards/MRC%20Digital%20Audience-Based%20Measurement%20Standards%20Final%201.0.pdf#page=53", "Defines impressions, reach, and average and duration-weighted frequency."),
			reference("Cross-Media Audience Measurement Standards: Video", "Media Rating Council", "https://www.mediaratingcouncil.org/sites/default/files/Standards/MRC%20Cross-Media%20Audience%20Measurement%20Standards%20%28Phase%20I%20Video%29%20Final.pdf", "Specifies qualifying ad exposures and deduplication for cross-media measurement.")
		]
	}),
	mediaEntry({
		slug: "-does-an-average-ad-frequency-of-three-mean-everyone-saw-three-ads",
		title: "Does an average ad frequency of three mean everyone was exposed three times?",
		bottomLine: "No. Average frequency summarizes exposures among people reached. An average of three could come from one person with one exposure and another with five. The average cannot show how often any given person was exposed or how evenly the impressions were distributed.",
		stableCore: ["Frequency is an average within the reached audience.", "Different exposure distributions can have the same average."],
		openQuestions: ["What proportion was reached only once?", "How often was the most exposed group reached?"],
		whatWouldChangeMinds: ["Use a frequency distribution if repeated exposure or uneven delivery matters."],
		misconceptions: ["A campaign average is not a cap on individual exposures."],
		editorSummary: "Frequency is an average within the reached audience.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "What proportion was reached only once?",
		uncertainty: "Weighted frequency measures may use a different definition.",
		sources: [
			reference("Digital Audience-Based Measurement Standards", "Media Rating Council", "https://www.mediaratingcouncil.org/sites/default/files/Standards/MRC%20Digital%20Audience-Based%20Measurement%20Standards%20Final%201.0.pdf#page=53", "Defines impressions, reach, and average and duration-weighted frequency."),
			reference("How Are TV Audiences Measured?", "Nielsen", "https://www.nielsen.com/insights/2023/how-to-measure-tv-audiences/", "Explains live and playback windows, commercial minute ratings, co-viewing and frequency.")
		]
	}),
	mediaEntry({
		slug: "-does-a-viewable-digital-ad-impression-prove-someone-paid-attention",
		title: "Does a viewable digital ad impression prove someone paid attention?",
		bottomLine: "No. A viewable impression means the ad met visibility and duration criteria under the applicable standard. That gives the ad an opportunity to be seen. It does not tell you whether the person looked at it, understood it, or remembered it.",
		stableCore: ["Viewability is a measurement of opportunity to see.", "Attention requires a distinct measurement with its own method."],
		openQuestions: ["What viewability threshold did the report use?", "Was any attention measure collected separately?"],
		whatWouldChangeMinds: ["Check how attention was measured before drawing conclusions from a visibility count."],
		misconceptions: ["A visible ad need not be noticed."],
		editorSummary: "Viewability is a measurement of opportunity to see.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "What viewability threshold did the report use?",
		uncertainty: "Thresholds differ by format and by the measurement standard applied.",
		sources: [
			reference("IAB/MRC Retail Media Measurement Guidelines", "Media Rating Council", "https://mediaratingcouncil.org/sites/default/files/Standards/IAB_Retail_Media_Measurement_Guidelines_January2024.pdf#page=21", "Describes viewable impressions as an opportunity for the ad to be seen."),
			reference("IAB/MRC Attention Measurement Guidelines", "Media Rating Council", "https://mediaratingcouncil.org/sites/default/files/Standards/IAB_MRC_Attention_Measurement_Guidelines_November_2025.pdf#page=9", "Distinguishes viewability requirements from separate attention measures.")
		]
	}),
	mediaEntry({
		slug: "-can-you-add-tv-reach-and-streaming-reach-to-count-unique-viewers",
		title: "Can you add TV and streaming reach to count unique viewers?",
		bottomLine: "Only if the audiences do not overlap. A person who watched both is counted in each separate reach figure but should count once in combined reach. If TV reached 100 people, streaming reached 70, and 30 were in both groups, the combined reach would be 140 people.",
		stableCore: ["Summing platform totals can count the same person twice.", "Combined reach depends on the overlap between audiences."],
		openQuestions: ["Do the platform metrics count the same kind of audience member?", "How was overlap estimated across platforms and devices?"],
		whatWouldChangeMinds: ["Use comparable deduplicated data or report the platform totals separately."],
		misconceptions: ["The sum of reach figures is not necessarily a total of unique people."],
		editorSummary: "Summing platform totals can count the same person twice.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Do the platform metrics count the same kind of audience member?",
		uncertainty: "Overlap estimates depend on the matching or modeling approach.",
		sources: [
			reference("Cross-Media Audience Measurement Standards: Video", "Media Rating Council", "https://www.mediaratingcouncil.org/sites/default/files/Standards/MRC%20Cross-Media%20Audience%20Measurement%20Standards%20%28Phase%20I%20Video%29%20Final.pdf", "Specifies qualifying ad exposures and deduplication for cross-media measurement."),
			reference("Total Audience: A Framework for Consistent Measurement", "Nielsen", "https://www.nielsen.com/news-center/2015/total-audience-a-framework-for-consistent-measurement/", "Explains commercial minute ratings and overlap among media audiences.")
		]
	}),
	mediaEntry({
		slug: "-is-a-live-streams-peak-concurrent-audience-everyone-who-watched",
		title: "Is a live stream’s peak concurrent audience everyone who watched?",
		bottomLine: "No. Peak concurrent audience is the largest number watching at the same moment. People can come and go, so the number of distinct people who watched at any point can be much higher. Replay viewers are also outside the live simultaneous peak.",
		stableCore: ["Concurrency describes a single moment, not cumulative reach.", "Viewers can enter and leave without all being present at the peak."],
		openQuestions: ["Does the number refer to live viewing, replay viewing or both?", "Is the cumulative measure views or estimated unique viewers?"],
		whatWouldChangeMinds: ["Check the live and replay reporting windows before comparing audience sizes."],
		misconceptions: ["A peak of 500 is not evidence that only 500 people watched."],
		editorSummary: "Concurrency describes a single moment, not cumulative reach.",
		population: "Audiences covered by the cited television, streaming and advertising measurement products.",
		scope: "Does the number refer to live viewing, replay viewing or both?",
		uncertainty: "Platforms can use different methods to estimate people sharing a screen.",
		sources: [
			reference("See Your Live Stream’s Metrics", "YouTube", "https://support.google.com/youtube/answer/2853833?hl=en", "Defines peak concurrent viewing as the most viewers watching simultaneously."),
			reference("Understand Your Unique Viewers Data", "YouTube", "https://support.google.com/youtube/answer/7577916?hl=en", "Defines the estimate of distinct people watching during a period.")
		]
	})
];
