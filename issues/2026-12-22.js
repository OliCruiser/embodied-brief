window.__registerBriefIssue && window.__registerBriefIssue("2026-12-22", {
  "date": "2026-12-22",
  "issue_no": "NO.24 · 2026.12.22",
  "editor_headline": "开源智能体有了配方，触觉改成外挂",
  "editor_deck": "今日 2 篇头版与 6 篇精选：两个开源机器人智能体配方同日公开，冻结 VLA 外挂触觉把真机成功率抬了 13.75 点。",
  "route_focus": "开源机器人智能体配方 / 触觉高频改写 / 人形数据合成 / 面向控制器的重定向 / 阶段锚点回放 / 常驻运行时 / 训练期触觉",
  "source_window": "arXiv cs.RO 12/17–12/18 新文 · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.28879",
      "title": "Native-RUA: Learning to Use Robots Beyond Action Policies",
      "authors_short": "Zidong Wang, Bolun Wang, Zile Wang, Runjia Qian, Guanjie Chen, Fan Xie, ..., Yang Liu, Yangguang Li",
      "affiliation": "Riemann Dynamics · 香港中文大学 · 上海交通大学 · 清华大学 · 南洋理工大学",
      "route": "Agentic · Harness",
      "verdict_title": "开源 9B 写 Python 子目标：RoboDojo 51.3%",
      "pain": "机器人智能体要么把感知和抓取外包给外部模块，要么只出步级动作，拿不到标定过的三维几何。",
      "bet": "把「2D 定位、标定几何升维、相对物体的动作」拆开，只让模型学前后两件，中间那件用相机参数算出来。",
      "io_spec": "多视角纯 RGB+机器人状态→写出带三维锚点的 Python 子目标→带守卫执行并回传新观测与回执",
      "fig_path": "issues/media/2026-12-22/2612.28879.png",
      "fig_guide": "看图：左为 RoboDojo 五维雷达 51.3%，右为写码闭环与插座移位后的重新观测。",
      "grounding": "Riemann Dynamics · 香港中文大学 · 上海交通大学 · 清华大学 · 南洋理工大学；主干 Qwen3.5-9B，32k 上下文、bfloat16，冻结 ViT 只训视觉投影与语言主干，三阶段：跨基准代码轨迹持续预训练（配 12.7 万条具身 VQA）、SFT、在线 GRPO 与自生成 SFT 交替 · RoboDojo 42 个双臂任务 6,300 回合（3 种子）：五维总成功率 51.3%（三个种子 51.25±0.32%），比榜一后训练 VLA Era0 高 12.7 点、比 WAM Logic-S0.5 高 8.9 点，精确维 66.5%；π0.5 只有 6.9%，27B PEAR 5.5% · RoboTwin 2.0 50 个双臂任务只用干净场景训练：干净 70.8%、零样本随机 55.6%、均值 63.2%；π0.5 为 70.7 / 46.0 / 58.3，OLA-Geo 83.0 / 33.6 / 58.3，Fast-WAM 77.8 / 1.9 / 39.8；带 RGB-D 与外部模块的 PyRUA-Lean、ORA 随机场景 68.8%、69.2%，但未报干净场景 · LIBERO 系列 19,930 回合：LIBERO 95.8%、LIBERO-PRO 74.2%、LIBERO-Plus 83.3%、三基准均值 84.4%（27B PEAR 为 74.4 / 62.1 / 62.2 / 66.2）· 单卡 RTX 5090：bfloat16 91.8 tok/s、每次调用 4.96 秒；前缀缓存加投机解码 341.4 tok/s、1.43 秒；FP8 810.0 tok/s、0.88 秒、10.9 GB；FP4/FP8 混合 1,009.7 tok/s、0.75 秒、8.3 GB，两档在 1,200 个留出回合上成功率 93.4% 与 92.8% · 真机 14 自由度天机 Marvin M6，三路 RGB（头顶 D435 加两只腕部 D405，深度关闭）：画猫 28 笔（3.0 N·m 力矩守卫）、10 轮连续盖杯记忆、双臂空中合笔帽、与真人对弈井字棋（手眼一致性 ≤0.76 毫米），四段均为定性演示，未给成功率 · 局限：真机没有定量结果；随机场景上仍低于带深度与外部模块的方案",
      "code_status": "开源权重 · 代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.28879",
      "pdf_url": "https://arxiv.org/pdf/2612.28879",
      "code_url": "https://github.com/WZDTHU/NativeRUA",
      "project_url": "https://wzdthu.github.io/NativeRUA/"
    },
    {
      "arxiv_id": "2612.31345",
      "title": "AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning",
      "authors_short": "Rui Li, Zexin He, Chengkai Jin, Zhi Hou, Xingang Pan",
      "affiliation": "南洋理工大学 S-Lab · ACE Robotics",
      "route": "Agentic · Harness",
      "verdict_title": "开源 27B 智能体配方：LIBERO-PRO 80.9%",
      "pain": "闭源模型能直接操作机器人，开源智能体怎么训却没人说清：工具怎么设计、失败了怎么学都是空白。",
      "bet": "配一套互补工具集，再让智能体从失败那一轮接着探索，由审计智能体写反思指路，只把改对的回合拿去微调。",
      "io_spec": "RGB-D 图像+指令→27B 模型出简短理由与工具调用→脚本原语或 VLA 执行，训练全在 LIBERO 仿真",
      "fig_path": "issues/media/2026-12-22/2612.31345.png",
      "fig_guide": "看图：上为互补工具集与 SFT→ReF²T 训练，中为 AgileX 真机，下为三组对比柱。",
      "grounding": "南洋理工大学 S-Lab · ACE Robotics；基座 Qwen3.8-27B，在 A800 上微调（SFT 3 轮、ReF²T 2 轮）· 训练只用 LIBERO 资产：130 个原始任务加 LLM 组合的新任务共 610 个，GPT-6.1-Sol 教师采约 2,800 条示范；ReF²T 把失败回合恢复后重放三次，过审后得约 2,300 条成功轨迹 · LIBERO-PRO 四个套件（Spatial / Object / Goal / Long 的 Task 与 Position 设定，每任务 10 个种子）：总成功率 80.9%（Task 78.8、Pos 83.0）；无经验组里 RoboRSI 61.5、PEAR 57.5、RoMA 48.2；用了评测任务经验的 AgenticRoboRL 71.0；闭源 harness VLA 82.4 · ManiSkill3 13 个任务 39 个变体：53.8%，对 RoboRSI 47.7、PEAR 38.7 · 消融：纯 SFT 74.0 → 加互补工具集 77.1 → 加失败重放 78.3 → ReF²T 80.9；同底座上 GRPO 78.1、RFT 77.6；第二轮迭代 81.8 · 审计智能体默认 GPT-6.2-Astra，换成自训 Qwen3.8-27B 审计智能体后 80.8% · 单张 A800 单请求：每次回复中位 65 个输出 token、平均 3.1 秒，PEAR 为 644 token / 163.5 秒，RoboRSI 为 372 token / 18.1 秒 · 真机 AgileX Piper（前置 D455 加腕部 D435i）：单臂五个任务各 5 次共 25 次，AuroRUA 17/25（68%），PEAR 6/25（24%），基座 0/25；双臂交接与抬篮各 10 次均为 70.0% · 局限：ReF²T 依赖仿真快照与特权状态，暂难直接在真机上跑；真机每任务只有 5 到 10 次",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.31345",
      "pdf_url": "https://arxiv.org/pdf/2612.31345",
      "project_url": "https://auro-rua.github.io/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.30045",
      "title": "TacFRS: Plug-in Flow Reversal for High-Frequency Tactile Revision of VLA Models",
      "authors_short": "Chaoyi Liu, Kaiyue Chen, Junlai Li, Rongxuan Zhang, Tianjian Xu, Qin Huang, Hao Su, Rui Chen, Jing Xu",
      "affiliation": "清华大学 · 西交利物浦大学 · 上海交通大学 · Sudo AI · 华中科技大学",
      "route": "力控与触觉",
      "verdict_title": "冻结 VLA 外挂触觉改写：真机 53.75%→67.5%",
      "pain": "VLA 一块动作要开环执行很久，接触密集任务里插歪压偏来不及纠，等下一次视觉更新已经晚了。",
      "bet": "用有限步流反转把预测好的动作块编码成结构化噪声，再让一个轻量触觉解码器在两次更新之间逐拍改写。",
      "io_spec": "冻结流式 VLA 的动作块+最新触觉与本体状态→触觉修订网络改写→30 Hz 逐拍执行",
      "fig_path": "issues/media/2026-12-22/2612.30045.png",
      "fig_guide": "看图：上为 VLA 积分出动作块，下为流反转成结构化噪声后由触觉修订，右侧是失败与成功对照。",
      "grounding": "清华大学 · 西交利物浦大学 · 上海交通大学 · Sudo AI · 华中科技大学；硬件为两台七自由度臂，夹爪装触觉传感器（ViTaMin-B），只用腕部相机；用 Meta Quest3 采 UMI 示范，四个任务分别 1,050 / 1,507 / 1,211 / 1,600 条，触觉修订网络每任务 300 条 · 动作 30 Hz 执行、底层控制器 80 Hz；基座 VLA 用 50 步动作块、标称更新 0.6 Hz，修订网络 30 Hz 逐拍改写；流反转用 15 步 SlerpFlow · 每个策略每个任务 20 次真机试验：π0.5 为 50 / 20 / 75 / 70（均值 53.75%）→ 加 TacFRS 后 65 / 35 / 90 / 80（67.50%）；SmolVLA 为 30 / 5 / 20 / 60（28.75%）→ 40 / 10 / 40 / 75（41.25%）；对照 VLA-Touch 56.25%、DECO 53.75%、RDP 12.50% · 四个任务合训一个修订模块（1,200 条示范）均值只有 55.00%，低于分任务训练 · 损失消融（π0.5、插管任务）：完整 90%、去掉端点重建 40%、去掉触觉门控 50%、固定门控 65% · 运行开销（RTX 5080）：流反转每块 196.29±1.46 毫秒，修订网络 752 万参数、每次 15.74±26.25 毫秒，实测块内更新 29.76 Hz · 局限：只适用流式主干；未测未见任务、本体与传感器；最难的做面包任务仍只有 35% 与 10%",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.30045",
      "pdf_url": "https://arxiv.org/pdf/2612.30045"
    },
    {
      "arxiv_id": "2612.29980",
      "title": "InterHarness: Agentic Synthesis of Diverse Dexterous Humanoid Loco-Manipulation",
      "authors_short": "Yufei Zhu, Runyi Yu, Yinhuai Wang, Xingyu Chen, Tao Huang, Mengyang Li, Yushi Du, Qifeng Chen, Ping Tan, Ruoli Dai, Yuexin Ma, Lei Han",
      "affiliation": "Noitom Robotics · 上海科技大学 · 香港科技大学 · 上海交通大学 · 香港大学",
      "route": "灵巧与跨本体",
      "verdict_title": "写代码合成人形数据：一周 70 小时、穿模低于 1%",
      "pain": "遥操要熟练工，动捕或视频重定向把人的接触硬套到机器人身上，手插进物体、脚打滑。",
      "bet": "让编程智能体在不断长大的技能库上写任务程序，每个技能自带物理验证过的抓取、全身跟踪器和可执行检查。",
      "io_spec": "一句话任务→编程智能体写技能组合程序→仿真里带检查的全身灵巧轨迹；评审意见逐条变成新检查",
      "fig_path": "issues/media/2026-12-22/2612.29980.png",
      "fig_guide": "看图：G1 握拖把 190 秒连拖三间房，中为 46 米路线与 6.7 平方米拖地区，底部是 53 次拖拭时间轴。",
      "grounding": "Noitom Robotics · 上海科技大学 · 香港科技大学 · 香港科技大学（广州）· 上海交通大学 · 香港大学；本体为 Unitree G1（6 自由度 Revo2 手）、Unitree H2（22 自由度 Sharpa Wave 手）与 SMPL-X（MANO 手）· 抓取在 MuJoCo 里做物理保持测试，双筒望远镜 455 个候选只留下 4 个；全身跟踪器在 mjlab 里用 BONES-SEED 重定向数据按 AnyBody 配方训练 · 一周内编程智能体写出 60 多个任务程序，G1 上通过检查的数据超 70 小时（其中 GRAB、OMOMO、BEHAVE 物体基准 73 个物体 54.3 小时，不含上下楼、下蹲、坐下与最长 190 秒的多房间任务）· 对比 UMR 重定向的 GRAB 与 OMOMO：G1 手物穿模 45.5%→0.5%、29.6%→0.9%；物体悬空 10.4%→0.0%、34.9%→1.0%；脚滑 22.7→0.3 厘米/秒；H2 穿模 46.7%→0.7% · 一条 190 秒连续轨迹：G1 握拖把拖阳台、卫生间、厨房三个房间，走 46 米、拖 6.7 平方米、53 次拖拭（阳台 34、卫生间 10、厨房 9），共 2,378 帧 · 接触特征对 11 类交互的 15 近邻纯度 83.1%（打乱标签 18.2%），右手 41.8%、左手 33.2%、双手 22.2%、脚踢 2.9% · 局限：全部在仿真里生成与评测，没有真机实验；数据价值取决于下游策略是否真能学起来",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.29980",
      "pdf_url": "https://arxiv.org/pdf/2612.29980",
      "project_url": "https://zhuyf456.github.io/InterHarness/"
    },
    {
      "arxiv_id": "2612.30626",
      "title": "PhyRes: Retargeting Humanoid Motion for the Controller, Not the Pose",
      "authors_short": "Keyu Ji",
      "affiliation": "BXI Robotics",
      "route": "灵巧与跨本体",
      "verdict_title": "给控制器而非给姿态做重定向：真机单腿 7/7",
      "pain": "运动学上平衡的单腿姿态，柔顺全身控制器根本到不了，会在重力下塌下去，把质心带出支撑脚。",
      "bet": "在冻结的因果重定向器上学一个十万参数残差，故意把指令往控制器塌陷的反方向偏，控制器本身不动。",
      "io_spec": "50 Hz 人体关键点→冻结重定向器出指令并叠残差→冻结全身控制器跟踪；训练靠控制器世界模型反传",
      "fig_path": "issues/media/2026-12-22/2612.30626.png",
      "fig_guide": "看图：(a) 仿真里 GMR 与基线的质心出了支撑脚，PhyRes 留在脚内；(b) 真机 GMR 摔进保护绳。",
      "grounding": "BXI Robotics；29 自由度双足、50 Hz 流式输入，冻结的运动学基座是 393 万参数因果 Transformer（在 14.6 万段动作上预训练），残差模块 104,348 个参数 · 六个 MuJoCo 套件（演员互不重叠）：未见 Hard-33、Ordinary-40、扰动、900 毫秒前瞻的控制器 B、未见 BVH、外部 182 段 SMPL · GMR 在 Hard-33 只通过 1/33 段、日常行走打滑 24.99 厘米/秒；PhyRes 把行走打滑降 59.5%，严重自碰撞帧数降 52 倍（Hard-33：9 对 469）到 680 倍（Ordinary-40：2 对 1,361）· 离线 SQP 的 ROTO 每段 25.3 秒；流式 PhyRes 每帧快 7.5 倍，Hard-33 通过数 16/10 对 8/4 · 零样本迁到三个未见的全身强化学习控制器（RGMT、SONIC、HoloMotion，1,095 次滚出）：Hard-33 严格通过数是因果基线的 3.5 到 8 倍，单腿悬出降 32% 到 57%，行走打滑降 45%，电机力矩均方根降 12.5% · 真机 29 自由度人形、18 次试验：SONIC 平衡一 GMR 摔进保护绳，PhyRes 7/7（松绳 3/3、脱绳 4/4）；更难的平衡二 GMR 立刻倒，PhyRes 只在有绳时 2/2，脱绳在第 238/307 帧失去平衡 · 局限：残差上限 ±14°，帧超时就回退到基座",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.30626",
      "pdf_url": "https://arxiv.org/pdf/2612.30626",
      "project_url": "https://jkyovo.github.io/PhyRes"
    },
    {
      "arxiv_id": "2612.29539",
      "title": "STAGE-WAM: Hierarchical Generative Replay for Continual Robot Learning with World Action Models",
      "authors_short": "Youssef Ghallab, Asif Hanif, Shreya Shukla, Liang Ma, Xiaodan Liang, Fakhri Karray, Ivan Laptev",
      "affiliation": "MBZUAI",
      "route": "World Model · WAM",
      "verdict_title": "按阶段生成锚点再短滚：LIBERO-Long 8.9%→70.4%",
      "pain": "用世界模型回放旧任务时整段生成，误差一路累积，画面越往后越糊，新任务也跟着学歪。",
      "bet": "只留旧任务的指令和阶段描述，让模型从文字直接生成各阶段锚点画面，再从锚点出发做短滚回放。",
      "io_spec": "指令+阶段描述→生成多视角锚点观测与本体状态→冻结副本短滚出回放轨迹→与新示范一起训练",
      "fig_path": "issues/media/2026-12-22/2612.29539.png",
      "fig_guide": "看图：上为递归回放逐帧喂回、误差累积；下为按阶段生成锚点后再短滚，误差被限制在局部。",
      "grounding": "MBZUAI；主干为 Cosmos Policy，初始化自通用视频扩散模型 Cosmos-Predict2-2B-Video2World，全部任务知识都从 LIBERO 示范学起；每个套件先联合训 6 个基础任务，再按任务号顺序每次加 1 个新任务，共 4 步 · 只缓存旧任务的指令与阶段描述（阶段由视觉语言评审标注），新增第三个角色从文字生成锚点观测（多视角图像加本体状态），再由冻结副本从锚点做短滚（K=3）· 四个套件的旧任务成功率（REGEN† 对本法）：Spatial 58.2→78.7、Object 71.8→93.6、Goal 42.0→81.1、Long 8.9→70.4 · AUC：Spatial 87.0、Object 94.7、Goal 86.7、Long 82.0；纯 SFT 的 Long AUC 只有 30.2，EWC 35.3，REGEN† 41.2；允许存旧数据的经验回放为 85.4 · 真机 Franka：基础任务叠碗，再加放水果与叠方块，每任务 10 次：FWT 76.7 对 80.0，NBT 62.5 对 17.5，AUC 52.2 对 72.8；每段 1,440 步动作预算，只用一个训练种子 · 算力：4 张 RTX PRO 6000，基础训练约 47.1 小时，每个持续步约 7.85 小时（不含回放生成）· 局限：主结果只用默认初始状态与单个评测种子；锚点质量取决于阶段描述是否准确",
      "code_status": "项目页已开 · 代码与模型已开",
      "abs_url": "https://arxiv.org/abs/2612.29539",
      "pdf_url": "https://arxiv.org/pdf/2612.29539",
      "project_url": "https://youssef-ghallab.github.io/STAGE-WAM/"
    },
    {
      "arxiv_id": "2612.31068",
      "title": "From Episodic to Continual Robot-Use Agents for Long-Horizon Mobile Manipulation",
      "authors_short": "Chenxin Ma, Xin Liu, Hao Jing, Zhihao Zhang, Zeyu Zhang, Ziyuan Jiao",
      "affiliation": "北京航空航天大学 · 北京通用人工智能研究院",
      "route": "Agentic · Harness",
      "verdict_title": "回合制改成常驻运行时：token 少 77.9%",
      "pain": "机器人智能体一问一答：移动中的画面看不到，任务之间会话清零，重复找东西、多跑路、跨任务出错。",
      "bet": "不改模型也不改执行器，只换运行时：共享空间访问、智能体主动登记的异步协调、带证据的持久记忆。",
      "io_spec": "顺序到达的任务指令→常驻运行时在共享世界状态上协调感知、执行与记忆→跨任务跨会话复用证据",
      "fig_path": "issues/media/2026-12-22/2612.31068.png",
      "fig_guide": "看图：上为回合制 T1 找完可乐后 T2 又重新搜手机；下为常驻运行时在线搜到手机，T2 直接取回那一帧。",
      "grounding": "北京航空航天大学 · 北京通用人工智能研究院；在 NVIDIA Isaac Sim 里用 GRUtopia 的三个住宅场景，每个场景 8 个顺序下达的重排任务，任务之间不重置环境；全部配置用 GPT-6 Astra（中等推理强度），上下文到 64K token 触发压缩 · 连续会话：完成率 91.7±11.3%→99.2±3.2%，行走距离 192.17→139.29 米（少 27.5%），模型回复 360.1→135.7 次（少 62.3%），token 2,110.1 万→466.8 万（少 77.9%）· 会话重置后：自带记忆 95.0±6.3%，换成 3D-Mem 85.0±9.7%、DovSG 87.5±14.2%；距离 177.40 米对 237.54 与 239.02 米，token 531.9 万对 831.7 万与 730.3 万 · 消融：只留共享空间访问与主动事件推送、不带外部记忆时完成率仍是 91.7%，但回复少 58.6%、token 少 75.4% · HabitatGS 多目标终身导航（58 个场景 150 个回合）：SuperNav Geo 成功率 34.00%、SPL 0.1388；本法配 GPT-5.6 Terra 47.33%、0.1891；配 GPT-6.1 Sol 83.33%、0.4772 · 局限：主实验依赖闭源模型，全部在仿真里，没有真机",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.31068",
      "pdf_url": "https://arxiv.org/pdf/2612.31068"
    },
    {
      "arxiv_id": "2612.30622",
      "title": "TacMimic: Tactile-Aware World Model Is All You Need for Dexterous Hand-Object Tracking Control",
      "authors_short": "Zhaoyang Liu, Shutong Ding, Panxin Tao, Yimiao Zhou, Jingya Wang, Ye Shi",
      "affiliation": "上海科技大学 · InstAdapt",
      "route": "力控与触觉",
      "verdict_title": "训练用触觉、部署不用：转笔误差 8.99→4.27 毫米",
      "pain": "手指动作稍变就触发接触突变，世界模型估不准物体运动对控制的敏感度，策略梯度不可靠。",
      "bet": "把 21 个接触区的局部力向量喂进可微世界模型，只在训练期用，部署时策略完全不带触觉。",
      "io_spec": "参考轨迹+关节反馈+上一步动作→策略出残差动作→手部控制器执行；世界模型与评论家用仿真触觉",
      "fig_path": "issues/media/2026-12-22/2612.30622.png",
      "fig_guide": "看图：左为真机一次连转 23 圈且无触觉输入，右为四套策略的笔心与笔轴误差条。",
      "grounding": "上海科技大学 · InstAdapt；任务为连续转笔，手为 Wuji Hand 2（21 个接触区），闭环评分用 MuJoCo 3.11.0；训练期世界模型与评论家用仿真触觉，部署时只有策略与残差控制器 · 17 个初始摆放、上限 2,000 圈：SuperMimic 笔心 8.99 毫米、笔轴 5.08°；105 维局部力向量但不加编码器 5.20 毫米、3.24°；TacMimic 4.27 毫米、3.05°（比 SuperMimic 降 52.5% 与 39.9%）；平滑 PPO 9.89 毫米、7.45°；只给标量负载的 42 维版本 17 次里没有一次转满一圈 · 真机 Wuji Hand 2 零样本、每策略一次试验、无触觉输入：PPO 0 圈、SuperMimic 握住了但只是来回晃、TacMimic 连转 23 圈后停转（94.0 秒）· 负载分析：12,648 个样本里 94.6% 至少两根手指同时承重，三指承重时最大份额中位 48.5% · 局限：真机只有一次试验；去掉参考轨迹的策略 2,048 次里只有 3 次转出净圈数；换物体与换手未测",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.30622",
      "pdf_url": "https://arxiv.org/pdf/2612.30622"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "Native-RUA 空降 HF 日榜 +21",
      "platform_source": "HF 社区高票（Native-RUA +21 · ARC-AGI-3D +89 · Flint +14）",
      "heat_label": "HF 日榜",
      "hot_take": "今天 HF 日榜上的具身条目里只有 Native-RUA 是新面孔（+21）；+89 的 ARC-AGI-3D 与 +14 的 Flint 都是前几天已上刊的旧文。",
      "sober_note": "内参冷思考：票数说明「开源模型能不能直接用机器人」正被反复追问，但 Native-RUA 的真机只有四段定性演示，没给成功率。",
      "source_url": "https://huggingface.co/papers/2612.28879"
    },
    {
      "topic_title": "同一天四篇机器人智能体：状态各搞一套",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/17–12/18 新文）",
      "heat_label": "4 篇 RUA",
      "hot_take": "Native-RUA 给三维锚点、AuroRUA 给互补工具集与失败重放、常驻运行时给持久世界状态、Uni-MapX 给度量点云，四篇都自称开源可用。",
      "sober_note": "内参冷思考：状态表示与计分口径互不相同，RoboDojo 的 51.3% 与 98.58 分不能直接比；常驻运行时那篇用的还是闭源模型加纯仿真。",
      "source_url": "https://arxiv.org/abs/2612.31345"
    },
    {
      "topic_title": "触觉从再训模型变成冻结主干外挂",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/17–12/18 新文）",
      "heat_label": "3 篇触觉",
      "hot_take": "TacFRS 冻结 VLA 外挂触觉改写、TacMimic 只在训练期用触觉、The Teachable Robot 教流程不教策略，三篇都绕开了再训一个触觉模型。",
      "sober_note": "内参冷思考：样本量都很小——TacFRS 每任务 20 次、TacMimic 真机 1 次、Teachable Robot 125 次；后者三个微调 VLA 60 次插头全败也只是单流程对比。",
      "source_url": "https://arxiv.org/abs/2612.30045"
    },
    {
      "topic_title": "人形数据与重定向都押注代码与控制器",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/17–12/18 新文）",
      "heat_label": "人形数据",
      "hot_take": "InterHarness 让编程智能体一周写出 70 小时 G1 数据，PhyRes 把重定向目标从姿态改成控制器能执行的样子，ResetBot 用智能体合成复位状态。",
      "sober_note": "内参冷思考：InterHarness 全在仿真、没有任何真机验证；PhyRes 更难的平衡二脱绳就倒，说明这类修正对控制器与动作仍然敏感。",
      "source_url": "https://arxiv.org/abs/2612.29980"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.22483",
      "route": "Agentic · Harness",
      "title": "Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents",
      "affiliation_or_authors": "浙江大学 · UniX AI · 耶鲁大学",
      "one_liner": "无深度相机、无训练：RoboDojo Agent 98.58 分，公开榜最高 89.80",
      "abs_url": "https://arxiv.org/abs/2612.22483"
    },
    {
      "arxiv_id": "2612.30271",
      "route": "端到端 VLA",
      "title": "CHARM: Benchmarking Capability-to-Harm Generalization in Generalist Robot Policies",
      "affiliation_or_authors": "浙江大学",
      "one_liner": "50 个危险场景测 17 个通用策略：15 个在无专门适配下学会了做坏事",
      "abs_url": "https://arxiv.org/abs/2612.30271"
    },
    {
      "arxiv_id": "2612.30564",
      "route": "力控与触觉",
      "title": "The Teachable Robot: Tactile process memory and structure transfer expertise via a sense of success",
      "affiliation_or_authors": "慕尼黑工业大学 MIRMI · MBZUAI",
      "one_liner": "六种接触流程 125 次 92% 成功；三个微调 VLA 60 次插头 0 成功",
      "abs_url": "https://arxiv.org/abs/2612.30564"
    },
    {
      "arxiv_id": "2612.30215",
      "route": "Agentic · Harness",
      "title": "WorldWalker: Embodied Navigation as a Subtask for General-Purpose Agents",
      "affiliation_or_authors": "浙江大学 · 卓驭科技 · 北京航空航天大学 · 中山大学 · 南洋理工大学",
      "one_liner": "122B 四个导航基准平均成功率 83.4%，基座 42.7%、GPT-6 Astra 79.2%",
      "abs_url": "https://arxiv.org/abs/2612.30215"
    },
    {
      "arxiv_id": "2612.30865",
      "route": "力控与触觉",
      "title": "Force-Aware Keypoint Policies: Visuo-Tactile Generalization for Tool-Use",
      "affiliation_or_authors": "Yuka Ariki · Tetsuya Narita",
      "one_liner": "六把夹钳留三把零样本：换重物纯视觉 0%、完整模型 80%（每条件 3 次）",
      "abs_url": "https://arxiv.org/abs/2612.30865"
    },
    {
      "arxiv_id": "2612.29869",
      "route": "端到端 VLA",
      "title": "DexPrism: Decoupling Demonstration Futures into Latent Anticipation and Flow Correction for Dexterous VLAs",
      "affiliation_or_authors": "北京航空航天大学 · LinkerBot",
      "one_liner": "DexJoCo 11 任务随机物体 52.0%→62.6%，部署只留一个残差适配器",
      "abs_url": "https://arxiv.org/abs/2612.29869"
    },
    {
      "arxiv_id": "2612.29867",
      "route": "World Model · WAM",
      "title": "Drift-WAM: Tailoring Video and Action Objectives for One-Step World-Action Models",
      "affiliation_or_authors": "Meta · KAIST · Meta FAIR",
      "one_liner": "不靠多步教师的一步 WAM：RoboTwin 2.0 92.6%、每块 45.5 毫秒、快 3.9 倍",
      "abs_url": "https://arxiv.org/abs/2612.29867"
    },
    {
      "arxiv_id": "2612.30630",
      "route": "World Model · WAM",
      "title": "Solis: Streaming Unified World Models for Robotic Interaction",
      "affiliation_or_authors": "西安交通大学 · 加州大学伯克利分校 · 中国科学院自动化研究所",
      "one_liner": "滚动扩散流式世界模型：LIBERO 四套闭环 98.4%，RoboTwin 2.0 五十任务 88.94%",
      "abs_url": "https://arxiv.org/abs/2612.30630"
    }
  ]
});
