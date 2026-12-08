import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Publish a reviewed PDF through the same export/ artifact as the poem and image. */
export function exportPoemPdf(repo: string, id: string, outDir: string): boolean {
  const source = join(repo, 'output', 'pdf', `${id}.pdf`);
  if (!existsSync(source)) return false;
  const bytes = readFileSync(source);
  if (!bytes.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
    throw new Error(`${source}: expected a PDF document.`);
  }
  copyFileSync(source, join(outDir, 'poem.pdf'));
  for (const [file, label] of [['afrikaans.html', 'Laai PDF af'], ['english.html', 'Download PDF']]) {
    const page = join(outDir, file);
    if (!existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    // These pages are freshly copied from the source HTML on each export.
    const link = `<a href="poem.pdf" download>${label}</a>`;
    const bottomNav = /(<nav class="poem-back poem-back-bottom"[^>]*>)/;
    const withLink = bottomNav.test(html)
      ? html.replace(bottomNav, `$1${link} · `)
      : html.replace('</body>', `<p class="poem-pdf">${link}</p></body>`);
    writeFileSync(page, withLink);
  }
  return true;
}
