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
  { slug: "alphafold-kinome-2026", title: "AlphaFold Kinome maps which kinase tags which protein", date: "2026-12-15", category: "Bioinformatics", summary: "Google DeepMind and the Crick Institute released a model built on AlphaFold 3, about 155 million kinase predictions in six species, and a new finding about a cell-division kinase. Here is how it works.", tags: ["AlphaFold", "Kinases", "Open data"] },
  { slug: "gut-molecules-brain-aging-2026", title: "Two gut microbe molecules may help age the brain", date: "2026-12-15", category: "Recent Discovery", summary: "A Stanford-led study published December 14 in Nature Microbiology found two microbe-linked molecules that rise with age and change brain genes in mice. Here is what they did and what it does not prove yet.", tags: ["Microbiome", "Brain aging", "Neuroscience"] },
  { slug: "instagram-ai-labels-2026", title: "Instagram will stop recommending unlabeled realistic AI posts", date: "2026-12-15", category: "Creator News", summary: "Since December 2, Instagram requires a label on AI images, video and audio that could pass for real, and unlabeled posts lose recommendations. Here is what counts and what creators should do.", tags: ["Instagram", "AI labels", "Creators"] },
  { slug: "ai-designed-antibiotics-2026", title: "AI-designed antibiotics are starting to work in mice", date: "2026-12-15", category: "Recent Discovery", summary: "Three 2026 studies, one small molecule and two peptide families, show AI-designed antibiotics beating drug-resistant bacteria in animal infections. Here is what worked and what is still missing.", tags: ["Antibiotic resistance", "Peptides", "AI drug design"] },
  { slug: "gpt-6-3-astra", title: "GPT-6.3 Astra: AI steps into the editing room", date: "2026-12-15", category: "Tech", summary: "OpenAI's new flagship model can now watch, listen and edit video. Here is what changed, what it means for AI video production, and what to keep in mind.", tags: ["AI", "Video", "OpenAI"] }
];
