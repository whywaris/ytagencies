import type { ToolArticle } from "../tool-articles";

const article: ToolArticle = {
  "intro": [
    "A YouTube script duration calculator helps you plan spoken narration before recording. Paste your actual script and choose a realistic speaking pace. The tool counts whitespace-separated words, estimates narration minutes and seconds, and compares your draft against a target runtime. It does not claim to know exactly how fast your presenter speaks, how much footage appears between lines, or whether the result will perform well on YouTube. It is a practical planning aid for creators, editors and business owners.",
    "Unlike a generic character counter, this worksheet gives a target word count based on your own chosen words-per-minute rate. Use it with a timed read-through to discover your actual pace, then update the input rather than relying on a universal industry benchmark. Everything is calculated directly in your browser. Text is not submitted to an external artificial intelligence system or used to train a writing model."
  ],
  "sections": [
    {
      "heading": "How to calculate your video script duration",
      "paragraphs": [
        "Copy the exact spoken lines from your writing document and paste them into the editor. Remove notes that are not spoken, including camera directions, thumbnail ideas, timecodes and editor instructions. Set a speaking pace between 80 and 250 words per minute and a target video length between one and 120 minutes. The live result shows the counted words, estimated spoken minutes, target words and the difference between the draft and your target.",
        "For a useful estimate, read one paragraph aloud with a timer. Divide the number of words spoken by the elapsed minutes; this gives a more personal words-per-minute estimate than a generic average. Use a pace you can maintain naturally and consistently. Clear the editor to calculate another script without refreshing the page. If your script has a lot of numbers, names or technical terms, the estimate may need additional room for careful explanation."
      ]
    },
    {
      "heading": "Understand the calculation formula",
      "paragraphs": [
        "The calculation is straightforward: estimated narration minutes equals word count divided by words per minute. A draft of 1,120 spoken words at 140 words per minute takes about eight minutes to narrate if delivered continuously. At 160 words per minute the same text takes roughly seven minutes. The calculator displays seconds by multiplying the fractional minutes by sixty and rounding to the nearest whole second.",
        "Target words are computed as your chosen duration in minutes multiplied by the speaking speed. For an eight-minute target at 140 words per minute, you need about 1,120 spoken words. A positive difference means the script is longer than the target at that pace; a negative difference means shorter. Neither result is a judgement about quality or a recommendation to add filler merely to reach a longer runtime."
      ]
    },
    {
      "heading": "Estimate real speaking speed",
      "paragraphs": [
        "Presenters do not all speak at the same pace. Even one presenter slows down during a complex explanation and speeds up while reading familiar material. Record a one-minute section in the style you actually plan to publish. Count the spoken words, not the words written for B-roll or captions. Repeating this measurement for two or three short segments produces a better starting assumption.",
        "If a script includes many product names, foreign terms, currency amounts or screen demonstrations, allow extra time. A spoken phrase such as 'three thousand five hundred dollars' may appear as only two written numeric tokens in the editor. This tool counts visible tokens rather than trying to expand numbers into speech automatically. Treat the output as an estimate and verify the final runtime with an actual narration recording."
      ]
    },
    {
      "heading": "Account for pauses, demonstrations and cutaways",
      "paragraphs": [
        "A ten-minute educational video does not necessarily contain ten minutes of continuous narration. You may pause while a setting changes on screen, include a short live product demonstration, play a clip or allow viewers time to read a table. This calculator measures narration time only. The estimated video length should include these additional sections separately in your production brief.",
        "Create a simple timeline with narration, demonstration and transitions. For example, seven minutes of narration plus a 45-second software demonstration and 15 seconds of transitions creates an eight-minute planned timeline. If you want a tighter finished video, edit unnecessary repetition first. Do not speed up the voiceover unnaturally just to force a script into an arbitrary duration."
      ]
    },
    {
      "heading": "How to use it with an editor or voice artist",
      "paragraphs": [
        "Before outsourcing, send the editor an approved narration draft, target speaking pace, expected runtime and specific sections needing footage or screenshots. Include pronunciation notes for product and brand names and identify any paragraph that is optional. A voice artist can record a test sample and confirm whether the requested duration is natural. This is more reliable than asking for a vaguely defined 'ten-minute video.'",
        "When revising the script, compare the new word count with your target and note which sections grew. If the introduction takes too long, move the essential answer earlier. If the explanation is short because a concept is missing, add a concrete example or a useful demonstration, not repeated claims. Keep the original draft for context when you review revisions with a collaborator."
      ]
    },
    {
      "heading": "Example workflow for a business tutorial",
      "paragraphs": [
        "Imagine a channel teaching owners how to invite a freelancer into YouTube Studio. The video needs a short warning against sharing passwords, a demonstration of the permissions screen and a clear explanation of role differences. A draft of 700 spoken words at 140 WPM suggests five minutes of narration. Add an estimated 90 seconds for the on-screen walkthrough to plan a total of about six and a half minutes.",
        "These figures are illustrative, not a recording from an actual test channel. You should time the real screen recording because software interfaces load at different speeds and presenters vary. The most useful way to shorten the video would be to remove redundant explanations while keeping the essential access-control safety steps. The objective is to solve the viewer's problem accurately and efficiently."
      ]
    },
    {
      "heading": "What the tool does not measure",
      "paragraphs": [
        "This calculator cannot assess audience retention, ranking potential, storytelling quality or advertiser suitability. It does not identify whether a script plagiarizes another creator, whether all claims are sourced or whether the final production will meet YouTube policies. It also does not translate written scripts into accurate spoken audio duration for every language and reading convention.",
        "A high word count alone does not indicate that a video is valuable. YouTube content quality depends on whether it answers the viewer's question, demonstrates important actions and avoids misleading claims. Use the count as a production constraint, not an editorial goal. For structure and practical examples, follow the related script-writing guide linked below the tool."
      ]
    },
    {
      "heading": "A final pre-recording checklist",
      "paragraphs": [
        "Read your opening aloud to confirm it communicates the central question and what viewers will learn. Check every number, price, claim and instruction against a trustworthy source. Mark phrases that require on-screen demonstrations and determine whether the images you have permission to use actually support the narration. Make sure the conclusion offers one relevant next step rather than a long list of unrelated promotions.",
        "Time a full practice read with the same microphone and speaking style you intend to use. Update the WPM input to match the observation and send the corrected estimate with your editing brief. If you use an external narrator, ask for an actual sample rather than assuming they will match your pace. The calculated duration becomes much more useful when paired with these real checks."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How accurate is the script duration estimate?",
      "answer": "It is mathematically accurate for the words and speaking rate entered, but actual recording time varies with pauses, delivery, numeric expressions and demonstrations."
    },
    {
      "question": "Does the tool count headings and stage directions?",
      "answer": "Yes, if they are pasted into the text area. Remove anything that will not be spoken to avoid overstating narration time."
    },
    {
      "question": "What speaking speed should I enter?",
      "answer": "Use the rate measured from your own timed read. The tool supports 80–250 words per minute and does not claim one pace suits all creators."
    },
    {
      "question": "Can I use this for YouTube Shorts?",
      "answer": "Yes. Set the target length to one minute for a starting point, then account separately for silent actions and pacing."
    },
    {
      "question": "Does it upload my script?",
      "answer": "No. The word count and estimated runtime are calculated locally in your browser."
    },
    {
      "question": "Will a longer script rank better on YouTube?",
      "answer": "Not necessarily. Length alone is not a ranking guarantee; satisfy the viewer's question without filler."
    }
  ]
};
export default article;
