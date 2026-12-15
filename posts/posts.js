/*
  Posts shown in the Trending Tweets section of the homepage and on posts/index.html.
  Add one entry per post (any order; they are sorted newest first).
  slug    -> file name of the post page, without .html (posts/<slug>.html)
  date    -> YYYY-MM-DD
  summary  -> one or two sentences shown on the card
  category -> one of window.POST_CATEGORIES below (drives the Category dropdown)
  The Trending Tweets section stays hidden while this list is empty.
*/
window.POST_CATEGORIES = ["Tech", "Bioinformatics", "Recent Discovery", "Creator News"];

window.POSTS = [
  { slug: "ai-designed-antibiotics-2026", title: "AI-designed antibiotics are starting to work in mice", date: "2026-12-15", category: "Recent Discovery", summary: "Three 2026 studies, one small molecule and two peptide families, show AI-designed antibiotics beating drug-resistant bacteria in animal infections. Here is what worked and what is still missing.", tags: ["Antibiotic resistance", "Peptides", "AI drug design"] },
  { slug: "gpt-6-3-astra", title: "GPT-6.3 Astra: AI steps into the editing room", date: "2026-12-15", category: "Tech", summary: "OpenAI's new flagship model can now watch, listen and edit video. Here is what changed, what it means for AI video production, and what to keep in mind.", tags: ["AI", "Video", "OpenAI"] }
];
