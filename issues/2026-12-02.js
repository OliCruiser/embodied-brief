window.__registerBriefIssue && window.__registerBriefIssue("2026-12-02", {
  "date": "2026-12-02",
  "issue_no": "NO.04 · 2026.12.02",
  "editor_headline": "外壳接管炼丹炉，单条人视频与黑盒蒸馏逼近 90%",
  "editor_deck": "今日 8 篇精选与 8 条快讯：Harness² 自主训技能超百条示教，ATLAS、RAPID 与 WB-RSI 三路突破人形。",
  "route_focus": "Agentic · Harness / 人形全身 / 触觉闭环 / RL 后训练",
  "source_window": "arXiv 最新批次 (11/27–11/30) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2611.41846",
      "title": "Harness²: Building Robotic Harnesses with a VLM Harness for Fine-Grained Manipulation",
      "authors_short": "Zekai Li, Jiayi Yu, Jinlu Zhang 等",
      "affiliation": "清华 · 北大 · 北航 · 上交 · 南开 · 银河通用 (Galbot)",
      "route": "Agentic · Harness",
      "verdict_title": "编码外壳自己炼丹：零真机示教插拔超 100 条 VLA",
      "pain": "现有 Agent 只会改提示词与通用分割工具，但毫米级对齐与高速接触控制写不出代码，仍需人工逐任务训模型。",
      "bet": "用外层编码智能体在仿真逐段试错定位瓶颈：缺控制就用 RL 蒸馏 VLA 技能，缺精度就训关键点定位器交 VLM 调度。",
      "io_spec": "三路 RGB+本体 → 冻结 VLM 路由 (脚本 / KPNet / π0.5 技能) → 双臂控制",
      "fig_path": "issues/media/2026-12-02/2611.41846.png",
      "fig_guide": "看图：中央双环外层 Claude 滚推找断链重训工具，内层 Astra 零样本上真机提速 15 倍。",
      "grounding": "真机+仿真 (双臂 ARX X5 零样本 9/10 · RoboDojo 69.0%)",
      "code_status": "项目页已开 (HF+13)",
      "abs_url": "https://arxiv.org/abs/2611.41846",
      "pdf_url": "https://arxiv.org/pdf/2611.41846",
      "project_url": "https://galaxygeneralrobotics.github.io/Harness-2/"
    },
    {
      "arxiv_id": "2611.39194",
      "title": "ATLAS: Agentic Harness for Whole-Body Intelligence from Human Video",
      "authors_short": "Junli Ren, Kaixiang Yao, Junfeng Long 等",
      "affiliation": "UC Berkeley · NVIDIA · 香港大学 · Stanford",
      "route": "灵巧与跨本体",
      "verdict_title": "一条人视频+在线快慢学习，无 VLA 跑通下楼捡袋",
      "pain": "人形全身 VLA/WAM 动辄要海量遥操和仿真重训，而直接回放人类视频参考又因物体位置与跟踪误差摸不准接触点。",
      "bet": "先由智能体按目标几何平移人类动作参考给冻结追踪器，再靠在线基于模型 RL 补手端误差并借重放迭代感知。",
      "io_spec": "1 条人视频+指令+机载 RGB-D → 编辑参考+在线误差修正 → 全身追踪",
      "fig_path": "issues/media/2026-12-02/2611.39194.png",
      "fig_guide": "看图：G1 全程纯机载感知下楼抓薯片袋，首抓落空后原地重试 4 次并在线学准落点。",
      "grounding": "真机+仿真 (Unitree G1 25%→63% · SIMPLE 29/28/30)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.39194",
      "pdf_url": "https://arxiv.org/pdf/2611.39194",
      "project_url": "https://atlas-humanoid.github.io"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2611.41658",
      "title": "RAPID: Architecture-Agnostic Post-Training for Real-World Humanoid Manipulation",
      "authors_short": "Kun Song, Luyao Zhang, Wenqi Ge 等",
      "affiliation": "香港大学 · 逐际动力 (LimX) · TU Delft",
      "route": "RL 后训练",
      "verdict_title": "不看老师权重单卡训 1 小时，人形真机 20%→89.7%",
      "pain": "十亿级 VLA/WAM 与混合智能体在真机一换场景就掉点，但闭源或异构导致无法端到端反传，微调算力也扛不住。",
      "bet": "只把大模型当黑盒动作查询器，经离线蒸馏、同策略接管遮罩对齐，再用分块 IQL 结合人类全身微调超越老师。",
      "io_spec": "多视角 RGB+43D 关节 → 黑盒蒸馏与接管纠偏 → 49D 紧凑全身动作块",
      "fig_path": "issues/media/2026-12-02/2611.41658.png",
      "fig_guide": "看图：左柱把臃肿黑盒老师压进轻量化学生，推理算力降 98.68%；右栏四项真机全通。",
      "grounding": "真机实测 (LimX Oli + BrainCo 灵巧手 · 20.5%→89.7%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.41658",
      "pdf_url": "https://arxiv.org/pdf/2611.41658",
      "project_url": "https://song-kun.github.io/RAPID/"
    },
    {
      "arxiv_id": "2611.41697",
      "title": "WB-RSI: Recursive Self-Improvement for Humanoid Whole-Body Manipulation through World-Model Planning and Active Perception",
      "authors_short": "Yutian Zhang, Siyuan Ma, Runhan Huang 等",
      "affiliation": "浙大 · 清华 · 港科大 · USC · 上交 · 上海 AI Lab",
      "route": "自改进 · RSI",
      "verdict_title": "主动转腰找目标+失败入库，G1 不改权重进化到 90%",
      "pain": "现有人形策略部署即定型，且常因物体在视角外盲目伸手，每次全盘叫大模型又太慢太贵。",
      "bet": "在冻结 SONIC 上搭自进化外壳：先主动扭腰验清几何，本地用世界模型挑动作，轮间把成败与恢复固化成技能库。",
      "io_spec": "目标+机载 RGB-D+状态 → 记忆检索/主动观测/世界模型选优 → 全身指令",
      "fig_path": "issues/media/2026-12-02/2611.41697.png",
      "fig_guide": "看图：三栏闭环在冻结模型外积累成功技能与避坑记忆，10 轮仿真满百且少调 85.7% 大模型。",
      "grounding": "真机+仿真 (Unitree G1 五任务 90% · 仿真 10 轮 100%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.41697",
      "pdf_url": "https://arxiv.org/pdf/2611.41697",
      "project_url": "https://ytydt-reuz.github.io/WB-RSI-Website/"
    },
    {
      "arxiv_id": "2611.40244",
      "title": "QuadArm-VLA: Shaping Vision-Language-Action Systems for General Quadrupedal Whole-Body Loco-Manipulation",
      "authors_short": "Zhiming Xu, Xu Li, Yi Zou 等",
      "affiliation": "CMU · 北邮 · XYZ Embodied AI · BAAI",
      "route": "灵巧与跨本体",
      "verdict_title": "发现与执行拆两套控制，机器狗背臂 VLA 进度 91%",
      "pain": "四足带臂没有人类动捕可重定向，而拿整套全身末端 RL 接口直接喂给开环 VLA，又因跟踪延迟抓不准物体。",
      "bet": "先用全身 RL 发现臂身协同并做 VR 遥操，再拆成机械臂关节 PD 加腿部俯仰滚转追踪器，让 π0.5 预测结构化接口。",
      "io_spec": "前视/腕部图+指令 → π0.5 预测 11D 结构接口 → 臂 PD 与腿部协调控制",
      "fig_path": "issues/media/2026-12-02/2611.40244.png",
      "fig_guide": "看图：中心与四周展示 Go2+ARX X5 擦白板、拉抽屉、推箱与移动搬运，结构接口减 34% 误差。",
      "grounding": "真机+仿真 (Unitree Go2 + ARX X5 · 五任务 91%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.40244",
      "pdf_url": "https://arxiv.org/pdf/2611.40244",
      "project_url": "https://quadarm-vla.github.io/"
    },
    {
      "arxiv_id": "2611.38170",
      "title": "RT²C: Closing the Tactile Feedback Loop in Real-Time Chunking for Dexterous Manipulation",
      "authors_short": "Xingyu Ji, Tutian Tang, Wanli Xing 等",
      "affiliation": "上海交大 · Sharpa · 上海 AI Lab · 中科大",
      "route": "力控与触觉",
      "verdict_title": "块内滑窗反身去噪+块间重放，灵巧双臂触觉闭环 76.5%",
      "pain": "异步实时分块 (RTC) 推理期间动作已按实时触觉微调，新动作块仍按旧前缀接管，交界处必跳变甚至捏碎物体。",
      "bet": "冻结主干旁挂轻量触觉模块，块内阶梯加噪按步融入指尖力反馈；新块交接前先用延迟期触觉日志重放对齐。",
      "io_spec": "主干干净块+KV 缓存+指尖触觉/力矩流 → 滑窗去噪与重放对齐 → 关节目标",
      "fig_path": "issues/media/2026-12-02/2611.38170.png",
      "fig_guide": "看图：上方滑窗每拍吸纳新触觉，下方 Replay 把等待期反馈补进新块，捏蓝莓/抽卡涨 15–20 点。",
      "grounding": "真机实测 (Sharpa North 22-DoF 触觉手 · 10 任务 76.5%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.38170",
      "pdf_url": "https://arxiv.org/pdf/2611.38170",
      "project_url": "https://jxyjxyw.github.io/RT2C"
    },
    {
      "arxiv_id": "2611.41252",
      "title": "ReCal-VLA: Sample-Efficient VLA Reinforcement Learning via Replay-Calibrated World-Model Mixing",
      "authors_short": "Xiaowen Chang, Haoming Xu, Yiqi Deng 等",
      "affiliation": "国科大 · QYRO · 北航 · 人大 · 北理工 · 北大",
      "route": "RL 后训练",
      "verdict_title": "拿真实动作回放给世界模型打分，叠衣 RL 省 72% 回合",
      "pain": "纯靠世界模型做 VLA 强化学习容易刷出像素漏洞，纯真机或固定混采又说不清模型还能信几分、还要采多少真机。",
      "bet": "将真实与 WM 组分开归一化，再零成本把历史真机动作回放进 WM 拟合两条回归斜率，自动定权重和下轮真机占比。",
      "io_spec": "真机+WM 双源轨迹 → 分源 GRPO 归一化 + 回放优势回归调权 → VLA 更新",
      "fig_path": "issues/media/2026-12-02/2611.41252.png",
      "fig_guide": "看图：(a) 叠衣 16 秒后 WM 必漂移，(c) 动态配比仅 44 回合就到 84%，省掉 72% 真机。",
      "grounding": "真机+仿真 (双臂叠衣 84% · LIBERO +7.6pt)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.41252",
      "pdf_url": "https://arxiv.org/pdf/2611.41252",
      "project_url": "https://zhachang2.github.io/ReCal-VLA-page"
    },
    {
      "arxiv_id": "2611.40739",
      "title": "GigaWorld-Policy-0.6: Learning Dexterous Manipulation from Human Videos",
      "authors_short": "GigaWorld Team (Angyuan Ma, Boyuan Wang 等)",
      "affiliation": "GigaAI · 清华大学",
      "route": "World Model · WAM",
      "verdict_title": "7830h 人手视频对齐统一动作空间，灵巧手双榜登顶",
      "pain": "真机灵巧手遥操极少且为保安全速度慢如蜗牛，导致模仿学习既缺多样接触先验又继承了拖沓节奏。",
      "bet": "把 7830h 第一视角人手视频标成末端与重定向关节动作与真机混训，并用抽帧时间压缩目标配合在线择速提速执行。",
      "io_spec": "三视角 RGB+状态+指令 → 统一臂手空间抽帧预测 → 多速候选择优执行",
      "fig_path": "issues/media/2026-12-02/2611.40739.png",
      "fig_guide": "看图：同心圆盘展示 7830.8h 人手标注、346.4h 真机与 76.9h 仿真混训构成，双榜排名第一。",
      "grounding": "真机+仿真 (Bench2Dex 51.4% #1 · HandsOn 30.6% #1)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.40739",
      "pdf_url": "https://arxiv.org/pdf/2611.40739",
      "project_url": "https://open-gigaai.github.io/giga-world-policy/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA+WAM 混搭”进深水区：先算清视频漂移与优势对齐账",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "高热争议",
      "hot_take": "小红书与中文具身圈热议纯 VLA 缺物理因果、视频世界模型又太重易漂移，争论重心转向抽象表征与快慢协同到底谁当主干。",
      "sober_note": "内参冷思考：今日 ReCal-VLA 实测叠衣 16 秒后 WM 必视觉漂移，关键不在像素多真，而在回放校准 GRPO 优势排序，省 72% 真机。",
      "source_url": "https://arxiv.org/abs/2611.41252"
    },
    {
      "topic_title": "Harness 自主炼丹：外层编码器替人类测瓶颈训本地技能",
      "platform_source": "公开检索聚合（社区讨论）",
      "heat_label": "范式转向",
      "hot_take": "开源圈把重心从手写 Prompt 转向 Harness-RSI，密集讨论外层编码智能体能否自己改代码、调仿真 RL 并产出可复用工具。",
      "sober_note": "内参冷思考：今日清华/北大/Galbot《Harness²》把闭环跑通——Claude 逐段定位断链并训出 KPNet 与 π0.5，零真机示教反超百条基线。",
      "source_url": "https://arxiv.org/abs/2611.41846"
    },
    {
      "topic_title": "人形商业化祛魅：从“后空翻炫技”退回单卡一小时适配",
      "platform_source": "公开检索聚合（小红书风向）",
      "heat_label": "行业降温",
      "hot_take": "年末资本趋冷，小红书一线帖子普遍反感单次摆拍 Demo，焦点退回到工位良率、免遥操迁移与现场低算力快速后训练。",
      "sober_note": "内参冷思考：今天 ATLAS（一条人视频全机载上下楼捡物）和 RAPID（单卡 1h 黑盒蒸馏把 LimX Oli 拉到 89.7%）正对准这道落地卡口。",
      "source_url": "https://arxiv.org/abs/2611.41658"
    },
    {
      "topic_title": "HF 高票风向：视觉 RSI 综述 (+25) 与 Harness² (+13)",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +25 / +13",
      "hot_take": "SIGMA Lab 视觉智能体 RSI 综述以 +25 居前，Galbot《Harness²》(+13)、RoboAgentLab (+10) 与北大 Art2Sim (+3) 紧随。",
      "sober_note": "内参冷思考：社区用投票表明态度——把进化回路建在经验记忆、定位器与技能外壳上，比盲目放大单模型更接近可复用物理智能。",
      "source_url": "https://huggingface.co/papers/2611.41846"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2611.41879",
      "route": "自改进 · RSI",
      "title": "Vision in the Era of Agents: Toward Recursive Self-Improvement",
      "affiliation_or_authors": "SIGMA Lab (Shuting He 组, HF+25)",
      "one_liner": "梳理视觉智能体三级进化谱系：任务内适应、自演化与递归自改进及具身基准",
      "abs_url": "https://arxiv.org/abs/2611.41879"
    },
    {
      "arxiv_id": "2611.40464",
      "route": "World Model · WAM",
      "title": "SVA-WAM: Learning Future Representations for World Action Models via Subgoals and Visual-Action",
      "affiliation_or_authors": "Wenqi Zhu · Tiancai Wang 等",
      "one_liner": "长程子目标+以机器人为中心的视觉动作桥，LIBERO-Plus 74.8%(+21pt) 并真机验证",
      "abs_url": "https://arxiv.org/abs/2611.40464"
    },
    {
      "arxiv_id": "2611.40248",
      "route": "灵巧与跨本体",
      "title": "Holosoma-Tracker: Open, Reproducible, and Deployable Humanoid Whole-body Tracking",
      "affiliation_or_authors": "UC Berkeley · Stanford · CMU (Abbeel 等)",
      "one_liner": "850h 公开动捕训 Unitree G1 全身追踪器：代码权重全开，LIO 漂移降 5 倍",
      "abs_url": "https://arxiv.org/abs/2611.40248"
    },
    {
      "arxiv_id": "2611.41603",
      "route": "端到端 VLA",
      "title": "Two Bits per Weight, One Demo per Task: Data-Efficient W2A4 Quantization of VLA Models",
      "affiliation_or_authors": "Xuhong Qiu · Wenhui Ou 等",
      "one_liner": "每任务 1 条示教微调 W2A4 量化 OpenVLA-OFT：显存 15.8→4.99GB 且提速 3.3×",
      "abs_url": "https://arxiv.org/abs/2611.41603"
    },
    {
      "arxiv_id": "2611.39445",
      "route": "端到端 VLA",
      "title": "Rewarding Success as Risk: Auditing an Evaluator Revision in an Embodied VLA Safety Leaderboard",
      "affiliation_or_authors": "Penghao Jiang",
      "one_liner": "审计 VLA-Arena 评测四元数与高度 bug：竟把成功判成摔倒，导致 π0 与 SmolVLA 反转",
      "abs_url": "https://arxiv.org/abs/2611.39445"
    },
    {
      "arxiv_id": "2611.38172",
      "route": "力控与触觉",
      "title": "Focus4Dex: Action-Guided Visual Information Selection and Utilization for Dexterous Manipulation",
      "affiliation_or_authors": "上海交大 · Sharpa · 上海 AI Lab",
      "one_liner": "动作引导局部视觉聚焦与门控 AdaRMS 调制，真机工具与柔性操作均率 50.5% (+12.5pt)",
      "abs_url": "https://arxiv.org/abs/2611.38172"
    },
    {
      "arxiv_id": "2611.41170",
      "route": "端到端 VLA",
      "title": "Act on the Low Frequencies: Prefix Execution of Vision-Language-Action Chunks",
      "affiliation_or_authors": "Ziming Wang · Xiuyu Li 等",
      "one_liner": "免训练只传动作块低频成分加 PairGap 认证，FAST+ 码流减 29% 且长程无损",
      "abs_url": "https://arxiv.org/abs/2611.41170"
    },
    {
      "arxiv_id": "2611.39431",
      "route": "Agentic · Harness",
      "title": "RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving",
      "affiliation_or_authors": "NUS · Berkeley · Stanford 等 (HF+10)",
      "one_liner": "提出具身编码智能体 Actor/Infra/Evolver 三元分类法与可执行记忆复现平台",
      "abs_url": "https://arxiv.org/abs/2611.39431"
    }
  ]
});
