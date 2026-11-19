# 🕹️ Spaceship IDE 简体中文版

像驾驶飞船一样，实时调整 AI 续写的方向。

本项目是 Chuanqi Sun 的 [Spaceship IDE](https://github.com/chuanqisun/spaceship) 的简体中文界面版。下方演示视频和动图来自原项目。

![原版操作演示](./extra/screencast.gif)

## 演示

- [中文版 GitHub Pages（部署后可访问）](https://xilinguo.github.io/spaceship-zh_cn/)
- [原版在线模拟器](https://chuanqisun.github.io/spaceship/)
- 原版演示视频可在 [Instagram](https://www.instagram.com/reels/DfyQPhFtW-z/) 和 [YouTube](https://www.youtube.com/watch?v=3WmNLWUmcnY) 观看。

模拟模式可以直接试玩。切换到实时模式时，需要填写自己的 Cerebras 和 Gemini API 密钥。密钥保存在当前浏览器的本地存储中。故事示例和默认续写仍使用原项目的英文内容。

## 设计假设

> 不久的将来，大语言模型和决策模型或许能实现 60 FPS 的交互体验。

当模型能够这么快地响应时，人们可以怎样和它协作？这个原型探索了四种交互方式。

1. **焦点监视**。把模型当前关注的内容显示出来，帮助读者留意重要线索。

   ![焦点监视演示](./extra/clips/focus-monitor.gif)

2. **关注锁定**。选定某段词句，让后续生成更多地围绕这条线索展开。

   ![关注锁定演示](./extra/clips/attention-lock.gif)

3. **调节续写方向**。把接下来的情节或写法拆成几个可以独立调整的维度，用旋钮分别设定方向和影响强度，再让它们共同作用于续写。

   ![续写方向调节演示](./extra/clips/future-steering.gif)

4. **实时重新生成**。当生成足够快时，拖动主旋钮回退到故事中的任意已显示位置，试着从那里走向另一种情节。

   ![实时重新生成演示](./extra/clips/realtime-regeneration.gif)

## 设计过程

原作者使用 Claude Code 完成了大部分实现，并亲自调整界面和交互。他让 AI 生成多组可交互的设计方案，逐一比较并反馈，再继续迭代。相关方案收录在[原版设计稿](https://chuanqisun.github.io/spaceship/extra/style-1.html)。

为了降低等待时间，应用会提前生成尚未显示的文本，并按用户操作更新缓存。例如，主旋钮向后移动时，应用会清空相应的后续文本，并取消进行中的请求。这些行为是在实现过程中逐步确定的。

## 研究背景

原作者在 MIT Media Lab 研究怎样帮助人们实时塑造想法。这个项目是其[学位论文研究](https://code.chuanqisun.com/master-thesis/)的一部分，探索如何结合语义系统与符号系统，增强创作时的自主性、创造力和动手制作的乐趣。

## 本地运行

使用 Node.js 24 安装依赖并启动开发服务器。

```sh
npm ci
npm run dev
```

终端会显示访问地址。运行 `npm run build` 可以生成用于部署的 `dist/`。

## GitHub Pages 部署

在仓库的 **Settings → Pages** 中将发布来源设为 **GitHub Actions**，然后到 **Actions** 运行 **Deploy static content to Pages**。之后推送到 `master` 会自动部署。私有仓库使用 Pages 需要账户套餐支持。

## 引用

如果你的研究或项目基于这项工作，请引用原项目。

```bibtex
@misc{sun2026spaceship,
  author       = {Sun, Chuanqi},
  title        = {Spaceship {IDE}: Steer Your Ideas in Realtime, Space Pilot Style},
  year         = {2026},
  publisher    = {GitHub},
  howpublished = {\url{https://github.com/chuanqisun/spaceship}},
  note         = {Demo: \url{https://chuanqisun.github.io/spaceship/}}
}
```

本项目沿用原仓库的 [MIT 许可证](./LICENSE)。
