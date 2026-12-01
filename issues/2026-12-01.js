window.__registerBriefIssue && window.__registerBriefIssue("2026-12-01", {
  "date": "2026-12-01",
  "issue_no": "NO.03 · 2026.12.01",
  "editor_headline": "先练运动再学看图：小模型凭几何反超，单帧拆穿 WAM",
  "editor_deck": "今日 8 篇精选与 8 条快讯：ALV 逆序训人形全身、2.4B CogACT2 打穿 9B 视频 WAM、控变实测 WAM 反亏 4mm。",
  "route_focus": "人形全身 VLA / 几何监督 / WAM 控变实测 / 视触觉",
  "source_window": "arXiv 最新批次 (11/25–11/27) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2611.37854",
      "title": "ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision",
      "authors_short": "Cao Zhuo, Zhang Yingsheng, Qi Zekun 等",
      "affiliation": "清华 · 北大 · 银河通用 (Galbot)",
      "route": "端到端 VLA",
      "verdict_title": "倒过来训人形：先锁死 2530h 运动词表再接语言与视觉",
      "pain": "人形全身示教极度稀缺，直接套视觉语言大模型从头学全身动作，极易因物理不可行动作失衡摔倒。",
      "bet": "按数据丰度逆序搭建三阶段：先用真机追踪器筛出可执行动作空间，再训语言流策略，最后只用 11.1h 遥操微调视觉。",
      "io_spec": "2530h 动捕追踪→4 路 RVQ 词表→1175h 语言流策略→11.1h 视觉微调",
      "fig_path": "issues/media/2026-12-01/2611.37854.png",
      "fig_guide": "看图：三座数据金字塔倒装——最丰厚的 5000h 动作打底，中层语言指令接管，顶层少量视觉做场景落地。",
      "grounding": "真机+仿真 (Unitree G1 · HumanoidArena · SIMPLE)",
      "code_status": "项目页已开 (HF+16)",
      "abs_url": "https://arxiv.org/abs/2611.37854",
      "pdf_url": "https://arxiv.org/pdf/2611.37854",
      "project_url": "https://galaxygeneralrobotics.github.io/alv/"
    },
    {
      "arxiv_id": "2611.37948",
      "title": "CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation",
      "authors_short": "Yaobo Liang, Lin Luo, Chengtang Yao 等",
      "affiliation": "MSRA · 北大 · 清华 · 宁波东方理工",
      "route": "端到端 VLA",
      "verdict_title": "2.4B 极简 VLA 靠几何造数据，正面碾压 9B 视频 WAM",
      "pain": "业界把 VLA 越叠越重、硬塞视频生成分支，却忽略了跨本体动作空间不对齐与静态图片蕴含的海量几何监督。",
      "bet": "保持 2.1B VLM+0.3B Action Transformer 极简架构，靠 ImageAct 从 24M 静态图反推几何运动目标实现预训练扩增。",
      "io_spec": "主视角/双腕图+历史帧+FOV 内参 → 相机系 EEF 动作块 (2.4B 参数)",
      "fig_path": "issues/media/2026-12-01/2611.37948.png",
      "fig_guide": "看图：左下 2.4B 红星在 LIBERO-Plus 达 94.6%、RoboTwin 95.3%，体积仅大模型几分之一。",
      "grounding": "真机+仿真 (AGIBOT G1/G2 · WUJI-1 灵巧手)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.37948",
      "pdf_url": "https://arxiv.org/pdf/2611.37948",
      "code_url": "https://github.com/microsoft/cogact2",
      "project_url": "https://microsoft.github.io/CogACT2"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2611.37173",
      "title": "Imagination Needs the Right History: World-Action Models versus VLAs for Long-Horizon Dexterous Bimanual Manipulation",
      "authors_short": "Ji Pei",
      "affiliation": "西安交通大学",
      "route": "World Model · WAM",
      "verdict_title": "同数据同接口单挑：单帧加 308ms 延迟让 WAM 反输",
      "pain": "此前 WAM 与 VLA 对比各用各的动作空间和延迟，没人测过同一套真机接口下“脑补未来视频”到底还剩几分优势。",
      "bet": "在 2932 条 54 自由度双手遥操数据上控变直球对决，实测揭示稀疏单帧输入和推理耗时如何吃光 WAM 领先。",
      "io_spec": "三视角 15Hz 图像+58D 状态 → 60D 双臂灵巧手动作块 (100ms vs 308ms)",
      "fig_path": "issues/media/2026-12-01/2611.37173.png",
      "fig_guide": "看图：右中柱状图揭底——满历史时 WAM 领先 1.9mm；切到真机单帧+算上 308ms 延迟，VLA 反而反超 4.0mm。",
      "grounding": "真机协议+离线控变 (54-DoF 双臂灵巧手 · 2932 条遥操)",
      "code_status": "论文暂未附仓",
      "abs_url": "https://arxiv.org/abs/2611.37173",
      "pdf_url": "https://arxiv.org/pdf/2611.37173"
    },
    {
      "arxiv_id": "2611.37941",
      "title": "COMPASS: Bridging Agentic Reasoning and Dexterous Policies via Compiled Task Fields",
      "authors_short": "Xiaoshen Han, Jiahang Cao, Xinghang Li 等",
      "affiliation": "上海交大 · 小米机器人 (Xiaomi Robotics)",
      "route": "Agentic · Harness",
      "verdict_title": "VLM 事前编译势场，零在线调模型双臂飙至 76.7%",
      "pain": "VLM 智能体懂推理但闭环太慢，底层运动策略手稳却分不清相似干扰物且记不住做到第几步。",
      "bet": "执行前让 VLM 只推理一次，把目标与避让区编译成动作空间标量势场，运行时按测量状态推进并纠偏冻结策略。",
      "io_spec": "初始图像+指令 → VLM 编译态势场 → 动作块筛选/梯度纠偏 (零在线 VLM)",
      "fig_path": "issues/media/2026-12-01/2611.37941.png",
      "fig_guide": "看图：中间蓝色势场一发现底策略往错拼图偏就发红叉拦截纠偏，靠近目标工作区后全权交还底策略微操。",
      "grounding": "真机双臂实测 (Dual ARX X5 · 四任务 6.7%→76.7%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.37941",
      "pdf_url": "https://arxiv.org/pdf/2611.37941",
      "project_url": "https://compass-field.github.io"
    },
    {
      "arxiv_id": "2611.37025",
      "title": "Predicting Body-Part Engagement for Humanoid Loco-Manipulation",
      "authors_short": "Xinzhe Chen, Liangming Zhao 等",
      "affiliation": "西安交通大学",
      "route": "灵巧与跨本体",
      "verdict_title": "显式预报全身部位参与度，G1 真机超越 GR00T 与 Ψ0",
      "pain": "现有 VLA/WAM 直接从隐特征吐全身动作，动作头得靠猜来协调躯干前倾、底盘挪步和手腕转向的先后节奏。",
      "bet": "免标注从遥操轨迹反推五部位参与度与手部接触状态，先让预报器输出参与潜表征再去条件化动作头。",
      "io_spec": "第一视角+指令+本体 → 5 部位参与度预报 → 全身移动操作动作块",
      "fig_path": "issues/media/2026-12-01/2611.37025.png",
      "fig_guide": "看图：中间时间轴直观拆出俯身、伸臂、转腕、合手、移步的接力节奏，右栏真机 G1 69.4% 拉开基线 14.4 点。",
      "grounding": "真机+仿真 (Unitree G1 8 任务 69.4% · 仿真 74.3%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.37025",
      "pdf_url": "https://arxiv.org/pdf/2611.37025",
      "project_url": "https://impel-humanoid.github.io/"
    },
    {
      "arxiv_id": "2611.37830",
      "title": "Metric-VLA: Closing the Loop Between 3D Object Pose and Action",
      "authors_short": "Weihang Li, Junwen Huang 等",
      "affiliation": "慕尼黑工大 · Meta · Siemens",
      "route": "端到端 VLA",
      "verdict_title": "位姿残差 token 闭环，Franka 度量操控翻倍压 π0.5",
      "pain": "面对“往左移 10 厘米”“顺时针转 75 度”等定量指令，常规 VLA 不追踪物体实时位姿，全靠盲估经常不到位。",
      "bet": "先用语义推理定出 3D 目标位姿，每段动作后用无 CAD 追踪器融合运动学更新当前位姿与剩余残差喂给动作专家。",
      "io_spec": "外部 RGB-D+腕部图+指令 → 当前位姿与目标残差 token → 闭环动作块",
      "fig_path": "issues/media/2026-12-01/2611.37830.png",
      "fig_guide": "看图：左下三帧显示残差从 21.9cm 逐段收敛到 0.0cm；右下 ROP 实测精准停在 8.9cm 与 75 度刻度线上。",
      "grounding": "真机+仿真 (Franka FR3 ROP 72.7% · LIBERO-Pose 71.3%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.37830",
      "pdf_url": "https://arxiv.org/pdf/2611.37830",
      "project_url": "https://colin-de.github.io/Metric-VLA/"
    },
    {
      "arxiv_id": "2611.37034",
      "title": "MXI-ReTac: When to Intervene and How to Correct in Contact-Rich Visuotactile Manipulation",
      "authors_short": "Wen Xiao, Shihao Zhou, Jian Qiao 等",
      "affiliation": "1011.ai · 中南大学",
      "route": "力控与触觉",
      "verdict_title": "8.3ms 视触觉学会收手：三态门控决定保底或重规划",
      "pain": "触觉残差头若每步强行介入，插孔易卡死、夹薯片会捏碎；不介入又来不及在动作块内部救回滑动与碰撞。",
      "bet": "从离线重规划分歧蒸馏出免额外采样的触觉纠偏头，再用 AVE 模块按观测可信度动态切换 Keep/Correct/Replan。",
      "io_spec": "双目+50Hz 视触觉+本体 → AVE 可靠度门控 (Keep/Correct/Replan) → 动作残差",
      "fig_path": "issues/media/2026-12-01/2611.37034.png",
      "fig_guide": "看图：对比 (b) 死板每步强改，(c) ReTac 先用 K/C/R 门控避开无效扰动，再以 8.3ms 低延迟精准微调。",
      "grounding": "真机+仿真 (天机双臂 UMI 63.8% · 跨臂 66%/跨爪 77.7%)",
      "code_status": "论文暂未附仓",
      "abs_url": "https://arxiv.org/abs/2611.37034",
      "pdf_url": "https://arxiv.org/pdf/2611.37034"
    },
    {
      "arxiv_id": "2611.37674",
      "title": "M-WAM: Motion-Centric World Action Model",
      "authors_short": "Guangyang Wu, Dingyi Zhao 等",
      "affiliation": "上海交大 · NUS · A*STAR · 上海创新院",
      "route": "World Model · WAM",
      "verdict_title": "训时预测 3D 点轨迹、推时零想象，ARX5 翻倍 LingBot",
      "pain": "像素生成型 WAM 把大量容量浪费在光照背景纹理上，既丢了抓夹与物体的 3D 相对位移，推演延迟又高到拖慢控制。",
      "bet": "训练期让 PixelDiT 预测像素对齐的未来 3D 点位移图塑造表征，部署期彻底砍掉动态预测分支直出动作块。",
      "io_spec": "RGB+XYZ+分割+本体 → 训时 3D 点轨迹联合优化 → 推时直出动作块 (81.4ms)",
      "fig_path": "issues/media/2026-12-01/2611.37674.png",
      "fig_guide": "看图：左柱图显示 M-WAM 延迟压到 81.4ms（快过 Fast-WAM 近 3 倍），右图橘色/青色 3D 轨迹贴合抓放全程。",
      "grounding": "真机+仿真 (ARX5 双臂 2×LingBot-VA · RoboTwin 93.1%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.37674",
      "pdf_url": "https://arxiv.org/pdf/2611.37674",
      "project_url": "https://whuzhaodingyi.github.io/M-WAM/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA+WAM 混搭”走向务实：行业祛魅后拼物理监督与延迟账",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "高热争议",
      "hot_take": "小红书与中文具身圈密集吐槽纯 VLA“活在互联网缸中大脑”，讨论重心转向世界模型前瞻推演搭配 VLA 高频控爪。",
      "sober_note": "看今日 Ji Pei 的控变直球实测：一旦遇到真机单帧请求和 308ms 延迟，视频 WAM 相对 VLA 的精度优势直接反转 4mm。",
      "source_url": "https://arxiv.org/abs/2611.37173"
    },
    {
      "topic_title": "人形全身控制热潮：大脑 10Hz 如何咬合小脑 50Hz+",
      "platform_source": "公开检索聚合（行业动态）",
      "heat_label": "技术焦点",
      "hot_take": "11 月底业界集中发布 VLA 3.0 与系统 0/1/2 分层架构，社区热议如何把全身移动和双臂操作拧成一条闭环链路。",
      "sober_note": "今日 Galbot/清华/北大 ALV（HF+16）给出逆序解：先用 2530h 动捕锁死可执行动作词表，再叠语言与 11h 视觉最稳。",
      "source_url": "https://arxiv.org/abs/2611.37854"
    },
    {
      "topic_title": "世界模型还要预测 RGB 吗？3D 运动图与潜空间对齐派分流",
      "platform_source": "公开检索聚合（社区讨论）",
      "heat_label": "路线分歧",
      "hot_take": "像素级视频世界模型显存吃紧且易幻想背景，越来越多研究者转投 Latent WAM、3D 点流与几何伪标签路线。",
      "sober_note": "今日 M-WAM 训时预测 3D 轨迹、推时直出动作把延迟压到 81ms；CogACT2 靠静态图几何造动作监督，2.4B 打穿 9B WAM。",
      "source_url": "https://arxiv.org/abs/2611.37948"
    },
    {
      "topic_title": "HF Daily Papers 投票：几何记忆 (+17) 与 ALV (+16) 领跑",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +17 / +16",
      "hot_take": "北航/VAST MemoRenderer（+17）与 ALV（+16）稳居前排，NVIDIA M2R（+5）与清华 SAVE-WAM（+1）紧随其后。",
      "sober_note": "社区用票数表态：把显式几何锚点或异步校验塞进世界模型，比单纯放大视频生成骨干更容易过真机与长程关。",
      "source_url": "https://huggingface.co/papers/2611.37359"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2611.37509",
      "route": "端到端 VLA",
      "title": "How Much Has Embodied AI Progressed? A Meta-Analysis on Robot Manipulation Benchmarks vs. VLA, WAM, and LLM Agents",
      "affiliation_or_authors": "NUS · MIT (Gang Yang 等)",
      "one_liner": "Elo 横评 44 策略 39.5 万次试验：能力每 8.5 月翻倍，除 RoboDojo 外主流基准已饱和",
      "abs_url": "https://arxiv.org/abs/2611.37509"
    },
    {
      "arxiv_id": "2611.36361",
      "route": "World Model · WAM",
      "title": "SAVE-WAM: Speculative Action Verification with Environment Feedback for Asynchronous World-Action Models",
      "affiliation_or_authors": "清华 NICS-EFC (HF+1)",
      "one_liner": "把异步 WAM 动作当投机草稿并用新帧验偏重规划，真机提速 1.55× 且挂杯 2%→42%",
      "abs_url": "https://arxiv.org/abs/2611.36361"
    },
    {
      "arxiv_id": "2611.35328",
      "route": "灵巧与跨本体",
      "title": "VIRGO: A Visuomotor Generalist for Whole-Body Humanoid Interaction",
      "affiliation_or_authors": "CMU (Changliu Liu 组)",
      "one_liner": "无需遥操数据，MoCap RL 专家混训 BC+DAgger 蒸馏视觉扩散策略，零样本上 G1",
      "abs_url": "https://arxiv.org/abs/2611.35328"
    },
    {
      "arxiv_id": "2611.35981",
      "route": "Agentic · Harness",
      "title": "Stage by Stage: Coordinating Vision-Language-Action Policy and Code-as-Policy for Long-Horizon Manipulation",
      "affiliation_or_authors": "上海交大 (Guangtao Zhai 组)",
      "one_liner": "VLM 阶段调度器按步保留 VLA 上下文并在转场重初始化，协调 VLA 与代码双执行器",
      "abs_url": "https://arxiv.org/abs/2611.35981"
    },
    {
      "arxiv_id": "2611.35402",
      "route": "力控与触觉",
      "title": "Bio-Skin-Palm: An Open-Source Multimodal Tactile Sensor for the Palm of Dexterous Robotic Hands",
      "affiliation_or_authors": "Chenxi Xiao 组",
      "one_liner": "低于 30 美元开源掌心传感器（法/切向霍尔+ToF+热敏），LEAP 手盲袋取物超 88%",
      "abs_url": "https://arxiv.org/abs/2611.35402"
    },
    {
      "arxiv_id": "2611.37870",
      "route": "World Model · WAM",
      "title": "Parvulus: A 10M-Scale World Action Model for Robot Manipulation",
      "affiliation_or_authors": "Abdullah Ali Sivas 等",
      "one_liner": "9.9M 参数靠可拆卸几何动力学解码器，LIBERO 跑出 90–92% (>100Hz)",
      "abs_url": "https://arxiv.org/abs/2611.37870"
    },
    {
      "arxiv_id": "2611.36413",
      "route": "灵巧与跨本体",
      "title": "POINT: Robust Humanoid Tennis on Real-World Courts with Single-View Perception",
      "affiliation_or_authors": "上科大 (Yuexin Ma 组)",
      "one_liner": "仅靠单颗外部 LiDAR 与本体感知上室外网球场，迎击 13.1m/s 来球达成 70% 触拍率",
      "abs_url": "https://arxiv.org/abs/2611.36413"
    },
    {
      "arxiv_id": "2611.37359",
      "route": "World Model · WAM",
      "title": "MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory",
      "affiliation_or_authors": "北航 · VAST (Lu Sheng 组, HF+17)",
      "one_liner": "代码驱动世界渲染器接入几何对齐实例记忆库，动态物体跨视角重访不再变脸失忆",
      "abs_url": "https://arxiv.org/abs/2611.37359"
    }
  ]
});
