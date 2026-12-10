import type { ToolArticle } from "../tool-articles";

const article: ToolArticle = {
  "intro": [
    "A YouTube content calendar is useful only when your team can act on it. This free generator turns a start date, weekly publishing frequency and list of specific video ideas into an editable schedule. It offers four, eight or thirteen weeks of planned uploads—roughly thirty, sixty or ninety days—and exports the result as a CSV spreadsheet. You can modify titles and production statuses before saving the file, then open it in Excel or Google Sheets.",
    "The generator creates a plan, not a promise of growth. It does not query YouTube search demand, inspect competing channels or invent verified keywords for your business. The topic suggestions come from your own input and simple editorial angles. Use customer interviews, YouTube Search and your channel's performance data to decide which ideas deserve actual production time. The starting sample topics are examples only."
  ],
  "sections": [
    {
      "heading": "Create your first 30-day YouTube schedule",
      "paragraphs": [
        "Choose the date your first video should be published and select a four-week plan. If you can reliably finish two videos a week, choose two uploads per week; the tool will produce eight planned slots. Enter a narrow niche, such as local roofing advice, finance software tutorials or YouTube management for small businesses, rather than a general phrase like 'everyone interested in videos.'",
        "Paste a list of genuinely relevant ideas, one per line. The generator cycles through those ideas and pairs them with common editorial angles such as tutorials, comparisons, troubleshooting and mistakes. Replace any repetitive or unsuitable titles. This is intended as a first editorial worksheet, not a fully researched content strategy. A sustainable schedule beats a high number of rushed, generic uploads."
      ]
    },
    {
      "heading": "How the publishing dates are calculated",
      "paragraphs": [
        "The calendar places a fixed number of uploads within each seven-day week beginning with your chosen start date. For two weekly uploads, the initial slots are approximately three to four days apart. The exact sequence is deterministic, so the same settings create the same initial dates. The scheduler does not connect to YouTube Studio or automatically publish videos.",
        "A four-week output contains four weekly cycles, not always an exact calendar month. Eight weeks are roughly two months and thirteen weeks roughly ninety days. If a public holiday, product launch or staffing issue changes your plans, edit the dates later in your spreadsheet. The tool is a starting point for human scheduling, not a calendar synchronization service."
      ]
    },
    {
      "heading": "Plan a realistic mix of video formats",
      "paragraphs": [
        "The generator lets you choose long-form content, Shorts, or a mixed schedule. A mixed approach rotates between long-form guides, Shorts and practical tutorials. These labels describe content formats; they do not imply that a specific format is favored by YouTube's recommendation system. Choose formats based on the problem the viewer is trying to solve and the resources you can maintain.",
        "For a small business, a detailed explanation may address an expensive purchasing question while a Short answers a quick misconception. The same research can sometimes support both, but a Short should still make sense on its own. Do not automatically chop every long video into several clips if they lack context. Keep your topic brief and intended viewer clear for each planned upload."
      ]
    },
    {
      "heading": "Turn topics into distinctive, useful videos",
      "paragraphs": [
        "Avoid calendar entries that differ only by adding 'best,' 'top' or the current year to the same question. Each video should address a distinct need. One upload might explain how to give an editor access to a channel; another might compare editing costs, and a third could show how a publishing checklist prevents mistakes. Those topics have different user intents and practical outcomes.",
        "Use customer support questions, sales objections, genuinely observed workflow problems and documented changes in platform features as inputs. Where you quote prices, verify the provider's public page and record the date. Where you show interface screenshots, use current official documentation or captures from a channel you control. Original evidence matters more than generating dozens of superficially different titles."
      ]
    },
    {
      "heading": "Use statuses to manage a real workflow",
      "paragraphs": [
        "Each calendar row begins with the status Idea. Change it to Research, Scripting, Editing, Scheduled or Published as the work progresses. A content calendar is most helpful when everyone knows what is blocked and who needs to act next. Download the CSV to add owners, deadlines, asset links, research sources and review notes in your preferred spreadsheet program.",
        "Before marking a video as scheduled, confirm that the script has been checked, visuals are properly licensed, the edit has been reviewed and the title accurately describes the content. If the video involves someone else's business account, verify permissions and avoid exposing private information. A practical checklist can prevent publishing mistakes that a calendar date alone cannot catch."
      ]
    },
    {
      "heading": "Export the plan and keep control of your data",
      "paragraphs": [
        "When you select Download editable CSV, the browser creates a comma-separated file with publication date, weekday, video title, format and production status. CSV can be opened in standard spreadsheet applications. If a title contains a comma or quotation mark, the exporter quotes the field properly so the content remains one cell instead of splitting the row.",
        "The tool does not require login or transfer your topics to a hosted database. Changes stay in the current browser session; download your revised schedule before closing the page. A downloaded CSV is a snapshot, not a live sync with your YouTube account. You remain responsible for saving the file, managing access and scheduling uploads in the publishing platform."
      ]
    },
    {
      "heading": "Example calendar for a small service business",
      "paragraphs": [
        "Imagine a local heating-and-cooling business publishing two videos a week. Week one could cover 'Why an AC unit leaks water' and 'Three signs a filter needs replacement.' Week two might explain typical service-call components and when a homeowner should stop troubleshooting and seek a qualified technician. These are illustrative ideas, not keyword research or a claim that the videos will attract customers.",
        "The business could attach a call-tracking or properly tagged landing-page link to each video and review qualified enquiries after several weeks. The calendar helps the team work consistently, but it does not prove causality between the publishing schedule and sales. Keep production hours, cost and audience feedback alongside the schedule to make better decisions about what to film next."
      ]
    },
    {
      "heading": "Review the plan each month",
      "paragraphs": [
        "Every few weeks, compare planned publications with actually completed videos. Look for recurring delays in research, approvals, filming or editing. If the team repeatedly misses a three-video weekly target, reduce the frequency or simplify the format rather than lowering editorial standards. A calendar should reflect capacity, not pressure the team into publishing work that is inaccurate or unfinished.",
        "Review YouTube Studio traffic sources, audience retention and the questions people leave in comments. Use those observations to replace weak planned topics with more relevant explanations. Remember that search results, competitor uploads and platform policies can change. A useful content calendar is revisited and improved, not generated once and left untouched for a whole year."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does this generator publish directly to YouTube?",
      "answer": "No. It creates an editable schedule and a CSV export; upload and scheduling remain manual in YouTube Studio."
    },
    {
      "question": "Can I make a 90-day plan?",
      "answer": "Yes. Choose thirteen weeks to generate approximately ninety days of planned dates."
    },
    {
      "question": "Are the generated topics based on real keyword data?",
      "answer": "No. They use your supplied ideas and simple editorial angles; verify demand with your own research."
    },
    {
      "question": "Can I change titles after generating the schedule?",
      "answer": "Yes. Edit the title and status fields directly in the table before downloading CSV."
    },
    {
      "question": "Do I need to sign in or provide an email?",
      "answer": "No. The tool works locally in your browser and requires no account."
    },
    {
      "question": "What happens if I close the page without downloading?",
      "answer": "Edits are not permanently saved. Download the CSV before leaving the page."
    }
  ]
};
export default article;
