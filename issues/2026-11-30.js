window.__registerBriefIssue && window.__registerBriefIssue("2026-11-30", {
  "date": "2026-11-30",
  "issue_no": "NO.02 · 2026.11.30",
  "editor_headline": "权重卷不动了：外壳编排与长程记忆决定真机上限",
  "editor_deck": "今日 7 篇精选与 8 条快讯：X-Harness 不训模型涨 42 点，世界模型补齐突发记忆与 Lean 校验。",
  "route_focus": "Agentic · Harness / World Model · WAM / 可验证控制",
  "source_window": "arXiv 最新批次 (11/25–11/27) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2611.34778",
      "title": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
      "authors_short": "Yuxiang Lai 等",
      "affiliation": "Google · Emory · UCSB 等",
      "route": "Agentic · Harness",
      "verdict_title": "同套权重换套外壳，X-Harness 不训模型稳涨 +42.8 点",
      "pain": "VLM 直接吐 3D 夹爪位姿常偏，VLA 动作丝滑却抗不住长程记忆和域漂移；混用时外壳参数上千种，靠猜极烧卡。",
      "bet": "作者赌的是：在 8 大仿真基准上跑满 47 万次 rollout、耗 2.8 万卡时总结出适配守则——按底座强弱动态配工具、代码结构和介入时机。",
      "io_spec": "VLM + 15 款 VLA/WAM 权重 → 状态机代码/视觉工具/门控介入 → +12~42.8 成功率",
      "fig_path": "issues/media/2026-11-30/2611.34778.png",
      "fig_guide": "看图：右半块拆解 8 大基准实测，灰条是裸跑 VLA，蓝色增量是无微调加装 X-Harness 后的实打实涨分。",
      "grounding": "8 大仿真基准 (470K+ rollout)",
      "code_status": "论文留仓待公开（暂 404）",
      "abs_url": "https://arxiv.org/abs/2611.34778",
      "pdf_url": "https://arxiv.org/pdf/2611.34778"
    },
    {
      "arxiv_id": "2611.35690",
      "title": "Endogenous and Exogenous Memory for World Action Models",
      "authors_short": "Zerui Gong, Marina Barannikov 等",
      "affiliation": "SenseTime · NTU S-Lab · ACE Robotics",
      "route": "World Model · WAM",
      "verdict_title": "给世界模型装“内生+突发”双记忆，真机 60 次成 57 次",
      "pain": "现有 WAM 要么全存历史帧爆上下文，要么均匀压缩，导致只闪现几帧的突发提示（如亮灯信号）很快被洗掉忘光。",
      "bet": "作者赌的是：不用人工标记忆点，直接借视频专家门控刷新率挑关键帧（内生），另建突发事件库直调动作专家（外生）。",
      "io_spec": "25Hz 历史帧 + 突发事件槽 → 视频专家门控筛选 → 双臂动作块（无需额外标注）",
      "fig_path": "issues/media/2026-11-30/2611.35690.png",
      "fig_guide": "看图：上方传统记忆按下按钮一转眼就放错垫子；下方 EM-WAM 把“绿灯事件”存进红色事件库，全程不失忆。",
      "grounding": "真机+仿真 (57/60 · RMBench 81.7%)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.35690",
      "pdf_url": "https://arxiv.org/pdf/2611.35690",
      "code_url": "https://github.com/PAWTeam-EAI/em-wam",
      "project_url": "https://pawteam-eai.github.io/em-wam/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2611.34043",
      "title": "WISER-RL: A Wake–Sleep Learning Mechanism for Robot Reinforcement Learning from One Demonstration",
      "authors_short": "Kwunhang Wong, Yang Bai 等",
      "affiliation": "港大 · LMU Munich · 南科大",
      "route": "RL 后训练",
      "verdict_title": "单条示教靠睡醒双循环练 RL，真机两任务跑出 100%",
      "pain": "只给 1 条遥操作示范，初始策略几乎零成功率，在线 RL 拿不到正向奖励，全程原地空转。",
      "bet": "清醒时模型分歧一高就喊冻结 GPT 接管救场；睡眠期用 CAER 剔除多余迂回步骤，靠离线 RL+PPO 转成自主快策略。",
      "io_spec": "1 条示范 + 多采样分歧门控 → GPT 接管 / CAER 重加权 → 自主扩散动作块",
      "fig_path": "issues/media/2026-11-30/2611.34043.png",
      "fig_guide": "看图：左框清醒期接管补经验、睡眠期重放精炼；右图随轮次推进 GPT 调用量断崖下降、自主成功率拉满。",
      "grounding": "真机+仿真 (SO-101 · LIBERO 6 任务 100%)",
      "code_status": "项目页已开 (HF+14)",
      "abs_url": "https://arxiv.org/abs/2611.34043",
      "pdf_url": "https://arxiv.org/pdf/2611.34043",
      "project_url": "https://baaiy0610.github.io/WISER-RL/"
    },
    {
      "arxiv_id": "2611.36088",
      "title": "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
      "authors_short": "Jiaming Wang, Yufei Chen 等",
      "affiliation": "南京大学 · 阿里 · 中科院自动化所 · HKUST",
      "route": "World Model · WAM",
      "verdict_title": "把世界模型拉进 3 分钟考场：好看≠回头还认得路",
      "pain": "业界评测只看 3 秒短视频画质和单步相机响应，掩盖了长程互动里场景一转身就穿模、旧物体凭空消失的通病。",
      "bet": "设计 300 个 60–180 秒折返轨迹任务，用自动物理穿模检测 + MLLM 检查表拆穿 12 个交互世界模型的长程短板。",
      "io_spec": "60–180s 长程多轮控制流 → 300 场景评测 → 穿模率 / 重访一致性 / 因果得分",
      "fig_path": "issues/media/2026-11-30/2611.36088.png",
      "fig_guide": "看图：六格实测把常见翻车摆上台面——人物硬穿障碍物、镜头转回来房子变样、气球半途凭空刷新。",
      "grounding": "长程评测基准 (300 任务 · 12 模型)",
      "code_status": "GitHub 已开源 (HF+36)",
      "abs_url": "https://arxiv.org/abs/2611.36088",
      "pdf_url": "https://arxiv.org/pdf/2611.36088",
      "code_url": "https://github.com/NJU-LINK/LongWM-Bench"
    },
    {
      "arxiv_id": "2611.36564",
      "title": "LEAP: Lean as Policy for Verifiable Robot Control",
      "authors_short": "Weichen Fan, Kairui Hu 等",
      "affiliation": "南洋理工大学 MMLab",
      "route": "Agentic · Harness",
      "verdict_title": "先用 Lean 4 框定所有安全合法动作，再挑一条执行",
      "pain": "VLA 和 Code-as-Policies 都是盲猜一条轨迹直接往真机上跑，会不会撞桌或折断关节只有撞了才知道。",
      "bet": "让 LLM 先用 Lean 4 把目标、碰撞物理与本体限位写成可行动作族，选出最优解后先过区间算术硬校验再下发关节。",
      "io_spec": "观测 + 指令 → Lean 4 可行动作族 → 最优采样 + 数学验证 → 关节指令",
      "fig_path": "issues/media/2026-11-30/2611.36564.png",
      "fig_guide": "看图：左边旧方法赌单条轨迹真机盲试；右边 LEAP 三步走——先画可行域、选最短路、验证绿勾再动。",
      "grounding": "真机+仿真 (RoboDojo · LIBERO-Pro)",
      "code_status": "代码已开源 (HF+8)",
      "abs_url": "https://arxiv.org/abs/2611.36564",
      "pdf_url": "https://arxiv.org/pdf/2611.36564",
      "code_url": "https://github.com/WeichenFan/LEAP",
      "project_url": "https://lean-as-policy.github.io/"
    },
    {
      "arxiv_id": "2611.34675",
      "title": "RoboEvo2: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution",
      "authors_short": "Chenzhi Liu, Jiehong Lin 等",
      "affiliation": "港大 · 浙大 · 南科大 · 港中深",
      "route": "自改进 · RSI",
      "verdict_title": "外壳和 VLA 互相喂招：零新示教把 G1 推上 95%",
      "pain": "单训策略撞到陌生场景就废；单靠 coding agent 现场写代码修错，每次推理太慢太烧 API 钱。",
      "bet": "让策略失败逼着编码智能体改写技能外壳，外壳跑通的成功轨迹再通过反事实偏好蒸馏回灌 VLA，双轮递归共进。",
      "io_spec": "策略失败样本 ↔ 编码智能体多路搜救 → 成功轨迹蒸馏 → 跨本体 G1/LIBERO 策略",
      "fig_path": "issues/media/2026-11-30/2611.34675.png",
      "fig_guide": "看图：顶栏是外壳与策略的双向循环；底下三张柱图显示在 LIBERO-PRO 杂交冲到 90.5%，宇树 G1-D 95%。",
      "grounding": "真机+仿真 (Unitree G1-D · Dual Franka)",
      "code_status": "项目页与仓库已建",
      "abs_url": "https://arxiv.org/abs/2611.34675",
      "pdf_url": "https://arxiv.org/pdf/2611.34675",
      "code_url": "https://github.com/kaiknower/RoboEvo2",
      "project_url": "https://kaiknower.github.io/RoboEvo2"
    },
    {
      "arxiv_id": "2611.34655",
      "title": "Nav4Manip: From Navigation to Dexterous Mobile Manipulation through Co-Evolution",
      "authors_short": "Yusen Feng, Zixi Kang, He Wang 等",
      "affiliation": "北京大学 · 银河通用 (Galbot)",
      "route": "灵巧与跨本体",
      "verdict_title": "导航别再停在“差不多一米内”：导操纵闭环反哺驻停位姿",
      "pain": "移动操作常在最后半步卡死：导航模型只管走到目标区一米内，结果底盘朝向偏了，机械臂压根够不着物体。",
      "bet": "把导航策略和操作 WAM 绑成双向协同：用操作成败反馈（RLAIF）倒逼导航学会“停在最顺手的那一步和朝向”。",
      "io_spec": "长程导航观测 → Nav4Manip-N 驻停 → 灵巧操作 WAM → 失败反哺优化停靠",
      "fig_path": "issues/media/2026-11-30/2611.34655.png",
      "fig_guide": "看图：右下角对比曲线直戳痛点——单练或轮替容易卡在局部最优，双向联合演化用更少更新冲到全局高点。",
      "grounding": "真机+仿真 (Galbot 移动灵巧操作)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.34655",
      "pdf_url": "https://arxiv.org/pdf/2611.34655",
      "project_url": "https://nav4manip-web.github.io/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "VLA 已死 vs 世界模型当立？社区风向转向大脑-小脑混搭",
      "platform_source": "公开检索聚合（小红书 / 科技媒体）",
      "heat_label": "高热争议",
      "hot_take": "小红书技术圈高频吐槽纯 VLA 缺乏“推杯会倒”的物理因果感，热捧“世界模型推演 + VLA 高频动作”的 WAM 路线。",
      "sober_note": "看今天 EM-WAM 和 LongWM-Bench：把视频模型和动作拼一起不难，真正难的是 3 分钟不失忆和突发事件不漏帧。",
      "source_url": "https://www.xiaohongshu.com/search_result?keyword=具身智能%20世界模型%20VLA"
    },
    {
      "topic_title": "自变量开源 WALL-OSS-1.0：动作前置预训练引发复现潮",
      "platform_source": "公开检索聚合（社区讨论）",
      "heat_label": "开源焦点",
      "hot_take": "社区热议 WALL-OSS-1.0 把动作数据前置进预训练，并搭配 XR Harness 和 LeRobot 生态快速上手。",
      "sober_note": "今天 Google X-Harness 实测也测了 WALL-OSS-1.0-lite：不改权重单靠 Harness 就能帮它在 RoboDojo 上暴涨 27.2 点。",
      "source_url": "https://arxiv.org/abs/2611.34778"
    },
    {
      "topic_title": "具身研究祛魅：小红书不再买账“摆拍走秀视频”",
      "platform_source": "公开检索聚合（小红书风向）",
      "heat_label": "行业降温",
      "hot_take": "小红书大量硕士/工程师贴开始从“炫酷演示”转向纠结“押注 VLA 微调还是 Harness 工程”以及真实产线箱子良率。",
      "sober_note": "工程配方确实性价比极高，但 LEAP 和 SealedLoop 提醒我们：可验证安全边界与循环外独立裁判才是上线底线。",
      "source_url": "https://arxiv.org/abs/2611.36564"
    },
    {
      "topic_title": "HF Daily Papers 社区投票：长程测试与实车 WAM 配方霸榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +48 / +36",
      "hot_take": "地平线 EponaX（3.5 万小时真车数据 10Hz 跑通 WAM）获 +48 票，南大 LongWM-Bench 获 +36 票。",
      "sober_note": "注意区分域差异：EponaX 强在多相机车载规划，机械臂高频接触场景仍要看 ShowNow 这类毫秒级流式响应。",
      "source_url": "https://huggingface.co/papers/2611.35081"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2611.34693",
      "route": "World Model · WAM",
      "title": "ShowNow: Fine-Grained Speculative Streaming for Responsive World Models",
      "affiliation_or_authors": "Show Lab (NUS)",
      "one_liner": "边播视频边投机预备未来 8 种动作分支，把交互延迟从 620ms 压到 208ms（HF+24）",
      "abs_url": "https://arxiv.org/abs/2611.34693"
    },
    {
      "arxiv_id": "2611.34302",
      "route": "灵巧与跨本体",
      "title": "Co-World Model for Human-Video-to-Robot Transfer via Co-Constructed Shared Latent Dynamics",
      "affiliation_or_authors": "武汉大学 · 719 所",
      "one_liner": "按“对物体的效果”而非手臂外形对齐人机隐动作，实现单条人类视频零样本迁移真机",
      "abs_url": "https://arxiv.org/abs/2611.34302"
    },
    {
      "arxiv_id": "2611.33794",
      "route": "自改进 · RSI",
      "title": "Keep or Roll Back? Out-of-Loop Judges for Self-Improving VLA and End-to-End Embodied Policies",
      "affiliation_or_authors": "Zilin Huang 等",
      "one_liner": "自进化不能自己当裁判：用循环外密封裁判做序贯检验，防“越练越虚”的假涨分",
      "abs_url": "https://arxiv.org/abs/2611.33794"
    },
    {
      "arxiv_id": "2611.33993",
      "route": "端到端 VLA",
      "title": "Aegis-VLA: Reliability-Gated Action Refinement via a Trajectory World Model",
      "affiliation_or_authors": "Lennox Wei 等",
      "one_liner": "只加 2.45M 参数外挂不确定性门控：预测靠谱才微调动作，不靠谱直接保底原 VLA",
      "abs_url": "https://arxiv.org/abs/2611.33993"
    },
    {
      "arxiv_id": "2611.34569",
      "route": "力控与触觉",
      "title": "Riding the Wave: Sim-to-Real Humanoid Control on Elastic Terrain (RIPPLE)",
      "affiliation_or_authors": "Yinglei Zhu 等",
      "one_liner": "仅靠本体感知无需视觉力传感器，MagicBot Z1 人形零样本跳上蹦床并跨步稳站",
      "abs_url": "https://arxiv.org/abs/2611.34569"
    },
    {
      "arxiv_id": "2611.35081",
      "route": "World Model · WAM",
      "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
      "affiliation_or_authors": "地平线 HorizonRobotics",
      "one_liner": "车载实测配方：训练预测多维未来、部署砍掉生成分支保 10Hz 实车规划（HF+48）",
      "abs_url": "https://arxiv.org/abs/2611.35081"
    },
    {
      "arxiv_id": "2611.37375",
      "route": "端到端 VLA",
      "title": "LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model",
      "affiliation_or_authors": "CUHK (HF+24)",
      "one_liner": "单次前向对任意自然语言动作集输出顺序无关概率分布，4B/27B 开源亚秒级决策",
      "abs_url": "https://arxiv.org/abs/2611.37375"
    },
    {
      "arxiv_id": "2611.34130",
      "route": "World Model · WAM",
      "title": "WorldPhy: Benchmarking Fine-Grained Physical Plausibility of World Models in Robotics",
      "affiliation_or_authors": "chuziyuan139 等",
      "one_liner": "专门拷问机器人世界模型的细粒度物理合理性：重力、接触和碰撞到底讲不讲理",
      "abs_url": "https://arxiv.org/abs/2611.34130"
    }
  ]
});
