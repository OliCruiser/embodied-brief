window.__registerBriefIssue && window.__registerBriefIssue("2026-12-24", {
  "date": "2026-12-24",
  "issue_no": "NO.26 · 2026.12.24",
  "editor_headline": "一条生成视频学一个任务，任务池放大 64 倍",
  "editor_deck": "今日 2 篇头版 5 篇精选：一条生成视频教 G1 装车拉车；世界模型里任务堆到 1,024 个，真机新任务涨到 70.70%。",
  "route_focus": "生成视频示范 / 世界模型内强化学习 / 智能体运行时评测 / 视觉动作图 / 力控强化学习 / 免传感器触觉 / 记忆型人形基准",
  "source_window": "arXiv cs.RO 12/23 新文 109 篇 · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.37691",
      "title": "Keep-In-Touch (KIT): Preserving Task-Critical Contact in Humanoid Loco-Manipulation Using Generated Human Video",
      "authors_short": "Hojune Kim, Vishal Subbiah, Kota Kondo, Evonne Johnson, Timothy Chen, Mac Schwager",
      "affiliation": "斯坦福大学 · Rovo Labs",
      "route": "灵巧与跨本体",
      "verdict_title": "一条生成视频学一个任务：仿真 83.8–92.5%",
      "pain": "每学一个新的人形移动操作任务都要真人示范；改用视频模型生成，三维重建和重定向又会把手指从接触点上挪开。",
      "bet": "把何时、何处接触记成一份接触记录，同一份记录既指导三维重建、重定向到 G1，也指导可微世界模型里的策略训练。",
      "io_spec": "一张场景图+指令+物体尺寸→生成人类视频→接触记录→G1 参考动作→残差策略 50 Hz 控制",
      "fig_path": "issues/media/2026-12-24/2612.37691.png",
      "fig_guide": "看图：左为一张图配三条指令，右为一条指令配三张图；上中下三行是生成视频、G1 参考、真机。",
      "grounding": "斯坦福大学 · Rovo Labs；Unitree G1 + Dex3 灵巧手，MuJoCo Warp 400 Hz、策略 50 Hz · 流程：GPT-6 Sol 把指令展开成动作序列，MiniMax H3 Max 生成视频，SAM 3D 重建物体网格；冻结 SONIC 跟踪器只训残差策略，梯度穿过预测物体轨迹与接触载荷的可微世界模型 · 三个多物体任务各只用一条生成视频；每个策略 64 个测试布局 × 5 次 = 320 次：送达率 98.4 / 98.1 / 93.4%，严格成功率（送达 + 载荷 + 抓握几何）88.1 / 92.5 / 83.8% · 重定向后的手在 99.1–99.8% 的手帧里满足贴近 5 毫米、穿入不超 3 毫米，OmniRetarget 只有 10.8–45.4% · 换成 OmniRetarget 参考：行李箱送达同样 98.1%，严格成功率只有 17.2%；去掉训练里的接触监督，送达仍有 96–99%，严格成功率掉到 0.3 / 32.2 / 0% · 成本：单张 RTX PRO 6000 Blackwell 平均 2.7 小时；同样 3,850 万仿真步数下 PPO 测试里一次都没送达，延长 10.4–17.6 倍步数后才首次送达 · 局限：严格成功率全在仿真；真机只演示了 6 个技能，论文自述要重复真机试验才能量化鲁棒性；遮挡时接触区间要人工标注；物体尺寸须已知",
      "code_status": "项目页已开 · 代码未公开",
      "abs_url": "https://arxiv.org/abs/2612.37691",
      "pdf_url": "https://arxiv.org/pdf/2612.37691",
      "project_url": "https://hojjunekim.github.io/kit"
    },
    {
      "arxiv_id": "2612.35592",
      "title": "Scaling Reinforcement Learning in World Models for Generalist Embodied Agents",
      "authors_short": "Zhilong Zhang, Yihao Sun, Longfei Li, Hao Luo, Da Peng, Ceyuan Yang, Qian Wang",
      "affiliation": "字节跳动 Seed · 南京大学",
      "route": "World Model · WAM",
      "verdict_title": "任务从 16 堆到 1,024：真机 41.58%→70.70%",
      "pain": "强化学习靠真机试错太慢太贵；物理仿真与现实有差距；世界模型里的强化学习又只在少数几个任务上做过。",
      "bet": "把任务池本身放大：让智能体从录制视频里造任务、改初始场景、滚动验证，再在世界模型里并行采样，用 PPO 更新策略。",
      "io_spec": "头部+双腕三路图像+指令→自回归 VLA 出双臂末端增量与夹爪→世界模型预测下一帧三视角→VLM 打分→PPO",
      "fig_path": "issues/media/2026-12-24/2612.35592.png",
      "fig_guide": "看图：左为世界模型训练数据，中为智能体造任务与场景增广，右为策略在世界模型里采样、拿打分、更新。",
      "grounding": "字节跳动 Seed · 南京大学；世界模型由预训练 Omni 在第一人称人类视频、UMI 录制与真机轨迹上微调，预测头部与双腕三视角；策略是自回归 VLA，PPO 更新，奖励来自 VLM 打分 · 任务池由智能体从录制视频里选初始帧、写结构化任务，再用图像合成把每个任务扩到 16 个初始场景并滚动验证 · 规模实验：在 16 / 64 / 256 / 1,024 个任务（最大池 16,384 个场景）上做模型内强化学习 · 真机评测：228 个没见过的新任务，每任务 5 次、每个策略 1,140 条轨迹；成功率 SFT 41.58% → 48.60 / 58.33 / 66.23 / 70.70%；1,024 任务策略在 17 类技能里 16 类超过 SFT，擦拭 +54.55、堆叠 +53.85、交接 +40.00 点 · 指令遵循：拿错物体 3.9→2.9%、用错手 6.9→0.5%、接触区域错 8.4→4.2%；成功回合平均耗时 13.13→7.81 秒（−40.5%）· 长程：GPT-6 Astra 当上层、四类多阶段任务各 5 次，带 RL 策略平均子任务进度 83.3%，不带 RL 41.3%，单独 Astra 34.2% · 局限：世界模型物理保真度是主要瓶颈，策略可能利用模型误差；论文没写真机型号；场景增广到 16 个后收益趋平",
      "code_status": "项目页已开 · 代码与权重未公开",
      "abs_url": "https://arxiv.org/abs/2612.35592",
      "pdf_url": "https://arxiv.org/pdf/2612.35592",
      "project_url": "https://mbrl-scaling.org/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.37516",
      "title": "RUA-Arena: Benchmarking Recursive Self-Improvement for Robot-Use Agents",
      "authors_short": "Xingwu Zhang, Jingyi Zhang, Yuxi Wei, Fan Feng, Duanyang Du, Changxu Wei, Zhiyu Zheng, Dongzhou Cheng, Xiaojuan Qi, Jiangning Zhang, Jiaxing Huang",
      "affiliation": "香港理工大学 · 南洋理工大学 · 香港大学 · 香港中文大学等七家",
      "route": "Agentic · Harness",
      "verdict_title": "七套运行时同台：自改进最多带到 68.9%",
      "pain": "各家自改进运行时都在自己的任务集和预算上报数，横向比不了；反复练同一套环境还可能只是背下坐标。",
      "bet": "把基座模型、RGB 观测和工具预算全部钉死，只让运行时当变量：先练习、再冻结、最后在六种分布偏移下考迁移。",
      "io_spec": "前视与腕部 RGB+关节状态+指令→运行时写代码、技能、记忆→6 自由度末端目标；每回合 35 步上限",
      "fig_path": "issues/media/2026-12-24/2612.37516.png",
      "fig_guide": "看图：上为六种偏移下的同一任务，中为练习、冻结、零样本偏移的流程，右为偏移成功率对单回合耗时。",
      "grounding": "香港理工大学 · 南洋理工大学 · 香港大学 · 香港中文大学等七家；全部在 Isaac Sim 里跑，8 个场景 1 个练习 7 个留出 · 7 套运行时（零样本 + RPent、ENPIRE、ASPIRE、EmbodiedEvo、RoboRSI、SEEK）× 3 个基座（Gemini 4 Neon、GPT-6.3 Astra、GPT-6-Luna）· 539 个已验证实例，每套运行时 210 回合（30 练习 + 180 偏移），合计 4,410 回合；30 个任务族（15 单臂 15 双臂），四种臂：Franka、UR5e、双 ARX X5、双 I2RT YAM · 练习每任务族 6 次；冻结产物 SHA-256 校验只读挂载；沙箱隔离，只有 RGB、相机参数和关节反馈，没有深度、位姿和测试奖励 · GPT-6.3 Astra：EmbodiedEvo 偏移成功率 68.9%、RPent 67.2%、ENPIRE 56.7%、RoboRSI 50.0%、ASPIRE 37.2%、SEEK 20.6%、零样本 13.3%；Gemini 4 Neon 上 ENPIRE 48.3% 领先，SEEK 与 ASPIRE 低于零样本；GPT-6-Luna 上没有一套超过 2.2% · 物体与任务规则偏移最难，场景、指令、本体最宽松；限时 300 秒后 RPent 反超 · 局限：全在仿真；每条件只跑 1 个实例，邻近名次在噪声内",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.37516",
      "pdf_url": "https://arxiv.org/pdf/2612.37516",
      "code_url": "https://github.com/xwzhang221/RUA-Arena",
      "project_url": "https://xwzhang221.github.io/RUA-Arena/"
    },
    {
      "arxiv_id": "2612.36781",
      "title": "Mira-Action: Canonical Visual Action Maps for Robotic World Models",
      "authors_short": "Zeyuan He, Tianjia Liu, Yang-Tian Sun, Zehuan Huang, Rui Wang, Yan-Pei Cao, Li Jiang, Xiaojuan Qi",
      "affiliation": "香港大学 · 香港中文大学（深圳）· VAST · 南方科技大学",
      "route": "World Model · WAM",
      "verdict_title": "把动作画成像素图：跨五台机器人 33.2%",
      "pain": "视频扩散模型懂画面不懂关节角：低维动作和视觉表征对不上，还要额外训一个解码器才能变回可执行动作。",
      "bet": "让每个机器人像素存它在固定参考姿态下的表面坐标，动作就成了一张图，既能当条件也能当预测目标。",
      "io_spec": "图像+指令→Wan2.2 联合生成未来画面与规范坐标图→神经解码器或免训练求解器→末端动作",
      "fig_path": "issues/media/2026-12-24/2612.36781.png",
      "fig_guide": "看图：上为动作在指令、坐标图、视频先验之间互转；下为 RGB 掩码、点图、规范坐标的差别与三组结果。",
      "grounding": "香港大学 · 香港中文大学（深圳）· VAST · 南方科技大学；视频主干 Wan2.2-5B，神经解码器约 0.5B；仿真在 RoboTwin2.0 的 8 个 Aloha-AgileX 任务，干净到随机场景，每任务 100 次 · 规范坐标图：每个机器人像素存该表面点在固定姿态下的归一化坐标，不随纹理、光照、视角变化 · 动作解码：真值表征经 VAE 重建后回放整段动作，坐标图求解器 93.1%、神经解码 91.4%，点图 90.8% / 89.8%，RGB 掩码 79.0%；从 RGB 视频反推动作 88.5%，直接反推 78.5%（专家动作回放 93.0%）· 策略成功率（8 任务平均）：带机器人预训练 48.1%，同设置 RGB 掩码 25.5%、点图 31.9%、OpenWAM 45.1%；不带预训练 25.6% 与 13.5%；再加 79,400 段跨本体预训练后 60.75% 与 64.75% · 跨本体：五台机器人联合训练 33.2%，OpenWAM 2.0%；留出一台零样本 Aloha-AgileX 29.7%、Piper 13.0% · 真机 Unitree G1-D：视觉干扰 40→80%、位置变化 20→70%（对 Fast-WAM，各 10 次）· 局限：真机各设置只有 10 次；零样本换本体绝对值仍低",
      "code_status": "项目页已开 · 代码未公开",
      "abs_url": "https://arxiv.org/abs/2612.36781",
      "pdf_url": "https://arxiv.org/pdf/2612.36781",
      "project_url": "https://vast-eden.ai/?p=mira-action"
    },
    {
      "arxiv_id": "2612.37085",
      "title": "ForceSteer: Force-Guided Noise and Compliance Steering for Real-World VLA Reinforcement Learning",
      "authors_short": "Yuxuan Xiao, Changtong Chen, Yao Li, Shuai Shao, Weikai Shi, Zhimeng Zhao, Meng Wang, Ruoyu Pang, Jianmin Ji, Yanyong Zhang",
      "affiliation": "中国科学技术大学 · 南伊利诺伊大学爱德华兹维尔分校 · Tianyi Transportation Technology",
      "route": "RL 后训练",
      "verdict_title": "真机强化学习带力反馈：五任务 47.3%→81.3%",
      "pain": "给 VLA 做真机强化学习时，只看图像定不了接触细节；高维动作噪声难探索；动作块频率低，跟不上接触变化。",
      "bet": "把最近的力与力矩历史喂进噪声初始化，分块自回归生成噪声，再用高频力反馈调柔顺度，并给奖励加上力惩罚。",
      "io_spec": "图像+本体状态+力/力矩历史→冻结的 VLA 出动作块→噪声引导策略改写→导纳控制 30 Hz 执行",
      "fig_path": "issues/media/2026-12-24/2612.37085.png",
      "fig_guide": "看图：上为不带力反馈的常规强化学习，下为 ForceSteer 多出的历史力、柔顺控制与力曲线，右为三种执行结果。",
      "grounding": "中国科学技术大学 · 南伊利诺伊大学爱德华兹维尔分校 · Tianyi Transportation Technology；硬件是 Monte 双臂机器人，每臂 7 自由度 xArm，腕部 RGB-D 相机，末端法兰装六轴力/力矩传感器；30 Hz 控制，基础 VLA 预测 32 步、动作块 20 步；冻结基础模型，只训轻量噪声引导策略、评论家与阻尼网络 · 五个真机精密装配任务：装齿轮、齿轮装配、零件装配（低接触），插 USB、插插头（需持续施力）；每个成功率 30 次真机试验 · 平均成功率 47.3%→81.3%；低接触三项 41.1%→70.0%，平均峰值接触力 25.0→11.2 牛；装齿轮 80→100%、齿轮装配 20→50%、零件装配 23.3→60%、插 USB 40→100%、插插头 73.3→96.7% · 对照（零件装配 / 插 USB）：π0 23.3 / 23.3%，π0.5 33.3 / 30.0%，ForceVLA 23.3 / 33.3%，TA-VLA 23.3 / 40.0%，HIL-SERL 0 / 0，DSRL 最好 40.0 / 50.0%，RLT+π0.5 23.3 / 73.3% · 消融：去掉自回归噪声 60.0→50.0% 与 100→83.3%，换 MLP 43.3 / 80.0%，去掉历史力 53.3 / 90.0% · 局限：8 页短文，未提代码与项目页；每格 30 次；只在一套双臂平台上测过",
      "code_status": "论文未提代码与项目页",
      "abs_url": "https://arxiv.org/abs/2612.37085",
      "pdf_url": "https://arxiv.org/pdf/2612.37085"
    },
    {
      "arxiv_id": "2612.36281",
      "title": "4DTac: Imagining Touch from Visual Geometry for Contact-Rich Manipulation",
      "authors_short": "Haoming Li, Yezhou Yang, Taha Shaheen, Xuechao Zhang, Tingyu Zhang, Heni Ben Amor, Yu Zhang, Xu Xie",
      "affiliation": "亚利桑那州立大学 · Neural Motion · Physical AI Stealth Startup",
      "route": "力控与触觉",
      "verdict_title": "不装触觉传感器：UR5 零样本 63.3%→73.3%",
      "pain": "触觉传感器贵、易坏，现成机器人数据集里几乎没有；相机又看不清手指和物体到底有没有接触、接触在哪。",
      "bet": "把触觉当成三维几何：由物体网格和位姿算出接触画布，训一个轻量渲染器只凭相机几何和运动学把触觉画出来。",
      "io_spec": "相机图像+机器人运动学→渲染出接触画布→触觉专家与视频、点图、动作一起预测→动作",
      "fig_path": "issues/media/2026-12-24/2612.36281.png",
      "fig_guide": "看图：上为相机加运动学渲染出触觉并送进世界动作模型；下为 UniVTAC、真机 UR5、真实传感器三组对照数字。",
      "grounding": "亚利桑那州立大学 · Neural Motion · Physical AI Stealth Startup；把触觉当作三维几何：用物体网格与位姿合成伪触觉画布，训一个轻量渲染器，部署时只靠相机几何与机器人运动学出触觉，再由 1.03B 的触觉专家并入世界动作模型 flex-π，与视频、点图、动作一起预测 · 无传感器时：UniVTAC 8 个触觉任务上 flex-π 78.8%→82.8%（p=0.0004），高于读真实传感器的 TacDyn-WAM 81.5%；Code-as-Policies 64.0%→97.4%；LIBERO 98.7%、LIBERO-Plus 92.3% · 真实触觉数据：把 VTAM 的 GelSight 输入换成渲染图，开环误差接近真实读数（只验证替换）· 真机 UR5 + Robotiq 2F-85 夹爪，只在 MuJoCo 数字孪生里微调、零样本上真机，三个任务各 20 次：叠方块 95→100%、套纸杯 75→85%、插插座 20→35%，平均 63.3%→73.3% · 局限：论文自述真机增益在 20 次试验下不显著；LIBERO 对比是非配对比较；同骨干 Phoenix-MWA 整体只 +0.34 点（p=0.069），只有预设的接触密集子集 +1.52 点（p=0.0014）；每种配置只训一次；画布不含摩擦与滑移；论文自述用 Claude Opus 5.5 辅助润色与部分控制器代码",
      "code_status": "项目页已开 · 代码未公开",
      "abs_url": "https://arxiv.org/abs/2612.36281",
      "pdf_url": "https://arxiv.org/pdf/2612.36281",
      "project_url": "https://haoming99.github.io/4DTac"
    },
    {
      "arxiv_id": "2612.36576",
      "title": "CoMeBench: A Contract-Structured Benchmark for Memory-Dependent Humanoid Loco-Manipulation",
      "authors_short": "Tianjiao Liang, Yu Huang, Kexin Zhang, Chenghao Sun, Ziyang Dong, Xiaodong Zhang, Wenhao Cui, Honggang Qi, Ji Wang",
      "affiliation": "国防科技大学 · 中国科学院大学 · Noetix Robotics · 西北工业大学 · 北京邮电大学",
      "route": "灵巧与跨本体",
      "verdict_title": "13 个策略真机 2,600 回合：最高只过 40%",
      "pain": "人形移动操作只报一个任务成功率，分不清是转错了方向还是半路掉了东西；两个策略总分一样也可能擅长完全不同的任务。",
      "bet": "把每个基础技能写成带前置条件、效果和终止条件的契约，再用契约拼成任务图，这样失败能定位到具体哪一步。",
      "io_spec": "三路相机图像+指令→VLA 或世界动作模型输出全身动作→Unitree G1 真机执行；每策略 200 回合",
      "fig_path": "issues/media/2026-12-24/2612.36576.png",
      "fig_guide": "看图：上为技能拼成的任务图（含依赖记忆的一步），下为同一任务里转错方向与半路掉物两种失败。",
      "grounding": "国防科技大学 · 中国科学院大学 · Noetix Robotics · 西北工业大学 · 北京邮电大学；Unitree G1 + Dex1 灵巧手，人工监督遥操采集：2.8k 条轨迹、40 多小时、三路相机、关键帧与细粒度标注；20 个任务分三类（12 个通用、4 个依赖记忆、4 个长程）· 13 个 VLA 与世界动作模型，每个策略每任务 10 次真机、共 200 回合（120 通用 + 40 记忆 + 40 长程），合计 2,600 回合 · 总成功率：LingBot-VLA 40.0%、GR00T N1.7 37.0%、DM0.5 36.5%、WholeBodyMem 34.0%、MemoryVLA 25.0%、Ψ0 22.0%、DreamZero 17.0%、π0.5 15.0%、π0 8.0%、OpenVLA 4.0%、WB-WAM 4.0%、ω-0 2.0% · GR00T N1.7 与 DM0.5 总分只差 0.5 点，但前者通用任务多成 15 次、长程多成 12 次，后者记忆任务 26 次全成而前者 40 次全败；三个无记忆策略在 120 次记忆回合里一次都没成，有记忆的三个策略每个任务至少成 2 次 · 长程多目标完成率：GR00T N1.7 56.0%、WholeBodyMem 45.5%、LingBot-VLA 41.5% · 局限：每个任务只有 10 次；论文自述跨策略比较无法归因到具体记忆机制",
      "code_status": "项目页已开 · 代码未公开",
      "abs_url": "https://arxiv.org/abs/2612.36576",
      "pdf_url": "https://arxiv.org/pdf/2612.36576",
      "project_url": "https://ltjcherry.github.io/comebench/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "HF 日榜：具身条目最高只有 +16",
      "platform_source": "HF 社区高票（全身协同综述 +16 · Mira-Action +12 · RUA-Arena +10 · VoxWM +4 · EgoUniVerse +4）",
      "heat_label": "HF 日榜",
      "hot_take": "今天 HF 日榜 50 条里具身相关只有 7 条，票最高的是武汉大学的全身协同综述 +16，其次是 Mira-Action +12 和 RUA-Arena +10；榜首是 +94 的隐私助手，与机器人无关。",
      "sober_note": "内参冷思考：票数低说明今天没有社区共识级的重磅；综述得票高往往因为覆盖面广，不代表它给出了新方法。",
      "source_url": "https://huggingface.co/papers/2612.37522"
    },
    {
      "topic_title": "同一天 13 篇都在谈全身协同",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/23 新文 109 篇，筛出 48 篇具身候选）",
      "heat_label": "13 篇全身协同",
      "hot_take": "48 篇候选里 13 篇标题带人形、全身或移动操作，从综述、基准到策略都有：全身协同综述、CoMeBench、MemSeek、REARVIEW、WBC-Agent 挤在同一天。",
      "sober_note": "内参冷思考：真正在真机上跑出成功率曲线的只有 CoMeBench 的 2,600 回合；MemSeek 自称初步试验，KIT 的严格成功率全在仿真。",
      "source_url": "https://arxiv.org/abs/2612.37522"
    },
    {
      "topic_title": "世界模型分两派：重建画面还是学动作",
      "platform_source": "公开检索聚合（arXiv 12/20–12/23 新文）",
      "heat_label": "10 篇世界模型",
      "hot_take": "10 篇世界模型论文里，字节把任务池放大到 1,024 个换真机 70.70%，Mira-Action 把动作改画成像素图，WRP 直接说不要再重建画面，只学对动作有用的未来。",
      "sober_note": "内参冷思考：三条路都还没解决世界模型的物理保真度——字节自己承认策略会利用模型误差，插入与扶正两类任务的相关性最弱。",
      "source_url": "https://arxiv.org/abs/2612.35592"
    },
    {
      "topic_title": "不装传感器也要触觉：8 篇力控与触觉",
      "platform_source": "公开检索聚合（arXiv 12/19–12/23 新文）",
      "heat_label": "8 篇力控触觉",
      "hot_take": "今天 8 篇力控与触觉论文里，4DTac 用相机几何渲染触觉，ForceSteer 用力反馈引导强化学习，TouchICL 把触觉经验按物理角色组织进上下文，都想绕开或补上传感器。",
      "sober_note": "内参冷思考：4DTac 自述真机增益在 20 次试验下不显著，TouchICL 摘要没给具体数值，ForceSteer 只在一套双臂平台上测过。",
      "source_url": "https://arxiv.org/abs/2612.36281"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.37522",
      "route": "灵巧与跨本体",
      "title": "Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?",
      "affiliation_or_authors": "武汉大学",
      "one_liner": "综述：把移动操作拆成规划、执行、控制三种职责，配 GitHub 清单",
      "abs_url": "https://arxiv.org/abs/2612.37522"
    },
    {
      "arxiv_id": "2612.35153",
      "route": "World Model · WAM",
      "title": "REARVIEW: A Memory-Augmented World-Action Model with Key-Moment Lookahead for Humanoid Whole-Body Manipulation",
      "affiliation_or_authors": "Xinyuan Lv, Zhen Zhao, Bowei Zhang 等",
      "one_liner": "固定槽位记忆加关键帧前瞻：阶段完成分比最强基线高 24.3 点",
      "abs_url": "https://arxiv.org/abs/2612.35153"
    },
    {
      "arxiv_id": "2612.32725",
      "route": "自改进 · RSI",
      "title": "WBC-Agent: Scaling Self-Improving Agents for Humanoid Whole-Body Control",
      "affiliation_or_authors": "Siheng Zhao, Toan Nguyen, Ting-Hsuan Chen 等",
      "one_liner": "1,300 智能体小时自改进攒出约 200 个技能，Unitree G1 真机演示",
      "abs_url": "https://arxiv.org/abs/2612.32725"
    },
    {
      "arxiv_id": "2612.36361",
      "route": "端到端 VLA",
      "title": "Raiden: Multi-Modal Data Collection and Digital-Twin Policy Evaluation for Bimanual YAMs",
      "affiliation_or_authors": "TRI Raiden Team",
      "one_liner": "开源双臂 YAM 工具链加数字孪生：3,150 次真机回合，孪生与真机相关 0.82/0.86",
      "abs_url": "https://arxiv.org/abs/2612.36361"
    },
    {
      "arxiv_id": "2612.36166",
      "route": "灵巧与跨本体",
      "title": "MemSeek: Learning Whole-Body Search and Spatial-Memory Recall for Humanoid VLAs",
      "affiliation_or_authors": "Daesol Cho, Wontaek Kim, Sehoon Ha 等",
      "one_liner": "G1 找没见过的物体快 39.8%，回头找被挡住的篮子比 π0.5 快 64.2%",
      "abs_url": "https://arxiv.org/abs/2612.36166"
    },
    {
      "arxiv_id": "2612.36783",
      "route": "World Model · WAM",
      "title": "World Representation Policy: Predictive World Modeling for Scalable Robot Learning Beyond Visual Reconstruction",
      "affiliation_or_authors": "Nan Sun, Runze Suo, Yongkun Yang 等",
      "one_liner": "只用 1 万小时第一人称视频预训练，追平 1,000 小时真机轨迹预训练",
      "abs_url": "https://arxiv.org/abs/2612.36783"
    },
    {
      "arxiv_id": "2612.37232",
      "route": "Agentic · Harness",
      "title": "StreamingRUA: Physical Choices Are All You Need for Streaming Robot-Use Agents",
      "affiliation_or_authors": "Ruotong Wang",
      "one_liner": "边等模型边动：七条仿真臂上，一次动作在边界一侧能兼顾两个请求 92.5%",
      "abs_url": "https://arxiv.org/abs/2612.37232"
    },
    {
      "arxiv_id": "2612.37035",
      "route": "力控与触觉",
      "title": "TouchICL: Efficient and Evolving Tactile In-Context Learning for Contact-Rich Robot Manipulation",
      "affiliation_or_authors": "Jiawen Wen, Yichi Zhang, Haoang Li 等",
      "one_liner": "免训练触觉上下文学习：GPT-6 Astra 在三个触觉基准与真机上都超过现有基线",
      "abs_url": "https://arxiv.org/abs/2612.37035"
    }
  ]
});
