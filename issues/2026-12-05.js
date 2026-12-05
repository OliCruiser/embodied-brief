window.__registerBriefIssue && window.__registerBriefIssue("2026-12-05", {
  "date": "2026-12-05",
  "issue_no": "NO.07 · 2026.12.05",
  "editor_headline": "1.8万小时零样本VLA开源，WAM解码提速23.7倍",
  "editor_deck": "今日 8 篇精选与 8 条快讯：SageVLA-A2 与 EviPilot 领衔，SpecWAM、ABot-World-0.5 与跨本体人形齐发。",
  "route_focus": "零样本长记忆 VLA / 无仿真 VQA 外壳 / WAM 23.7× 加速 / 33 款跨本体与力控人形",
  "source_window": "arXiv 最新批次 (12/03) · Hugging Face Daily Papers · 社区检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.06090",
      "title": "SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning",
      "authors_short": "Haoxiang Ma, Jiahao Jiang, Liqun He, Weinan Zhang 等",
      "affiliation": "上海人工智能实验室 (Shanghai AI Lab)",
      "route": "端到端 VLA",
      "verdict_title": "1.8万小时统一自回归：单权重真机零样本飙至80.7%",
      "pain": "现有 VLA 多把操作当几秒短视模仿，丢掉任务进度与物理因果，换条新指令就得重采数据逐任务微调。",
      "bet": "在统一自回归主干中融合32帧视觉历史、结构化文本推理与正逆向未来预测，配轻量流匹配解码，把机器人学拉回长序列建模。",
      "io_spec": "指令+32帧视觉历史+当前图 → 文本/未来图自回归推理+流匹配 → 连续双臂动作块",
      "fig_path": "issues/media/2026-12-05/2612.06090.png",
      "fig_guide": "看图：上排1.8万小时数据与32帧记忆，中排统一推理主干，下排ARX双机零样本、抓空自纠与雷达图。",
      "grounding": "真机+仿真 (ARX-ACONE/LIFT2 零样本 80.7% · SFT 83.3% · X2Real 76.7%)",
      "code_status": "代码/模型/项目页全开 (HF+5)",
      "abs_url": "https://arxiv.org/abs/2612.06090",
      "pdf_url": "https://arxiv.org/pdf/2612.06090",
      "code_url": "https://github.com/Sage-PhysicalAI/SageVLA-A-series",
      "project_url": "https://sage-physicalai.github.io/sagevla-a2/"
    },
    {
      "arxiv_id": "2612.05163",
      "title": "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training",
      "authors_short": "Zhe Hu, Rui Jiang, Ying Chen, Yixiao Ge 等",
      "affiliation": "小鹏机器人 (XPENG Robotics) · 香港理工大学",
      "route": "Agentic · Harness",
      "verdict_title": "零仿真滚动作：静态VQA训Python外壳，闭环大涨20点",
      "pain": "给 VLM 外挂视觉工具并不等于会用：何时调工具、怎么写代码算几何、看错如何返工，靠仿真在线 RL 训又太贵。",
      "bet": "用持久化 Python 代码外壳统一视觉问答与闭环执行，只靠静态 VQA 冷启动 SFT 加可验证答案代理 RL 训出证据策略。",
      "io_spec": "视觉观测+任务指令 → 持久Python工作区调定位/分割/重建工具 → 验证后执行动作",
      "fig_path": "issues/media/2026-12-05/2612.05163.png",
      "fig_guide": "看图：上排持久Python工作区调工具闭环取证，下排12项视觉基准73.4%与VIGIL/EB大涨20点。",
      "grounding": "12项视觉+闭环具身 (VIGIL 50.5/+20.3 · EB-ALF 70.7%/+20pp · EB-HAB 63.7%)",
      "code_status": "项目页已开 (HF+38 今日榜首)",
      "abs_url": "https://arxiv.org/abs/2612.05163",
      "pdf_url": "https://arxiv.org/pdf/2612.05163",
      "project_url": "https://xpeng-robotics.github.io/EviPilot"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.05210",
      "title": "SpecWAM: Unlocking Real-Time World Action Models in One GPU-Hour with Draft-and-Correct Decoding",
      "authors_short": "Yuye Li, Liulei Li, Ruoyu Qi, Wenguan Wang 等",
      "affiliation": "浙江大学 · 河套学院 · 智元机器人 (AgiBot) · 中山大学",
      "route": "World Model · WAM",
      "verdict_title": "1卡小时训3.3M LoRA：草拟+批改把WAM提速23.7倍",
      "pain": "缓存视频特征的 WAM 仍被动作专家 10 步去噪拖慢；普通投机解码把草稿当一次性猜想，拒收就回退重算。",
      "bet": "训 3.3M 缓存感知 LoRA 一步出草稿，再用单次批处理教师调用同时低噪微调接收稿、高噪重画拒收稿，合产每步动作。",
      "io_spec": "冻结WAM视频缓存 → 3.3M LoRA一步草稿+单批教师高低噪校验 → 实时动作块",
      "fig_path": "issues/media/2026-12-05/2612.05210.png",
      "fig_guide": "看图：(a) 传统投机解码拒收全丢弃重跑10步；(b) SpecWAM单次批调用同时纠偏与重画。",
      "grounding": "WAM 基准实测 (<1 GPU时 · RoboTwin 2.0 胜投机解码 +18.84% · 最高提速 23.7×)",
      "code_status": "论文已发 (HF+12 · 暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.05210",
      "pdf_url": "https://arxiv.org/pdf/2612.05210"
    },
    {
      "arxiv_id": "2612.05986",
      "title": "ABot-World-0.5: Reliable Physical Intelligence via Scaling",
      "authors_short": "Fan Jiang, Zhaoxu Sun, Mengchao Wang, Ning Guo 等",
      "affiliation": "阿里巴巴高德 (AMAP CV Lab)",
      "route": "World Model · WAM",
      "verdict_title": "30B原生音画世界模型：120万因果交互令物理稳度翻倍",
      "pain": "交互世界模型常把画面画得很真却频频穿模、违背重力，动作改变场景后无法延续到下一步，因果链一碰就断。",
      "bet": "把交互数据扩至 120 万条并从 Iris-5B 扩到原生音画 Halo-30B，用物理失败回流自改进加蒸馏跑出 720p/24FPS 实时交互。",
      "io_spec": "动作/局部事件提示+历史帧 → PhysTracer+EventAlign因果音画生成 → 720p/24FPS流",
      "fig_path": "issues/media/2026-12-05/2612.05986.png",
      "fig_guide": "看图：覆盖人形搬运、机械臂抓取、自动驾驶与开放场景的因果一致交互世界生成切片。",
      "grounding": "物理因果缩放验证 (150K→1.2M 可靠度翻倍 · 30B 省 37.5% 数据超 5B · 720p@24FPS)",
      "code_status": "项目页已开 (HF+21)",
      "abs_url": "https://arxiv.org/abs/2612.05986",
      "pdf_url": "https://arxiv.org/pdf/2612.05986",
      "project_url": "https://amap-cvlab.github.io/ABot-World"
    },
    {
      "arxiv_id": "2612.05666",
      "title": "Thor2: Force-Aware Humanoid Whole-Body Control from Aligned Motion-Force Priors",
      "authors_short": "Gangyang Li, Weitao Zhang, Hongwu Wang, Shaqi Luo 等",
      "affiliation": "北京智源人工智能研究院 (BAAI)",
      "route": "灵巧与跨本体",
      "verdict_title": "部署零力传感器：动作-力先验让人形推车拉重门不翻车",
      "pain": "人形模仿数据缺同步外力，仿真里乱加随机扰动又破坏发力相位、拖垮空载精度，一拉重门推车就失衡飘移。",
      "bet": "用便携 VR 配双手三轴力传感录对齐动作-力先验，借受限特征残差与历史隐式状态估计，实机无须手部力传感也能抗载。",
      "io_spec": "本体观测历史+参考动作 → 隐式力潜变量估计+受限特征残差策略 → 抗载全身控制",
      "fig_path": "issues/media/2026-12-05/2612.05666.png",
      "fig_guide": "看图：Unitree G1 实机零样本完成 (a)拉载重车 (b)提水袋 (c-e)开冰箱/微波炉与重门。",
      "grounding": "真机+仿真 (Unitree G1 实机零样本 · 负载跟踪 85.3%/+7.2pp · VLA推车+50pp)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.05666",
      "pdf_url": "https://arxiv.org/pdf/2612.05666"
    },
    {
      "arxiv_id": "2612.05294",
      "title": "Zero-Tracker: Enabling Zero-Shot Cross-Embodiment Whole-Body Tracking via Dual-Space Jacobian Transformers",
      "authors_short": "Yifei Huang, Yazhao Yang, Zhihui Cai, Zhiheng Ma 等",
      "affiliation": "东南大学 · 南科大 · 深圳理工 · 西安交大 · Primotion 等",
      "route": "灵巧与跨本体",
      "verdict_title": "皮影戏对偶雅可比控制：零调参直驱27款未见商用人形",
      "pain": "跨本体人形跟踪器常硬预测黑盒关节角，换台陌生身高重量或自由度的机器人就追不可达位姿、力矩抖动甚至摔机。",
      "bet": "借鉴皮影戏，将解析正运动学与雅可比前推/回拉嵌进 100% 共享 Transformer，围绕 9 锚点做运动-广义力导纳控制。",
      "io_spec": "9锚点参考+任意URDF/MJCF → 雅可比双空间Transformer+柔顺导纳 → 免PD调参电机指令",
      "fig_path": "issues/media/2026-12-05/2612.05294.png",
      "fig_guide": "看图：单套权重零适配器同台齐舞 9 品牌 16 款商用人形（13 款零样本，17–67kg/18–30D）。",
      "grounding": "33款商用人形基准 (16品牌/27款零曝光 · SEED-200 76.2% · LAFAN-60 翻近3倍)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.05294",
      "pdf_url": "https://arxiv.org/pdf/2612.05294",
      "project_url": "https://zero-tracker.github.io/"
    },
    {
      "arxiv_id": "2612.05631",
      "title": "GuidedVTLA: Where Proactive Tactile Guidance Meets Reactive Tactile Refinement",
      "authors_short": "Shengqi Xu, Guojin Zhong, Zuxuan Wu, Yu-Gang Jiang 等",
      "affiliation": "复旦大学 · NeoteAI · 哈工大 · 港中深",
      "route": "力控与触觉",
      "verdict_title": "光学触觉慢快双用：接触阶段导引+低频微调稳过双真机",
      "pain": "多数视触觉 VLA 只把触觉当局部被动反馈，既分不清当前处于哪个接触阶段，又在非接触期被传感器抖动带偏动作。",
      "bet": "融合光学触觉累计形变与瞬态差分做共享阶段导引，慢专家走接触感知 MoE 生成动作块，快专家在低频谱子空间平滑纠偏。",
      "io_spec": "多视角图像+光学触觉时序动态 → 接触感知MoE慢专家+低频谱快微调 → 平滑精操动作",
      "fig_path": "issues/media/2026-12-05/2612.05631.png",
      "fig_guide": "看图：(a) 对比标准/慢快/GuidedVTLA 三架构；(b) 展示接触感知低频谱在线微调如何去抖。",
      "grounding": "双平台真机+仿真 (ALOHA+Flexiv 6项多阶段任务全胜 · 插头80% · 齿轮75% · 薯片85%)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.05631",
      "pdf_url": "https://arxiv.org/pdf/2612.05631",
      "code_url": "https://github.com/Shengqi77/GuidedVTLA",
      "project_url": "https://shengqi77.github.io/GuidedVTLA-Web/"
    },
    {
      "arxiv_id": "2612.06147",
      "title": "LoopEngine: Recursive Self-Improvement of Generalist Robot Policies from Deployment Rollouts",
      "authors_short": "Bofang Jia, Runxu He, Xinyang Song, Ziwei Wang 等",
      "affiliation": "南洋理工 (NTU) · 复旦 · NUS · 清华 · 极佳科技 (GigaAI)",
      "route": "自改进 · RSI",
      "verdict_title": "砍掉价值模型与打分器：纯靠二值成败让真机递归冲72%",
      "pain": "真机自改进只模仿成功轨迹收益见顶，想利用失败轨迹又得外挂价值模型或打分器，估值带噪且每轮都得重训。",
      "bet": "只用部署轨迹的二值成败标签：先自模仿成功轨迹，再把当轮与上轮编组做相对反馈消化失败，逐轮闭环更新重部署。",
      "io_spec": "部署成败轨迹(仅二值标签) → 成功自模仿+跨轮组内相对更新 → 迭代强化通用策略",
      "fig_path": "issues/media/2026-12-05/2612.06147.png",
      "fig_guide": "看图：展示 demos 初始化后多轮部署采集、成功自模仿与相对策略更新的免价值模型闭环。",
      "grounding": "双平台真机+仿真 (Franka 48.2%→72.0% 超Q-Planning 57.8% · PiPER双模型OOD齐涨)",
      "code_status": "代码/项目页/HF集合全开",
      "abs_url": "https://arxiv.org/abs/2612.06147",
      "pdf_url": "https://arxiv.org/pdf/2612.06147",
      "code_url": "https://github.com/BofangJia/LoopEngine",
      "project_url": "https://bofangjia.github.io/LoopEngine/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA 已死”吵完一年：大厂不再站队，集体转向统一序列与加速",
      "platform_source": "公开检索聚合（小红书 / 知乎 / 36kr）",
      "heat_label": "路线融合",
      "hot_take": "中文社区复盘 2026 全年路线口水战达成共识：纯 VLA 缺物理常识、纯 WAM 慢且难控，大家开始关注谁能把语义推理、未来预测与实时控制真正合体。",
      "sober_note": "内参冷思考：今天同日交卷——SageVLA-A2 把 32 帧记忆与未来图塞进单自回归主干做到 80.7% 真机零样本，SpecWAM 用 1 卡小时把 WAM 解码拉快 23.7 倍。",
      "source_url": "https://huggingface.co/papers/2612.06090"
    },
    {
      "topic_title": "HF 榜首双雄：小鹏无仿真 Python 外壳与英伟达 33B 蒸馏并列 +38",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +38 / +21 / +12",
      "hot_take": "今日 HF Daily Papers 前排全是硬核工程范式：EviPilot(+38) 靠静态 VQA 训工具外壳直迁具身，AnyFlow 2.0(+38) 蒸馏 33B 视频模型，ABot-World-0.5(+21) 拼物理因果缩放。",
      "sober_note": "内参冷思考：与其在昂贵仿真器里硬撞在线 RL，不如先在静态可验证数据上把“调用工具+核验结果”的骨架训透，再迁移到闭环环境，性价比差出一个量级。",
      "source_url": "https://huggingface.co/papers/2612.05163"
    },
    {
      "topic_title": "跨本体与力控人形祛魅：社区不再只看空翻，开始盯重活与免调参",
      "platform_source": "公开检索聚合（知乎 / 36kr / 开发者社区）",
      "heat_label": "人形落地",
      "hot_take": "一线工程师普遍吐槽：展台跳舞视频看腻了，真进厂最怕两件事——换台机型就要重写 PD 参数，以及一碰推车重门就因纯运动学控制当场翻车。",
      "sober_note": "内参冷思考：Zero-Tracker 把解析雅可比写进网络直驱 27 款未见人形，Thor2 部署端去掉手部力传感器也能推拉重载，正把人形控制拉向工业可用。",
      "source_url": "https://arxiv.org/abs/2612.05294"
    },
    {
      "topic_title": "纯视觉盲操见顶：视触觉慢快分层与无打分器真机自进化成新热点",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "触觉与 RSI",
      "hot_take": "社区共识“光看视频学不会怎么用力”，但加了触觉又常被噪声带偏；同时部署后如何低成本吸收失败数据，一直卡在价值模型难训。",
      "sober_note": "内参冷思考：GuidedVTLA 用光学触觉做阶段导引+低频微调，LoopEngine 干脆砍掉价值模型仅凭二值成败把 Franka 拉到 72%，两项都把真机部署链路做薄了。",
      "source_url": "https://arxiv.org/abs/2612.06147"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.05268",
      "route": "World Model · WAM",
      "title": "CrossWAM: Imagine, Execute, Refine for Zero-Shot Cross-Embodiment Manipulation",
      "affiliation_or_authors": "北京大学 · 小米机器人 · 清华大学 (Qiwei Li 等)",
      "one_liner": "擦除源臂留抽象夹爪轨迹并闭环纠偏，跨本体+跨视角真机 ARX/Piper 零样本涨 17.5%",
      "abs_url": "https://arxiv.org/abs/2612.05268"
    },
    {
      "arxiv_id": "2612.05524",
      "route": "World Model · WAM",
      "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
      "affiliation_or_authors": "NVIDIA (Yuchao Gu · Song Han · Han Cai 等, HF+38)",
      "one_liner": "同态轨迹与分布联合蒸馏，单阶段无数据蒸馏 5.6B–33B 视频扩散与流式世界模型",
      "abs_url": "https://arxiv.org/abs/2612.05524"
    },
    {
      "arxiv_id": "2612.05756",
      "route": "力控与触觉",
      "title": "DexTacHIL-RL: Task-Constrained Human Intervention for Visuo-Tactile Dexterous Reinforcement Learning",
      "affiliation_or_authors": "日本东北大学 (Ruiqiang Wang · Koichi Hashimoto 等)",
      "one_liner": "手把手教出 16 自由度灵巧手 1D 语义路径配指尖触觉人机 RL，真机四任务 43%→90%",
      "abs_url": "https://arxiv.org/abs/2612.05756"
    },
    {
      "arxiv_id": "2612.06153",
      "route": "World Model · WAM",
      "title": "Aligning Imagination to Action: Self-Imagination Post-Training for World Action Models",
      "affiliation_or_authors": "Bofang Jia · Xinyang Song · Ziwei Wang 等",
      "one_liner": "仅用成功轨迹中自想象未来微调世界模型、冻结动作专家，让想象对齐可执行动作",
      "abs_url": "https://arxiv.org/abs/2612.06153"
    },
    {
      "arxiv_id": "2612.05027",
      "route": "端到端 VLA",
      "title": "PEACH: Grasping Fast, Accelerating Objects with a VLA and High-Speed Vision",
      "affiliation_or_authors": "Taiga Ohbe · Taku Senoo · Atsushi Konno",
      "one_liner": "数百 FPS 高速视觉提运动特征配 100Hz 异步流匹配，1.8m/s 加速传送带抓取达 86.9%",
      "abs_url": "https://arxiv.org/abs/2612.05027"
    },
    {
      "arxiv_id": "2612.06159",
      "route": "灵巧与跨本体",
      "title": "RoboMo: Bridging Humanoid Motion Generation and Whole-Body Dynamics via a Motion-Tracker-Guided Differentiable World Model",
      "affiliation_or_authors": "Chenhui Dong · Zhipeng Wang · Bin He 等",
      "one_liner": "跟踪器引导的可微世界模型反传动力学误差，让文本/音乐生成长程人形动作稳落地真机",
      "abs_url": "https://arxiv.org/abs/2612.06159"
    },
    {
      "arxiv_id": "2612.06259",
      "route": "自改进 · RSI",
      "title": "Language to Co-Design (L2D): Towards Self Evolving Robots",
      "affiliation_or_authors": "Kehlani Fay · Michael Tolley · Sha Yi · Xiaolong Wang",
      "one_liner": "免训练语言到机械+控制协同设计，跨五类本体 15 任务，仿真负载优化后 3D 打印上真机",
      "abs_url": "https://arxiv.org/abs/2612.06259"
    },
    {
      "arxiv_id": "2612.05701",
      "route": "自改进 · RSI",
      "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
      "affiliation_or_authors": "Shiyu Huang · Junjie He · Ping Luo · Baoqiu Cui 等",
      "one_liner": "提出具身自进化六级分类与对照审计协议，实审 24 个公开系统指出持续自主进化缺口",
      "abs_url": "https://arxiv.org/abs/2612.05701"
    }
  ]
});
