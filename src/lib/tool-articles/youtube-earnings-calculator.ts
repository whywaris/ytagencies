import type { ToolArticle } from "../tool-articles";

const article: ToolArticle = {
  "intro": [
    "YouTube views do not have one universal dollar value. A long-form tutorial and a Short can earn very different amounts, and the same video can generate different revenue depending on audience geography, advertising demand, viewing behavior and eligibility. This calculator uses assumed revenue per thousand views, known as RPM, to create a transparent scenario for long-form videos and Shorts separately. It is useful for learning the arithmetic behind creator earnings or comparing your own historical months.",
    "The editable RPM figures are illustrative defaults, not guaranteed payouts or a live sample of YouTube creators. If your channel has a monetization history, replace the defaults with figures from YouTube Studio for comparable content. If you are not eligible to earn revenue from the relevant monetization features, the calculated dollar figure is a hypothetical scenario rather than money you can expect to receive."
  ],
  "sections": [
    {
      "heading": "How to use the YouTube earnings calculator",
      "paragraphs": [
        "First choose a time period, such as the last 28 days or a complete month. Enter your long-form views and the RPM that corresponds to those videos. Then enter Shorts views and a separate Shorts RPM. Keep the time window consistent across all four inputs so the combined estimate refers to one period. The calculator updates as you edit each field and reports the contributions from long-form videos and Shorts.",
        "To estimate a new channel with no revenue data, try several RPM scenarios instead of pretending one number is certain. Record which scenario is cautious, which is optimistic and which assumptions would have to hold for each one. A scenario does not make a prediction about search traffic, advertising fill, sponsor income or whether the channel will qualify for monetization."
      ]
    },
    {
      "heading": "What RPM actually measures",
      "paragraphs": [
        "RPM stands for revenue per mille, or revenue per one thousand views. It expresses creator revenue relative to total reported views over a period. The calculation used here is total views divided by one thousand, multiplied by the RPM you enter. If one hundred thousand long-form views are paired with an assumed $3 RPM, the arithmetic produces $300. That is a mathematical illustration, not a statement about what typical channels earn.",
        "Do not confuse RPM with CPM. An advertiser CPM describes an advertising cost per thousand impressions in a particular context; creator RPM describes revenue per thousand video views after applicable revenue-sharing effects and other factors. Adding an advertiser CPM into an RPM calculator will usually distort your estimate. Use figures from the Revenue analytics you can actually see."
      ]
    },
    {
      "heading": "Why Shorts and long-form need separate fields",
      "paragraphs": [
        "Different YouTube formats can have different monetization mechanics and viewer behavior. Their respective RPM values should not be mixed simply because both are called views. A channel that gets many Shorts views may generate a different revenue mix from one that mainly publishes longer educational videos. Treat the long-form and Shorts estimates as separate components of the total.",
        "For example, with 200,000 Shorts views and an assumed $0.05 Shorts RPM, the calculation is $10. Combining that illustrative Shorts estimate with 100,000 long-form views at an assumed $3 RPM gives a hypothetical total of $310. Neither value is a forecast, and neither should be used without understanding eligibility, geography and actual channel reporting."
      ]
    },
    {
      "heading": "Factors that change earnings",
      "paragraphs": [
        "Audience location, topics, seasonality, advertiser demand, content suitability for advertisers, the share of views associated with monetization and the source of traffic can all affect outcomes. Two channels of similar size can therefore have very different effective RPM. Short promotional clips, detailed product tutorials and entertainment videos also attract different viewer behavior, making broad averages unreliable.",
        "Video length can influence which advertising formats may be available, but longer content is not automatically more profitable. Audience satisfaction, retention, relevance and eligible monetization matter. A video that stretches useful information into unnecessary minutes can frustrate viewers. Treat revenue as a consequence of a useful publishing operation, not as a justification for manipulating every video toward a single duration."
      ]
    },
    {
      "heading": "Check monetization eligibility separately",
      "paragraphs": [
        "Calculator results assume you can receive the revenue type being modeled. YouTube has rules covering partner-program eligibility, advertiser-friendly content, original work, reused content, account standing and other conditions. Thresholds and available monetization features can change. Do not interpret the result as an assurance that your channel has met these requirements.",
        "Check the current requirements directly in YouTube Studio's Earn tab and the official YouTube Help documentation rather than relying on an old article's fixed subscriber or watch-hour numbers. Official reference: https://support.google.com/youtube/answer/72851. A channel's final eligibility decision belongs to YouTube and can involve more than reaching numerical thresholds."
      ]
    },
    {
      "heading": "Use the calculator to compare scenarios",
      "paragraphs": [
        "Suppose you want to evaluate whether a content format is worth continuing. Build a cautious scenario using lower RPM assumptions and a realistic view count; then calculate an optimistic scenario separately. Keep production expenses in a different budget worksheet. The difference between a revenue scenario and an actual profit estimate is important because equipment, freelancers, research time and software are not deducted here.",
        "Instead of immediately assuming traffic will double, ask what would produce additional qualified viewers, stronger returning-audience engagement or more useful content. Note the risks of seasonality and changing audience composition. The calculator works best when you use it to explore sensitivity: which assumption has the biggest effect on the result?"
      ]
    },
    {
      "heading": "How to track actual results",
      "paragraphs": [
        "Record each month's total views, format mix, reported RPM and actual creator earnings in a spreadsheet. Use the same periods and revenue definitions across comparisons. A month with rising views but falling RPM may still have higher total earnings; a shift toward Shorts can also change the composition. Looking at both inputs prevents misleading conclusions.",
        "Where available, compare performance by individual video rather than only a blended channel average. A business tutorial, review and casual clip may have different audiences and monetization patterns. Document any changes in currency or reporting. Over time your own data is more relevant than a generalized estimate from someone else's channel."
      ]
    },
    {
      "heading": "Revenue is not the same as business value",
      "paragraphs": [
        "Advertising and platform revenue is only one possible outcome of a YouTube channel. A business may value qualified enquiries, demo bookings, customer education, service explanations or reduced support time more than direct ad payouts. A creator might also earn sponsorship, memberships, product or affiliate revenue not represented in these fields.",
        "Do not add unrelated monetization income into the RPM field unless the RPM measure already includes it consistently. Keep sponsorships and product sales separate so you understand where money came from. Use the related guide linked below for a deeper discussion of YouTube pay and the limitations of public earnings estimates."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much does YouTube pay for one million views?",
      "answer": "There is no guaranteed amount. At an assumed $3 RPM, one million views produces an illustrative $3,000; actual payouts depend on eligibility, audience and other factors."
    },
    {
      "question": "Does this calculator use live YouTube revenue data?",
      "answer": "No. It calculates from values you type. The defaults are planning examples, not live platform quotes."
    },
    {
      "question": "Why are there separate Shorts and long-form RPM inputs?",
      "answer": "The formats can have materially different revenue economics. Keeping them separate avoids applying one assumed RPM to every view."
    },
    {
      "question": "Can a non-monetized channel earn the calculated amount?",
      "answer": "Not through the modeled creator revenue if it does not qualify for those earnings. The output would be hypothetical."
    },
    {
      "question": "Is RPM the same as advertiser CPM?",
      "answer": "No. RPM measures creator revenue per thousand views; CPM commonly measures advertising cost per thousand impressions."
    },
    {
      "question": "Does the result include sponsorships or affiliates?",
      "answer": "No. These income streams are outside this calculator unless you improperly include them in your RPM assumption."
    }
  ]
};
export default article;
