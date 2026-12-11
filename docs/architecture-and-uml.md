# Decision Architect：架构图与案例 UML 图

> 本文依据当前项目文件绘制。总体架构图反映现有实现；案例图表达 `references/04_scene_examples.md` 中的虚构场景与方案，不是客户案例或效果证明，也不表示这些业务能力已经在插件代码中实现。
>
> Mermaid 的 `flowchart` 用于表达 UML 组件、部署和活动语义；`sequenceDiagram` 用于标准 UML 时序图。

## 1. 插件总体架构图

```mermaid
flowchart LR
    U["用户"]

    subgraph HOST["宿主平台"]
        DSH["DeepSeek Harness"]
        CC["Claude Code"]
    end

    subgraph DSH_PATH["DSH 加载路径"]
        PATCH["cordis.patch.yml"]
        FS["skill-filesystem<br/>挂载 ./skills"]
        ENTRY["src/index.ts<br/>Cordis apply()"]
        LOG["启动日志<br/>技能目录与配置值"]
    end

    subgraph CLAUDE_PATH["Claude Code 加载路径"]
        MANIFEST[".claude-plugin/plugin.json"]
        CMD["commands/decide.md<br/>/decide"]
    end

    REG["技能发现与注册"]
    PROTOCOL["SKILL.md<br/>四步决策执行协议"]

    subgraph KNOWLEDGE["按需读取的参考手册"]
        R01["01：14 个解题原语<br/>与红队纠偏"]
        R02["02：8 种知识整合视图"]
        R03["03：经哲史军政<br/>五位一体管线"]
        R04["04：虚构场景示例<br/>输出格式校准"]
    end

    EVAL["evals/<br/>触发与红队静态样例"]
    OUTPUT["四板块交付物<br/>核心结论 / 行动流程<br/>止损约束 / 悬置事项"]

    U --> DSH
    U --> CC
    U --> CMD

    DSH --> PATCH
    PATCH --> FS
    FS --> REG
    DSH --> ENTRY
    ENTRY -. "ready 时仅记录日志" .-> LOG

    CC --> MANIFEST
    MANIFEST --> REG
    MANIFEST --> CMD

    CMD --> PROTOCOL
    REG --> PROTOCOL

    PROTOCOL --> R01
    PROTOCOL --> R02
    PROTOCOL -. "重大决策按需读取" .-> R03
    PROTOCOL -. "初次运行可校准格式" .-> R04
    EVAL -. "离线评测，不参与运行时推理" .-> PROTOCOL

    PROTOCOL --> OUTPUT
```

### 架构要点

- **DSH 的技能加载由 `cordis.patch.yml` 和 `skill-filesystem` 承担**；当前 `src/index.ts` 不负责注册技能。
- **Claude Code 通过 `.claude-plugin/plugin.json` 发现技能与命令**。
- `SKILL.md` 是运行时总控入口，参考手册按需加载，避免每次把全部方法放进上下文。
- `evals/` 当前是静态测试数据，不是运行时组件，也不是已经可执行的测试系统。
- 插件本身不保存决策状态、不连接外部数据库，也不主动执行商业或工程动作。

## 2. 技能执行 UML 时序图

```mermaid
sequenceDiagram
    autonumber
    actor U as 用户
    participant H as DSH / Claude Code
    participant T as 技能触发入口
    participant S as decision-architect
    participant R as references/

    U->>H: 提交问题，或调用 /decide
    H->>T: 匹配技能描述与命令

    alt 闲聊、简单翻译、常规修 Bug 等不适用场景
        T-->>U: 不加载决策框架，按普通任务处理
    else 架构取舍、产品两难或重大复杂决策
        T->>S: 加载 SKILL.md
        S->>S: Step 1：判断决策类型与分析深度

        alt 缺少预算、期限、底线等关键前提
            S-->>U: 提出 2～3 个澄清问题
            U-->>S: 补充决策背景
        end

        S->>R: 读取 01 原语手册与 02 整合视图
        R-->>S: 返回适用动作与红队规则

        opt 商业、组织或人生重大决策
            S->>R: 追加读取 03 五位一体管线
            R-->>S: 返回经→哲→史→军→政执行要求
        end

        opt 初次运行需要格式校准
            S->>R: 参考 04 场景案例
            R-->>S: 返回示例结构与详略程度
        end

        S->>S: Step 2：选择 2～3 种视图与 2～4 个原语
        S->>S: Step 3：按需执行五位一体联动推演
        S->>S: Step 4：逐条执行典型失效红队自检
        S-->>U: 输出核心结论、行动流程、止损约束与悬置事项
    end
```

## 3. 案例一：模块化单体与局部服务拆分

**图型：UML 组件／部署语义。** 推荐方案不是立即拆成 8 个微服务，而是先建立模块与数据边界，只把确有独立运行需求的边缘模块作为试点拆出。

```mermaid
flowchart LR
    CLIENT["Web / API 客户端"]

    subgraph APP["模块化单体：优先部署单元"]
        API["统一 API 入口"]
        MA["核心业务模块 A<br/>独立目录与内部接口"]
        MB["核心业务模块 B<br/>独立目录与内部接口"]
        JOB["异步任务模块<br/>模块内调用"]
    end

    subgraph DB["核心数据库：保持边界"]
        SA["逻辑 Schema A"]
        SB["逻辑 Schema B"]
    end

    PILOT["独立异步服务<br/>可选的单模块试点"]

    CLIENT --> API
    API --> MA
    API --> MB
    API --> JOB

    MA -->|"仅访问本模块数据"| SA
    MB -->|"仅访问本模块数据"| SB
    JOB -->|"按明确接口读写"| SB

    JOB -. "仅在独立扩缩容等条件成立时拆出" .-> PILOT
```

### 关键约束

- 禁止跨模块直接读写对方数据表。
- 先验证代码和数据库耦合，不能把“物理拆服务”当作解耦本身。
- 独立服务试点必须有预先约定的性能、交付或运维验收指标。
- 如果试点收益不足或运维负担超过团队余量，停止继续拆分。

## 4. 案例二：单套代码的多租户动态工作台

**图型：UML 时序图。** 核心是通过统一渲染器、租户配置和企业模板满足不同客户，而不是建立两个前端分支。

```mermaid
sequenceDiagram
    autonumber
    actor A as 企业管理员
    actor L as 大客户用户
    actor S as 中小企业用户
    participant CS as 实施 / 客户成功
    participant CFG as 租户与权限配置
    participant UI as 单套前端工作台
    participant R as 动态卡片渲染器
    participant SLOT as 标准组件插槽

    A->>CS: 选择“大型企业标准模板”
    CS->>CFG: 保存租户级 JSON 配置
    Note over CS,CFG: 配置字段与卡片开关，不修改前端源代码

    L->>UI: 打开工作台
    UI->>R: 请求当前租户视图
    R->>CFG: 读取租户、角色与权限配置
    CFG-->>R: 返回高级经营看板及 12 个字段配置
    R->>SLOT: 装载高级卡片与核心默认组件
    SLOT-->>R: 返回统一组件实例
    R-->>L: 展示集团管理视图

    S->>UI: 打开工作台
    UI->>R: 请求当前租户视图
    R->>CFG: 读取默认配置
    CFG-->>R: 返回核心常驻指标与折叠的高级入口
    R->>SLOT: 装载默认组件
    SLOT-->>R: 返回同一套组件实例
    R-->>S: 展示低认知负荷的简洁视图

    Note over UI,SLOT: 平台研发维护单套代码与插槽协议<br/>实施团队交付配置，不建立客户专属前端分支
```

### 关键约束

- 大客户和中小企业共享同一套前端代码。
- 定制字段必须进入通用 Schema 和标准插槽协议。
- 大客户模板可以预置并一键启用，避免把配置工作转嫁给客户。
- 上线后持续观察字段使用率，低效字段按预先约定的规则下线。

## 5. 案例三：创业合伙的阶梯式入局活动图

**图型：UML 活动语义。** 该图表达案例中的风险验证过程，不构成通用法律、投资或股权建议。

```mermaid
flowchart TD
    START([开始]) --> A["核查竞业、知识产权、资金与全职机会成本"]
    A --> B["保留现有工作<br/>进行第 1～4 周低成本 MVP 验证"]
    B --> C["由行业合伙人携带原型<br/>验证真实客户付费意愿"]
    C --> D{"是否获得第三方客户<br/>真实回款或定金？"}

    D -- "否" --> E{"是否到达预设观察截止点？"}
    E -- "否" --> C
    E -- "是，例如第 60 天" --> F["停止入局<br/>不辞职、不注入资金"]
    F --> END_STOP([结束：按止损条件退出])

    D -- "是" --> G["重新谈判<br/>资金股与人力股分开定价"]
    G --> H["明确拿单回款与产品交付责任<br/>约定退出机制和双方股权成熟期"]
    H --> I{"股东协议及必要文件<br/>是否完成并满足底线？"}

    I -- "否" --> J["暂停流程<br/>不辞职、不打款"]
    J --> END_PAUSE([结束：暂停或终止交易])

    I -- "是" --> K["再办理离职<br/>并按约定分批注入资金"]
    K --> L["持续跟踪客户、回款、交付与资金指标"]
    L --> M{"是否触发事前约定的退出红线？"}
    M -- "否" --> L
    M -- "是" --> N["执行约定的撤退或止损动作"]
    N --> END_EXIT([结束：退出或重组方案])
```

### 关键约束

- 在真实第三方客户付款之前，不辞职、不投入约定的大额资金。
- 先验证客户付费，再讨论扩大投入，避免把人脉直接当作订单。
- 资金贡献和全职人力贡献分开定价。
- 权责、回款验收、退出机制和股权成熟期必须在重注前明确。
- 等待必须有截止日期，不能以“继续观察”为名无限拖延。

## 6. 图之间的关系

```mermaid
flowchart LR
    ARCH["总体架构图<br/>插件如何被加载"] --> SEQ["执行时序图<br/>技能如何完成一次决策"]
    SEQ --> C1["案例一<br/>工程组件与部署边界"]
    SEQ --> C2["案例二<br/>多角色产品交付时序"]
    SEQ --> C3["案例三<br/>重大决策活动与退出分支"]
```

这五张业务图分别回答：**系统由什么组成、运行时如何交互、工程方案如何部署、产品方案如何协同、重大决策如何推进和退出。**
