# Decision Architect

> 把技术方案争论，变成一份可评审、可执行、可止损的决策记录。

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Validate](https://github.com/g-wellsa/dsh-plugin-decision-architect/actions/workflows/validate.yml/badge.svg)](https://github.com/g-wellsa/dsh-plugin-decision-architect/actions/workflows/validate.yml)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.5%20verified-blue)](#验证状态)

**English:** An open-source skill/plugin for DSH and Claude Code that turns technical trade-offs into reviewable decisions with explicit assumptions, comparable options, action steps, and stop-loss conditions.

Decision Architect 兼容 **DeepSeek Harness（DSH，含 DSH + Claude Provider）**与 **Claude Code**，适用于架构演进、自研与采购、系统重构、产品定制和技术债取舍。它不替用户拍板，而是帮助团队补齐关键事实、识别致命假设、比较候选方案，并提前约定验证标准与退出条件。

## 为什么需要它

技术团队通常不是“没有方案”，而是方案越来越多，却始终难以回答：为什么选它、凭什么相信它、失败后什么时候停止。

| 常见问题 | 根因 | Decision Architect 的处理方式 |
| --- | --- | --- |
| 评审会反复争论，各方都有道理 | 缺少共同评价维度，硬约束没有先行检查 | 先确认目标、约束和否决条件，再比较方案 |
| 文档看起来完整，实施后才暴露问题 | 隐含假设、不可逆成本和二阶影响未被压测 | 区分事实与假设，进行反方推演和红队检查 |
| 直接问大模型，只得到正确但空泛的原则 | 背景不足仍强行回答，缺少证据边界 | 关键背景缺失时先澄清，并保留悬置事项 |
| 决策通过后，执行逐渐走样 | 缺少责任角色、验收产物和回退条件 | 把结论转化为行动、验收和止损记录 |

它的优势不是“模型更聪明”，也不是“保证做出正确决策”，而是**把同一个模型的回答约束成一套可检查、可评审、可复盘的过程**。

## 核心能力

- **决策前检查**：补齐预算、期限、资源、底线等关键前提。
- **同标准比较**：说明推荐项、被否决项及各自成立的前提，而非只罗列优缺点。
- **假设压测**：主动寻找方案失效方式，检查不可逆成本和二阶影响。
- **行动与止损**：输出责任角色、验收产物、回退动作、止损线和悬置事项。
- **按需使用方法**：根据问题选择少量整合视图和原语，避免机械套用全部思维模型。

每次决策形成四项结果：

1. **核心决策结论**：推荐什么、不推荐什么，以及结论依赖的前提。
2. **分步行动流程**：前置条件、责任角色、验收产物和异常回退方式。
3. **止损线与底线约束**：不可突破的边界，以及必须停止或回退的触发条件。
4. **需暂缓观察的悬置项**：等待什么信号、观察多久，以及不同信号对应的动作。

## 方法来源与证据边界

本项目不是凭空堆砌术语，也不把“方法有出处”当作“插件有效”的证明。主要借鉴关系如下：

| 可核查的外部方法 | 本项目借鉴的内容 |
| --- | --- |
| [架构决策记录（ADR）](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | 保存背景、结论与后果，使决策可追溯；止损线等字段是本项目扩展 |
| [PreMortem](https://hbr.org/2007/09/performing-a-project-premortem) 与[前瞻后见研究](https://doi.org/10.1002/bdm.3960020103) | 先假设失败，再生成失败路径和防御动作 |
| [Discovery-Driven Planning](https://hbr.org/1995/07/discovery-driven-planning) | 显式记录假设，在里程碑验证证据，再调整投入；并非完整实现该方法 |
| [Meadows 的系统杠杆点](https://www.donellameadows.org/wp-content/userfiles/Leverage_Points.pdf) | 检查反馈回路、时间延迟和干预点；并未建立校准过的系统模型 |
| [Gentner 的结构映射](https://onlinelibrary.wiley.com/doi/abs/10.1207/s15516709cog0702_3) | 类比时映射关系结构，并标出不可迁移的边界 |
| [英国国防部 Red Teaming Handbook](https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf) | 挑战假设和寻找替代解释；模型自我反驳不等于独立红队 |

**“经政史哲军”五维框架、8 种整合方式、14 个原语和四板块输出，是本项目自行整理的提示词工程结构，不是学界公认理论，也不是古籍原意的复原。** 相关数量和流程默认值用于控制输出，不是科学最优参数。完整的文献、改造关系和限制见[方法来源、改造关系与证据边界](docs/methodology.md)。

当前验证覆盖安装、配置挂载、静态检查与 CI；静态评测样例不是效果实验。**目前没有对照研究证明本插件能提高决策正确率、项目成功率或收益。** 外部方法的研究结果也不能自动转移到大模型插件上。

## 快速开始

### 在 DSH 中安装

直接从 GitHub 安装：

```bash
dsh plugin --profile web add https://github.com/g-wellsa/dsh-plugin-decision-architect.git
```

或从本地目录安装：

```bash
git clone https://github.com/g-wellsa/dsh-plugin-decision-architect.git
dsh plugin --profile web add ./dsh-plugin-decision-architect
```

`web` 是示例 profile，请替换成你的实际配置名。插件通过 `cordis.patch.yml` 将本包的 `skills/decision-architect/` 注册为独立技能目录，不需要单独构建或部署后端。

也可以不安装完整插件，只将 `skills/decision-architect/` 复制到项目或全局 DSH skills 目录，由 `dsh-skill-filesystem` 加载。

### 在 Claude Code 中使用

将本目录作为本地插件加载，或者只安装技能。macOS / Linux 可使用：

```bash
git clone https://github.com/g-wellsa/dsh-plugin-decision-architect.git
mkdir -p ~/.claude/skills
cp -R ./dsh-plugin-decision-architect/skills/decision-architect ~/.claude/skills/
```

Claude Code 的端到端加载尚未像 DSH 一样完成自动化验证，具体差异见[验证状态](#验证状态)。

### 发起一次决策评审

```text
/decide 描述你的真实决策、候选方案、时间窗口和关键约束
```

尽量提供决策目标、候选方案、团队与资源约束、时间窗口、已确认事实，以及最大可承受损失。预算、期限或底线等关键前提缺失时，插件会先提出少量澄清问题。

## 示例

**输入：**

```text
/decide 我们是一个 6 人后端团队，维护日活 5 万的单体 SaaS。模块之间耦合越来越严重，技术总监希望直接拆成 8 个微服务。我应该支持还是反对？请给出验证步骤和止损条件。
```

**输出摘要：**

- **核心结论**：不建议直接拆成 8 个微服务。先验证代码边界和数据耦合是否才是主要根因，优先推进模块化单体，再选择确有独立扩缩容需求的模块试点拆分。
- **首轮行动**：梳理跨模块调用与连表查询，明确模块边界，选择一个高负载、低耦合模块试点，并用预先约定的指标验证。
- **止损约束**：如果试点没有改善目标指标，或者运维负担明显超过团队余量，则暂停继续拆分，回到模块边界治理。
- **悬置事项**：独立扩缩容需求、团队运维能力和数据库拆分成本尚需真实数据验证。

## 适用边界

**适合：**架构演进、重大技术选型、自研/采购/外包取舍、重构与技术债优先级、大客户定制与产品标准化冲突，以及需要形成评审材料的复杂决策。

**不适合：**日常闲聊、简单代码修改、信息查询、翻译和文档整理；也不能替代法律、医疗、投资等专业人士，或在缺少真实背景时提供确定性保证。

这些流程设计不等于已经证明能够提高决策正确率。实际价值仍需通过相同输入的对照案例、真实评审采用情况和重复使用行为验证。

## 工作原理与项目结构

总体架构、技能执行时序和案例 UML 见[架构图与案例 UML](docs/architecture-and-uml.md)。

```text
.
├── .claude-plugin/plugin.json    # Claude Code 插件元数据
├── .github/                      # CI 与社区模板
├── commands/decide.md            # /decide 命令
├── cordis.patch.yml              # DSH/Cordis 技能挂载配置
├── docs/                         # 架构、案例与项目计划
├── scripts/                      # 无额外依赖的仓库验证脚本
├── src/index.ts                  # DSH/Cordis 插件入口
└── skills/decision-architect/
    ├── SKILL.md                  # 决策总控协议
    ├── references/               # 原语、整合视图、五维管线与案例
    └── evals/                    # 静态评测样例
```

## 验证状态

- 配置 JSON、关键路径、文档链接和发布包内容可通过 `npm test` 与 `npm run pack:check` 检查。
- 已在隔离的 DSH `0.2.2-rc.5` 环境中完成本地目录及 GitHub 精确提交安装，并通过 `--dump-config` 确认 `decision-architect-skills` 能挂载本包技能目录。
- CI 会重复执行静态检查、发布包检查和 DSH 安装冒烟测试。
- Claude Code 端到端加载及模型行为评测仍需持续验证；安装成功不等同于决策质量证明。

## 数据与隐私

插件本身不收集遥测数据，也不要求部署独立后端。输入内容仍由你使用的 DSH、Claude Code 及相应模型服务按其隐私策略处理。

请勿在 Issue、PR、评测样例或公开反馈中提交商业秘密、个人信息、访问令牌和未脱敏的客户资料。

## 参与贡献

欢迎改进触发边界、补充可脱敏的真实决策案例、修正文档，或完善不同宿主上的验证。开始前请阅读[贡献指南](CONTRIBUTING.md)；安全问题请遵循[安全政策](SECURITY.md)，不要通过公开 Issue 报告漏洞。

版本变化记录在[变更日志](CHANGELOG.md)中。

## 开源许可

本项目基于 [MIT License](LICENSE) 开源。你可以自由使用、修改和分发，但需保留版权与许可证声明；软件按“原样”提供，不附带担保。
