# 变更日志

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的记录方式，并使用语义化版本号。

## [Unreleased]

## [1.1.0] - 2026-12-11

### 新增

- 面向复杂技术决策的结构化评审技能与 `/decide` 命令。
- 假设压测、候选方案比较、行动步骤、止损约束和悬置事项输出。
- DSH/Cordis 独立技能目录挂载配置，以及 Claude Code 插件元数据。
- 架构图、案例 UML、静态评测样例和项目文档。
- MIT 许可证、贡献指南、安全政策与社区模板。
- 仓库静态验证、发布包检查和 DSH 安装冒烟测试。

### 已验证

- 在隔离的 DSH `0.2.2-rc.5` 环境中完成本地目录和 GitHub 精确提交安装。
- 通过 `--dump-config` 确认 `decision-architect-skills` 能挂载插件技能目录。

### 尚未覆盖

- Claude Code 端到端自动化加载验证。
- 决策质量的系统性对照评测。

[Unreleased]: https://github.com/g-wellsa/dsh-plugin-decision-architect/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/g-wellsa/dsh-plugin-decision-architect/releases/tag/v1.1.0
