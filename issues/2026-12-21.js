window.__registerBriefIssue && window.__registerBriefIssue("2026-12-21", {
  "date": "2026-12-21",
  "issue_no": "NO.23 · 2026.12.21",
  "editor_headline": "视频损失不能省，孪生不校准上不了真机",
  "editor_deck": "今日 2 篇头版与 6 篇精选：200 多个 WAM 消融证明砍掉视频损失就塌，数字孪生靠真机日志校准后六套拼图全对。",
  "route_focus": "WAM 设计消融 / 真机闭环数字孪生 / 自适应执行步长 / 一步出动作 / 几何动作效应 / 视觉 token 压缩 / 传送带基准 / 无力传感器柔顺控制",
  "source_window": "arXiv cs.RO 12/15–12/17 新文 · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.29375",
      "title": "WAMology: What Matters in World Action Modeling",
      "authors_short": "Elie Aljalbout, Moritz Reuss, Alperen Degirmenci, Jenai Xuning Yang, Yashraj Narang, Fabio Ramos",
      "affiliation": "NVIDIA",
      "route": "World Model · WAM",
      "verdict_title": "砍掉视频损失 WAM 就塌：耦合方式只值 3.7 点",
      "pain": "WAM 训练一次上亿成本，设计选择没人系统比过，新工作只能照抄前人配方，差在哪说不清。",
      "bet": "固定一套参考配置、一次只改一个设计轴，训 200 多个策略跑 300 多万回合，把六条轴各值多少点算清。",
      "io_spec": "图像+指令+本体状态→视频 DiT 联合出未来画面与动作块→在四个基准与真机 Franka 上比成功率",
      "fig_path": "issues/media/2026-12-21/2612.29375.png",
      "fig_guide": "看图：六条设计轴，右侧条形是 RoboLab-120 零样本成功率；视频损失 2.6 对全量 38.4。",
      "grounding": "NVIDIA · 200 多个机器人基础模型、300 多万回合闭环评测，四个基准（LIBERO 系、RoboDojo、RoboLab、MolmoSpaces）· 只用 DROID 训练时 RoboLab-120 零样本：全量 WAM 38.4%，去掉视频损失 2.6%、去掉视频预训练 17.8%、去掉未来条件 13.9% · 视频-动作耦合方式（MoT 32.0 / token 序列 30.8 / 动作图像 30.7 / 融合 token 29.4 / 中间层 28.3）最多差 3.7 点，主要影响算力与推理时间 · 冻结 VLM 特征喂进视频 DiT：38.4→42.8（MoT 32.0→42.8）· 从零训练时预测 DINOv2 特征比 Wan VAE 隐变量高 13.6 点（17.9→31.5）· 观测历史 38.4→44.9 · 配方模型 WAMology-1（1.3B Wan 2.1 视频主干 + 冻结 VLM + 稀疏历史，仅用 DROID）：RoboLab-120 49.9%、MolmoSpaces 53.6%，超过 Praxis-1（46.2%，27B MoE）、Cosmos 3-Nano 36.8%、π0.5 28.0%；机器人阶段训练算力 2.5 ZFLOPs 对 38 ZFLOPs（约 15 倍更省）· 真机 Franka 八个任务各 20 个初始状态共 160 次：带历史 80.0%，DreamZero 71%、Cosmos 3-Nano 62%、π0.5 46%；不带历史 60.6%，从零 DINO 版 45.0%；NVIDIA GB300 上每块动作推理约 237 毫秒 · 局限：一次只改一个轴、未研究交互，实验集中在 Wan 视频扩散主干",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.29375",
      "pdf_url": "https://arxiv.org/pdf/2612.29375",
      "project_url": "https://research.nvidia.com/labs/srl/projects/wamology/"
    },
    {
      "arxiv_id": "2612.26114",
      "title": "Narcissus: Any-Video, Any-Robot Real-to-Sim for Sim-to-Real Agent Evolution",
      "authors_short": "Jin Cao, Wenkun He, Shixun Huang, Haonan Ge, Yunze Liu, Jing Wang, ..., Yuke Zhu, Linxi \"Jim\" Fan, Song Han, Han Cai",
      "affiliation": "NVIDIA",
      "route": "Agentic · Harness",
      "verdict_title": "真机日志校准一次，冻结控制器连过六套拼图 134/134",
      "pain": "数字孪生看着像真机，控制器一上真机就崩；一次性重建的孪生和真实硬件越跑越偏。",
      "bet": "把快速物理与离线光追拆开，用硬件压力测试加真机日志回灌反复校准，让智能体在孪生里练规则再上真机。",
      "io_spec": "机器人视频+CAD 几何+关节或深度日志→可执行物理孪生与相机光学标定→智能体演化控制器并迁到真机",
      "fig_path": "issues/media/2026-12-21/2612.26114.png",
      "fig_guide": "看图：①真实视频 ②有序重建 ③物理孪生 ④演化部署，底部是真机日志回灌的闭环。",
      "grounding": "NVIDIA · 开源框架，覆盖 24 个机器人平台（单臂、双臂、人形、移动）· 盲测：8 个场景 48 张真实 + 48 张渲染单帧，GPT-6 Astra 判别率 53%（51/96，随机水平 50%）· 仿真内演化：120 块 NVIDIA Eye 拼图从 51 块提到 120/120，靠失败日志蒸馏出的五条规则、不更新权重；双臂握铅笔画肖像 4,257 笔零掉落，66 米线条 91% 落在 2 毫米内 · 真机双臂 YAM 工作站（部署只用 RGB 相机、无深度）：未校准孪生完全抓空，回灌真机日志后落点误差到 4.1 毫米（臂重复精度 3.5 毫米）· 冻结后在 35 块 Cat 拼图一次通过（35/35），再连续换五套未见图案（Usagi、初音、Chiikawa、Cinnamoroll、Kirby）共 99/99，全程零安全停机、零人工复位；三个免校准基线（Zero-Shot、RoboSimStudio、Real2Worlds2Real）各 0/3 · 配对消融：同一 GPT-6.2 Astra 裸跑会关重力、焊死抓取，带 harness 后接触与重力检查全过，手臂对齐 4.5→3.0 像素、桌面 PSNR 16.4→22.2 dB · 未改动的 π0.5 在新建双臂孪生里零样本完成多杯叠放（定性）· 局限：重建受上游跟踪与深度精度限制",
      "code_status": "开源框架 · 代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.26114",
      "pdf_url": "https://arxiv.org/pdf/2612.26114",
      "code_url": "https://github.com/robota-ai/robota",
      "project_url": "https://jin-cao-tma.github.io/narcissus/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.24268",
      "title": "When to Observe Again: Adaptive Execution Horizons for World Action Models",
      "authors_short": "Xinyu Shao, Xiu Li",
      "affiliation": "清华大学深圳国际研究生院",
      "route": "World Model · WAM",
      "verdict_title": "别按固定步长执行：真机 60 次里 51 次成功",
      "pain": "WAM 每次出一整块动作，执行几步再看是写死的；步子长了来不及纠偏，短了推理次数爆炸。",
      "bet": "直接读策略对已观测画面与想象画面的注意力比值，推理时决定这一块执行多久，不训练也不改动作。",
      "io_spec": "当前观测+指令→冻结 WAM 出动作块与注意力→按注意力比值选执行步长并重新观测",
      "fig_path": "issues/media/2026-12-21/2612.24268.png",
      "fig_guide": "看图：八个 RoboTwin 任务的最优固定步长各不相同（红星），单一固定值只能折中。",
      "grounding": "免训练，只改执行步长、不改生成的动作 · 437 个规划锚点上观察到：沿动作块，对已观测视觉 token 的注意力密度下降、对想象未来 token 的上升 · RoboTwin 2.0 15 个任务三种子：固定 16 步 80.53%→89.22%（随机步长 85.40%、匹配随机 75.51%）· RoboCasa 8 个任务（Cosmos-Policy 2B 公开权重）：67.50%→75.25%，策略调用少 29.5% · 真机 Galaxea R1 Pro 双臂，三个任务各 20 次：固定 32 步 26/60、固定 16 步 37/60、本法 51/60；每回合调用 9.42 次对 20.08 次 · 真机数据 490 条成功示范、7 个任务、96,923 帧 20 Hz · 局限：要求能区分观测与想象 token，每个主干要单独提取与标定注意力",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.24268",
      "pdf_url": "https://arxiv.org/pdf/2612.24268"
    },
    {
      "arxiv_id": "2612.25945",
      "title": "LIBERO-Belt: Benchmarking Vision-Language-Action Models When the World Keeps Moving",
      "authors_short": "Jinhyung Kim, Dowon Kim, Jung Min Lee, Gunhee Lee, Hyunmin Lee, Jisung Kim, Sihaeng Lee, Seung Hwan Kim",
      "affiliation": "LG AI Research · Physical Intelligence Lab",
      "route": "端到端 VLA",
      "verdict_title": "传送带一开、延迟一算，VLA 排名直接换",
      "pain": "VLA 基准里世界不动、每个任务只做一次，97.1% 的 LIBERO 成绩说明不了产线上追移动目标的能力。",
      "bet": "给 LIBERO 加传送带速度和重复次数两条时间轴，把每个策略实测推理延迟计入仿真时间，再上真传送带复核。",
      "io_spec": "会动的物体或目标篮+不给数量的指令→策略异步服务并按实测延迟计费→逐实例计分与成功率",
      "fig_path": "issues/media/2026-12-21/2612.25945.png",
      "fig_guide": "看图：左为移动物体轴的五档带速（含外推快慢档），右为重复轴的实例数与中途暂停。",
      "grounding": "12 个套件、4,320 条示范、1,005,792 控制步；六个通用 VLA（GR00T N1.6/N1.7、π0.5、RLDX、VLANeXt、OpenVLA-OFT）+ 三个两帧变体 + 两个专用模型（DynamicVLA、PUMA）· 三个发现：多给一帧（80 毫秒历史）是两个模型最大的单项提升；计入延迟后排名会换；出了训练范围都掉得多 · π∆（公开 π0.5 + 两路差分图像 + LoRA rank 64 + 2 步采样 69.9 毫秒）在十个设置上均值最高，比最强基线两帧 π0.5 高 13.7 点 · 真机 ROBOTIS FFW-SG2 配真实传送带，五个策略同样 324 条遥操示范微调，两任务各三档带速×18 次：π∆ 34/54（63%）与 33/54（61%），单帧 π0.5 第二但快带 17/18、慢带 1/18，PUMA 12 与 11，DynamicVLA 7 与 0；与第二名差异不显著（Fisher p=0.12 / 0.18）· 局限：基准是仿真，延迟只在一张 A100 上测，只计推理不含感知与执行",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.25945",
      "pdf_url": "https://arxiv.org/pdf/2612.25945"
    },
    {
      "arxiv_id": "2612.27170",
      "title": "You Only Denoise Once: L1 Fine-Tuning for One-Step Action Prediction in World Action Models",
      "authors_short": "Haodong Li, Shaoteng Liu, Wei Huang, Tianyu Wang, Chongjian Ge, Shuai Yang, Chenzhi Liu, Zanyi Wang, Xi Chen, Xiaojuan Qi, Yukang Chen, Zhe Lin, Manmohan Chandraker",
      "affiliation": "UCSD · Adobe",
      "route": "World Model · WAM",
      "verdict_title": "动作去噪压成一步：成功率不掉，延迟降到四分之一",
      "pain": "WAM 的动作去噪要迭代十步，占掉推理时间七到八成；直接砍成一步，成功率就崩。",
      "bet": "只把动作损失换成对示范动作块的 L1 监督，架构与其它损失都不动，一轮微调把多步去噪换成一步预测。",
      "io_spec": "观测+指令→预训练 WAM 一步出动作块→机器人执行；视频流匹配损失照旧保留",
      "fig_path": "issues/media/2026-12-21/2612.27170.png",
      "fig_guide": "看图：(A) 迭代去噪 (B) 一步微调 (C) RoboTwin 2.0 上三个模型成功率保住、延迟大降。",
      "grounding": "迭代去噪占 FastWAM / ImageWAM / FasterWAM 推理时间的 84% / 71% / 78% · RoboTwin 2.0 平均成功率与每块延迟：91.20%→91.30%（562.31→131.35 毫秒）、93.45%→93.54%（314.73→94.36 毫秒）、92.38%→92.50%（421.60→116.52 毫秒）；原生一步只有 69.10% / 36.16% / 67.93% · LIBERO：96.45→97.30、97.50→98.50、98.75→98.90 · 再叠 CUDA Graph 与选择性编译后加速 15.6–24.4 倍（不含 I/O）· 真机 Unitree G1 从 3.0 厘米/秒传送带上抓杯子，只训黄色杯：黄 80%、橙 70%、蓝 70%，比十步策略高 5 / 10 / 30 点，延迟 565.04→131.74 毫秒 · 局限：只加速短程的下一块动作预测，长程与陌生任务仍需上层规划",
      "code_status": "项目页已开 · 代码已开",
      "abs_url": "https://arxiv.org/abs/2612.27170",
      "pdf_url": "https://arxiv.org/pdf/2612.27170",
      "code_url": "https://github.com/adobe-research/ASimpleWAM",
      "project_url": "https://haodong2000.github.io/L1FT"
    },
    {
      "arxiv_id": "2612.28177",
      "title": "Gae-WAM: Aligning Visual and Action Predictions through Geometric Action Effects",
      "authors_short": "Zhirui Sun, Qin Wan, Xulong Bai, Chubin Zhang, Jianan Wang, Yansong Tang",
      "affiliation": "清华大学 · Astribot",
      "route": "World Model · WAM",
      "verdict_title": "目标位移当共享监督：真机 62/120 升到 68/120",
      "pain": "WAM 预测的未来画面里背景纹理占大半，真正决定动作的目标位移被淹掉，动作分支学不到。",
      "bet": "让视觉分支和动作分支都去估同一个几何动作效应（投影位置、面积变化与世界系位移），训练时互相校准。",
      "io_spec": "多视角图像+指令+本体状态→两分支各出几何效应估计→跨分支一致性约束后照常出动作块",
      "fig_path": "issues/media/2026-12-21/2612.28177.png",
      "fig_guide": "看图：(a) 基础 WAM 只做联合预测，(b) Gae-WAM 加共享几何效应监督与跨分支一致性。",
      "grounding": "基于 ImageWAM，部署输入与动作生成流程不变，新增模块只在训练期 · LIBERO 均值 97.41→97.66（三个训练种子 × 三个评估种子）· RoboTwin 2.0 C2R 均值 46.76→47.23（Fast-WAM 39.90）· LIBERO-Plus 相机视角 76.66→79.20、均值 80.84→81.76 · 消融：只做参考接地 80.99%，加跨分支一致性 81.76%，视角 76.90→79.20 · 真机 Astribot S1 四个任务各 30 次：叠毛巾 50.00→43.33、收笔 50.00→53.33、装礼物 46.67→56.67、投篮 60.00→73.33，合计 62/120→68/120 · 局限：不监督旋转、形变与接触，参考精度依赖目标分割、相机标定与可见性",
      "code_status": "项目页已开 · 代码仓库已开",
      "abs_url": "https://arxiv.org/abs/2612.28177",
      "pdf_url": "https://arxiv.org/pdf/2612.28177",
      "code_url": "https://github.com/Sunzr25/gae_wam",
      "project_url": "https://sunzr25.github.io/GaeWAM/"
    },
    {
      "arxiv_id": "2612.26459",
      "title": "Kernel-Guided Optimal Transport for Visual Token Compression in Vision-Language-Action Policies",
      "authors_short": "Haoyuan Guan, Yue Cao, Haojia Gao, Guanqiu Guo, Bokui Chen, Zhuo Zou, Xueqian Wang",
      "affiliation": "清华大学深圳国际研究生院 · 复旦大学 · Everwise-Tech",
      "route": "端到端 VLA",
      "verdict_title": "删掉 87.5% 视觉 token：成功率只掉 0.45 点",
      "pain": "VLA 每次重规划都要把长视觉序列过一遍语言主干，一堆 token 描述的是同一块桌面，延迟白白堆上去。",
      "bet": "拿上一次预测的动作查询当探针，和视觉相似度合成一个核，选锚点再用最优传输把特征搬过去，全程不训练。",
      "io_spec": "多相机图像+指令+状态+历史动作查询→冻结 VLA 语言主干前压缩视觉 token→照常输出动作块",
      "fig_path": "issues/media/2026-12-21/2612.26459.png",
      "fig_guide": "看图：左边输入与历史查询，中间锚点选择与最优传输聚合，右边冻结策略照常出动作块。",
      "grounding": "免训练，延迟在 RTX 4090 上实测 · LIBERO 87.5% 剪枝：OpenVLA-OFT 97.00%→96.55%（94.82→58.60 毫秒，1.62 倍）、π0.5 96.90%→95.75%（1.20 倍）· RoboTwin 2.0 75% 剪枝：FlashVLA π0.5 88.86%（1.47 倍）、DM0.5 92.28%（1.41 倍）· LIBERO-Long 75% 剪枝下 FastV / SparseVLM 把 π0.5 从 93.4% 压到 80.0% / 92.0%，本法保 92.8% · 真机 Piper X：透明矿泉水瓶抓放 0% / 50% / 75% 剪枝分别 28/30、29/30、28/30，BinFill 三档都是 25/30 · 消融（87.5% 剪枝）：去掉质量偏置 92.20%、只按对角选择 85.75%",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.26459",
      "pdf_url": "https://arxiv.org/pdf/2612.26459"
    },
    {
      "arxiv_id": "2612.27036",
      "title": "Force Sensorless Learning-Based Adaptive Admittance Control for Cooperative Dual-Arm Manipulations",
      "authors_short": "Nuo Chen, Ya-Jun Pan, Jayant Singh, Jing Zhou",
      "affiliation": "达尔豪斯大学 · Mechatronics Innovation Lab · 阿格德尔大学",
      "route": "力控与触觉",
      "verdict_title": "不装力传感器：双臂搬笔记本，PPO 在线调刚度",
      "pain": "双臂协作搬运要有力反馈才柔顺，但力矩传感器又贵又噪，固定导纳参数换个负载就失配。",
      "bet": "用三层网络补偿动量观测器的残差，再让 PPO 只调笛卡尔三轴刚度，仿真随机化训练后直接迁到真机。",
      "io_spec": "两臂关节位置与速度→动量观测器加网络补偿出交互力→PPO 输出三轴刚度，导纳控制器出位置偏移",
      "fig_path": "issues/media/2026-12-21/2612.27036.png",
      "fig_guide": "看图：左为两台 xArm7 抬笔记本，中为无力传感估计，右为 PPO 调刚度的导纳控制。",
      "grounding": "硬件：两台 UFactory xArm7（7 轴）加一台笔记本作为搬运物；笛卡尔指令 100 Hz、PPO 策略 50 Hz，开局约 4 秒做观测器偏置校准 · 训练：MuJoCo 随机化双臂搬运环境 + Stable-Baselines3，观测 140 维、动作 3 维（x/y/z 刚度）、100 万步、8 个并行环境、隐藏层 256×2 · 刚度范围 50–500，阻尼按 2√(MK) 联动（M=0.2），另有位移、速度与力死区限制 · 结果以定性曲线给出：网络补偿后三轴力估计更平滑且方向正确；自适应刚度比固定低刚度（50）跟踪误差更小，比固定高刚度（500）少了抖振 · 局限：只做平移力估计，未做六维力矩；没有定量对比表，实验规模小（6 页短文）",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.27036",
      "pdf_url": "https://arxiv.org/pdf/2612.27036"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM 设计大消融：视频损失不能省",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/15–12/17 新文）",
      "heat_label": "200+ 策略消融",
      "hot_take": "社区在吵 WAM 到底该保留什么：NVIDIA 训 200 多个策略后发现，去掉视频损失 RoboLab 从 38.4% 塌到 2.6%，而耦合架构最多只差 3.7 点。",
      "sober_note": "内参冷思考：结论建立在 Wan 主干与 DROID 上，论文自己承认一次只改一个轴；真机 160 次里 80.0% 对 π0.5 的 46% 差距够大，但代码与权重都还没放出来。",
      "source_url": "https://arxiv.org/abs/2612.29375"
    },
    {
      "topic_title": "今日 HF 日榜前排还是昨天那批论文",
      "platform_source": "HF 社区高票（PEAR-Go +49 · ARC-AGI-3D +89 · RoboForcing +22）",
      "heat_label": "HF 日榜",
      "hot_take": "今天 HF Daily Papers 上的具身条目几乎都是 12-18、12-19 已上刊的论文，新增的物理相关条目最高只有 OctoPhys +11。",
      "sober_note": "内参冷思考：票数高说明机器人智能体与世界模型的评测焦虑还在发酵，但今天的增量信息少，读者不必为重复条目再花时间。",
      "source_url": "https://huggingface.co/papers/2612.29072"
    },
    {
      "topic_title": "数字孪生不闭环就上不了真机",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/15–12/17 新文）",
      "heat_label": "真机闭环",
      "hot_take": "Narcissus 把争论从渲染像不像拉到控制器能不能活下来：三个免校准基线在真机上各 0/3，校准一次后六套拼图 134/134。",
      "sober_note": "内参冷思考：134/134 是同一台 YAM 工作站、同一批麻将块，盲测判别率 53% 也只是接近随机；换机器人换物料还得重新标定。",
      "source_url": "https://arxiv.org/abs/2612.26114"
    },
    {
      "topic_title": "基准开始收推理延迟的钱",
      "platform_source": "公开检索聚合（arXiv cs.RO 12/15–12/17 新文）",
      "heat_label": "评测口径",
      "hot_take": "LIBERO-Belt 把实测推理延迟计入仿真时间后模型排名换位；WAM 侧则集体砍推理：一步出动作、自适应执行步长、投机推理。",
      "sober_note": "内参冷思考：延迟只在一张 A100 上测，真机 54 次里 π∆ 与单帧 π0.5 的差距统计上不显著（Fisher p=0.12 / 0.18）。",
      "source_url": "https://arxiv.org/abs/2612.25945"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.29141",
      "route": "World Model · WAM",
      "title": "Spec-WAM: Efficient World-Action Models with Feedback-Grounded Speculative Inference",
      "affiliation_or_authors": "德州农工大学 · 范德堡大学",
      "one_liner": "免训练投机推理：93.2% 成功、147 毫秒反馈到动作，真机延迟降 1.78 倍",
      "abs_url": "https://arxiv.org/abs/2612.29141"
    },
    {
      "arxiv_id": "2612.28667",
      "route": "端到端 VLA",
      "title": "SOFT-VLA: Vision-Language-Action Policy for Proprioception-free Soft Robot Control and Continual Manipulation",
      "affiliation_or_authors": "纽约大学阿布扎比分校 · 意大利技术研究院 · 圣安娜高等学校",
      "one_liner": "软体臂免本体感知：仿真轨迹跟踪误差 1.60 毫米，三物体抓放 83.3%",
      "abs_url": "https://arxiv.org/abs/2612.28667"
    },
    {
      "arxiv_id": "2612.26521",
      "route": "灵巧与跨本体",
      "title": "MooM: A Unified Multimodal Motion Engine for Heterogeneous Humanoids",
      "affiliation_or_authors": "南京大学",
      "one_liner": "视频/动捕/文本/关键帧直出关节轨迹，MuJoCo 里 G1 闭环跟踪姿态更准",
      "abs_url": "https://arxiv.org/abs/2612.26521"
    },
    {
      "arxiv_id": "2612.25417",
      "route": "Agentic · Harness",
      "title": "SkillGEM: Agentic Skill Discovery through Action-Effect Mining - A Case Study on Real-World Robot Garment Manipulation",
      "affiliation_or_authors": "新加坡国立大学 · 南洋理工大学 · RoboScience",
      "one_liner": "真机展开衣物：技能库冻结后七件未见 T 恤 93.3%，零样本基线 52.4%",
      "abs_url": "https://arxiv.org/abs/2612.25417"
    },
    {
      "arxiv_id": "2612.29337",
      "route": "RL 后训练",
      "title": "Metamorphysics: A GPU Physics Engine for Real2Sim2Real Robotics",
      "affiliation_or_authors": "NVIDIA",
      "one_liner": "GPU 物理引擎配 CUDA PPO：RTX 5090 上 Go2 训练比 MuJoCo Warp 快 15.0 倍",
      "abs_url": "https://arxiv.org/abs/2612.29337"
    },
    {
      "arxiv_id": "2612.24820",
      "route": "端到端 VLA",
      "title": "Smoke Before Fire: Sequential VLA Failure Detection for Timely Robot-Use Agent Intervention",
      "affiliation_or_authors": "浙江大学 · 香港中文大学（深圳）",
      "one_liner": "只用回合级二值标签的失败监控：七个队列里及时性与稳定性都超基线",
      "abs_url": "https://arxiv.org/abs/2612.24820"
    },
    {
      "arxiv_id": "2612.26417",
      "route": "Agentic · Harness",
      "title": "XR-Harness: Unified Embodiment Primitives for Physical Foundation Models",
      "affiliation_or_authors": "X Square Robot Team",
      "one_liner": "RoboDojo 四维均分 75.5、成功率 69.3%，同一套 harness 跨仿真与真机多臂不改代码",
      "abs_url": "https://arxiv.org/abs/2612.26417"
    },
    {
      "arxiv_id": "2612.26057",
      "route": "灵巧与跨本体",
      "title": "Extending Behavior Foundation Models for Interaction-Aware Humanoid Control",
      "affiliation_or_authors": "上海交通大学 · 香港中文大学 · 上海人工智能实验室 · 上海创智学院 · 中国科学技术大学",
      "one_liner": "接触标签进控制接口，BFM 预训练同时学运动与交互，仿真与真机都验证",
      "abs_url": "https://arxiv.org/abs/2612.26057"
    }
  ]
});
