window.__registerBriefIssue && window.__registerBriefIssue("2026-12-03", {
  "date": "2026-12-03",
  "issue_no": "NO.05 · 2026.12.03",
  "editor_headline": "百种本体大考压顶，人视频重演与触觉世界模型齐发",
  "editor_deck": "今日 8 篇精选与 8 条快讯：EmbodiVerse 143 本体基准登顶 HF，ReEnact 与 Contact-WAM 齐破物理瓶颈。",
  "route_focus": "开放本体基准 / 人视频编译 / 触觉与记忆 WAM / 自进化控制",
  "source_window": "arXiv 最新批次 (12/01–12/02) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.04362",
      "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
      "authors_short": "Chengyang Li, Bai Xu, Chi Su 等",
      "affiliation": "MirroS · NVIDIA · 清华 · 北大 · UC Berkeley · MIT · Stanford",
      "route": "灵巧与跨本体",
      "verdict_title": "143 种开放本体千项实战大考，前沿模型常态难破半",
      "pain": "现有具身基准只盯着桌面机械臂和人形，且默认传感器与执行器永远完好，测不出模型换陌生机体或遇故障时的真本事。",
      "bet": "借实景转仿真管线一口气建起 143 种本体与 1000 项跨行业任务，并主动注入配置缺失、视野模糊与关节锁死等扰动。",
      "io_spec": "多形态观测+任务目标(+故障扰动) → 在线辨识与规划 → 跨本体控制",
      "fig_path": "issues/media/2026-12-03/2612.04362.png",
      "fig_guide": "看图：全景横跨工程吊车、水下作业、手术机械臂与农业载具五大领域，直指开放世界泛化。",
      "grounding": "Real-to-Sim 仿真基准 (143 本体 · 1000 任务 · 五大行业)",
      "code_status": "项目页已开 (HF+124)",
      "abs_url": "https://arxiv.org/abs/2612.04362",
      "pdf_url": "https://arxiv.org/pdf/2612.04362",
      "project_url": "https://embodiverse.github.io"
    },
    {
      "arxiv_id": "2612.01632",
      "title": "Re-enact, Don't Reconstruct: Compiling Human Videos into Physically Grounded Humanoid Data",
      "authors_short": "Zhuo Chen, Yuyu Yang, Heyang Zhang 等",
      "affiliation": "引望智能 (Yinwang) · 香港中文大学 · 华为",
      "route": "灵巧与跨本体",
      "verdict_title": "不抠像素改写物理脚本：人视频重演反超原基准示教",
      "pain": "从单目或第一视角人视频硬做 4D 重建再重定向，常因遮挡让机器人穿模脱手，根本产不出能直接训人形的物理轨迹。",
      "bet": "让编码智能体只抽人视频里的场景与动作规范，交物理对齐编译器合成并修复全身灵巧运动，再同步渲染多视角真值。",
      "io_spec": "单目第一/第三视角人视频 → 任务规范+物理编译验证 → 多视角仿真与迁移",
      "fig_path": "issues/media/2026-12-03/2612.01632.png",
      "fig_guide": "看图：(a) 抽任务脚本 (b) 编出过物理校验的同步多视角真值 (c) 深度条件外观迁移扩增。",
      "grounding": "仿真+跨场景闭环 (SIMPLE 17 任务 Ψ0 62.4%→66.6% · 87–91% 可行)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.01632",
      "pdf_url": "https://arxiv.org/pdf/2612.01632"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.01086",
      "title": "Contact-WAM: Unifying Geometry and Touch in World Action Models",
      "authors_short": "Arman Akbari, Fan Zhang, Christopher Hazard 等",
      "affiliation": "RoboForce · 东北大学 · 休斯顿大学 · ASU",
      "route": "力控与触觉",
      "verdict_title": "10.5B 触觉世界模型落地，UR5e 插网线 80% 压 π0.5",
      "pain": "多数世界动作模型只预测未来相机画面，遇上插 USB 或网线这类毫米级接触任务，既缺 3D 几何对齐又听不到指尖触觉。",
      "bet": "用 MoT 架构外挂专属触觉专家，借 41 条规则洗出 1354 小时多本体数据，联合预测未来 RGB、点图、DINO 与触觉。",
      "io_spec": "RGB+点图+DINO+可选触觉+状态 → 10.5B MoT 联合预测 → 动作流输出",
      "fig_path": "issues/media/2026-12-03/2612.01086.png",
      "fig_guide": "看图：左列 1354h 清洗管线，右上 MoT 触觉专家；右下 UR5e 插 USB 90%、插网线 80%。",
      "grounding": "真机+仿真 (UR5e USB 90% vs 23% · 网线 80% vs 13% · UniVTAC 90%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.01086",
      "pdf_url": "https://arxiv.org/pdf/2612.01086",
      "project_url": "https://roboforce-ai.github.io/contact-wam/"
    },
    {
      "arxiv_id": "2612.03426",
      "title": "MemE-WAM: Memory-Efficient World Action Models with Multiscale Context and Latent Transition Supervision",
      "authors_short": "Mingxin Wang, Enyi Wang, Yikun Wang 等",
      "affiliation": "清华大学 · Spirit AI · 中科大 · 上海交大",
      "route": "World Model · WAM",
      "verdict_title": "多尺度压历史+训练期潜动作监督，WAM 提速 4 倍登顶",
      "pain": "长程记忆任务里 WAM 全留历史帧算力爆炸，粗暴压缩又会把关键时空动态和细节丢光，推理延迟更是卡死真机部署。",
      "bet": "近帧高分远帧渐进压缩，且只在训练期挂潜动作专家预测前后转移来逼紧压缩表征，推理阶段零额外开销直接提速。",
      "io_spec": "多尺度历史视觉+指令 → 训练期潜转移监督表征 → 高速动作块推理",
      "fig_path": "issues/media/2026-12-03/2612.03426.png",
      "fig_guide": "看图：左上角星标显示加速版 127ms 达 86.7%，比 LingBot-VA 快 2.8–4.0 倍且成功率更高。",
      "grounding": "真机+仿真 (RMBench 87.0% · RoboMME 69.5% · 真机三任务 76.7%)",
      "code_status": "项目页已开 (HF+5)",
      "abs_url": "https://arxiv.org/abs/2612.03426",
      "pdf_url": "https://arxiv.org/pdf/2612.03426",
      "project_url": "https://thu-wangmx.github.io/MemE-WAM/"
    },
    {
      "arxiv_id": "2612.02290",
      "title": "GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots",
      "authors_short": "Egor Cherepanov, Nikita Kachaev, Aleksandr Ermakov 等",
      "affiliation": "Cognitive AI Systems Lab · MIRAI · FusionBrain · 莫斯科国立",
      "route": "自改进 · RSI",
      "verdict_title": "失败轨迹喂给编码进化环，三台真机闭环技能自成长",
      "pain": "长程操作控制器极难一次写对，传统端到端策略一旦失败只能重采数据重训，踩过的坑也无法沉淀成下个任务的复用资产。",
      "bet": "把编码智能体、滚推反馈改错与质量多样性搜索串成进化闭环，边迭代闭环控制程序边把成功技能与排错洞察入库复用。",
      "io_spec": "RGB/RGB-D+失败滚推日志 → 编码进化与 QD 搜索 → 可执行闭环技能库",
      "fig_path": "issues/media/2026-12-03/2612.02290.png",
      "fig_guide": "看图：上排 Cobot Magic/RoboChemist/SO-101 三真机实测，下排失败反馈沉淀技能与规划器。",
      "grounding": "真机+仿真 (MIKASA 98.36% · RoboMME 99.63% · Cobot Magic 90%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.02290",
      "pdf_url": "https://arxiv.org/pdf/2612.02290",
      "project_url": "https://gigaevo-robotics.github.io/"
    },
    {
      "arxiv_id": "2612.03019",
      "title": "RobotZero: Learning Embodiment-Agnostic Action-Contact World Modeling from Human Videos",
      "authors_short": "Jiayi Wu, Hadi Alzayer, Botao He 等",
      "affiliation": "马里兰大学 (UMD)",
      "route": "灵巧与跨本体",
      "verdict_title": "只看人手视频零微调上五种机体，法线+接触统一世界模型",
      "pain": "现有机器人世界模型紧绑特定关节接口和真机数据，换一把夹爪或灵巧手就失效，无法直接吃掉海量第一视角人手视频。",
      "bet": "把任意机体动作画成相机系稠密表面法线 (VGA)，接触统一成视觉接触场 (VCF)，只用人视频后训练视频扩散模型直推多机器人。",
      "io_spec": "历史 RGB+相机轨迹+稠密法线 VGA → 人类视频后训练扩散 → 未来图+接触场",
      "fig_path": "issues/media/2026-12-03/2612.03019.png",
      "fig_guide": "看图：左侧纯人手视频适配，右侧同套权重零更新直推 xArm6、Panda、G1+Inspire 与 Vega-1。",
      "grounding": "跨五种真机形态零样本推理 (夹爪/Allegro/Inspire/Sharpa 灵巧手)",
      "code_status": "项目页待公开",
      "abs_url": "https://arxiv.org/abs/2612.03019",
      "pdf_url": "https://arxiv.org/pdf/2612.03019"
    },
    {
      "arxiv_id": "2612.04360",
      "title": "AnyH: One Action-Chunking Policy for Any Execution Horizon",
      "authors_short": "Guian Fang, Hai Ci, Mike Zheng Shou",
      "affiliation": "新加坡国立大学 (NUS Show Lab)",
      "route": "端到端 VLA",
      "verdict_title": "单步流映射随延迟变速切换步长，Franka 抗抖 59/60",
      "pain": "动作分块策略训练时就把执行步长写死：步长短一遇推理延迟就卡顿，步长长在高速传送带上又死守过期画面抓空。",
      "bet": "把执行步长做成运行时显式指令，在稀疏菜单上做条件前缀学习并配单步流映射生成，平滑内插训练未见的任意整数步长。",
      "io_spec": "观测+运行时步长指令 h∈[2,Hmax] → 单步流映射前向 → 变长动作前缀",
      "fig_path": "issues/media/2026-12-03/2612.04360.png",
      "fig_guide": "看图：高延迟切 h=20 不断流，快传送带切 h=6 抢抓，单次前向比十步流采样快 11–12 倍。",
      "grounding": "真机+仿真 (Franka 注入延迟 59/60 · 适配 π0.5 等三骨干 · 提速 11×)",
      "code_status": "代码与项目页已开 (HF+3)",
      "abs_url": "https://arxiv.org/abs/2612.04360",
      "pdf_url": "https://arxiv.org/pdf/2612.04360",
      "code_url": "https://github.com/Enderfga/AnyH",
      "project_url": "https://enderfga.cn/AnyH"
    },
    {
      "arxiv_id": "2612.03522",
      "title": "SnapAct: Efficient Visual-Action Memory for Long-Horizon Vision-Language-Action Models",
      "authors_short": "Lufang Chiang, Yu-Cheng Lin, Kang-Shuo Li 等",
      "affiliation": "台湾大学 (NTU) · NVIDIA",
      "route": "端到端 VLA",
      "verdict_title": "快照锚点配可解码动作 Token，VLA 记忆算力省 12.8 倍",
      "pain": "现有记忆 VLA 要么全存历史帧让显存和算力爆表，要么额外养一个 VLM 挑关键帧，且光存画面记不住机器人到底做过什么动作。",
      "bet": "每次调用只留一张快照锚点，中间执行的整段动作经自监督重构压成可逆动作 Token，让策略按需交叉读取看见与做过的历史。",
      "io_spec": "当前观测+历史快照锚点+动作 Token → 视觉-动作交叉注意 → 记忆感知动作",
      "fig_path": "issues/media/2026-12-03/2612.03522.png",
      "fig_guide": "看图：上排对比三类旧记忆方案痛点，右下角 LIBERO-Mem 44.0% 且算力省 12.8 倍、存储省 49 倍。",
      "grounding": "长程记忆仿真基准 (LIBERO-Mem 44.0% · RoboMME 18.8% · 省 49× 存储)",
      "code_status": "项目页已开 (HF+1)",
      "abs_url": "https://arxiv.org/abs/2612.03522",
      "pdf_url": "https://arxiv.org/pdf/2612.03522",
      "project_url": "https://lexvvcy.github.io/SnapAct/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA 已死，WAM 当立”退潮：落地共识转向轻记忆与多模态触觉",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "高热争议",
      "hot_take": "小红书一线工程师吐槽非黑即白的路线口号有炒作嫌疑，焦点已从“谁干掉谁”转向 WAM 推理延迟太高、纯视觉碰触失灵等真实落地卡点。",
      "sober_note": "内参冷思考：今日 MemE-WAM 把 WAM 推理压到 127ms（提速 4 倍），Contact-WAM 补上触觉把插网线拉到 80%，正在逐个拆掉落地短板。",
      "source_url": "https://arxiv.org/abs/2612.03426"
    },
    {
      "topic_title": "HF 霸榜风向：EmbodiVerse (+124) 戳破“实验室刷榜”滤镜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +124 / +11",
      "hot_take": "由 MirroS、NVIDIA、清北伯克利斯坦福等联手推出的 EmbodiVerse 以 +124 票断层登顶 HF，暴露出前沿模型跨 143 种本体常态难破半、遇故障骤降的现实。",
      "sober_note": "内参冷思考：小红书近期对“全网第一”榜单审美疲劳，社区用 124 票投票支持把故障注入与陌生机体纳入硬核评测，逼行业回归真泛化。",
      "source_url": "https://huggingface.co/papers/2612.04362"
    },
    {
      "topic_title": "人视频规模化路线分岔：像素 4D 重建 vs 任务级物理重演",
      "platform_source": "公开检索聚合（社区讨论）",
      "heat_label": "范式分岔",
      "hot_take": "海外与中文具身圈密集讨论如何榨干互联网海量第一视角人手视频，普遍痛点是单目重建穿模失触，导致重定向数据越训越差。",
      "sober_note": "内参冷思考：今日 ReEnact（不重建改写物理脚本重演）与 RobotZero（法线+接触场零更新跨五机体）给出两条绕开像素重建的新解法。",
      "source_url": "https://arxiv.org/abs/2612.01632"
    },
    {
      "topic_title": "部署工程觉醒：步长自适应与长程记忆压缩成 VLA 标配",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +5 / +3",
      "hot_take": "面对动态传送带抖动与长程计数遗忘，社区关注点从单纯堆大模型转向运行时可执行性——如何在算力受限与延迟波动下不卡顿、不失忆。",
      "sober_note": "内参冷思考：NUS《AnyH》(+3) 用单步流映射随延迟秒切步长，NTU/NVIDIA《SnapAct》把记忆算力砍掉 12.8 倍，都是立即可插拔的工程补丁。",
      "source_url": "https://arxiv.org/abs/2612.04360"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.02981",
      "route": "Agentic · Harness",
      "title": "ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language Navigation and Mobile Manipulation",
      "affiliation_or_authors": "Purdue · Cisco (Tharmasanthiran 等)",
      "one_liner": "先验再提交执行外壳+可见性约束全身 IK：零样本 OmniGibson 分数 26.6%→67.3%",
      "abs_url": "https://arxiv.org/abs/2612.02981"
    },
    {
      "arxiv_id": "2612.04354",
      "route": "World Model · WAM",
      "title": "Rover: Interaction-Preserving Video Reshooting",
      "affiliation_or_authors": "NVIDIA (Chaoyue Song 等, HF+11)",
      "one_liner": "交互保真视频重拍框架：跨任意相机轨迹保持手物接触、运动与状态一致",
      "abs_url": "https://arxiv.org/abs/2612.04354"
    },
    {
      "arxiv_id": "2612.01678",
      "route": "灵巧与跨本体",
      "title": "LocoMan: A Large-Scale Dataset and Benchmark for Whole-Body Humanoid Loco-Manipulation",
      "affiliation_or_authors": "Tengjie Zhu · Guanzhu Ren 等",
      "one_liner": "大规模人形全身移动操作数据集与基准，系统评测行走、灵巧操作与姿态协同",
      "abs_url": "https://arxiv.org/abs/2612.01678"
    },
    {
      "arxiv_id": "2612.03165",
      "route": "灵巧与跨本体",
      "title": "DexUnison: A Benchmark and Automated Data Engine for Dexterous Manipulation",
      "affiliation_or_authors": "Zhongjin Luo · Haiyang Sun 等 (HF+2)",
      "one_liner": "面向功能性手物交互的灵巧手基准与自动化数据引擎，摆脱人工写脚本与重遥操",
      "abs_url": "https://arxiv.org/abs/2612.03165"
    },
    {
      "arxiv_id": "2612.03948",
      "route": "灵巧与跨本体",
      "title": "EMR: Efficient and High-Fidelity Motion Retargeting for Humanoids and Dexterous Hands",
      "affiliation_or_authors": "Zuxing Lu · Xingxing Zuo 等",
      "one_liner": "兼顾速度与接触碰撞保真度的统一运动重定向器，覆盖人形行走、灵巧手与全身 HOI",
      "abs_url": "https://arxiv.org/abs/2612.03948"
    },
    {
      "arxiv_id": "2612.01719",
      "route": "World Model · WAM",
      "title": "DyWAM: World Action Models with Imagination Dynamics for Efficient Robotic Manipulation",
      "affiliation_or_authors": "Haotian Zheng · Evan Zhang 等",
      "one_liner": "从去噪步数、世界/动作分支与视觉 Token 三层拆解加速 WAM 推理延迟",
      "abs_url": "https://arxiv.org/abs/2612.01719"
    },
    {
      "arxiv_id": "2612.02556",
      "route": "力控与触觉",
      "title": "SageVLA-D0: A Dual-System Framework for High-Frequency Interaction-Aware Dexterous Manipulation",
      "affiliation_or_authors": "Yangkun Zhu · Yifan Zhu 等",
      "one_liner": "异步双系统灵巧手 VLA：通用规划器耦合配对位姿-力矩预训练的高频交互专家",
      "abs_url": "https://arxiv.org/abs/2612.02556"
    },
    {
      "arxiv_id": "2612.01696",
      "route": "灵巧与跨本体",
      "title": "PoolBot: A Humanoid Robot for Playing Complete Racks of Pool",
      "affiliation_or_authors": "Haotian Meng · Hao Tang 等",
      "one_liner": "人形机器人打整盘台球：联合走位避障与高精度球杆击球控制",
      "abs_url": "https://arxiv.org/abs/2612.01696"
    }
  ]
});
