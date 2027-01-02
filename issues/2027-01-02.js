window.__registerBriefIssue && window.__registerBriefIssue("2027-01-02", {
  "date": "2027-01-02",
  "issue_no": "NO.35 · 2027.01.02",
  "editor_headline": "不做动作也能自改进：做梦和复盘齐飞",
  "editor_deck": "2 篇头版 6 篇精选：DreamOne 只靠做梦视频把真机新任务抬到 69.1%；RoboITT 两轮复盘把真机从 14% 抬到 84%。",
  "route_focus": "纯视频做梦自改进 WAM / 失败回放双时机接管 / 2.2 万小时潜动作底座 / 分解式双臂灵巧手 / 火柴人人形全身控制 / 视触觉上下文外挂 / 物理 RSI 统一评测 / 0.2B 70Hz 闭环 WAM",
  "source_window": "arXiv cs.RO 12/29–12/31 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.51192",
      "title": "DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models",
      "authors_short": "Junyu Zhang, Mingtong Zhang, Runpei Dong, Xialin He, Jiayuan Mao",
      "affiliation": "宾夕法尼亚大学 · 普林斯顿 · Amazon FAR 等五家",
      "route": "自改进 · RSI",
      "verdict_title": "不采新动作：只靠做梦视频自改进",
      "pain": "WAM 遇到新物体组合常直接失效，但测试时再去真机采新示范成本太高。",
      "bet": "让统一 WAM 对新任务自己生成候选视频并自评挑出成功的，只用视频损失微调就能连带涨动作。",
      "io_spec": "初始观测 + 指令扩写 → 候选未来视频 → 自评筛出成功梦境 → 纯视频微调更新 WAM",
      "fig_path": "issues/media/2027-01-02/2612.51192.png",
      "fig_guide": "看图：左为新任务失败与做梦成功对照，中为纯视频微调闭环，右为跨新任务泛化。",
      "grounding": "宾大、普林斯顿、Amazon FAR、UIUC、斯坦福（Jiayuan Mao、Junyu Zhang 通讯）· 在 Cosmos3-Nano 与 VPP2+Qwen3-VL-235B 上验证 · LIBERO-OOD：Cosmos3-Nano 两轮纯视频自改进从 5.0% 涨到 25.1% 再到 38.3%（+33.3 点），ID 稳在 94.5%；VPP2* 一轮从 64.1% 涨到 89.4%（+25.3 点）· 真机 Franka 5 个见过 + 11 个新任务（每任务 10 局）：未见任务平均从 29.1% 涨到 69.1%（π0.5 31.8%、DreamZero 36.4%），见过任务 72%→86%，且每任务只从单张初始图做梦 · 只用 20% 基线训练步数；消融显示加动作标签仅 67.7% 对纯视频 67.2%，瓶颈在视频生成质量 · 局限：依赖底座已掌握同本体基本动作，纯动作头无显式视频耦合的 Fast-WAM 仅涨 11.5 点",
      "code_status": "项目页已开 · 代码待公开（HF 33 票 · 今日榜首）",
      "abs_url": "https://arxiv.org/abs/2612.51192",
      "pdf_url": "https://arxiv.org/pdf/2612.51192",
      "project_url": "https://projects.thelabone.org/dreamone/"
    },
    {
      "arxiv_id": "2612.51119",
      "title": "It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers",
      "authors_short": "Zengyi Wo, Yukang Cao, Shiyu Zhang, Zeyu Lou, Chenyang Si",
      "affiliation": "南京大学 · Action Intelligence · 帝国理工 · 中科院自动化所",
      "route": "RL 后训练",
      "verdict_title": "失败回放双时机接管：真机 14% 涨到 84%",
      "pain": "常规纠错只在出错后接管，学不到提前避坑；若把出错前动作一并监督又会污染策略。",
      "bet": "复位回放失败轨迹，在出错前与出错时双轨接管，并用段级质检屏蔽前缀和空抓后再训 VLA。",
      "io_spec": "失败轨迹归因 → 出错前/时复位重放接管（模型/程序/人）→ 屏蔽缺陷段 → 迭代更新 π0.5",
      "fig_path": "issues/media/2027-01-02/2612.51119.png",
      "fig_guide": "看图：上为五个真机任务，中为归因、双时机接管、修复与质检四模块及两轮涨分。",
      "grounding": "南大、Action Intelligence、帝国理工、中科院自动化所（Chenyang Si 等通讯）· 底座 π0.5（流匹配 50 步动作块，执行 10 步重规划），四个离线代理用 GPT-6 Sol，部署期零代理 · RoboTwin 2.0 全部 50 任务（每任务 100 局）：两轮把 Clean 从 70.68% 提到 83.28%、Random 从 43.74% 提到 57.14%；去掉前缀屏蔽 Clean 暴跌 17.52 点 · 双臂真机（头部双目 + 双腕相机）五任务各 20 局（插销、挂耳机、拼积木、抽屉取架、放磁带）：BC 14% → 质检 22% → 第一轮 67% → 第二轮 84%（单项 80%–90%）· 局限：真机回放需人工按双目检测复位物体并介入遥操，仿真高难提升仍依赖程序接管器",
      "code_status": "项目页已开 · 代码待公开（HF 20 票）",
      "abs_url": "https://arxiv.org/abs/2612.51119",
      "pdf_url": "https://arxiv.org/pdf/2612.51119",
      "project_url": "https://wozengyi.github.io/RoboITT/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.49308",
      "title": "OpenLAM: A Latent Action Foundation Model for World Modeling and Robot Control",
      "authors_short": "Zuojin Tang, Yunchuan Peng, Jingzhou You, Zeyu Guo, Gang Pan",
      "affiliation": "Primotion · 浙江大学 · 西电 · 西交等十二家",
      "route": "World Model · WAM",
      "verdict_title": "2.2 万小时无标签视频：统一潜动作底座",
      "pain": "无动作标签的海量人类与机器人视频难跨本体复用，世界模型与控制策略也各用一套表征。",
      "bet": "用 2.2 万小时视频预训 1B–14B 连续潜动作编码器，离线标注后同时喂给 WM、WAM 和 VLA。",
      "io_spec": "视频相邻两帧 → 冻结 14B 编码器出 7×1024 潜动作 → 离线辅助监督下游 WM / WAM / VLA",
      "fig_path": "issues/media/2027-01-02/2612.49308.png",
      "fig_guide": "看图：左为四类预训练视频，右上为缩放与评测，下为 WM/VLA/WAM 真机与仿真收益。",
      "grounding": "Primotion 联合浙大、西电、西交、中科院自动化所等 12 家（Xinyuan Chang、Zhiheng Ma、Gang Pan 通讯）· 21,968 小时无动作标签视频预训 1B/3B/7B/14B，部署期零额外编码器开销 · 仿真 OpenWAM+OpenLAM：LIBERO 99.4%、LIBERO-Plus 89.0%（原 71.0%）、LIBERO-OOD 26.8%（原 20.5%）、VLABench 61.3%（原 59.1%）· 真机 YAM 与 Piper 六任务 120 局：π0.5 54.2%→78.3%（+24.2 点），三任务换桌面与光照 OOD 27.5%→52.5%；真机 Wuji 灵巧手四任务 40%→60%（插插头 +35 点）· 局限：仅靠视觉难区分动作相似但目标不同的意图，尚未融入语言条件；MIND 跨场景旋转误差略逊 O2LaF",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.49308",
      "pdf_url": "https://arxiv.org/pdf/2612.49308",
      "code_url": "https://github.com/primotion-ai/OpenLAM",
      "project_url": "https://primotion-ai.github.io/OpenLAM/"
    },
    {
      "arxiv_id": "2612.49599",
      "title": "DexFacet: Capability-Factored Learning for Long-Horizon Bimanual Dexterous Manipulation",
      "authors_short": "Zhaoyan Qian, Yanan Zhou, Jinhe Tang, Ruixiao Dai, Weiming Zhi",
      "affiliation": "悉尼大学",
      "route": "灵巧与跨本体",
      "verdict_title": "拆开教双臂灵巧手：缺的手内翻转补局部 RL",
      "pain": "手套遥操没有指尖触觉，人只会拧手腕不会手内翻；全任务 RL 又在长时程里探索不动。",
      "bet": "按监督能力拆分任务：Agent 管阶段与切换，模仿学双臂协作，局部 RL 专补示范缺失的手内翻。",
      "io_spec": "三路 RGB + 本体状态 + 物体位姿 → Agent 切换规则 → 双臂模仿或单手局部 RL 动作",
      "fig_path": "issues/media/2027-01-02/2612.49599.png",
      "fig_guide": "看图：上为逐面刷方块流程，中对比三种单一范式短板，下为三路拆分与改序复用。",
      "grounding": "悉尼大学团队 · 真机双 Nero 臂配双 Wuji Hand 2 五指手，顶视加双腕三相机，用 Codex 离线分析示范并写 CaP 切换规则 · 手内翻转真机对比：手套遥操翻条码 1/50、翻方块 2/50，局部 PPO 分别做到 42/50 与 45/50 · 三个长时程双臂真机任务：刷方块 15/20（翻转后 16/16 全完成刷面）、扫条码 9/20、空中拧螺纹 9/30 · 交接分析直击痛点：拧螺纹单独插合 27/30、单独拧动 15/30，串联后插合歪斜导致转螺纹掉到 9/26，且固定单参考位姿判停在 40 次抓取中 0 次触发 · 局限：依赖物体位姿跟踪，遮挡会漂移误切换，技能交接状态不对齐仍是长链主要失分源",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.49599",
      "pdf_url": "https://arxiv.org/pdf/2612.49599",
      "project_url": "https://aus.bot/research/dexfacet/"
    },
    {
      "arxiv_id": "2612.50021",
      "title": "StickRUA: From Mind to Humanoid Motion with Stick Figures",
      "authors_short": "Liang Qin, Haolin Song, Sen Xu, Delong Li, Zhihui Peng, Houqiang Li",
      "affiliation": "中国科学技术大学 · 智元机器人 · 合肥国家科学中心 AI 院",
      "route": "人形与足式",
      "verdict_title": "画火柴人指挥人形：智元 X2 六类任务 83.1%",
      "pain": "任务级指令说不清全身部位怎么配合，直接出关节角又跟不上 50Hz 平衡与接触扰动。",
      "bet": "让推理模型给头、盆、双腕、双踝写同步火柴人轨迹并选反馈模式，单一 50Hz 策略通吃执行。",
      "io_spec": "指令 + 头相机 + 雷达点云 → 6 部位时序火柴人轨迹 + 跟踪模式 → 29 关节 50Hz 目标",
      "fig_path": "issues/media/2027-01-02/2612.50021.png",
      "fig_guide": "看图：八个真机人形动作叠影，涵盖踢球、侧身过缝、后空翻、画画、搬箱与爬楼鼓掌。",
      "grounding": "中科大、智元机器人（AGIBOT）、合肥综合性国家科学中心 AI 研究院（Min Wang、Zhihui Peng 通讯）· System 2 用 Astra 6.3 结合点云几何查询与读示例库生成火柴人程序，System 0（StickMimic）用 17.6 万段动作在 8×H20 训出，按动态/精准/地形三种模式切换反馈与奖励 · MuJoCo Unitree G1 六大类 180 题（每题 5 局）：91.9% 远超最强基线 RUA+ScaleBFM（56.8%）与 SteerWBC（52.4%），去几何查询掉到 64.1% · 真机 AGIBOT X2 每类 30 指令×2 局全程无重试：总计 83.1%，精准 93.3%、动态 86.7%、地形 83.3%，物体交互 76.7%、复合 70.0% · 局限：未建物体接触力学，复合任务易受上步停姿偏置连累；推理依赖闭源大模型",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.50021",
      "pdf_url": "https://arxiv.org/pdf/2612.50021",
      "project_url": "https://stickrua.github.io/"
    },
    {
      "arxiv_id": "2612.50100",
      "title": "DexTactile-Harness: Visuotactile In-Context Learning for Dexterous Manipulation",
      "authors_short": "Shuaijie Li, Zezhi Liu, Jiaxing Yin, Hanqian Luo, Yongchun Fang",
      "affiliation": "论文未署机构（Yongchun Fang 通讯）",
      "route": "力控与触觉",
      "verdict_title": "视触觉上下文外挂：Bench2Dex 涨到 88.5%",
      "pain": "五指手操作常挡住接触点；而指尖力归零在抓起时是滑脱、放下时却正常，光看读数会误判。",
      "bet": "离线让大模型把示范里的视触觉变化绑定到任务阶段写成任务包，在线查包解释实时触觉出动作块。",
      "io_spec": "离线 100 条视触觉示范 → 任务包（指引/参考/工具）+ 在线 RGB 与指尖图 → 动作块",
      "fig_path": "issues/media/2027-01-02/2612.50100.png",
      "fig_guide": "看图：左为离线把接触变化绑定任务阶段，右为在线查只读任务包并结合实时触觉规划。",
      "grounding": "论文未署单位（Yongchun Fang 通讯）· 不改控制器权重，离线由 GPT-6-Astra 分析 100 条示范生成只读任务包，在线在动作块边界接收 240×240 指尖形变图（DexJoCo2 另含力/力矩表），由 GPT-6-Astra / GPT-6.2-Astra 输出动作块 · Bench2Dex 26 任务 78 局（1× 标准步数）：88.5%（69/78），大幅超过 RoboRSI 同预算 25.6%（≤10× 预算 61.5%）与 π0.5 25.5%，扩至 130 局仍稳在 88.5% · DexJoCo2 11 项接触任务 220 配对局：90.5%（199/220）对纯视觉 ICL 87.3%（192/220），6 胜 3 平 2 负 · 局限：全在仿真且依赖闭源大模型，DexJoCo2 单局均耗时 37.1 分钟（纯视觉 22.2 分钟），且 B/C 消融组尚未完成",
      "code_status": "论文已发 · 暂未见开源",
      "abs_url": "https://arxiv.org/abs/2612.50100",
      "pdf_url": "https://arxiv.org/pdf/2612.50100"
    },
    {
      "arxiv_id": "2612.50975",
      "title": "Physical RSI Gym: An Evaluation Framework for Physical Recursive-Self-Improvement",
      "authors_short": "Fan Yang, Junsong Wu, Yihui Cai, Chenyang Fu, Shangding Gu",
      "affiliation": "上海交通大学 · 上海 AI Lab · UC Berkeley 等十家",
      "route": "基准与评测",
      "verdict_title": "实测七种物理 RSI：66.7% 轨迹出现倒退",
      "pain": "物理自改进方法各搭一套框架，只报起止成功率，看不出改着改着崩没崩、学新任务忘不忘旧。",
      "bet": "把 12 项基础设施做成共享服务，无损接入 7 种 RSI 方法与 3 个基准，追踪收益、持续性与遗忘。",
      "io_spec": "7 种原生 RSI 方法经适配器 → 12 项共享服务与快照评测 → 单任务动态 + 跨任务双向迁移指标",
      "fig_path": "issues/media/2027-01-02/2612.50975.png",
      "fig_guide": "看图：上为 7 方法×12 服务×3 基准解耦架构，下为收益动态、跨任务迁移与成本前沿。",
      "grounding": "上海交大、上海 AI Lab、UC Berkeley、斯坦福、港中文等 10 家（Shangding Gu 通讯）· 实花超 2 万美元 API 与 5500 A6000 GPU 时，在 LIBERO-PRO 与 RoboDojo 统一测 ASPIRE、HarnessPAI、RPent、ReWeave、Zetta、EmbodiedEvo、ESI（原配旗舰模型 + 统一 DeepSeek-V4.1-Flash）· 核心发现扎心：81 条多轮更新轨迹中 66.7%（54/81）至少倒退一次；起止分相同的运行持续性差 2.5 倍（最高 4.9 倍）；跨任务遗忘是过拟合的 2.6 倍，遗忘组里 67.7% 丢掉过半原任务收益；正迁移方向中 83.0% 初始优势在适应期缩水，仅 5.8%（8/138）同时做到能力与改进双正迁移 · 局限：全部为仿真两任务对迁移，更长任务链与真机尚未覆盖",
      "code_status": "代码已开",
      "abs_url": "https://arxiv.org/abs/2612.50975",
      "pdf_url": "https://arxiv.org/pdf/2612.50975",
      "code_url": "https://github.com/SAIL-Research-Lab/RSI-Gym"
    },
    {
      "arxiv_id": "2612.50474",
      "title": "L2WAM: Looped Latent World Action Models with Warm-Start Replanning for Manipulation",
      "authors_short": "Jeong-Jung Kim, Dooyeol Koh, Changki Sung, Chang-Hyun Kim",
      "affiliation": "韩国机械与材料研究院（KIMM）",
      "route": "World Model · WAM",
      "verdict_title": "0.2B 模型 0.46GB 显存：70Hz 闭环打平 7B",
      "pain": "开环执行整段动作块遇滑脱反应慢；频繁重规划又被数十亿参数与从纯噪声重采样拖垮延迟。",
      "bet": "单步预测冻结潜空间未来，循环复用小 Transformer，并把上轮未执行前缀状态对齐后热启动流匹配。",
      "io_spec": "多视角 RGB + 本体状态 + 指令 → 单次潜未来特征 → 循环动作块 + 热启动 ODE → 7/14 维动作",
      "fig_path": "issues/media/2027-01-02/2612.50474.png",
      "fig_guide": "看图：上为单步潜预测、循环精炼与热启动重规划三步，下为三项基准速度与成功率。",
      "grounding": "韩国机械与材料研究院（KIMM）· 总参数 0.2B（可训策略 53–54M），峰值显存 0.46 GB，无需视频扩散预训练与事后蒸馏，单张桌面 RTX 5090 实测 · LIBERO 四套件 2000 局：单检查点平均 97.7%（Long 98.0%）仅需 14.3 ms（69.9 Hz），压过 3B π0.5（96.9%）、7B OpenVLA-OFT（97.1%）与 0.58B LoopedWAM（96.1%）· 20Hz 抓取中途推偏 4cm 扰动（100 配对局）：热启动循环把恢复率拉高 +11.0 点到 87.0%（p=0.019），反应延迟缩 3 倍至 100 ms · RoboTwin 2.0 12 双臂任务从零训练（每任务 50 示范）：76.7% 仅 27.0 ms（37 Hz），比开环涨 14.2 点、延迟砍半 · 局限：全部结果在仿真，单终点潜预测对遮挡铰接物体有限，真机与人手动态干扰待验",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.50474",
      "pdf_url": "https://arxiv.org/pdf/2612.50474",
      "project_url": "https://llwam.github.io"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "具身自改进霸榜今日 HF 前排",
      "platform_source": "HF Daily Papers 日榜（小红书无登录态、未实采）",
      "heat_label": "今日榜首",
      "hot_take": "DreamOne 以 33 票登顶今日 HF 日榜，RoboITT 以 20 票紧随其后；「不采新动作靠做梦」与「失败回放双时机接管」两条自改进路线同日刷屏。",
      "sober_note": "内参冷思考：热票都在押物理自改进，但同日 Physical RSI Gym 花两万美元实测泼冷水：66.7% 的多轮更新会倒退，跨任务遗忘率更是过拟合的 2.6 倍。",
      "source_url": "https://arxiv.org/abs/2612.51192"
    },
    {
      "topic_title": "WAM 路线分化：小而快 vs 潜动作底座",
      "platform_source": "公开检索聚合（arXiv 12/30–12/31 新文 + 中文社区讨论；小红书未实采）",
      "heat_label": "架构分叉",
      "hot_take": "一边是 OpenLAM 拿 2.2 万小时视频训 14B 潜动作底座，另一边 L2WAM 用 0.2B 模型 0.46GB 显存在 LIBERO 跑出 70Hz 97.7%，社区热议算力到底花在预训练还是闭环频率。",
      "sober_note": "内参冷思考：L2WAM 目前只在仿真跑通且仅测 12 项 RoboTwin；OpenLAM 已在三款真机验证跨本体增益，但离线潜动作仍难消解无语言歧义。",
      "source_url": "https://arxiv.org/abs/2612.50474"
    },
    {
      "topic_title": "世界模型热潮下的「视频幻觉」审计",
      "platform_source": "公开检索聚合（arXiv 12/29–12/31 新文；小红书未实采）",
      "heat_label": "冷思考",
      "hot_take": "2027 开年多家世界模型初创与大厂密集发声，但同批 arXiv 实证指出：WoVR 判成功的 4500 条轨迹回放到真仿真竟有 27% 失败，连人类肉眼看视频也常被骗过。",
      "sober_note": "内参冷思考：视频画得像成功不等于动作能复现成功；做梦微调或离线评测必须配真实物理闭环验真，否则很容易放大模型幻觉。",
      "source_url": "https://arxiv.org/abs/2612.47436"
    },
    {
      "topic_title": "VLA 工程避坑：删静止帧竟删掉夹爪事件",
      "platform_source": "公开检索聚合（arXiv 12/29–12/31 新文；小红书未实采）",
      "heat_label": "数据暗坑",
      "hot_take": "遥操数据清洗最常见的「去静止帧」被实锤坑人：操作员闭合夹爪前会先停臂，阈值一刀切掉 29%–49% 的夹爪动作，导致 UR12e 倒罐直接 0/5 失败。",
      "sober_note": "内参冷思考：模型越卷越大，真正卡死真机成功率的往往是导出脚本里一行没保护夹爪窗口的预处理代码，训练前跑数据审计比盲目加卡划算。",
      "source_url": "https://arxiv.org/abs/2612.46019"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.49933",
      "route": "World Model · WAM",
      "title": "KineBridge-WAM: Bridging 3D Scene Geometry with Robot Actions via Kinematic 3D Velocity for Occlusion-Robust World Action Models",
      "affiliation_or_authors": "Chupeng Liu, Jialin Liu 等（悉尼大学 · InSpatio · 浙大等）",
      "one_liner": "前向运动学 3D 速度场桥接深度与动作：LIBERO-Occ 新高、RoboTwin 92.73% 且开源",
      "abs_url": "https://arxiv.org/abs/2612.49933"
    },
    {
      "arxiv_id": "2612.46019",
      "route": "端到端 VLA",
      "title": "Idle-Frame Removal Can Erase Gripper Events: A Data-Export Pitfall in Vision-Language-Action Fine-Tuning",
      "affiliation_or_authors": "Xinlei Li, Jing Du, Xian Li",
      "one_liner": "去静止帧误删 29%–49% 夹爪开合事件，导致真机 UR12e 倒罐 0/5 失败并给出前检脚本",
      "abs_url": "https://arxiv.org/abs/2612.46019"
    },
    {
      "arxiv_id": "2612.47436",
      "route": "World Model · WAM",
      "title": "Do Successful World Model Rollouts Survive Action Replay? A Paired Analysis of Vision-Language-Action Policies in LIBERO",
      "affiliation_or_authors": "Bojun Long, Zonghao Yan, Xuanlu Zhao, Zhonghao Sun 等",
      "one_liner": "4500 条 WoVR 判成功的轨迹回放 LIBERO 有 27% 失败，人类肉眼也常被视频骗过",
      "abs_url": "https://arxiv.org/abs/2612.47436"
    },
    {
      "arxiv_id": "2612.47340",
      "route": "端到端 VLA",
      "title": "What Clean Demonstrations Cannot Teach: Identifiability, Variance, and Contact Stability in Source-Only Bimanual Manipulation",
      "affiliation_or_authors": "Shaokai Wu, Yong Deng, Zeyu Huang, Yubo Dong 等",
      "one_liner": "拆解纯干净白桌示范迁移的四大死因，HY-VLA-Geo 将 RoboTwin 跨域从 66.4% 提到 79.1%",
      "abs_url": "https://arxiv.org/abs/2612.47340"
    },
    {
      "arxiv_id": "2612.49205",
      "route": "力控与触觉",
      "title": "PiVLA: Physical-Interaction-aware Vision-Language-Action Policy for Force-Sensitive Manipulation",
      "affiliation_or_authors": "Hongyu Lan, Chengxiao Dong, Alessio Caporali, Lei Zhang 等",
      "one_liner": "学中间物理交互表征指导流匹配动作：真机易损果蔬与同外观不同配重纸箱安全率最高",
      "abs_url": "https://arxiv.org/abs/2612.49205"
    },
    {
      "arxiv_id": "2612.50307",
      "route": "基准与评测",
      "title": "Robometrics: Benchmarking Human Capabilities for Generalist Humanoid Robots",
      "affiliation_or_authors": "Yuzhe Gu, Reva Agarwal, Andrew Tao, Benjamin Irving 等",
      "one_liner": "借人类早期发育量表建 150 项人形认知与运动评测，前沿大模型实时操控仅得 54.0%",
      "abs_url": "https://arxiv.org/abs/2612.50307"
    },
    {
      "arxiv_id": "2612.49986",
      "route": "Agentic · Harness",
      "title": "Remember What Matters: On-Demand Memory for Long-Horizon Robotic Manipulation",
      "affiliation_or_authors": "Yaoting Huang, Yifu Yuan, Yue Wang, Yutong Li 等",
      "one_liner": "按子任务索引按需召回历史视觉记忆：RoboTwin-MeM 95.8%，两款真机平均 88.3%",
      "abs_url": "https://arxiv.org/abs/2612.49986"
    },
    {
      "arxiv_id": "2612.51062",
      "route": "人形与足式",
      "title": "CarryMPC: CBF-Based Nonlinear MPC for Cooperative Humanoid Loco-Manipulation",
      "affiliation_or_authors": "Ruturaj S. Sambhus, Dohyeon Kim, Kaveh Akbari Hamed",
      "one_liner": "基于 CBF 的非线性 MPC 协同两台真机 Unitree G1 抬物避障，水平误差低于 2.5 厘米",
      "abs_url": "https://arxiv.org/abs/2612.51062"
    }
  ]
});
