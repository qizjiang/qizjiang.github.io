# [Qizhi Jiang](https://qizjiang.github.io/)

Personal site of Qizhi Jiang (qizhijiang), [@qizjiang on GitHub](https://github.com/qizjiang). I work on robot motion control and System0 at X Square Robot.

## 本地预览与编辑

双击 [index.html](index.html) 即可预览。页面默认英文，右上角可切换中文。在网址末尾加 `?lang=zh` 可直接打开中文页。无须安装依赖或运行构建命令。

- 修改简介和邮箱时，编辑 `index.html` 里的 `<header>`。英文和中文段落分别标有 `lang="en"` 和 `lang="zh-CN"`。
- 添加照片时，将照片保存到 `images/profile.jpg`，取消 `class="portrait"` 那一行的 HTML 注释。
- 新增工作时，复制一段 `<article>…</article>`，更新两种语言的文字、日期、图片和唯一的 `id`。`class="featured"` 会让整行显示淡黄色底色。
- 剑玉条目显示接球特写，点击图片打开全景。点击日期下方的 `video` 可在新标签页播放[完整演示](https://qizjiang.github.io/media/kendama.mp4)。首页不预加载视频。
- 中英文页面共用 `media/kendama.mp4`，该文件随仓库公开发布。`media/` 中的其他文件默认不纳入 Git。报告链接仍在 HTML 注释中。
- System0 的中英文页面共用 [英文结构图](images/system0-en.svg)，点击缩略图可放大查看。

## 在 GitHub 维护

[个人主页](https://qizjiang.github.io/) 通过 [qizjiang/qizjiang.github.io](https://github.com/qizjiang/qizjiang.github.io) 的 `main` 分支发布。在 **Settings → Pages** 选择 **Deploy from a branch → main → / (root)**。以后直接在 GitHub 编辑 `index.html` 并提交即可。

页面布局参考 [Haodong Zhang 的个人主页](https://0aqz0.github.io/)。
