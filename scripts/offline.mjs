// Make a separate file:// preview. The production output always stays in dist/.
import { cp, glob, readFile, writeFile, rm } from 'node:fs/promises'
import { dirname, relative } from 'node:path'

const output = '.local/preview'
// Only replace this script's own generated preview, including unpublished old pages.
if (await readFile(output + '/.generated', 'utf8').catch(() => '') === 'dieofao-preview') {
  await rm(output, { recursive: true })
}
await cp('dist', output, { recursive: true })
await writeFile(output + '/.generated', 'dieofao-preview')
for await (const file of glob('**/*.{css,html}', { cwd: 'dist' })) {
  const prefix = relative(dirname(file), '.') || '.'
  const source = await readFile('dist/' + file, 'utf8')
  const preview = source
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${prefix}/`)
    .replace(/(\s(?:href|src|poster)=")\/(?!\/)([^"#?]*)/g,
      (_, attr, path) => attr + prefix + '/' + path + (!path || path.endsWith('/') ? 'index.html' : ''))
  await writeFile(output + '/' + file, preview)
}
console.log('本地预览已生成于 ' + output + '/index.html')
