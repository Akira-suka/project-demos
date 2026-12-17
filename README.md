# Akira · 项目演示

[打开交互演示](https://akira-project-lab.calm-bead-8252.chatgpt.site/) · [浏览测试用例](demo.test.js)

四个可以在浏览器里复现的小问题。每页都标明原项目分工，示例用 JavaScript 重新实现，使用虚构数据，编写时有 AI 辅助。

| 项目 | 试一下 | 代码 |
| --- | --- | --- |
| [ACMHub](https://akira-project-lab.calm-bead-8252.chatgpt.site/?project=acmhub) | 上周的通过记录被改判后，为什么本周会多解一道题？ | [项目公开版](https://github.com/Akira-suka/ACMHub-Public) |
| [ClawStation](https://akira-project-lab.calm-bead-8252.chatgpt.site/?project=clawstation) | 重新打开会话，查看待审批操作或已完成的审批记录。 | [审批流程示例](clawstation/) |
| [QQ AI 助手](https://akira-project-lab.calm-bead-8252.chatgpt.site/?project=qq-assistant) | 连续选题，观察题号不同的同题变体何时被排除。 | [筛题与检索示例](qq-assistant/) |
| [Una Corda Studio](https://akira-project-lab.calm-bead-8252.chatgpt.site/?project=una-corda) | 平移卷帘窗口，观察从左侧延续进来的音符。 | [项目源码](https://github.com/Akira-suka/Una-Corda-Studio) |

## 本地运行

下载仓库并解压，用浏览器打开 `index.html`。示例只在页面内存中记录操作，刷新后重置。无需登录、安装依赖或配置密钥。

如需运行测试，在仓库根目录执行 `node --test demo.test.js`，建议使用 Node.js 22 或更新版本。
