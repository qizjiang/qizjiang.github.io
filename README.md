# DieofAo 的个人主页

[访问主页](https://dieofao.github.io/) · [查看部署状态](https://github.com/DieofAo/dieofao.github.io/actions/workflows/pages.yml)

站点使用 Astro 生成静态页面。平时只需要维护 [content](content) 中的 Markdown 和个人资料。首页按日期展示最近的六项内容，文章列表、项目列表、标签、目录、搜索、RSS 和站点地图自动更新。

## 补充首页的两项工作

[剑玉项目](content/projects/kendama.md) 和 [System0](content/projects/system0.md) 已按时间排好。带有 `pending: true` 的项目显示为“待补充”，没有空白详情页，也不会进入 RSS。补充正文后删掉 `pending: true` 或改成 `false`，重新构建后卡片就可以打开。

如需展示已经确认可公开的材料，把文件放进 `public/media/`，再去掉项目文件中对应行的 `#` 并填好路径。`video` 对应 MP4，`poster` 对应播放前的封面，`report` 对应 PDF。任何一项都可以单独使用。没有提供视频或报告时，页面自动隐藏对应入口。

## 写第一篇文章

1. 打开[文章模板](templates/post.md)，点右上角的 **Raw** 复制全文，保留文件头的两行分隔符以及中间的字段。
2. 在 [content/posts](content/posts) 里点 **Add file → Create new file**，输入文件名，例如 `my-first-note.md`，粘贴模板。
3. 修改标题、简介、日期和正文。把 `draft: true` 改成 `draft: false`，然后提交到 `main`。在 [Actions](https://github.com/DieofAo/dieofao.github.io/actions) 看到绿色对勾后，打开 `/posts/my-first-note/` 查看。
4. 添加项目同理，复制[项目模板](templates/project.md) 到 [content/projects](content/projects)。填入可选的 `demo` 和 `repo`，并去掉这两行开头的 `#`，就能显示在线演示与源码按钮。

**公开仓库里的草稿源码也能被所有人看到。** `draft: true` 只控制页面是否出现在构建结果里。尚未准备公开的文字、图片、视频和数据请保留在本机。上传到 `public/` 的资源会原样发布。

## 经常修改的地方

| 需求 | 编辑位置 |
| --- | --- |
| 昵称、问候语、首页介绍、GitHub 和可选邮箱 | [content/site.json](content/site.json)，介绍里用 `\n` 换行 |
| 关于我 | [content/about.md](content/about.md) |
| 首页插画与站标 | [public/images/robot.webp](public/images/robot.webp) 和 [public/robot.svg](public/robot.svg) |
| 封面和正文图片 | [public/images](public/images)，封面建议 2∶1，未填封面会显示默认图标 |
| 配色与排版 | [src/styles/site.css](src/styles/site.css) 和 [src/styles/prose.css](src/styles/prose.css) |
| 交互文章示例 | [差分测速](content/posts/velocity.md) 和 [滑块脚本](public/velocity.js) |

文件名决定链接，建议使用简短的英文小写字母、数字和连字符。标题可以任意修改。日期按 `YYYY-MM-DD` 填写，用于排序和显示。除 `title`、`description`、`date` 外的字段都可以省略。日期不会触发定时发布。

文章正文直接从段落或二级标题开始。多个 `##` 标题会生成桌面版目录。可以按下面的写法插入图、代码和数学公式。

````markdown
## 实验方法

![末端轨迹](/images/trajectory.webp)

角度误差记为 $e_k$。

$$
v_k = \frac{q_k - q_{k-1}}{\Delta t}
$$

```python
print("Hello, robot!")
```
````

示例文章使用模拟数据，默认作为草稿保留。发布第一篇文章后，顶部会自动出现“文章”入口。也可以复制示例文章，改好内容后去掉 `example: true` 和 `draft: true`。

## 本机写作和预览

安装 Node.js 24 后，在仓库根目录执行以下命令。

```bash
npm ci
npm run new -- post my-first-note
npm run dev
```

新文章默认是草稿，日期自动填为北京时间当天。新项目用 `npm run new -- project my-project`。打开终端显示的本机地址即可预览，包括草稿。保存文件后浏览器会自动刷新。按 `/` 搜索，按 Esc 关闭。

```bash
npm run check
npm run offline
```

`npm run offline` 先构建正式站点，再生成一份可以双击打开的 `.local/preview/index.html`。这两份构建都会排除草稿。离线版本用于预览，外部链接和在线演示仍然需要网络。发布前只提交本次要公开的文件。

## GitHub Pages 发布设置

仓库为 `DieofAo/dieofao.github.io`。在 [Settings → Pages](https://github.com/DieofAo/dieofao.github.io/settings/pages) 中把 **Source** 设为 **GitHub Actions**。推送到 `main` 后，[工作流](.github/workflows/pages.yml) 自动检查、构建并发布 `dist/`。也可以在 Actions 页面选择 **Publish personal site → Run workflow** 手动重建。

如需迁移域名，同步修改 [astro.config.mjs](astro.config.mjs) 的 `site` 以及 [robots.txt](public/robots.txt) 的站点地图地址。此配置用于域名根路径。

参考 [Astro 内容集合](https://docs.astro.build/en/guides/content-collections/) 和 [Astro 的 GitHub Pages 部署说明](https://docs.astro.build/en/guides/deploy/github/)。
