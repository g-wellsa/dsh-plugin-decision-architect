# 方法来源、改造关系与证据边界

本文回答三个问题：哪些方法有公开出处，项目对它们做了什么改造，以及现有证据能支持到哪一步。

**方法有出处，不等于本插件已经有效。** 外部文献只能解释设计灵感来源，不能替代对具体模型、具体提示词和真实使用结果的评估。

## 1. 三层内容必须分开

| 层次 | 本项目中的内容 | 能作出的声明 |
| --- | --- | --- |
| 有出处的外部方法 | ADR、PreMortem、Discovery-Driven Planning、系统杠杆点、结构映射、Red Teaming | 可以说明借鉴关系，并链接原始资料 |
| 项目自行组合的提示词框架 | 14 个解题原语、8 种整合方式、“经政史哲军”五维框架、四板块输出 | 是本项目的工程组织方式，不是学界公认理论，也不是古籍原意的复原 |
| 项目验证结果 | 安装、配置挂载、静态检查、发布包检查、CI | 只能证明工程可安装、结构可检查，不能证明决策质量提高 |

## 2. 外部来源与本项目的改造关系

### 2.1 架构决策记录（ADR）

Michael Nygard 在 2011 年的文章中提出用轻量记录保存架构决策，原始结构包括 **Title、Context、Decision、Status、Consequences**，并建议保留已经被后续决策取代的旧记录，而不是抹掉历史。[原始文章](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

- **本项目借鉴什么**：把背景、结论和后果写下来，使决策可评审、可追溯。
- **本项目改了什么**：增加候选方案、行动步骤、止损条件和悬置事项，面向对话式评审而非只保存架构结论。
- **不声称什么**：这些新增字段不是原始 ADR 的必填标准，也不因采用 ADR 形式就自动提高决策质量。

### 2.2 失败预演（PreMortem）与前瞻后见

Gary Klein 在 2007 年介绍了 PreMortem：在行动开始前，先假定项目已经失败，再让参与者生成可信的失败原因，使疑虑更容易被表达。[HBR 原文](https://hbr.org/2007/09/performing-a-project-premortem)

其相关研究基础包括 Mitchell、Russo 与 Pennington 1989 年关于 **Prospective Hindsight** 的论文，研究把未来事件当成已经发生后，人们生成解释的变化。[论文 DOI](https://doi.org/10.1002/bdm.3960020103)

Veinott、Klein 与 Wiggins 在 ISCRAM 2010 的实验中，让 178 名大学生评估虚构的校园 H1N1 计划；PreMortem 条件下，参与者对计划的信心低于对照、Pro/Con 和 Cons-only 条件。[实验论文](https://idl.iscram.org/files/veinott/2010/1049_Veinott_etal2010.pdf)

- **本项目借鉴什么**：在 `反` 原语和红队自检中，先构造失败路径，再补防御动作和触发条件。
- **不声称什么**：上述实验没有证明真实项目最终成功率提高，更没有测试本插件或大模型；不能把“降低对计划的信心”改写成“决策正确率提高”。

### 2.3 发现驱动规划（Discovery-Driven Planning）

McGrath 与 MacMillan 在 1995 年提出 Discovery-Driven Planning，强调在高不确定性业务规划中显式记录假设，并随着项目推进把假设转化为事实。[HBR 原文](https://hbr.org/1995/07/discovery-driven-planning)

- **本项目借鉴什么**：列出关键假设，在里程碑检查证据，再决定继续、调整或停止投入。
- **本项目改了什么**：将这一思想简化为提示词中的“假设—验证—止损”步骤。
- **不声称什么**：本项目没有实现原文完整的反向损益表和整套规划工具，不能把这种简化流程称为完整 DDP 实现。

### 2.4 系统反馈、延迟与杠杆点

Donella Meadows 在 1999 年的《Leverage Points: Places to Intervene in a System》中讨论了系统结构、反馈回路、延迟、信息流和干预杠杆点。[作者网站全文](https://www.donellameadows.org/wp-content/userfiles/Leverage_Points.pdf)

- **本项目借鉴什么**：`合` 原语和系统整合要求寻找反馈回路、时间延迟与可能的干预点。
- **不声称什么**：提示词画出的关系只是待验证的系统假设，不是经过数据校准的系统动力学模型；Meadows 也没有把杠杆点描述成简单、机械的万能配方。

### 2.5 类比中的结构映射

Dedre Gentner 1983 年的 Structure-Mapping 理论强调，类比应优先映射对象之间的关系及其系统性，而不只是迁移表面属性。[论文摘要与 DOI](https://onlinelibrary.wiley.com/doi/abs/10.1207/s15516709cog0702_3)

- **本项目借鉴什么**：`喻` 原语和类比整合要求建立关系映射，并显式列出不可迁移的边界。
- **不声称什么**：使用映射表不能证明类比成立，最终仍需回到目标领域的事实和证伪测试。

### 2.6 红队与假设挑战

英国国防部《Red Teaming Handbook》第三版（2021）系统讨论了假设挑战、替代视角和结构化红队方法。[手册全文](https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf)、[官方发布说明](https://www.gov.uk/government/news/new-red-teaming-handbook-published)

- **本项目借鉴什么**：要求主动寻找反例、替代解释和方案失效方式。
- **关键限制**：同一个模型检查自己的输出，**不等于由独立人员实施的 Red Team**。它没有组织独立性，也可能重复原回答中的盲点。因此文档中的“红队自检”只是模型内部的反驳提示，不应宣传为独立评审。

## 3. 项目自定义部分的边界

### 14 个原语与 8 种整合方式

它们是本项目为了控制大模型输出而整理的操作词表和组合模板。部分动作与上述外部方法有关，但“14”“8”的分类、名称、顺序和组合规则不是外部研究提出的标准体系。

其中“每次选 2～4 个原语”“选 2～3 种视图”“三步动作”等数量，是限制上下文和避免机械堆叠的**工程默认值**，不是经过实验得到的最优参数。使用时应按任务复杂度调整。

### “经政史哲军”五维框架

这是项目自定义的五个评审视角：硬约束、假设、先例、资源风险、执行权责。传统词汇在这里只是组织标签，经过现代化重释，不代表相关古籍提出了本项目的流水线或评分模型。

特别是 `references/03_five_lenses_classics.md` 中的“时机窗口、渠道／生态位、执行团队、资源冗余、对手反制”五个评分维度，是项目自定义内容，**不等同于《孙子兵法》的原始“五事七计”**。1～5 分只用于辅助排序和暴露分歧，不是概率、统计预测或经过校准的胜率。

### 四板块输出

“核心决策结论、分步行动流程、止损线与底线约束、需暂缓观察的悬置项”是项目为了便于评审和执行而设计的交付格式。它受到 ADR、假设验证和风险约束思路影响，但不是某个外部标准原样规定的格式。

## 4. 当前证据能证明什么

| 项目 | 当前状态 | 能支持的结论 |
| --- | --- | --- |
| 仓库静态检查与发布包检查 | 已实施 | 配置、关键文件、文档链接和发布内容可被重复检查 |
| 隔离 DSH 安装与配置挂载 | 已验证指定版本和提交 | 插件能在对应环境中安装并注册技能目录 |
| GitHub Actions | 已运行 | 上述工程检查可以在干净环境重复执行 |
| `evals/` 静态样例 | 已提供 | 可用于检查触发边界和输出结构，不是效果实验 |
| 同模型、同输入的直接问答基线对照 | 尚未完成 | 不能声称插件比直接提问更好 |
| 真实决策结果或长期收益研究 | 尚未完成 | 不能声称提高正确率、胜率、收入或项目成功率 |

## 5. 后续怎样验证是否真的有价值

1. **建立直接问答基线**：同一模型、同一输入，分别使用普通提问和本插件，保存完整输出。
2. **盲评而非作者自评**：隐藏输出来源，让目标用户按统一量表评价；报告评审者、样本和分歧。
3. **分别测量过程与结果**：事实错误率、来源可追溯性、关键假设覆盖、方案可执行性、止损条件可检验性分别统计，不能混成一个“专家分”。
4. **检查反效果**：记录冗长度、虚假确定感、无依据数字、过度澄清和错误否决，避免只展示成功案例。
5. **追踪真实采用**：观察建议是否进入 ADR／评审记录、验证动作是否执行、止损条件是否被使用，而不只统计安装量。
6. **谨慎解释长期结果**：真实项目成败受资源、环境和执行影响，即使长期跟踪，也不能轻易把结果全部归因于插件。

在获得这些证据前，项目定位应保持为：**一套有明确方法来源、可检查的结构化决策提示词框架，而不是已经证明有效的决策科学系统。**

## 参考文献

1. Nygard, M. (2011). [Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions).
2. Klein, G. (2007). [Performing a Project Premortem](https://hbr.org/2007/09/performing-a-project-premortem). *Harvard Business Review*.
3. Mitchell, D. J., Russo, J. E., & Pennington, N. (1989). [Back to the Future: Temporal Perspective in the Explanation of Events](https://doi.org/10.1002/bdm.3960020103). *Journal of Behavioral Decision Making*, 2(1), 25–38.
4. Veinott, E. S., Klein, G., & Wiggins, S. (2010). [Evaluating the Effectiveness of the PreMortem Technique on Plan Confidence](https://idl.iscram.org/files/veinott/2010/1049_Veinott_etal2010.pdf). *ISCRAM 2010*.
5. McGrath, R. G., & MacMillan, I. C. (1995). [Discovery-Driven Planning](https://hbr.org/1995/07/discovery-driven-planning). *Harvard Business Review*.
6. Meadows, D. H. (1999). [Leverage Points: Places to Intervene in a System](https://www.donellameadows.org/wp-content/userfiles/Leverage_Points.pdf). Sustainability Institute.
7. Gentner, D. (1983). [Structure-Mapping: A Theoretical Framework for Analogy](https://onlinelibrary.wiley.com/doi/abs/10.1207/s15516709cog0702_3). *Cognitive Science*, 7(2), 155–170.
8. UK Ministry of Defence (2021). [Red Teaming Handbook, 3rd Edition](https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf).
