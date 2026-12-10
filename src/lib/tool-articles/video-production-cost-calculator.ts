import type { ToolArticle } from "../tool-articles";

const article: ToolArticle = {
  "intro": [
    "Producing consistent YouTube videos involves more than paying an editor. A script may need research and rewrites, narration may require retakes, the thumbnail may need design revisions, and a set of subscriptions can quietly add to your monthly costs. This calculator gives you a working production budget for the number of videos you intend to publish, using separate per-video prices and a fixed monthly software line.",
    "The goal is not to tell you what freelancers ought to charge. Prices vary by format, language, length, experience, footage complexity and the level of review required. The example inputs are simply a starting worksheet. Replace each input with a real quote, invoice or defensible internal cost estimate before relying on the result."
  ],
  "sections": [
    {
      "heading": "How to use the production calculator",
      "paragraphs": [
        "Begin with the number of finished videos you want every month. This count should reflect videos that are ready for publication, not rough drafts that may never be approved. Then add the per-video costs for writing, voiceover, editing and thumbnail creation. If you do one of these jobs yourself, you can enter zero cash cost, but remember that your time still has a real opportunity cost.",
        "Add the monthly software subscriptions attributable to your video operation, such as editing software, collaboration tools or licensed assets. If the subscription serves several businesses or projects, allocate only the relevant share. Finally, select a contingency percentage to represent expected revisions, corrections or small cost overruns."
      ]
    },
    {
      "heading": "How the math works",
      "paragraphs": [
        "Each per-video service cost is multiplied by your monthly video count. Those amounts are added into one direct production total. The revision contingency is calculated as a percentage of direct production costs, not a percentage of software subscriptions. Finally, monthly software is added to produce the total monthly estimate.",
        "Effective cost per video is the complete monthly estimate divided by the planned number of finished videos. This includes an allocation of software and contingency. As production volume rises, the software cost per video generally falls, but the calculator does not assume discounts or productivity improvements. Enter those only when you have actual evidence from the workflow."
      ]
    },
    {
      "heading": "Worked production budget",
      "paragraphs": [
        "Suppose you produce eight videos monthly and assign $25 to writing, $15 to narration, $65 to editing and $15 to thumbnails for each video. Direct per-video services add to $120, or $960 for the month. At a 10% revision reserve, the contingency is $96. Adding $35 in software creates a planning budget of $1,091, equivalent to about $136.38 per finished video.",
        "This is a constructed calculation, not a claim that eight comparable videos can be purchased for these rates. If your format uses extensive research, multiple camera operators, custom animation or paid actors, the actual cost may be considerably different. The point of the worksheet is to show which line items drive the budget."
      ]
    },
    {
      "heading": "What is not included automatically",
      "paragraphs": [
        "Equipment, internet, workspace, storage, project management labor, taxes, payments processing and licensing rights may matter even if they are not listed as separate inputs. One-off purchases are different from recurring subscription costs. Keep a second worksheet for equipment depreciation or add a carefully calculated monthly allocation to the software field only if the accounting treatment is clear.",
        "Your own labor should not disappear from a business analysis. If you spend ten hours researching and reviewing one video, multiply the hours by a reasonable internal hourly opportunity cost and compare that with any outside quotes. You can incorporate that amount into the scripting or editing fields, but label it internally so it is not confused with cash invoices."
      ]
    },
    {
      "heading": "Choosing between in-house and outsourced production",
      "paragraphs": [
        "In-house production provides direct creative control and may be economical when you can reuse templates or film in batches. Outsourcing can create predictable delivery capacity, but it adds coordination, briefing, revisions and quality control. Evaluate the full end-to-end workflow rather than the advertised price of an editing gig.",
        "Before delegating, prepare a sample brief with the audience, topic, purpose, source materials, footage requirements, examples, target video length, brand rules, export format and revision process. Ask a freelancer to produce one pilot before making a long commitment. Use actual pilot hours and invoices to update the calculator's cost assumptions."
      ]
    },
    {
      "heading": "How to handle revisions fairly",
      "paragraphs": [
        "Define how many revisions are included, what counts as a revision versus a complete change of direction, and the turnaround time for each round. A contingency reserve is useful because changes happen, but it should not conceal poor planning or unlimited rework. A good brief reduces both time and financial uncertainty.",
        "If a producer charges extra for rush deliveries, late script changes, licensed footage, subtitles or new aspect-ratio exports, note those explicitly before the project begins. After several videos, measure how often the contingency is actually used. Reduce or increase your reserve based on evidence instead of an arbitrary percentage."
      ]
    },
    {
      "heading": "Comparing formats on a consistent basis",
      "paragraphs": [
        "A heavily researched twelve-minute educational video and a simple thirty-second Short should not share one undifferentiated production price. Consider separate calculations for long-form videos, Shorts, screen tutorials, interviews and product demonstrations. Record the number of revisions and deliverables in each category.",
        "If a single long-form recording produces several Shorts, allocate filming and scripting expenses fairly. Charging the full long-form production cost to each derived Short exaggerates spend; treating every Short as free ignores extraction, captioning, quality control and publication labor. Clear allocation helps you understand what each format really requires."
      ]
    },
    {
      "heading": "Building a repeatable monthly process",
      "paragraphs": [
        "Keep a production tracker with topic, script owner, source verification, filming or recording date, editor, thumbnail approval, final export, publication date and total hours. When a video is late, identify the step causing the delay instead of reflexively hiring more people. Sometimes the bottleneck is slow approvals, not editing capacity.",
        "At the end of the month, compare planned and actual cost per finished video. Note where time or money was spent without improving quality. Use the scripting guide linked below to make briefs and structure more consistent, then revisit your calculator inputs before planning the next production cycle."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are these typical YouTube editing prices?",
      "answer": "No. The starting values are illustrative. Enter quotes or invoices for your format and market."
    },
    {
      "question": "How do I include my own time?",
      "answer": "Estimate hours spent on a task and a defensible hourly value, then add that allocation to the relevant per-video field or a separate worksheet."
    },
    {
      "question": "What does the contingency percentage apply to?",
      "answer": "It applies only to variable production services: scriptwriting, voiceover, editing and thumbnails. The monthly software total is added afterward."
    },
    {
      "question": "Can I use the calculator for Shorts?",
      "answer": "Yes, if the video count and per-video fields refer consistently to Shorts. Run a separate estimate for long-form content rather than mixing unrelated formats."
    },
    {
      "question": "Does a higher monthly volume reduce per-video cost?",
      "answer": "Fixed software cost is spread over more videos in the formula. It does not assume automatic freelancer discounts or faster production."
    },
    {
      "question": "Are equipment and tax included?",
      "answer": "Not automatically. Add equipment, licenses, taxes and other expenses separately as appropriate for your project."
    }
  ]
};
export default article;
