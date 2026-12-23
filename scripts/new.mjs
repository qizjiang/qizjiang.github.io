import { readFile, writeFile } from 'node:fs/promises'

const [kind, slug] = process.argv.slice(2)
if (!['post', 'project'].includes(kind) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || '')) {
  console.error('用法  npm run new -- post my-first-note  或  npm run new -- project my-project')
  process.exit(1)
}
const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
const path = `content/${kind}s/${slug}.md`
const template = await readFile(`templates/${kind}.md`, 'utf8')
try {
  await writeFile(path, template.replace(/^date: .*$/m, 'date: ' + date), { flag: 'wx' })
  console.log('已创建 ' + path + '，写完后把 draft 改成 false 再提交。')
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  console.error(path + ' 已存在，请另选文件名。')
  process.exit(1)
}
