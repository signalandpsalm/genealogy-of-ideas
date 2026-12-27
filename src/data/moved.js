/* Subjects and entries that were renamed, merged or split. Saved progress, notes and old links are
   carried over with this list (see carryOverMoved in src/app.js). Only ever add to it. */
window.GenealogyMoved = {
  // Old subject id → the subject that opens in its place.
  subjects: { "science-mathematics": "physics-astronomy" },
  // Entries listed twice, merged into the other one: old id → id that stays.
  entries: {
    "sci-hippocrates": "bio-hippocrates",
    "sci-galen": "bio-galen",
    "sci-vesalius": "bio-vesalius",
    "sci-harvey": "bio-harvey",
    "sci-linnaeus": "bio-linnaeus",
    "sci-darwin-wallace": "bio-darwin-wallace",
    "sci-pasteur-koch": "bio-pasteur",
    "sci-mendel": "bio-mendel",
    "sci-modern-synthesis": "bio-modern-synthesis",
    "sci-dna-double-helix": "bio-dna-helix",
    "sci-crispr-genomics": "bio-crispr",
    "sci-deep-learning-alphafold": "cs-alphafold2"
  },
};
