window.__registerBriefIssue && window.__registerBriefIssue("2027-01-01", {
  "date": "2027-01-01",
  "issue_no": "NO.34 · 2027.01.01",
  "editor_headline": "9B 学会记事：401 GPU 时追平 27B",
  "editor_deck": "2 篇头版 6 篇精选：9B 模型 401 GPU 时在 RoboMME 拿下 93.1%；公开数据织出 31B WAM，真机双臂 90%。",
  "route_focus": "会记忆会推理的机器人 VLM / 公开数据织成的因果 WAM / 零外部预训练人形全身 / 长时程接触基准 / 20 万小时第一人称灵巧 / 触觉双接口 / 10 分钟人形动作库 / 快慢双分支智能体",
  "source_window": "arXiv cs.RO 12/27–12/31 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.47164",
      "title": "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations",
      "authors_short": "Suhwan Choi, Jaeyoon Jung, Seonghu Jeon, Woojin Cheong, MinSeo Kim, Yunsung Lee",
      "affiliation": "MAUM.AI · 首尔大学 · KAIST · ETH Zurich",
      "route": "Agentic · Harness",
      "verdict_title": "401 GPU 时，9B 记住推理还动手",
      "pain": "开源机器人 VLM 零样本在 RoboMME 只有 2.6–18.5%；会操作不等于记得住线索、推得出规则。",
      "bet": "把专家在示范里「看到什么、记住什么、怎么改计划」一并录下，训一个 9B 模型用文本关键姿态直接控臂。",
      "io_spec": "指令 + 相机图 + 夹爪位姿与开合 + 对话历史 → 文本关键姿态序列 → Franka 关节目标",
      "fig_path": "issues/media/2027-01-01/2612.47164.png",
      "fig_guide": "看图：上为示范与记忆任务，中为 9B 模型，下为成功率与算力对比。",
      "grounding": "MAUM.AI · 首尔大学 · KAIST · ETH Zurich（Yunsung Lee、Sunghwan Hong 等通讯）· 底座 Qwen3.5-9B，不加动作头，多轮对话式控制，机械臂是仿真里的 Franka Panda · 26K 条仿真示范（LIBERO、RoboMME、Mind2Act World）联合训练 401 H200 GPU 时 · RoboMME 800 条测试解 745 条 = 93.1%（GPT-6 Astra 零样本 92.1%，PEAR 27B 18.5%，PEAR-Go 8.9%，SPAR-9B 2.6%），四类记忆任务都 ≥89%，计数 97.0% · LIBERO 89.8%（PEAR 73.4%），LIBERO-PRO 8000 条 71.5%（GPT-6 Astra 73.1%，π0.5 59.6%）· Mind2Act World Clean 验证集 33.8，但推理与执行合在一起的 M2A 只有 17.7 · 单张 H100 推理 6.78 秒/局，PEAR 要 568.1 秒 · 局限：三个域全在仿真且都在训练数据里，仿真会停下来等模型思考，没有真机，推理与执行同时要时明显掉分",
      "code_status": "代码、权重与项目页已开（HF 108 票 · 今日榜首）",
      "abs_url": "https://arxiv.org/abs/2612.47164",
      "pdf_url": "https://arxiv.org/pdf/2612.47164",
      "code_url": "https://github.com/worv-ai/WoRV-0",
      "project_url": "https://worv-ai.github.io/worv-0/"
    },
    {
      "arxiv_id": "2612.48085",
      "title": "WeaveWAM: Weaving Public Human and Robotic Data into a Causal World Action Model",
      "authors_short": "Guanjie Chen, Runjia Qian, Zile Wang, Kai Zou, Jiaxing Li, Yangguang Li",
      "affiliation": "Riemann Dynamics · 上海交通大学 · 中科大 · 南洋理工 · 清华 · 复旦 · 香港中文大学",
      "route": "World Model · WAM",
      "verdict_title": "只吃公开数据：31B WAM 真机双臂 90%",
      "pain": "WAM 扩到头只靠遥操作不够；公开视频头在动、旁白没结构、手是关节手，动作还各不相同。",
      "bet": "把 6 万小时第一人称视频过滤、重建、配反事后字幕，再把低运动手部桥到夹爪，织成因果 WAM。",
      "io_spec": "三视角 320×368 画布 + 文本 + 自生成视觉目标 → 未来视频 latent + 10/20 维末端位姿与夹爪",
      "fig_path": "issues/media/2027-01-01/2612.48085.png",
      "fig_guide": "看图：左为公开数据与 31B 骨干，右上三项成绩，下为四阶段训练。",
      "grounding": "Riemann Dynamics 牵头（Yang Liu、Yaohui Wang、Yangguang Li 通讯），联合上海交大、中科大、南洋理工、清华、复旦、港中文 · 31B 因果 MoE-MoT：视频 MoE 30B-A3B 加动作 MoT 0.9B，非对称块因果注意力，自生成的视觉目标锚在序列起点，运行时可以只出动作不出视频 · 四阶段：6 万多小时公开第一人称视频 → 27 个公开接口 1284 万窗口 → 17 个来源 150,872 个窗口（173.49 小时）→ RoboTwin 2.0、RoboDojo 与真机后训练 · RoboTwin 2.0 96.37%（π0.5 79.8%，WorldBridge 96.4%）；RoboDojo 裸跑 28.53%，加三个零 API 静态 harness 31.48% · 真机天机 Marvin 双臂（双 7 自由度加平行夹爪，30 Hz，顶视 RealSense D435 加双腕 D405），单张 RTX 5090 W4A16：叠方块 18/20 = 90.0%、桌面整理 16/20 = 80.0%，37.8–50.0 动作/秒 · 局限：RoboDojo 绝对成功率仍只有 28.5%，多回合任务要靠 VLM 拆子任务，真机每任务仅 20 次",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.48085",
      "pdf_url": "https://arxiv.org/pdf/2612.48085",
      "project_url": "https://guanjiechen118.github.io/WeaveWAM/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.47654",
      "title": "Dobot Robotics: Lean Vision-Language Flow Matching for Whole-Body Humanoid Loco-Manipulation",
      "authors_short": "Jingsheng Shi, Yakun Shi",
      "affiliation": "Dobot（越疆）",
      "route": "人形与足式",
      "verdict_title": "零外部预训练：单卡跑通人形全身操作",
      "pain": "人形全身操作要么靠十万小时外部机器人预训练，要么靠世界模型桥接，单卡能做到哪一步没人验证。",
      "bet": "只用通用 Qwen3.5-4B 加官方每任务 50 条示范微调，滚动预测与进度头只留在训练期。",
      "io_spec": "头部第一视角 RGB + 本体状态 + 指令 → 78 维动作块（SONIC 64 维全身 + 双手 14 维）",
      "fig_path": "issues/media/2027-01-01/2612.47654.png",
      "fig_guide": "看图：上为四个域的 50Hz 第一视角回放，左下 Main-40 排名，右下效率与零摔倒。",
      "grounding": "HumanoidDojo（MuJoCo 3.3.1 加 Isaac Sim 5.1）里的 29 自由度 Unitree G1，50 Hz、64 维 SONIC 全身接口，配双 Dex3-1 手（Main-40，78 维动作）或双 20 自由度 Wuji 五指手 · Qwen3.5-4B（ViT 不冻、语言 LoRA r=32、跨层融合）加 14 层 OT-CFM 动作块 DiT，可训 629.9M、总参数 4.84B · 官方 Main-40 800 局（40×20，180 秒）：部分分 38.34%（95% CI 36.22–40.58）、成功率 23.25%（186/800），Fast-WAM 38.1%/27.0%，π0.5 36.0%/21.5%，XR-1 28.5%，小米 R1 44.0%/30.8% · 0/800 摔倒，40 个任务全部非零、26 个解出，Industry 域 46.12% 领先 · 训练 1×B300 56.3 小时、337 万帧（18.74 小时示范），比十万小时级预训练少约 5336 倍 · 局限：全在仿真没有真机；小米 R1 仍领先 5.66 点；单视角自遮挡，14/40 任务成功率为 0；Wuji-8 只跑 12 局",
      "code_status": "代码已开（Apache-2.0 · 论文未给地址）",
      "abs_url": "https://arxiv.org/abs/2612.47654",
      "pdf_url": "https://arxiv.org/pdf/2612.47654"
    },
    {
      "arxiv_id": "2612.47800",
      "title": "TOWER: A Physically Grounded Benchmark for Contact-Rich, Long-Horizon Bimanual Manipulation",
      "authors_short": "Chak-Wing Mak, Zewen Yang, Xiaojie Zhang, Sirui Han, Shanghang Zhang",
      "affiliation": "北京大学 · 香港科技大学 · Muka Robotics",
      "route": "基准与评测",
      "verdict_title": "叠高一层就崩：二元成功率看不出进度",
      "pain": "现有基准多是短时程技能，动作之间几乎不互相影响；抽掉一块积木会让后面几步全变样。",
      "bet": "用可重复的 Jenga 塔搭六个任务族，再用实测标定的 Real2Sim 造出对齐的仿真替身一起评。",
      "io_spec": "四路 RGB（两固定两腕部）+ 任务指令 + 机器人状态 → 双臂动作；另记进度与扰动两类指标",
      "fig_path": "issues/media/2027-01-01/2612.47800.png",
      "fig_guide": "看图：上排六个任务族，中为真机与仿真对照，下为 12000 条示范与仿真-真机相关性。",
      "grounding": "北京大学多媒体信息处理重点实验室 · 香港科技大学 · Muka Robotics（Shanghang Zhang、Sirui Han 通讯）· 真机两台 7 自由度 AGX NERO 臂加 AGX 夹爪，四台 RealSense D435if（640×480、30 FPS），单局上限 420 秒 · 六个任务族 × 两层/三层共 12 种配置，真机 6000 条遥操作示范加仿真 6000 条脚本示范，合计 455.7 小时 · 评四个策略（π0.5、StarVLA-α、Fast-WAM、OpenWAM）共 48 组真-仿配对、960 局人工评分 · 二元成功率为 0 的设置里，长时程进度率仍在 11.9%–77.5% 之间；六个任务族有五个从两层到三层进度下降 · 真-仿平均成功操作数 Pearson r = 0.880，归一化 MMRV 0.1217；任务 F 计划操作数从 8 增到 16 时进度 79.6%→63.2% · 失败模式也不同：真机以推倒不稳 6.46% 最常见，仿真以插入失败 8.13% 最常见 · 局限：任务全部围绕 Jenga 积木，接触与支撑关系单一；真机评测成本高，每配置只跑 10 局",
      "code_status": "项目页、代码与数据集已开（HF 5 票）",
      "abs_url": "https://arxiv.org/abs/2612.47800",
      "pdf_url": "https://arxiv.org/pdf/2612.47800",
      "code_url": "https://github.com/tower-benchmark/TOWER",
      "project_url": "https://tower-benchmark.com"
    },
    {
      "arxiv_id": "2612.44304",
      "title": "Paidex: Dense Interaction Caption is All You Need",
      "authors_short": "Primotion Team（Shiyi Liang, Xinpan Meng, Tong Lin, Haisen He, Yifan Bai）",
      "affiliation": "Primotion",
      "route": "端到端 VLA",
      "verdict_title": "20 万小时第一人称：10 条示范真机 28.3%",
      "pain": "一句任务描述覆盖很多手部动作，策略只看画面就能猜对下一步，视频越多这种捷径越牢。",
      "bet": "给每段动作配「哪只手、碰什么、怎么变」的密集交互字幕，让模型学技能而不是学场景捷径。",
      "io_spec": "单帧第一视角图 + 双手状态 + 密集字幕 → 手腕、手指与头部轨迹（离散 token 加连续动作专家）",
      "fig_path": "issues/media/2027-01-01/2612.44304.png",
      "fig_guide": "看图：左为 20 万小时数据与字幕流程，右为仿真基准与真机六任务提升。",
      "grounding": "Primotion 技术报告，Qwen3.5 底座分 2B/4B/9B 三档，离散动作 token 与连续流匹配动作专家并行训练，进度模型 Yuheng 给强化学习打分段分 · 预训练数据 EgoScale 10 万小时、Human100K 10 万小时、EgoStand 约 1 万小时，按动作、目标、接触变化切段 · HandsOn Core-50 50.3%（TouchWAM 43.0%）；DexJoCo-X 训练集 v1 七款手平均 70.67%（Being-H0.5 加 FAAS 41.62%）；Bench2Dex 综合分 72.32、Full 设置 61.62%（GPT-6 Astra 上下文学习加 10 倍执行预算 61.54%）· 真机天机双臂配双 Wuji Hand 2、顶视 RGB 加腕部鱼眼，六个任务：10 条示范 28.3% 对 π0.5 的 50 条示范 1.7%；50 条示范 53.3% 对 10.0%；再加 Yuheng 引导的强化学习 66.7% · 局限：真机每任务样本小；字幕总先写左手会变成位置捷径，需要随机打乱顺序",
      "code_status": "代码、权重与项目页已开（HF 6 票）",
      "abs_url": "https://arxiv.org/abs/2612.44304",
      "pdf_url": "https://arxiv.org/pdf/2612.44304",
      "code_url": "https://github.com/primotion-ai/Paidex",
      "project_url": "https://primotion-ai.github.io/Paidex/"
    },
    {
      "arxiv_id": "2612.46047",
      "title": "TCR-ARM: Tactile Context Representation and Action Refinement for Contact-Rich Robotic Manipulation",
      "authors_short": "Shilin Zhu, Xincheng Yang, Haonan Jiang, Daolin Ma",
      "affiliation": "上海交通大学 · Xense Robotics · 复旦大学 · 东北大学",
      "route": "力控与触觉",
      "verdict_title": "触觉分两路：六项接触任务 70.3%",
      "pain": "接触任务只靠视觉看不出是卡住还是滑脱；可触觉一旦全量喂进动作，又会带来没必要的修正。",
      "bet": "同一编码器出两路触觉：紧凑上下文一直给 VLM，稠密特征经门控按需改腕部视觉 token。",
      "io_spec": "指令 + 头相机 + 双腕相机 + 机器人状态 + 双侧触觉历史 → 40 步 × 20 维双臂末端动作块",
      "fig_path": "issues/media/2027-01-01/2612.46047.png",
      "fig_guide": "看图：左为 1500 小时预训练数据，中为两路触觉接口，右为六项真机任务成绩。",
      "grounding": "上海交大加 Xense Robotics（Daolin Ma 通讯）、复旦、东北大学 · 预训练 1500 小时触觉数据覆盖 128 个任务（1000 小时 UMI 加 500 小时真机），后训练每任务 100 条示范 · 真机 Flexiv Rizon4 双臂六个接触任务：擦盘、装移液枪头、插光模块、盖笔帽、插试管、拧灯泡，每任务每条件 20 次 × 3 个随机种子 · 平均 70.3% ± 1.27，最强基线 Dream-Tac 54.4%，N0-VTLA 49.4%、RDP 46.9%、π0.5 44.4%、Fast-WAM 41.1%；不做预训练只有 64.4% · 分任务看，插试管 98.3% 最高、擦盘 60.0% 最低 · 路线感知触觉预训练在无触觉、仅上下文、全触觉三条路线间采样，比只训全触觉再涨 10.9 点；紧凑触觉上下文同时支撑未来 latent 预测 · 部署时接触头、未来预测器与 V-JEPA 教师全部关掉 · 局限：六个任务同属装配与接触类，跨本体与跨传感器未验证",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.46047",
      "pdf_url": "https://arxiv.org/pdf/2612.46047",
      "project_url": "https://zhushil.github.io/tcrarm/"
    },
    {
      "arxiv_id": "2612.49114",
      "title": "QMimic: Simple and Fast Humanoid Motion Tracking with Model-Free Off-Policy Reinforcement Learning",
      "authors_short": "Thomas Bi, Carmelo Sferrazza, Raffaello D'Andrea",
      "affiliation": "ETH Zurich · Amazon FAR",
      "route": "人形与足式",
      "verdict_title": "不要世界模型：12.9 万动作 10 分钟学完",
      "pain": "一个策略跟十几万段人形动作，现在靠世界模型或可微仿真反传梯度，训练管线又重又贵。",
      "bet": "把无模型离策略的 HE-FastSAC 放大：并行环境 4096→32768、回放池 4M→32M，动作采样器再简化。",
      "io_spec": "机器人最近状态 + 参考动作后续帧 → 各关节目标 → PD 控制器跟踪（仿真 Unitree G1）",
      "fig_path": "issues/media/2027-01-01/2612.49114.png",
      "fig_guide": "看图：左为 10 分钟学出的后空翻序列，右为各方法「无动作失败」所需训练时间。",
      "grounding": "ETH Zurich 动态系统与控制研究所加 Amazon FAR · 基于 XMimic 的实现、仿真器 NablaEngine，沿用 MimicNow 的双腿过近惩罚 · BONES-SEED 129,514 段动作（共 263 小时）在仿真 Unitree G1 上全部跟住，单张 RTX 5090 训练 10 分钟 · 精度与基于世界模型的 MimicNow 持平；对比 SuperMimic 2×H100 9.8 小时、MimicNow 15 分钟、XMimic（H100）约 1 分钟 · 回放池放在主机内存、转移紧凑存储，所以仍是单卡；critic 四层首层 3072、actor 首层 2048 · HE-FastSAC 把并行环境分成九组，各组目标熵与折扣不同，采到的转移随机重标到任一组，部署时只取其中一组的策略；现有方法靠采样器给难动作加练，QMimic 把它简化 · 局限：结果全部来自仿真，真机迁移未测；动作库是平地、无物体交互，作者预期同一配方能迁到崎岖地形与接触密集的灵巧操作但未验证",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.49114",
      "pdf_url": "https://arxiv.org/pdf/2612.49114",
      "project_url": "https://thomasbi.me/qmimic"
    },
    {
      "arxiv_id": "2612.47935",
      "title": "Reflex-RUA: Fast and Cost-Effective Robot Use Agents via Co-Evolved Wrappers and Mixture-of-Policies",
      "authors_short": "Weifeng Lin, Xuecheng Wu, Ruiqi Yan, Chaojun Ni, Hongsheng Li",
      "affiliation": "香港中文大学 MMLab · 上海交通大学 · 北京大学 · ACE",
      "route": "Agentic · Harness",
      "verdict_title": "快慢双分支：80.1% 成功率、成本降 87%",
      "pain": "每步都调大 VLM 又慢又贵；分层方案又出现指令对不上、验证太频繁、新场景恢复差。",
      "bet": "常规操作交给 156 万子任务训出的 WAM，出错或卡住才唤醒 VLM，另加两个小 VLM 做顾问和裁判。",
      "io_spec": "指令 + 多视角 RGB + 机器人状态 → 子任务序列 → 快分支动作或慢分支三维点查询与恢复",
      "fig_path": "issues/media/2027-01-01/2612.47935.png",
      "fig_guide": "看图：三种 RUA 架构对比，分层方案多出快动作策略与按需唤醒。",
      "grounding": "港中文 MMLab 加上海交大、北大、ACE Inc（Hongsheng Li、Siyuan Huang 通讯）· ReflexWAM 用 70.7K 原生子任务片段加数据引擎拆出的 117.6K 片段（2010 小时，87.6% 时长是真机）共 156 万细粒度子任务训练，全量语料 10.7K 小时 · RoboDojo 五个维度：Turbo 80.1% 成功率、83.5 进度分，API 成本比 RoboProbe 低 86.9%、比 HexaShell 低 31.9%；Flash 71.5%、77.6 分，成本比 HexaShell 低 69.7%、运行时间短 31.6% · 单次评测 3.42 美元、15.88 分钟；去掉快裁判成功率掉到 75.7%、成本升到 3.73 美元 · 顾问小模型负责把子任务改写成快策略在分布内的说法以减少重试，裁判小模型在执行中监控、必要时才唤醒 System 2 · 局限：全部在仿真里评测，真机未验证；System 2 每次要看几秒，仿真会暂停而真实场景不会；慢分支依赖标定好的多视角相机",
      "code_status": "论文已发 · 暂未见开源",
      "abs_url": "https://arxiv.org/abs/2612.47935",
      "pdf_url": "https://arxiv.org/pdf/2612.47935"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "具身论文拿下 HF 日榜第一",
      "platform_source": "HF Daily Papers 日榜（小红书无登录态、未实采）",
      "heat_label": "今日榜首",
      "hot_take": "WoRV-0 以 108 票居今日 HF 日榜第一，第二名 Omni Agents' Last Exam 93 票；具身类里 WeaveWAM 11 票、GoodRUA 10 票。",
      "sober_note": "内参冷思考：票投给「9B 打平 27B、算力只要 1/82」的叙事，但三个域全在仿真里，推理与执行合在一起的 Mind2Act 只有 17.7 分。",
      "source_url": "https://arxiv.org/abs/2612.47164"
    },
    {
      "topic_title": "机器人智能体扎堆比快慢",
      "platform_source": "公开检索聚合（arXiv 12/28–12/31 新文；小红书未实采）",
      "heat_label": "范式之争",
      "hot_take": "Reflex-RUA、Second Nature、Instant-RUA、PhaseRUA、GoodRUA 同周出现，解的都是「每步都问大模型太慢太贵」这一件事。",
      "sober_note": "内参冷思考：清一色在 RoboDojo 或 LIBERO 仿真里比 API 成本；仿真会停下来等模型思考，真机动态场景里这个优势直接消失。",
      "source_url": "https://arxiv.org/abs/2612.47935"
    },
    {
      "topic_title": "「世界模型」标签外溢到医学",
      "platform_source": "HF Daily Papers 日榜 + 公开检索聚合（小红书未实采）",
      "heat_label": "标签错位",
      "hot_take": "临床世界模型 LYNIC 67 票排第四，LaGym 拿它做驾驶；真正输出机器人动作的 WeaveWAM 只有 11 票。",
      "sober_note": "内参冷思考：词是同一个词，喂进去的东西完全不同；圈外对「世界模型」的想象远大于动作落地的进度。",
      "source_url": "https://arxiv.org/abs/2612.47620"
    },
    {
      "topic_title": "触觉与灵巧手回潮",
      "platform_source": "公开检索聚合（arXiv 12/29–12/30 新文；小红书未实采）",
      "heat_label": "触觉回暖",
      "hot_take": "TCR-ARM 用 1500 小时触觉预训练把六项接触任务做到 70.3%，SoftSkill 软手在线适应后 210 次抓取全成。",
      "sober_note": "内参冷思考：各干各的本体与传感器，触觉数据仍没有跨手可复用的公开底座；真机每任务样本也都很小。",
      "source_url": "https://arxiv.org/abs/2612.46047"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.44926",
      "route": "World Model · WAM",
      "title": "Kinvas: Grounding World Action Models with Kinematic Canvases",
      "affiliation_or_authors": "Weirong Chen, Duncan Frost, Henry Howard-Jenkins 等（Meta）",
      "one_liner": "把机器人自身运动学渲染成画布与未来帧一起预测：腕部相机画布等于把动作画进像素",
      "abs_url": "https://arxiv.org/abs/2612.44926"
    },
    {
      "arxiv_id": "2612.47702",
      "route": "Agentic · Harness",
      "title": "Second Nature: Consolidating Experience and Reasoning into the Habits of a Robot-Use Agent",
      "affiliation_or_authors": "Lijie Wang, Yiming Wang, Xiaoyu Wang, Zheng Lu, Zhengbo Zhang, Wei Shan",
      "one_liner": "思考模式练熟后固化成习惯模式：LIBERO 84.7%、中位用时快 15 倍，但目标一变就难放下",
      "abs_url": "https://arxiv.org/abs/2612.47702"
    },
    {
      "arxiv_id": "2612.47051",
      "route": "力控与触觉",
      "title": "Unlocking reliable dexterous manipulation from real-world online learning through a soft hand",
      "affiliation_or_authors": "Longyan Wu, Jieji Ren, Jun Jiang, Hongyang Li, Guoying Gu",
      "one_liner": "软手加基元控制省 72% 抓取示范：在线适应后原环境 30/30、六个新环境 180/180 全成",
      "abs_url": "https://arxiv.org/abs/2612.47051"
    },
    {
      "arxiv_id": "2612.46645",
      "route": "人形与足式",
      "title": "OmniTree: Overcoming Cross-Motion Optimization Conflicts in Humanoid Motion Tracking via Conflict-Driven Expert Tree",
      "affiliation_or_authors": "Ziming Wang, Wei Sui, Chuanchen Luo, Lijun Han, Junran Peng",
      "one_liner": "冲突探针把互相打架的动作分到专家树：G1 两万多段动作的统一策略已上真机",
      "abs_url": "https://arxiv.org/abs/2612.46645"
    },
    {
      "arxiv_id": "2612.48262",
      "route": "端到端 VLA",
      "title": "CR-VLA: Compression-Robust Vision-Language-Action Models for Remote Deployment",
      "affiliation_or_authors": "Chang Wu, Yuqi Zhu, Gang He, Jiahao Shi, Weiran Wang",
      "one_liner": "压缩先验同时注入视觉 token 与动作专家：远程部署在多档压缩下保住操作性能",
      "abs_url": "https://arxiv.org/abs/2612.48262"
    },
    {
      "arxiv_id": "2612.47872",
      "route": "端到端 VLA",
      "title": "BasisMerge: Continual Merging of Vision-Language-Action Policies with Protected Singular Subspaces",
      "affiliation_or_authors": "Weidong Wang, Yifan Han, Ruojiang Bai, Lu Yin, Wenzhao Lian",
      "one_liner": "保护累积更新的主子空间做持续合并：LIBERO、RoboTwin 2.0 与真机多任务都不掉",
      "abs_url": "https://arxiv.org/abs/2612.47872"
    },
    {
      "arxiv_id": "2612.44628",
      "route": "Agentic · Harness",
      "title": "GoodRUA: A Practical Recipe for Efficient Post-Training of Robot-Use Agents",
      "affiliation_or_authors": "Jianlei Chang, Weiyu Guo, Xiangyu Xu（西安交通大学）",
      "one_liner": "把 rollout 预算挪给有信息的组：LIBERO-PRO 88.12%，在线训练快 2.42 倍（HF 10 票）",
      "abs_url": "https://arxiv.org/abs/2612.44628"
    },
    {
      "arxiv_id": "2612.47680",
      "route": "灵巧与跨本体",
      "title": "Arm2Body: Cross-Morphology Whole-Body Motion Retargeting from Robot Arm Demonstrations",
      "affiliation_or_authors": "Zijian Yang, Jianqin Yin",
      "one_liner": "手臂示范补出躯干与腿：四种机型 2.83 毫米腕部误差，但手指接触与碰撞仍未解决",
      "abs_url": "https://arxiv.org/abs/2612.47680"
    }
  ]
});
