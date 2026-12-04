window.__registerBriefIssue && window.__registerBriefIssue("2026-12-04", {
  "date": "2026-12-04",
  "issue_no": "NO.06 · 2026.12.04",
  "editor_headline": "英伟达三弹齐发破仿真记忆墙，湿实验撕开 WAM 落差",
  "editor_deck": "今日 8 篇精选与 8 条快讯：USDCraft v2、CodecMem 与 DexScale 齐发，SAGE-LabBench 实测 VLA 大胜 WAM。",
  "route_focus": "自进化仿真 Harness / 湿实验真机大考 / 穿戴手与在线 RL / 126fps 世界记忆",
  "source_window": "arXiv 最新批次 (12/01–12/03) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.03411",
      "title": "USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation",
      "authors_short": "Chuanrui Zhang, Duomin Wang, Zaijia Yang 等",
      "affiliation": "NVIDIA · 南洋理工 (NTU) · 北京大学",
      "route": "Agentic · Harness",
      "verdict_title": "修一次仿真炸机惠及万物：自进化物理编程造日常柔体",
      "pain": "日常物品常混搭刚体、软垫与线缆，旧生成器给不出部件级物理模型，且逐个试错修稳定性无法复用，换件物品还得重来。",
      "bet": "让编码智能体按刚体/杆/壳/体/流体写出可执行部件程序并耦合，把每次仿真修错沉淀进外壳规则与静动态校验器，越造越稳。",
      "io_spec": "文本/图像/网格 → 自进化外壳+物理类型部件程序 → Isaac Sim 可训资产",
      "fig_path": "issues/media/2026-12-04/2612.03411.png",
      "fig_guide": "看图：上排生成日常物品库，下排圆点标出多物理混合部件，在捏帽、挂袋、叠巾与翻页下稳跑。",
      "grounding": "真机+仿真 (DailyAct 基准 · 柔体仿真策略成功迁移真机 · 10K 数据集)",
      "code_status": "代码/项目页/数据集已开 (HF+6)",
      "abs_url": "https://arxiv.org/abs/2612.03411",
      "pdf_url": "https://arxiv.org/pdf/2612.03411",
      "code_url": "https://github.com/NVlabs/USDCraft",
      "project_url": "https://nvlabs.github.io/USDCraft/v2/"
    },
    {
      "arxiv_id": "2612.01851",
      "title": "SAGE-LabBench: A Hierarchical Benchmark for Bimanual Manipulation in Scientific Laboratory Workflows",
      "authors_short": "Hongtao Zhang, Yili Tang, Jiarui Li 等",
      "affiliation": "上海人工智能实验室 (Shanghai AI Lab)",
      "route": "端到端 VLA",
      "verdict_title": "1600 次真机湿实验：双 VLA 打平，WAM 掉至 18%",
      "pain": "现有化学湿实验基准大多停在仿真或单臂短动作，看不清 VLA 与世界动作模型在真实双臂倒液、塞瓶和长流程里的真实差距。",
      "bet": "在非夕 Rizon 4 与 Franka 上建 10 项分级湿实验与 2000 条示教，借 RoboBridge 统一接口同台盲测 VLA 与 WAM。",
      "io_spec": "多视角图像+双臂本体状态 → RoboBridge 统一接口评测 → SR/CR/PR 指标",
      "fig_path": "issues/media/2026-12-04/2612.01851.png",
      "fig_guide": "看图：上排双本体接入四类策略，中排 T01–T10 三级湿实验，右雷达图对比全任务表现。",
      "grounding": "纯真机双本体 (Flexiv+Franka 1600+ 实测 · InternVLA 67.8% · π0.5 67.5% · WAM 18.1%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.01851",
      "pdf_url": "https://arxiv.org/pdf/2612.01851"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.02910",
      "title": "EXOperation: Teaching a Dexterous Robot Hand from Within",
      "authors_short": "Hughson Wong, Hongyi Fan, Yue Yang 等",
      "affiliation": "Origami Robotics",
      "route": "灵巧与跨本体",
      "verdict_title": "手伸进千元 3D 打印机械手教：零重定向成功率翻九倍",
      "pain": "灵巧手遥操慢且缺触觉反馈，采集频频翻车；UMI 类穿戴装置虽顺手，却存在形态落差，还得事后抠人手图像做补全。",
      "bet": "把示教器与执行手合二为一：用不到 1300 美元的全 3D 打印 11 自由度反驱手让人直接穿戴牵引，编码器原生直录关节轨迹。",
      "io_spec": "人手内置穿戴牵引(断力矩) → 11+7 自由度编码器直录 → 免重定向策略执行",
      "fig_path": "issues/media/2026-12-04/2612.02910.png",
      "fig_guide": "看图：(a) 11 自由度可穿戴反驱手，(b) 日常灵巧抓握，(c) 人手退出后同机直接复现画图。",
      "grounding": "纯真机验证 (POMDAR 94.7% vs 遥操 10.0% · 耗时减 62% · <100 条示教 70–80%)",
      "code_status": "论文已发 (硬件成本 <$1300)",
      "abs_url": "https://arxiv.org/abs/2612.02910",
      "pdf_url": "https://arxiv.org/pdf/2612.02910"
    },
    {
      "arxiv_id": "2612.01035",
      "title": "Regularized Online Residual RL for High-Dimensional Action Chunks",
      "authors_short": "Minsung Yoon, Yonghoon Dong, Seonil Son 等",
      "affiliation": "KAIST · RLWRLD",
      "route": "RL 后训练",
      "verdict_title": "580 维动作块在线残差 RL：更新快 87 倍，组装冲 80%",
      "pain": "给冻结 VLA 加动作块残差 RL 时，数百维动作空间覆盖极稀，评论家极易高估 Q 值带崩基线，且大模型前向拖慢三小时预算。",
      "bet": "组合样本内自举、保守 Q 正则与先验悲观集成稳住高维更新，并异步剥离 VLA 前向、只缓存紧凑输出与同步轻量残差权重。",
      "io_spec": "冻结 VLA 缓存输出+观测 → 正则化残差 Actor-Critic → 580 维修正动作块",
      "fig_path": "issues/media/2026-12-04/2612.01035.png",
      "fig_guide": "看图：双臂 OpenArm 配 Tesollo 灵巧手与 ZED Mini，依次完成放滤网、盖壶盖与倒水三步。",
      "grounding": "真机+仿真 (580D 真机水壶组装 33.3%→80.0% · 采集快 3.1× · 更新快 87×)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.01035",
      "pdf_url": "https://arxiv.org/pdf/2612.01035"
    },
    {
      "arxiv_id": "2612.04174",
      "title": "Fast and Adaptive Visual Memory for Video and World Models",
      "authors_short": "Liyuan Zhu, Chao Liu, Julius Berner 等",
      "affiliation": "NVIDIA · 斯坦福大学 · UIUC",
      "route": "World Model · WAM",
      "verdict_title": "H.264 搬进世界模型记忆：126fps 压缩，RoboMME 71%",
      "pain": "长程世界模型全留历史帧会撑爆显存与算力（1 分钟耗 334GB KV），定长截断或检索又容易把后面用得上的关键画面丢掉。",
      "bet": "做首个面向生成视频的运动补偿 Tubelet 编解码器：用光流形变前帧重建，只在预测失败处存多尺度残差，实现自适应全历史记忆。",
      "io_spec": "视频流+光流形变残差 → 126fps 因果 Tubelet 压缩 → 自回归世界动作预测",
      "fig_path": "issues/media/2026-12-04/2612.04174.png",
      "fig_guide": "看图：左列 23×/10× 压缩管线，右列效率 0.32 PFLOPs，RoboMME 71.3% 远超 LingBot-VA 40.4%。",
      "grounding": "长程基准+WAM 仿真 (60s 记忆 12 方案第一 · 省 18× 算力 · RoboMME 71.3%)",
      "code_status": "项目页已开 (HF+3)",
      "abs_url": "https://arxiv.org/abs/2612.04174",
      "pdf_url": "https://arxiv.org/pdf/2612.04174",
      "project_url": "https://research.nvidia.com/labs/amri/projects/codecmem/"
    },
    {
      "arxiv_id": "2612.00607",
      "title": "Perceptive whole-body loco-manipulation in the wild",
      "authors_short": "Aravind Elanjimattathil Vijayan, Emilio Palma, Marco Hutter 等",
      "affiliation": "苏黎世联邦理工 (ETH Zurich) · ANYbotics",
      "route": "灵巧与跨本体",
      "verdict_title": "爬野楼梯边走边写草书：ETH 统一野外全身移动操作接口",
      "pain": "现有足式移动操作大多局限于平地或定点作业，一旦走上湿滑台阶与碎石坡，机身晃动和落脚冲击会把末端精度彻底打散。",
      "bet": "把末端目标放进地形自适应坐标系，用螺旋线插值恒旋量轨迹训练并补偿机身运动，把复杂越障与精准末端跟踪合成统一控制接口。",
      "io_spec": "本体+地形感知+末端旋量指令 → 地形自适应全身策略 → 四足臂/人形联合动作",
      "fig_path": "issues/media/2026-12-04/2612.00607.png",
      "fig_guide": "看图：实拍野外爬楼光绘草书、跨 G1 人形迁移、7.7 m/s 全身抛球及 30kg 推箱开阀。",
      "grounding": "野外真机双本体 (ALMA-D + Unitree G1 · 均精度 1.58cm/0.91° · 爬楼写字 4.9cm)",
      "code_status": "Science Robotics 预印本",
      "abs_url": "https://arxiv.org/abs/2612.00607",
      "pdf_url": "https://arxiv.org/pdf/2612.00607"
    },
    {
      "arxiv_id": "2612.04162",
      "title": "DexScale: A Disaggregated, Live-Editable Framework for Continual Robot Learning at Scale",
      "authors_short": "Sam Mady, Mohak Bhardwaj, Ankur Handa, Nathan Ratliff 等",
      "affiliation": "NVIDIA",
      "route": "自改进 · RSI",
      "verdict_title": "多卡 RL 不停机热改奖励课程，LLM 代理 9 天跑千轮",
      "pain": "现有大规模机器人 RL 把仿真、缓冲与学习器死绑在一个任务里：单卡挂掉全盘崩，改一行奖励或课程也得停机重启重加载场景。",
      "bet": "把仿真采集器、共享 GPU 缓冲和学习器彻底解耦，允许研究员与 LLM 智能体在训练持续运行时热改奖励、任务、数据与算力规模。",
      "io_spec": "运行中日志+评估反馈 → LLM/研究员热编辑指令 → 解耦仿真/缓冲/学习弹性共训",
      "fig_path": "issues/media/2026-12-04/2612.04162.png",
      "fig_guide": "看图：中间展示热改闭环，外圈涵盖 18–73 DoF 爬楼、后空翻、插销与双臂灵巧搬箱任务。",
      "grounding": "大规模持续学习框架 (18–73 DoF 多任务 · LLM 代理 9 天发起 1000+ 轮 · 弹性扩缩)",
      "code_status": "项目页与开源框架已发布",
      "abs_url": "https://arxiv.org/abs/2612.04162",
      "pdf_url": "https://arxiv.org/pdf/2612.04162",
      "project_url": "https://dex-scale-framework.github.io/"
    },
    {
      "arxiv_id": "2612.03087",
      "title": "Safety-Conditioned Motion Tracking for Humanoid Robots",
      "authors_short": "Daniel Morton, Marco Pavone, Carmelo Sferrazza, Koushil Sreenath",
      "affiliation": "Amazon FAR · 斯坦福大学 · UC Berkeley · NVIDIA",
      "route": "灵巧与跨本体",
      "verdict_title": "安全约束直接训进人形跟踪：违规降 97%，G1 零碰撞",
      "pain": "人形动捕跟踪策略眼里没有环境障碍，直接上真机极易撞坏机身或伤人；而纯解析安全层在单脚急转等复杂接触下容易误杀摔机。",
      "bet": "在基础跟踪策略上加一段安全条件适配训练，引入障碍距离观测与对抗采样课程，无碍时全速跟踪、遇障时最小改动丝滑绕避。",
      "io_spec": "参考动作+障碍安全观测+保守度 → 安全条件 RL 策略 → 无碰撞人形全身控制",
      "fig_path": "issues/media/2026-12-04/2612.03087.png",
      "fig_guide": "看图：上排盲目跟踪撞围栏锥桶，下排 Unitree G1 实机贴边避障并在空旷区还原动作。",
      "grounding": "真机+仿真 (Unitree G1 硬件实测 · 约束违规降 97% · 泛化至未见障碍几何)",
      "code_status": "项目页与代码已开",
      "abs_url": "https://arxiv.org/abs/2612.03087",
      "pdf_url": "https://arxiv.org/pdf/2612.03087",
      "project_url": "https://amazon-far.github.io/safe_motion_tracking"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA vs WAM”告别口水战：真机湿实验亮出 67% 对 18% 硬账单",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "真机大考",
      "hot_take": "中文社区从去年互喷路线转向看真机交付，不少人吐槽 WAM 演示很炫但在精密接触和长程步骤里延迟高、泛化脆，想知道同台实测到底差多少。",
      "sober_note": "内参冷思考：SAGE-LabBench 在双臂真机亮出冷峻数字（VLA 67.8% vs WAM 18.1%），而英伟达 CodecMem 靠 126fps 记忆压缩把 WAM 刷到 71.3%，短板正被逐个填平。",
      "source_url": "https://arxiv.org/abs/2612.01851"
    },
    {
      "topic_title": "“遥操已死”再起波澜：低价灵巧手卷出穿戴直录新范式",
      "platform_source": "公开检索聚合（小红书 / 虎嗅）",
      "heat_label": "硬件风向",
      "hot_take": "小红书 DIY 极客与一线数采团队普遍苦遥操久矣——视觉手套缺触觉、重映射老偏移，买便宜灵巧手又常因砍掉传感干不了细活。",
      "sober_note": "内参冷思考：EXOperation 直接把不到 1300 美元的 3D 打印手做成“人手伸进去教、抽出来自己干”的一体机，POMDAR 94.7% 碾压遥操 10%，用结构创新绕开了重定向深坑。",
      "source_url": "https://arxiv.org/abs/2612.02910"
    },
    {
      "topic_title": "仿真资产与持续 RL 工业化：从手搓调参走向代理热编辑",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +6 / 代理编排",
      "hot_take": "社区热议“数字道场”卡在两头：柔体与多部件仿真资产靠人工手调太慢，多卡在线 RL 每次改奖励重启又疯狂烧掉 GPU 时长。",
      "sober_note": "内参冷思考：英伟达同日放出 USDCraft v2（HF+6，编码代理自进化造刚柔混合资产）与 DexScale（训练不停机由 LLM 热改奖励课程），正在把仿真炼丹变成 7×24 自动流水线。",
      "source_url": "https://huggingface.co/papers/2612.03411"
    },
    {
      "topic_title": "HF 空间记忆热潮：1.3B 实时四视角与可读写 3D 图灵机冲榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +11 / +9 / +3",
      "hot_take": "今日 HF Daily Papers 前排扎堆长程空间记忆：Adobe Synchro (+11)、World Turing Machine (+9) 与英伟达 CodecMem (+3) 同日角逐“长卷不失忆”。",
      "sober_note": "内参冷思考：世界模型正在集体走出 5 秒短视频舒适区，从“能生成好看几帧”转向“60 秒跨视角闭环不漂移、且算力够真机实时跑”。",
      "source_url": "https://huggingface.co/papers/2612.04228"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.04228",
      "route": "World Model · WAM",
      "title": "Synchro: Learning a Unified Video World Model with View-Time Autoregression",
      "affiliation_or_authors": "Adobe Research · UNC (Zun Wang 等, HF+11)",
      "one_liner": "1.3B 视角-时间自回归世界模型，实时生成四视角并从 20 秒外推至 60 秒一致长卷",
      "abs_url": "https://arxiv.org/abs/2612.04228"
    },
    {
      "arxiv_id": "2612.00140",
      "route": "World Model · WAM",
      "title": "World Turing Machine: Learning Read-Write Memory for 3D Worlds",
      "affiliation_or_authors": "Mingrui Wu · Qixiang Ye · Tong Zhang 等 (HF+9)",
      "one_liner": "可读写地址-内容 3D 记忆，免策略训练 ViewSuite 68.5% 超 ViewAgent 15.9 点",
      "abs_url": "https://arxiv.org/abs/2612.00140"
    },
    {
      "arxiv_id": "2612.01893",
      "route": "Agentic · Harness",
      "title": "KnowinAgent-for-RoboDojo Technical Report",
      "affiliation_or_authors": "Chunyang Zhang · Yinchuan Li 等 (HF+3)",
      "one_liner": "零示教固定 VLM 编码外壳，RoboDojo 82.8%、RoboTwin 2.0 十任务均达 95.0%",
      "abs_url": "https://arxiv.org/abs/2612.01893"
    },
    {
      "arxiv_id": "2612.04051",
      "route": "端到端 VLA",
      "title": "PACE: Progress Actively-internalized Conditioning Execution for Long-horizon Manipulation",
      "affiliation_or_authors": "Fei Ni · Jianye Hao · Jiankang Deng 等",
      "one_liner": "终点锚点内化任务进度并条件化动作解码，LIBERO 98.7%、真机长程操作达 74%",
      "abs_url": "https://arxiv.org/abs/2612.04051"
    },
    {
      "arxiv_id": "2612.01397",
      "route": "灵巧与跨本体",
      "title": "SOLE Searching: Simulated Foot Drops for Perceptive Humanoid Locomotion",
      "affiliation_or_authors": "Shivam Sood · Guillaume Sartoretti 等",
      "one_liner": "仿真落脚预估地形可供性，Unitree G1 34 地形 95% 且真机零样本登运行扶梯",
      "abs_url": "https://arxiv.org/abs/2612.01397"
    },
    {
      "arxiv_id": "2612.02077",
      "route": "World Model · WAM",
      "title": "LeanWAM: Lean Imagination for Efficient World Action Model Training",
      "affiliation_or_authors": "NUS (Ruonan Yu · Xinchao Wang 等)",
      "one_liner": "边界锚定稀疏深度路由瘦身未来帧计算，WAM 训练算力省 2.04 倍且成功率反升",
      "abs_url": "https://arxiv.org/abs/2612.02077"
    },
    {
      "arxiv_id": "2612.01109",
      "route": "力控与触觉",
      "title": "TouchMem: Improving Embodied Coding Agents with Tactile Memory",
      "affiliation_or_authors": "复旦大学 (Jizhong Li · Zuxuan Wu · Yu-Gang Jiang 等)",
      "one_liner": "为 CaP-X 编码代理引入触觉表征压缩与闭环检索，TouchMem-Bench 达 86.3% 并过真机",
      "abs_url": "https://arxiv.org/abs/2612.01109"
    },
    {
      "arxiv_id": "2612.03747",
      "route": "RL 后训练",
      "title": "What Matters for Sim-to-Real Locomotion on Your Newly Built Humanoid",
      "affiliation_or_authors": "Menlo Research (Ariel Bowen Hu 等, 代码已开)",
      "one_liner": "自研开源人形 Asimov 1 从零固件到 Sim2Real 实录，单策略直迁三台独立装配机",
      "abs_url": "https://arxiv.org/abs/2612.03747"
    }
  ]
});
