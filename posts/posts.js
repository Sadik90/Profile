/*
  Posts shown in the Trending Tweets section of the homepage and on posts/index.html.
  Add one entry per post (any order; they are sorted newest first).
  slug    -> file name of the post page, without .html (posts/<slug>.html)
  date    -> YYYY-MM-DD
  summary  -> one or two sentences shown on the card
  category -> one of window.POST_CATEGORIES below (drives the Category dropdown)
  section  -> optional; one of window.POST_SECTIONS[category] (a named group inside a category)
  The Trending Tweets section stays hidden while this list is empty.
*/
window.POST_CATEGORIES = ["Tech", "Bioinformatics", "Recent Discovery", "Creator News"];
window.POST_SECTIONS = { "Bioinformatics": ["Antibiotics Design"] };

window.POSTS = [
  { slug: "ai-designed-drug-approvals-2026", title: "Has AI designed an approved drug yet?", date: "2026-12-24", category: "Bioinformatics", summary: "No drug designed by AI has been approved by the FDA. Here is how far the field has actually got, from zasocitinib and rentosertib to the discontinued DSP-1181, and why antibiotics are furthest behind of all.", tags: ["AI drug design", "Drug approvals", "Antibiotics"] },
  { slug: "antibiotic-resistance-antibiotic-design-2026", title: "Antibiotic resistance and next-generation antibiotic design: where the research stands", date: "2026-12-21", category: "Bioinformatics", section: "Antibiotics Design", summary: "A working map of the field I design in: how resistance arises, the five mechanisms and the opening each one leaves, which bacteria WHO asks us to design against, where AI-driven and peptide design have actually reached, and what a candidate must survive before it means anything.", tags: ["Antibiotic resistance", "Antimicrobial peptides", "AI drug design", "Research notes"] },
  { slug: "protein-mixture-of-experts-2026", title: "A 16-billion-parameter protein model that only wakes up a quarter of itself", date: "2026-12-21", category: "Bioinformatics", summary: "AIDO.Protein, a mixture-of-experts protein language model from GenBio AI, reached Nature Methods this week. Each amino acid uses only 2 of 8 expert networks per layer. Here is how the design works and what it does not show yet.", tags: ["Protein language models", "Mixture of experts", "Model design"] },
  { slug: "stool-bacteria-gut-infections-2026", title: "Think Again ? Even you Stools have a medicine for gastrointestinal infection", date: "2026-12-16", category: "Bioinformatics", section: "Antibiotics Design", summary: "A Nature study found 18 bacterial strains from a healthy person's stool that push drug-resistant E. coli and Klebsiella out of the gut in mice, by taking away their food. Here is how it was found and what it does not show yet.", tags: ["Microbiome", "Antibiotic resistance", "Live biotherapeutics"] },
  { slug: "alphafold-kinome-2026", title: "AlphaFold Kinome maps which kinase tags which protein", date: "2026-12-15", category: "Bioinformatics", summary: "Google DeepMind and the Crick Institute released a model built on AlphaFold 3, about 155 million kinase predictions in six species, and a new finding about a cell-division kinase. Here is how it works.", tags: ["AlphaFold", "Kinases", "Open data"] },
  { slug: "gut-molecules-brain-aging-2026", title: "Two gut microbe molecules may help age the brain", date: "2026-12-15", category: "Recent Discovery", summary: "A Stanford-led study published December 14 in Nature Microbiology found two microbe-linked molecules that rise with age and change brain genes in mice. Here is what they did and what it does not prove yet.", tags: ["Microbiome", "Brain aging", "Neuroscience"] },
  { slug: "instagram-ai-labels-2026", title: "Instagram will stop recommending unlabeled realistic AI posts", date: "2026-12-15", category: "Creator News", summary: "Since December 2, Instagram requires a label on AI images, video and audio that could pass for real, and unlabeled posts lose recommendations. Here is what counts and what creators should do.", tags: ["Instagram", "AI labels", "Creators"] },
  { slug: "ai-designed-antibiotics-2026", title: "AI-designed antibiotics are starting to work in mice", date: "2026-12-15", category: "Recent Discovery", summary: "Three 2026 studies, one small molecule and two peptide families, show AI-designed antibiotics beating drug-resistant bacteria in animal infections. Here is what worked and what is still missing.", tags: ["Antibiotic resistance", "Peptides", "AI drug design"] },
  { slug: "gpt-6-3-astra", title: "GPT-6.3 Astra: AI steps into the editing room", date: "2026-12-15", category: "Tech", summary: "OpenAI's new flagship model can now watch, listen and edit video. Here is what changed, what it means for AI video production, and what to keep in mind.", tags: ["AI", "Video", "OpenAI"] }
];
