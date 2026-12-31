# [Qizhi Jiang](https://qizjiang.github.io/)

Personal site of Qizhi Jiang (qizhijiang), [@qizjiang on GitHub](https://github.com/qizjiang). I work on robot motion control and System0 at X Square Robot.

## 本地预览与编辑

双击 [index.html](index.html) 即可预览。页面默认英文，右上角可切换中文。在网址末尾加 `?lang=zh` 可直接打开中文页。无须安装依赖或运行构建命令。

- 修改简介和邮箱时，编辑 `index.html` 里的 `<header>`。英文和中文段落分别标有 `lang="en"` 和 `lang="zh-CN"`。
- 更换头像时，用自己的照片覆盖 `images/profile.jpg` 并提交即可。中英文页面共用这张照片，显示时自动居中裁成圆形。
- 新增工作时，复制一段 `<article>…</article>`，更新两种语言的文字、日期、图片和唯一的 `id`。项目按时间倒序排列。日期只精确到月份时，参考李群分析和轨迹平滑条目，使用 `YYYY-MM` 格式填写 `<time>` 的 `datetime` 属性。
- 剑玉条目显示接球特写，点击图片打开全景。点击日期下方的 `video` 可在新标签页播放[完整演示](https://qizjiang.github.io/media/kendama.mp4)。首页不预加载视频。
- 中英文页面共用 `media/` 下的三个 MP4 文件，其他媒体文件默认不纳入 Git。剑玉论文上线后，将两处 `class="pending"` 的提示替换为指向 arXiv 摘要页的链接。
- System0 的中英文页面共用 [英文结构图](images/system0-en.svg)，点击缩略图可放大查看。
- 两项早期工作的封面和主视频链接均打开独立 MP4。七自由度机械臂使用 `media/arm-compensation.mp4`，视觉项目使用 `media/stereo-v1.mp4`。两段视频均为哔哩哔哩提供的 720p 投稿版本，日期取自[误差补偿](https://www.bilibili.com/video/BV17jaNeJE6V/)和[双目 v1](https://www.bilibili.com/video/BV1zVaNeHE5s/)详情页（北京时间）。[双目 v2](https://www.bilibili.com/video/BV1E5aNeDEEe/) 和[点云演示](https://www.bilibili.com/video/BV1q7aNeUEHB/)仍在哔哩哔哩播放。
- 补充机械臂论文链接或视觉项目技术报告时，将对应条目中标有 `class="publication"` 的中英文文字改为正式链接。

## 在 GitHub 维护

[个人主页](https://qizjiang.github.io/) 通过 [qizjiang/qizjiang.github.io](https://github.com/qizjiang/qizjiang.github.io) 的 `main` 分支发布。在 **Settings → Pages** 选择 **Deploy from a branch → main → / (root)**。以后直接在 GitHub 编辑 `index.html` 并提交即可。
