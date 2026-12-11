# 贡献指南

感谢你参与 Decision Architect。无论是修正文档、补充案例，还是改进技能触发与宿主兼容性，都欢迎通过 Issue 或 Pull Request 参与。

## 适合贡献的内容

- 改进技能触发边界，减少误触发或漏触发。
- 补充可脱敏、可复现的决策案例和静态评测样例。
- 修正决策流程中的空泛建议、缺失约束或不可检查的行动项。
- 完善 DSH、Claude Code 等宿主上的安装与兼容性验证。
- 修复文档、元数据、自动检查或发布流程问题。

涉及决策协议、公开接口、目录结构或安装方式的重大修改，请先创建 Issue 说明问题、方案和影响范围，避免重复投入。

## 本地开发

```bash
git clone https://github.com/g-wellsa/dsh-plugin-decision-architect.git
cd dsh-plugin-decision-architect
npm test
npm run pack:check
```

仓库验证脚本只使用 Node.js 内置模块，不需要先安装项目依赖。CI 使用 Node.js 24，并在隔离的 DSH `0.2.2-rc.5` 环境中执行真实插件安装冒烟测试。

## 修改技能时的要求

1. 保持 `skills/decision-architect/SKILL.md` 的触发范围清晰，避免把简单问答、翻译或常规代码修改纳入技能。
2. 修改决策流程时，同时检查 `references/` 和 `evals/` 是否需要同步更新。
3. 输出必须保留四个核心板块：核心决策结论、分步行动流程、止损线与底线约束、需暂缓观察的悬置项。
4. 不承诺“保证正确”，不虚构事实、案例、验证结果或宿主兼容性。
5. 新增案例必须脱敏，并尽量包含背景、约束、候选方案、关键假设和可验证的行动标准。

## 提交 Pull Request

1. 从最新 `main` 创建聚焦的分支，例如 `docs/improve-installation` 或 `evals/add-architecture-case`。
2. 一个 PR 只处理一类问题，避免混入无关格式化或批量改动。
3. 在提交前运行 `npm test` 和 `npm run pack:check`。
4. 在 PR 中说明问题、修改内容、验证方式和未覆盖的风险；涉及提示词行为时，附上输入与输出差异。
5. 保持分支可以审查，回应评审意见，不强制推送已共享的分支，除非已与其他参与者协调。

## 安全与隐私

不要在 Issue、PR、日志或评测数据中加入访问令牌、个人信息、商业秘密或未脱敏客户资料。安全漏洞请按照[安全政策](SECURITY.md)私下报告，不要创建公开 Issue。

## 许可

提交贡献即表示你有权提交相关内容，并同意该贡献按照本项目的 [MIT License](LICENSE) 提供。不要提交来源不明或未经许可复制的代码、文档、图片和评测数据。
