// typedoc writes the @hookstate/core API as one Markdown page into build-api/
// (see typedoc.json). This moves it to docs/typedoc-hookstate-core.md with the
// front matter the site's sidebar and links use.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const pages = readdirSync('build-api').filter(f => f.endsWith('.md'));
if (pages.length !== 1) {
    throw new Error(`expected one page in build-api/, found: ${pages.join(', ')}`);
}
const body = readFileSync(`build-api/${pages[0]}`, 'utf8');
const frontMatter = '---\nid: typedoc-hookstate-core\ntitle: API @hookstate/core\n---\n\n';
writeFileSync('docs/typedoc-hookstate-core.md', frontMatter + body.trimStart());
rmSync('build-api', { recursive: true });
