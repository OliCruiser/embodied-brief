window.__registerBriefIssue && window.__registerBriefIssue("2026-11-27", {
  "date": "2026-11-27",
  "issue_no": "NO.01 · 2026.11.27",
  "editor_headline": "把重器做轻、边界做宽：程序灵巧手与 25ms 世界模型",
  "editor_deck": "前期批次归档（11/23–11/24）：编码智能体写灵巧手程序、32 个隐 token 跑出 25ms WAM 与视触觉底座。",
  "route_focus": "灵巧与跨本体 / World Model · WAM / 力控触觉",
  "source_window": "arXiv 前序批次 (11/23–11/24) · Hugging Face Daily Papers",
  "lead_papers": [
    {
      "arxiv_id": "2611.33144",
      "title": "PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents",
      "authors_short": "Feixiang Ruan, Guodong Lv 等",
      "affiliation": "北大 · 同济 · NUS · NVIDIA",
      "route": "灵巧与跨本体",
      "verdict_title": "零示教写程序，双 22 自由度灵巧手 30 分钟学弹琴",
      "pain": "灵巧手缺高质量示教：视频重定向不准、遥操作缺力反馈、外骨骼太贵且无法规模化。",
      "bet": "让多个编码智能体在仿真里并行试错摸出技能函数，再蒸馏成一个纯 Python 程序策略并在随机布局下打磨抗噪。",
      "io_spec": "任务描述 + 仿真环境反馈 → 多轮代码搜索蒸馏 → 双臂 22-DoF 灵巧手程序策略",
      "fig_path": "issues/media/2026-11-27/2611.33144.png",
      "fig_guide": "看图：左上“探索-蒸馏-精炼”三步转出冻结程序，右下横跨 12 种灵巧手型验证，Bench2Dex 拿 72.9 第一。",
      "grounding": "真机+仿真 (双 22-DoF 灵巧手 · DexJoCo 81%)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.33144",
      "pdf_url": "https://arxiv.org/pdf/2611.33144",
      "code_url": "https://github.com/DAGroup-PKU/PyRUA-Lean/tree/dex",
      "project_url": "https://vme0522.github.io/PyRUA-Dex/"
    },
    {
      "arxiv_id": "2611.31740",
      "title": "LeanWAM: Learning Latent World Action Models from Frozen Video Models",
      "authors_short": "Shaolong Li, Hongze Fu, Joyce Chai 等",
      "affiliation": "密歇根大学",
      "route": "World Model · WAM",
      "verdict_title": "不画视频只抽 32 个隐 token，25ms 跑赢大 WAM",
      "pain": "现有 WAM 硬把庞大视频生成器改造成“边画未来视频边吐动作”，训练烧卡且推理动辄数百毫秒卡成 PPT。",
      "bet": "冻结视频大模型，先训“未来抽取器”压出 32 个兼顾几何与语义的预测 token，二阶段直接蒸馏进 1.4B 轻量化策略。",
      "io_spec": "当前视觉观测 → 1.4B 策略预测 32 隐 token + 动作块 → A100 单步 25.1ms",
      "fig_path": "issues/media/2026-11-27/2611.31740.png",
      "fig_guide": "看图：右上角是又慢又重的传统 WAM 气泡，左上角紫点 LeanWAM 推理压进 25ms，成功率反超一截。",
      "grounding": "真机+仿真 (LIBERO · RoboTwin 2.0)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.31740",
      "pdf_url": "https://arxiv.org/pdf/2611.31740",
      "code_url": "https://github.com/shaolonl-16/LeanWAM-code",
      "project_url": "https://shaolonl-16.github.io/leanwam/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2611.32016",
      "title": "RoboHarness-RL: Agentic Reinforcement Learning for VLM-Based Robot Manipulation",
      "authors_short": "Liyang Li, Mingyu Liu, Chunhua Shen 等",
      "affiliation": "浙江大学 CAD&CG 国家重点实验室",
      "route": "RL 后训练",
      "verdict_title": "9B 小模型也能调度：多轮结果 RL 戒掉死循环重试",
      "pain": "把前沿闭源大模型换成 9B 开源 VLM 跑工具编排，出错后只会傻傻重复同一条失败调用直到耗光步数。",
      "bet": "从成功轨迹 SFT 起步，接着在精简上下文的 LiteHarness 里做多轮 GRPO 强化学习，把重复无效调用压低 4 倍。",
      "io_spec": "紧凑记忆上下文 + 工具反馈 → Qwen3.5-9B 多轮 GRPO → 机械臂原子工具调用",
      "fig_path": "issues/media/2026-11-27/2611.32016.png",
      "fig_guide": "看图：右侧实拍对照很直观——SFT 夹爪高度不够连撞 92 步失败，RL 版第 12 步就自己改写抓取策略过关。",
      "grounding": "仿真基准 (LIBERO-Pro 73.3% · RoboTwin 2.0)",
      "code_status": "代码已开源 (HF+10)",
      "abs_url": "https://arxiv.org/abs/2611.32016",
      "pdf_url": "https://arxiv.org/pdf/2611.32016",
      "code_url": "https://github.com/aim-uofa/RoboHarness-RL",
      "project_url": "https://aim-uofa.github.io/RoboHarness-RL/"
    },
    {
      "arxiv_id": "2611.30907",
      "title": "DexLatentWorld: 3D Cross-Embodiment Latent Action World Models for Zero-Shot Robotic Manipulation",
      "authors_short": "Vinay Udit Mohan 等",
      "affiliation": "帝国理工学院 DexLab",
      "route": "灵巧与跨本体",
      "verdict_title": "只学点云不认关节：3D 隐动作零样本迁去新灵巧手",
      "pain": "带动作标签的轨迹太贵，而且世界模型学完只认原厂机械臂自由度，换个夹爪或灵巧手立刻失效。",
      "bet": "在无动作标签的人类操作点云上用对比学习对齐跨本体隐动作，MPC 直接搜隐动作再由点云形变反推关节指令。",
      "io_spec": "3D 点云观测 → MPC 搜索统一隐动作 → 粒子未来点云 → 逆推未见本体控制",
      "fig_path": "issues/media/2026-11-27/2611.30907.png",
      "fig_guide": "看图：左列从人手和重定向点云抽象出统一几何位移，右列直接迁移到夹爪和全新五指灵巧手真机。",
      "grounding": "真机+仿真 (未知灵巧手 50 次 86%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.30907",
      "pdf_url": "https://arxiv.org/pdf/2611.30907",
      "project_url": "https://vinaymohan0409.github.io/DexLatentWorld/"
    },
    {
      "arxiv_id": "2611.32476",
      "title": "ViTacLab: Physically Consistent Visuo-Tactile Simulation, Benchmarking, and Representation Learning",
      "authors_short": "Linjing You, Zeming Yang, Hengshuang Zhao, Ruihai Wu 等",
      "affiliation": "港大 · 蚂蚁 · 北大 · 浙大 · UC Berkeley",
      "route": "力控与触觉",
      "verdict_title": "2482 FPS 物理对齐视触觉仿真，切向力误差压至 0.53N",
      "pain": "现有视触觉仿真器为了 GPU 并行往往牺牲接触物理真实性，切向滑移力瞎算，基准还清一色只有两指夹爪。",
      "bet": "把三模态触觉原语锚定到 PhysX 接触求解器修正刚度与滑移锥，用共享码本 VQ-VAE 对齐力阵列与触觉图像。",
      "io_spec": "物理接触求解 + 多指传感器位姿 → 256 并行 2482 FPS → 共享触觉表征与策略",
      "fig_path": "issues/media/2026-11-27/2611.32476.png",
      "fig_guide": "看图：左中右三栏分别打通 PhysX 力滑移对齐、两指/灵巧手/双臂基准，以及异构触觉融合。",
      "grounding": "真机标定+仿真 (力误差 2.31N→0.42N)",
      "code_status": "论文刚发布",
      "abs_url": "https://arxiv.org/abs/2611.32476",
      "pdf_url": "https://arxiv.org/pdf/2611.32476"
    },
    {
      "arxiv_id": "2611.32238",
      "title": "Boundary-Aware Policy Learning for Agent-Orchestrated Robot Manipulation",
      "authors_short": "Kaipeng Fang, Yuhao Wang, Jingkuan Song 等",
      "affiliation": "电子科大 · 上海 AI Lab · 同济",
      "route": "Agentic · Harness",
      "verdict_title": "Agent 喊不动底层策略？先把“交接边界”显式撑宽",
      "pain": "上层 Agent 和底层动作策略各自都不差，却一交接就掉链子——Agent 把手停在底层策略没见过的偏僻起手区。",
      "bet": "只在接触段多起手位姿上显式微调出宽而明确的“交接协议区”，再挑成功系统轨迹反扩边界，让 Agent 早早交班省钱。",
      "io_spec": "多起手接触段微调 → 显式交接边界协议 → RoboTwin 2.0 冲上 98.4% (省 41% API)",
      "fig_path": "issues/media/2026-11-27/2611.32238.png",
      "fig_guide": "看图：(a) 窄且黑盒的交接边界一偏就死，(b)(c) 把绿区撑宽后 Agent 提前交棒，右下 API 费直降 41%。",
      "grounding": "仿真基准 (RoboTwin 2.0 98.4% · RoboDojo)",
      "code_status": "项目页已开 (HF+8)",
      "abs_url": "https://arxiv.org/abs/2611.32238",
      "pdf_url": "https://arxiv.org/pdf/2611.32238",
      "project_url": "https://kaipengfang.github.io/bapl-agentic-manip/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM 算力通胀预警：真需要每步动作都先画一段 HD 视频吗？",
      "platform_source": "公开检索聚合（社区讨论）",
      "heat_label": "轻量化共识",
      "hot_take": "不少实验室复现视频动作模型时被数百毫秒推理时延劝退，认为真机闭环根本等不起每步重绘视频帧。",
      "sober_note": "密歇根大学 LeanWAM 用实测反击：只需 32 个对齐几何与语义的隐 token 蒸馏成 1.4B 策略，25ms 跑赢大视频模型。",
      "source_url": "https://arxiv.org/abs/2611.31740"
    },
    {
      "topic_title": "灵巧手缺数据困局：Coding Agent 写程序 vs 人类遥操作",
      "platform_source": "公开检索聚合（小红书 / 论坛）",
      "heat_label": "路线对照",
      "hot_take": "小红书硬件和具身博主常吐槽双臂灵巧手遥操作设备贵、没力反馈，普通课题组根本攒不起万条示范。",
      "sober_note": "PyRUA-Dex 给了一条奇兵路子——不采人类轨迹，让编程智能体在仿真里试出模块化 Python 技能再零样本上真手。",
      "source_url": "https://arxiv.org/abs/2611.33144"
    },
    {
      "topic_title": "空间记忆导航 SuperNav-1.5 在 HF 获高票 (+20)",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +20",
      "hot_take": "浙大 zju3dv 提出用分区占据栅格挂接可复用记忆节点，替代上下文爆表的稠密场景图，并在四足真机实测。",
      "sober_note": "几何地图+语义节点混编正在成为长程跨会话导航的务实折中方案，明显比硬塞全图进 VLM 省 token。",
      "source_url": "https://huggingface.co/papers/2611.29912"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2611.32654",
      "route": "World Model · WAM",
      "title": "DexWAC: A Unified World-Actor-Critic Model for Dexterous Robot Manipulation",
      "affiliation_or_authors": "UCSD · EPFL · Galbot · 北大 · 清华",
      "one_liner": "只预测动作块终点的视觉隐态和价值，不生成中间帧也能做想象 PPO，真机 75% 胜 π0.5",
      "abs_url": "https://arxiv.org/abs/2611.32654"
    },
    {
      "arxiv_id": "2611.32665",
      "route": "端到端 VLA",
      "title": "DiffGR00T: Execution-Aware Differentiable Training for Humanoid Whole-Body VLA",
      "affiliation_or_authors": "Sichen Wu 等",
      "one_liner": "用可微世界模型替掉不可微仿真器，把全身平衡追踪误差梯度直接反传回 GR00T N1.7",
      "abs_url": "https://arxiv.org/abs/2611.32665"
    },
    {
      "arxiv_id": "2611.32260",
      "route": "灵巧与跨本体",
      "title": "EgoLoAF: Learning Humanoid Loco-Manipulation from Egocentric Demonstrations",
      "affiliation_or_authors": "Yiming Zeng 等",
      "one_liner": "无穿戴动捕、零真机遥操作，仅靠第一视角视频重建手物交互提示开源千小时数据集",
      "abs_url": "https://arxiv.org/abs/2611.32260"
    },
    {
      "arxiv_id": "2611.32642",
      "route": "灵巧与跨本体",
      "title": "BARE: Body-Aware Reflexive Evasion for Humanoid Robots",
      "affiliation_or_authors": "Zihao Li 等",
      "one_liner": "人形遇到飞来障碍不用整身大挪步，靠碰撞紧迫度缩放局部躲避动作兼顾站姿稳定",
      "abs_url": "https://arxiv.org/abs/2611.32642"
    },
    {
      "arxiv_id": "2611.31782",
      "route": "力控与触觉",
      "title": "Many Senses, One World: Learning Hierarchical Multimodal World Representations (HiMoDex)",
      "affiliation_or_authors": "Jin Yang 等",
      "one_liner": "把视觉+触觉+六维力+声音压进层级世界状态再接动作预测，真机双臂平均成功率 78.7%",
      "abs_url": "https://arxiv.org/abs/2611.31782"
    },
    {
      "arxiv_id": "2611.29912",
      "route": "灵巧与跨本体",
      "title": "SuperNav-1.5: Structured Spatial Memory For Agentic Navigation Systems",
      "affiliation_or_authors": "浙江大学 zju3dv (HF+20)",
      "one_liner": "用带节点注释的分区占据地图替代冗长场景图，跨会话导航并部署于真实四足机器狗",
      "abs_url": "https://arxiv.org/abs/2611.29912"
    }
  ]
});
