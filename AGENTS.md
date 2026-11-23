<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Gestaltung

Die von der Nutzerin bestätigte Farbpalette steht in `FARBPALETTE.md`. Vor Farb- und Designänderungen diese Referenz lesen und ihre Hexwerte verwenden.

## Verbindliches Gehirn-Design

Am 23.11.2026 hat die Nutzerin `design-referenzen/gehirn-verbindlich-2026-11-23.png` als verbindliche visuelle Vorlage für alle Gehirn-Grafiken und ihre Animationen bestätigt. Die zugehörige bestehende SVG-Geometrie ist als `design-referenzen/gehirn-herz-basis-2026-11-23.svg` gesichert.

- Alle Gehirne müssen dieselbe Außenform, Innenlinien, Proportionen und runden Linienenden wie die Vorlage verwenden. Für Varianten ausschließlich das ausdrücklich gewünschte Symbol in der Mitte austauschen und animieren. Das übrige Gehirn bleibt unverändert und vollkommen still.
- Die Linienstärke muss innerhalb jeder Grafik überall gleich sein: Außenkontur, Innenlinien und Mittelsymbol. Basis: `2.92008` bei `viewBox="0 0 280 280"`; bei anderer Ausgabegröße alle Elemente einheitlich skalieren.
- Beim Vergrößern oder Verkleinern des Mittelsymbols muss seine sichtbare Linienstärke konstant bleiben und der Gehirnkontur entsprechen. Bei Rasterexporten die Symbol-Strichstärke durch den aktuellen Animationsskalierungsfaktor teilen; bei SVG die transformierte Strichstärke entsprechend ausgleichen und die Darstellung überprüfen.
- Das Gehirn bleibt während der Animation still; das Mittelsymbol bewegt sich sanft gemäß der bestätigten Referenzanimation. Transparente Hintergründe beibehalten, sofern die Nutzerin nichts anderes wünscht.
