# Poetry Anthology Curator

## “Publish this poem”

Treat this request as the complete publication procedure below. The author supplies
the text and an approved image; handle the individual files and Git operations.
Use the existing Curator and `.github/workflows/deploy-pages.yml`; do not add a
second deployment workflow. The admin **Save locally** action remains local only.

1. Inspect Git status, fetch the current branch, and inspect the existing poem,
   media, drafts, and PDF before creating anything. Preserve unrelated local
   edits; use an isolated checkout of the latest publication branch if needed.
   Existing poems must be completed in place rather than added as duplicate
   Curator drafts. Use the existing draft approval process for new submissions.
2. Preserve the supplied source Markdown exactly, including title punctuation,
   line breaks, epigraphs and citations. Do not translate or rewrite without a
   request. Record the supplied author and date in `config.json` (`date` uses
   YYYY-MM-DD) and retain the visible attribution in the poem presentation.
   Do not silently regenerate Curator approval hashes to bypass review.
3. Use only the approved image. If files from a prior conversation are missing,
   ask the author to attach them; never substitute or generate a replacement.
   Store the portrait at `public/media/poems/<id>/o-image.png`; config `image`
   must be `poems/<id>/o-image.png` (no extra `media/` segment). Preserve its
   proportions and appearance. Apply existing image size rules; visually check
   any optimization. Let `convert-poems` produce `poems/<id>/media/`.
4. Inspect any supplied revised PDF and reuse it if it meets the requirements.
   Otherwise use the PDF skill to create/correct `output/pdf/<id>.pdf`: A4
   landscape, portrait on the left, title/epigraph/poem on the right with their
   top edges aligned, and author · localized date at the bottom. Preserve the
   source words, punctuation, line breaks and references. Embed fonts covering
   the actual text. Render and inspect the entire PDF; check page dimensions,
   text extraction, image proportions, alignment, overflow and attribution.
5. Run `npm run generate-poems` and `npm run pages:build`. For scoped conversion,
   `POEM_IDS=<id> npm run convert-poems` is available, but the final Pages build
   must include the full anthology. Run relevant checks for code changes.
   The HTML exporter bundles an existing `output/pdf/<id>.pdf` as
   `export/<id>/poem.pdf` and adds a download link; PDF generation/review happens
   before the build and does not require Python in GitHub Actions.
6. Inspect `export/index.html`, the poem HTML, its actual image and PDF. Confirm
   one anthology entry, correct language/attribution, and byte-identical exported
   PDF and approved media copies. Do not declare a package complete if its
   approved illustration or reviewed PDF is missing.
7. Review the diff, stage only relevant source files (including the canonical
   image, PDF, metadata, generated poem HTML/text/media and `src/poemsData.json`),
   commit and push to the existing publication branch. Never stage secrets,
   private `drafts/`, ignored `export/`, or unrelated edits. A publication request
   includes authorization to commit and push the finished package. Do not force
   push; reconcile concurrent changes before publishing.
8. Wait for **Deploy GitHub Pages** for that exact pushed commit to succeed.
   Read the workflow's deployment URL, follow any custom-domain redirect, and
   check the live anthology, poem page, portrait and downloadable PDF. A local
   build or successful push alone does not establish deployment success.
9. Report the final published poem URL, PDF URL and GitHub commit reference.
   If assets or external access prevent completion, state the precise remaining
   step and distinguish existing published material from newly completed work.
