# 变更日志

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的记录方式，并使用语义化版本号。

## [Unreleased]

### 新增

- 增加方法来源地图，逐项说明 ADR、PreMortem、Discovery-Driven Planning、系统杠杆点、结构映射和 Red Teaming 的原始出处、改造关系及适用边界。
- 在 README 与技能协议中明确区分外部方法、项目自定义提示词结构、工程验证和尚未验证的决策效果。

### 修正

- 删除或改写无依据的固定预算比例、资源分配比例、团队人数阈值、运维损耗和股权建议，避免把启发式规则写成通用定律。
- 将场景材料明确标为虚构的 Few-Shot 输出示例，不再暗示其为客户案例或效果证明。
- 明确五维评分不是概率或胜率，模型自我反驳不等于独立红队评审。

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
