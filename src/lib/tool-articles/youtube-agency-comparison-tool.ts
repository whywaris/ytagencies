import type { ToolArticle } from "../tool-articles";

const article: ToolArticle = {
  "intro": [
    "Choosing between YouTube agencies is easier when every proposal is judged on the same requirements. A low monthly fee can hide missing services; an impressive sales presentation can conceal weak handovers, limited reporting or unclear ownership. This comparison scorecard lets you enter between two and five proposals and evaluate each against four weighted criteria. It also calculates an allocated monthly cost per long video when the proposal includes video production.",
    "The scorecard is not an independent agency review, certification or predictive ranking. The starting agencies and amounts are editable examples, not actual providers. Scores come entirely from your entries; YTAgencies does not automatically verify an agency's performance. The purpose is to make your decisions reproducible and expose the assumptions behind a shortlist."
  ],
  "sections": [
    {
      "heading": "How to compare two or more agencies",
      "paragraphs": [
        "Start with two written proposals for the same service brief. Enter each agency's real name, monthly fee, number of long-form videos and number of included revision rounds. If a proposal focuses only on advertising, do not enter a video count unless full video production is included. The per-video allocation will be unavailable when the count is zero, but the weighted evaluation still works.",
        "Add a third, fourth or fifth agency if you want a broader shortlist. Remove optional proposals when needed. The worksheet compares up to five candidates so the information remains reviewable rather than becoming an unmanageable ranking table. Use the same period, currency, deliverables and cancellation assumptions whenever possible. The goal is a fair comparison rather than just ranking the cheapest invoice."
      ]
    },
    {
      "heading": "How the weighted scoring works",
      "paragraphs": [
        "Every agency receives a 0-to-5 rating on four criteria: relevant work with a 30% weight, reporting and measurement at 20%, ownership and exit terms at 25%, and communication and delivery at 25%. The tool divides each rating by five, multiplies by its category weight and adds the four results. The output is a weighted score out of one hundred.",
        "These weights are an explicit editorial decision framework, not a scientifically validated formula. Change your real purchasing process if another factor matters more. For example, a regulated organization may prioritize contractual safeguards, while a channel producing high volumes may care most about execution speed. You should never present a 90/100 calculator score as proof that the agency's future results will be superior."
      ]
    },
    {
      "heading": "Evaluate relevant experience with evidence",
      "paragraphs": [
        "Relevant work deserves more weight than polished marketing claims. Ask for examples of channels or campaigns that resemble your target industry and content format. Check public videos, available dates and the consistency of deliverables. If an agency claims it doubled a channel's growth, request a comparable before-and-after report and ask whether client permission allows you to inspect it.",
        "A claimed performance outcome may be influenced by product launches, paid advertising, changes in video topics or broader audience trends. Do not give maximum points for a screenshot with no timeframe or explanation. A provider that admits limits and clearly describes its process may be a stronger operational partner than one that promises guaranteed views or subscribers."
      ]
    },
    {
      "heading": "Examine reporting and measurement",
      "paragraphs": [
        "A useful agency report should explain what was produced, what changed, which goals are being measured and what the team will test next. Depending on the scope, the report may include production delivery, audience retention, traffic sources, qualified leads or paid-media conversions. A dashboard filled with impressions alone may be inadequate for a business that needs enquiries.",
        "Ask who prepares the report and whether you retain access to the underlying accounts. Identify what you can independently verify. A channel without reliable attribution should not claim every sale came from a particular video. Assign reporting scores according to the quality and transparency of the proposed process, not how many colorful charts appear in a sales deck."
      ]
    },
    {
      "heading": "Verify channel ownership and exit terms",
      "paragraphs": [
        "The business or creator should understand who controls the YouTube channel, advertising account and source files. For regular operations, Google and YouTube provide delegated access rather than requiring you to share personal passwords. Ask which permission role the agency needs and how access will be removed after the contract ends. Ownership and handover terms should be explicit in writing.",
        "Review termination notice, minimum term, early exit costs, licensing of footage and whether the agency retains reusable templates. If you plan to build a channel as a long-term asset, losing control of footage or account data may cost more than a modest fee difference. A score in this category should come from the actual proposed contract, not a verbal assurance."
      ]
    },
    {
      "heading": "Account for deliverables and hidden costs",
      "paragraphs": [
        "The calculator includes a cost-per-video allocation, calculated as monthly fee divided by the number of long videos in a proposal. It is intentionally not labeled an editing rate because management, strategy, reporting, scripts and thumbnails may all be bundled in the fee. Comparing allocated costs is meaningful only when you have first compared the deliverables and output standards.",
        "Ask about additional Shorts, creative versions, filming days, stock licenses, rush charges, revisions and reporting tools. An agency may include a four-video package but require you to write every script and provide recorded footage. Another may handle a broader workflow for a higher price. Put these differences in your written brief before allowing a spreadsheet score to influence a contract decision."
      ]
    },
    {
      "heading": "A worked comparison example",
      "paragraphs": [
        "Suppose Agency A quotes $2,000 monthly for four videos, while Agency B quotes $2,800 for the same count. The simple allocations are $500 and $700 per video. If A scores four out of five in every weighted category, its score is 80/100. If B scores five in relevant work and ownership but three in reporting and communication, its weighted score is 82/100 (30 + 15 + 12 + 25).",
        "These are illustrative numbers; no real agencies were assessed. The example shows why you should not treat the result as a winner-takes-all ranking. When scores are close, review exact deliverables, trial terms, operating fit and references. You can also request an adjusted quote so the packages cover the same tasks. The best decision may be to hire a specialist freelancer rather than either full-service agency."
      ]
    },
    {
      "heading": "Use the CSV export during procurement",
      "paragraphs": [
        "Download the comparison sheet to keep the calculated scores alongside the monthly fees, video counts and revision rounds. The CSV can be opened with Excel, Google Sheets or another spreadsheet tool. Add your own evidence links, account-manager names, contract dates, reference calls and notes. Store the original proposals so you can reproduce each rating later.",
        "The calculator works locally without uploading proposals to a hosted database. You are responsible for saving the downloaded file and handling any confidential agency quotations securely. When your shortlist is final, consider a limited paid pilot with specific deliverables, a real acceptance checklist and review checkpoints before entering a longer agreement."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many agencies can I compare?",
      "answer": "Two proposals are included by default; you can add up to five and remove extras."
    },
    {
      "question": "Does the tool automatically find agencies or prices?",
      "answer": "No. It uses the actual quotes and evidence scores that you enter."
    },
    {
      "question": "How is the 100-point score calculated?",
      "answer": "Each criterion is rated zero to five, then weighted: relevant work 30%, reporting 20%, ownership 25%, communication 25%."
    },
    {
      "question": "Is the lowest monthly price automatically the best choice?",
      "answer": "No. The score deliberately separates price from evidence quality, contract protections and operational fit."
    },
    {
      "question": "What does cost per video mean here?",
      "answer": "It is the monthly fee divided by delivered long videos, not a pure editing quote; other services may be bundled."
    },
    {
      "question": "Can I download the comparison?",
      "answer": "Yes. Use the CSV export to save scores and pricing details and add your own evidence notes in a spreadsheet."
    }
  ]
};
export default article;
