import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { exportPoemPdf } from '../engine/poemPdf.js';

test('PDF export preserves PDF bytes and links within each existing poem navigation', t => {
  const root = mkdtempSync(join(tmpdir(), 'poem-pdf-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const out = join(root, 'export', 'teen-woordig');
  mkdirSync(out, { recursive: true });
  const html = '<body><div class="poem-content"><div class="poem-main">Teen-woordig</div><nav class="poem-back poem-back-bottom" aria-label="Nog gedigte"><a href="../index.html">← Nog Gedigte</a></nav></div></body>';
  for (const name of ['afrikaans.html', 'english.html']) writeFileSync(join(out, name), html);
  assert.equal(exportPoemPdf(root, 'teen-woordig', out), false);
  assert.equal(readFileSync(join(out, 'afrikaans.html'), 'utf8'), html);
  mkdirSync(join(root, 'output/pdf'), { recursive: true });
  // A byte fixture tests transport; actual PDFs require separate visual review.
  const bytes = Buffer.from('%PDF-1.4\nfixture\n%%EOF\n');
  writeFileSync(join(root, 'output/pdf/teen-woordig.pdf'), bytes);
  assert.equal(exportPoemPdf(root, 'teen-woordig', out), true);
  assert.deepEqual(readFileSync(join(out, 'poem.pdf')), bytes);
  assert.match(readFileSync(join(out, 'afrikaans.html'), 'utf8'), /aria-label="Nog gedigte"><a href="poem.pdf" download>Laai PDF af<\/a> · <a href="..\/index.html">/);
  assert.match(readFileSync(join(out, 'english.html'), 'utf8'), />Download PDF<\/a>/);
  writeFileSync(join(root, 'output/pdf/teen-woordig.pdf'), 'not a PDF');
  assert.throws(() => exportPoemPdf(root, 'teen-woordig', out), /expected a PDF/);
});
