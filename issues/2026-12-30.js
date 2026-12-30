window.__registerBriefIssue && window.__registerBriefIssue("2026-12-30", {
  "date": "2026-12-30",
  "issue_no": "NO.32 · 2026.12.30",
  "editor_headline": "真机说话：代码孪生 24/30，人形卖饮料一万单",
  "editor_deck": "今日 2 篇头版 6 篇精选：智元 X2 在零售 kiosk 无人干预完成一万多单；代码智能体先在自建世界跑通再交给 WAM。",
  "route_focus": "人形全身 loco-manipulation / 代码引导 WAM / 商用 VLA 落地 / 排练式自改进 / 异步推理调度 / 60Hz 实时推理 / 视觉触觉审计",
  "source_window": "arXiv cs.RO 12/25–12/29 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.44350",
      "title": "XMan-VLA: Training and Execution Recipesfor Everyday Humanoid Manipulation",
      "authors_short": "Guodong Zhang, Fangyu Sun, Ao Shen, Tengyu Hou, Zhongyuan Liu, Zhengyuan Xie",
      "affiliation": "智元机器人 AGIBOT X-Lab · 上海交通大学",
      "route": "端到端 VLA",
      "verdict_title": "X-sim 40/100→98/100：真机一万单 98% 免干预",
      "pain": "预训练 VLA 直接微调到人形上，要同时学怎么动这台身体和学任务；一瓶饮料只占画面一小块，关节目标还会缺失。",
      "bet": "三段式：先用无图像的语言条件运动数据对齐身体，再加目标区域注意力与有效掩码，最后上真机做实时分块、监控恢复与抓取强化学习。",
      "io_spec": "头部+双腕 RGB 与 19 维上身状态 → 30Hz 关节目标；2Hz 重规划，60 秒内取出指定饮料",
      "fig_path": "issues/media/2026-12-30/2612.44350.png",
      "fig_guide": "看图：零售 kiosk、冷柜、货架三处真机取货的四步序列，下排是另外八种饮料。",
      "grounding": "智元 AGIBOT X-Lab · 上海交通大学 · 南洋理工（Chengcheng Xu 通讯）· 机器人是固定底座的 AgiBot X2，评测在自建 X-sim（MuJoCo 2ms 步长 + 3D 高斯泼溅渲染，冷柜 21 条货道三层）· π0.5 直接微调 40/100 → XMan-VLA 98/100，指令遵循 42%→99%，成功任务平均耗时 24.0s→12.6s；GR00T N1.7 37→95、LingBot-VLA 2.0 41→96，三套骨干都涨 · 分段贡献：运动对齐 +15 点、Stage II 让指令遵循 +31 点、Stage III 让取货成功率 +26 点并省 6.4s；去掉 DAgger 98%→83%，去掉监控恢复 98%→92%，同步执行比观测对齐 RTC 慢 5.7s · 真机用 SAM 3.1 出掩码、DINOv3 匹配 SKU，在四个以上城市的商用 kiosk 完成一万多单、98% 无人干预（重试计入同一单）· 局限：仿真 98/100 依赖真值检测框叠加（去掉叠加降到 81%）；真机只给总体 98%，没有分场景、分失败的拆解；任务只有从冷柜或货架取瓶装饮料",
      "code_status": "技术报告 · 未见代码",
      "abs_url": "https://arxiv.org/abs/2612.44350",
      "pdf_url": "https://arxiv.org/pdf/2612.44350"
    },
    {
      "arxiv_id": "2612.42338",
      "title": "Code2World2Action: Code-Guided World Action Models",
      "authors_short": "Wenrui Bao, Xinxin Liu, Bin Ren, Yunhao Ge, Yuzhang Shang",
      "affiliation": "中佛罗里达大学 · EPFL · Dream Labs",
      "route": "World Model · WAM",
      "verdict_title": "参考视频换成代码孪生：真机 24/30 放对未见罐子",
      "pain": "WAM 靠预测视频再出动作，参考视频得靠人拍：换本体换场景就对不上，预测里的错误动作还会直接传到机械臂。",
      "bet": "让代码智能体先在单张 RGB-D 建的物理孪生里写程序、跑通并通过自检，再把这段成功轨迹渲染成机器人自己视角的孪生视频喂给 WAM。",
      "io_spec": "单张 RGB-D + 指令 → 代码智能体写 10–40 行程序 → 61 帧孪生视频 → WAM 闭环出动作块",
      "fig_path": "issues/media/2026-12-30/2612.42338.png",
      "fig_guide": "看图：左为人类视频与孪生视频的差别，右为 RoboTwin 2.0 七个未见任务的成功率。",
      "grounding": "中佛罗里达大学 · EPFL · Dream Labs · 底座是 Zero-WAM（Wan2.2-TI2V-5B 改造），孪生世界是 MuJoCo，只用头部一张 RGB-D 拟合方块/圆柱/碗/盘，不用检测器 · 智能体是 Claude Opus 5.5，最多在孪生里跑 10 次、每次再带 6 次扰动重放；35 段视频中位耗时 1.7 分钟，23/35 一次跑通 · RoboTwin 2.0 七个未见任务各 200 局：同数据同步数微调，孪生视频 61.64% 对人类视频 54.57%，放秤 +20 点、开微波炉 +13 点，只有放空杯人类视频更好，三块堆叠都低于 10% · 换错参考视频后动作损失涨 18%，人类视频版只涨 1.5% · 真机 AgileX Piper 六轴臂 + 前视与腕部 D435i，216 条示范只见过红/银罐，测试换成没见过的更高蓝罐且每次新布局：碗 9/10、盘 8/10、篮 7/10，合计 24/30；写视频中位 75 秒 · 局限：真机每种目标只有 10 次；孪生世界是粗糙几何体；语言被关掉，任务信息只能走视频",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.42338",
      "pdf_url": "https://arxiv.org/pdf/2612.42338",
      "project_url": "https://bwr-hhh.github.io/Coding-WAM/",
      "code_url": "https://github.com/BWR-hhh/Coding-WAM"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.44088",
      "title": "BEHAVIOR Humanoid: A Large-scale Loco-manipulation Simulation Benchmark for Whole-body Intelligence",
      "authors_short": "Pengyu Mo, Po-Yun Cheng, Chao-Chin Cheng, Yu-Wei Lin, Junying Wang, Evans Han",
      "affiliation": "斯坦福大学 · 南加州大学 · 西北大学",
      "route": "人形与足式",
      "verdict_title": "50 个全身任务：最好的策略也只完成三分之一",
      "pain": "现有大规模基准多是桌面臂或轮式，人形基准任务少、上下半身分开控、也没有真人全身示范，量不出全身智能。",
      "bet": "50 个多阶段日常任务放进五个场景，用 BHDDL 定义有序子阶段与随机化，配每任务 200 条、约 161 小时 SONIC 遥操作示范。",
      "io_spec": "224×224 三路 RGB + 48 维本体状态 + 指令 → 80 维动作（64 维 SONIC 运动 token + 双手与颈部）",
      "fig_path": "issues/media/2026-12-30/2612.44088.png",
      "fig_guide": "看图：左为仿真栈与随机化，中为遥操作与评测共用系统，右为数据量与真机迁移。",
      "grounding": "斯坦福（Yanjie Ze、Jiajun Wu 共同指导）· 南加州大学 · 西北大学 · 仿真为 MuJoCo 物理 + Isaac Sim 光追渲染，机器人 Unitree G1，全身控制统一走 SONIC；训练这些策略约用 23,700 H200 GPU 小时 · 30 个任务多任务训练（每场景 2000 条示范）平均成功率：Xiaomi-Robotics-1 32.2%、π0.5 26.7%、ACT 12.8%、GR00T N1.7 11.8%；同时带全身与长程标签的 7 个任务两者几乎打平（19.3% 对 18.6%），其中要用工具的 3 个任务四个策略合计只有 4/240 · 单任务训练最好的 π0.5 只有 16.3%，多任务训练让 π0.5 与 Xiaomi-Robotics-1 翻倍到 31.7% 与 33.3% · 留出物体/纹理/光照的 Problem 1：π0.5 从 19.3% 掉到 3.6%，Xiaomi 从 17.1% 掉到 10.7% · 智能体策略（GPT-6.3 Astra + SONIC）三任务 60 次：原版 2 次、RAX 5 次，RAX 探索阶段每任务烧 6.4–15.3 亿 token · 真机 G1 迁移三任务：只有收篮子能迁（GR00T 3/10、Xiaomi 2/10），扔垃圾与开抽屉全部 0 次；真机 Dex3 手握力只有仿真的约四分之一 · 腕部相机让三个策略涨 4–10 点，但 GR00T N1.7 从 23% 掉到 11%；给子阶段指令反而让 π0.5 从 26% 掉到 20%",
      "code_status": "数据与源码见项目页",
      "abs_url": "https://arxiv.org/abs/2612.44088",
      "pdf_url": "https://arxiv.org/pdf/2612.44088",
      "project_url": "http://behavior-humanoid.stanford.edu/"
    },
    {
      "arxiv_id": "2612.44265",
      "title": "Gamma-Zero ($γ_0$): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation",
      "authors_short": "Jiakun Zheng, Zehao Yu, Feng Jian, Jiyuan Shi, Chenjia Bai, Xuelong Li",
      "affiliation": "中国电信 TeleAI · Gamma Robotics · 西工大 · 复旦 · 上交",
      "route": "World Model · WAM",
      "verdict_title": "一万一千小时第一视角：真机四任务 30/40",
      "pain": "全身 loco-manipulation 要腿和手连续配合，但采大规模全身示范太贵；只用任务示范又学不会跨交互的衔接。",
      "bet": "同一手-物交互能由不同全身动作实现，所以用海量第一视角人类视频学交互先验，再由粗到细生成全身动作。",
      "io_spec": "第一视角 RGB + 指令 → 未来视频与手腕/根部轨迹 → 全身运动 → 50Hz 电机指令",
      "fig_path": "issues/media/2026-12-30/2612.44265.png",
      "fig_guide": "看图：(a) System 2/1/0 三层分工，(b) 从一万小时预训练到任务数据的数据金字塔。",
      "grounding": "中国电信人工智能研究院 TeleAI · Gamma Robotics · 西北工业大学 · 复旦大学 · 上海交通大学（Xuelong Li、Chenjia Bai 通讯）· 预训练约 10,000 小时第一视角人类操作视频，中训练 1,030 小时视频加全身运动，任务数据微调 · LocoManiLab 234 个任务总体 49.3%（Xiaomi-Robotics-1 47.9%、DM0.5 42.7%、λ0 38.7%），已见组合任务 79.5% 领先 4.4 点；未见任务 23.5% 与未见场景 12.7% 都只排第二 · HumanoidArena Base 单任务 85.00%（WB-WAM 81.91%），多任务 74.76%（Kimodo-Policy 72.14%）· 真机 Unitree G1 + ZED Mini 头相机 + BrainCo Revo 2 灵巧手，单张 RTX 4090 推理，ECHO 控制器 50Hz：四个家务任务各 10 次共 30/40（75.0%）、平均进度 89.6%，Xiaomi-Robotics-1 21/40、WB-WAM 19/40；铺床 6/10 对 WB-WAM 3/10 · 消融：去掉第一视角预训练 36.0%、去掉全身中训练 32.8%、让运动 token 直接看图 37.7% · 被往后拽或杯子被挪走时能补一步或改手部轨迹完成任务 · 局限：未见任务与未见场景都不是第一；真机每任务只有 10 次，铺床这类薄物体对落点极敏感",
      "code_status": "代码、模型与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.44265",
      "pdf_url": "https://arxiv.org/pdf/2612.44265",
      "project_url": "https://gamma0-robotics.github.io",
      "code_url": "https://github.com/Gamma-Robot/Gamma-Zero"
    },
    {
      "arxiv_id": "2612.43061",
      "title": "RUA-RSI: Robot-Use Agents That Build Worlds to Recursively Improve Themselves",
      "authors_short": "Yunbei Zhang, Janet Wang, Yue Yang, Peilin Meng, Yunhao Luo, Jihun Hamm",
      "affiliation": "杜兰大学 · 北卡大学 · 密歇根大学 · 加州大学圣迭戈",
      "route": "自改进 · RSI",
      "verdict_title": "先在自建世界里排练：Franka 真机 10/10",
      "pain": "写代码的机器人智能体到新场景只有几帧画面和一次机会：一次写死的程序换布局就废，边做边看又每个错都花真机步数。",
      "bet": "把头几帧建成物理仿真，在里面和扰动副本里排练，把学到的东西写成 harness 手册交给真机上的新智能体照做。",
      "io_spec": "头几帧相机图 + 指令 → 自建世界 + harness 手册 → 真机上短脚本闭环执行",
      "fig_path": "issues/media/2026-12-30/2612.43061.png",
      "fig_guide": "看图：左为真机→自建世界→真机闭环，右为三个 LIBERO 鲁棒基准上的成功率。",
      "grounding": "杜兰大学 · 北卡大学教堂山 · 密歇根大学 · 加州大学圣迭戈（Yunbei Zhang、Yijiang Li 共同通讯），真机评测由 SE3 Labs 提供 · 640 个留出场景（LIBERO-MAX 200 / PRO 160 / Plus 280），Claude Opus 5.5：一次写死 63.3%、实时智能体 67.8%、RUA-RSI 79.7%、带 Meta Harness 83.6%，微调过的 π0.5 72.7%、Show-Harness 2.7%；逐场景对比 +138/−33 · 场景在执行中变化时收益最大：目标被挪走 3.8%→57.7%，容器被挪走 11.5%→69.2% · 自建世界越准真机越顺：物体平均误差 <5mm 时实时阶段成功 91%，2–5cm 时掉到 39% · 失败原因：步数耗尽 85→37、抓放失败 47→28，剩下的多是把擦边当成功的误报 · 换 GPT-6 Astra、Gemini 4 Argon 同样涨，1578 个场景上 79.5% / 82.4% · 真机 Franka FR3 两个任务各 5 次：RUA-RSI 10/10、实时 5/10、一次写死 0/10；双臂工作站 6 个任务完成 4 个（挂杯子与汉诺塔未完成）· 局限：排练约 8 分钟、每场景成本是实时智能体的 4 倍（$1.62 对 $0.43）；世界用参数化形状，接触比真机宽容；真机只有两台机器人 8 个任务",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.43061",
      "pdf_url": "https://arxiv.org/pdf/2612.43061",
      "project_url": "https://rua-rsi.github.io"
    },
    {
      "arxiv_id": "2612.44403",
      "title": "ACA: Adaptive Action Chunking for Efficient Vision-Language-Action Asynchronous Inference",
      "authors_short": "Sifan Zhou, Ao Li, Hongbo Gao, Yicheng Tang, Yumeng Ji, Zefan Feng",
      "affiliation": "Unix AI · 西安交通大学 · 上海交通大学",
      "route": "系统与效率",
      "verdict_title": "不训练只改调度：真机 +6 点、快 1.66 倍",
      "pain": "VLA 异步推理时，块太长就瞎执行、太短又等推理；起推太早观测过期，起推太晚机器人停摆。",
      "bet": "免训练：从一次流匹配去噪轨迹里读尾部活跃度选最长可执行前缀，再按近期延迟样本最小化不对称时间代价定起推时刻。",
      "io_spec": "冻结的 π0.5 / GR00T N1.7 + 近期延迟样本 → 每块执行长度与下一次推理起推时刻",
      "fig_path": "issues/media/2026-12-30/2612.44403.png",
      "fig_guide": "看图：上为块长决定观测新鲜度，下为交接边界与早/晚两种起推时机的代价。",
      "grounding": "Unix AI · 西安交通大学 · 悉尼大学 · 上海交通大学 · 哈尔滨工业大学 · 牛津大学 · 浙江大学 · LIBERO 上 π0.5：96.77% 成功率、每局 24.30 秒，比固定 5 步快 1.54 倍（37.33 秒）；AAC 成功率最高 97.47% 但只快 1.13 倍 · LIBERO-Pro 58.94% / 34.34 秒（1.57 倍），RoboCasa365 27.20% / 99.96 秒（1.30 倍，RTC 成功率 28.00% 更高），GR00T N1.7 上 93.27% / 35.06 秒（1.36 倍）· 交接等待从固定 5 步的每局 13.37 秒（占任务时间 35.81%）压到 0.268 秒（1.10%），RTC 为 4.59 秒 · 消融：朴素异步最快（23.79 秒）但成功率掉到 94.42% · 真机 ARX X5 机械臂三个任务：π0.5 平均 65.33% / 31.89 秒，ACA 71.33% / 19.24 秒（1.66 倍），单任务涨 4–8 点 · 局限：完全不改策略权重，收益上限受策略本身限制；LIBERO-Long 上成功率略低于固定 10 步",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.44403",
      "pdf_url": "https://arxiv.org/pdf/2612.44403",
      "project_url": "https://ai-lionel.github.io/ACA/"
    },
    {
      "arxiv_id": "2612.42549",
      "title": "Bringing $π_{0.5}$ to 60 Hz: Real-Time Inference for Dynamic Dexterous Manipulation",
      "authors_short": "Zhenchen Dong, Qiuyou Lian, Zaiyang Liu, Yide Liu",
      "affiliation": "WUJI Technology（无极科技）",
      "route": "系统与效率",
      "verdict_title": "π0.5 跑到 60Hz：接沙包 23,414 次成 99.7%",
      "pain": "开源 π0.5 单次推理 53 毫秒，够不上 60Hz 的 16.7 毫秒预算；机械臂默认控制器跟踪又慢，快动作一执行就偏。",
      "bet": "把骨干量化到 FP8、动作专家留 BF16、换两步生成并写融合算子，再把传感、推理、控制放到同一个时钟上重排。",
      "io_spec": "三路 60fps 相机 + 54 关节状态 → 32 步动作块（每 16.7ms 一份新计划）→ 120Hz 插值下发",
      "fig_path": "issues/media/2026-12-30/2612.42549.png",
      "fig_guide": "看图：六帧为 1.4 秒内左手抛、右手接的完整过程。",
      "grounding": "WUJI Technology 技术报告 · 单张 RTX 5090：JAX BF16 客户端往返 53.48ms → FlashRT FP8 骨干加 BF16 动作专家 17.46ms → 两步 HybridFlow 加共享内存 13.57ms → 自写融合算子加单图回放的 Rust 客户端 P50 9.64ms / P99 9.95ms，43,011 次请求里 43,010 次在一个控制周期内返回；十步流匹配 20.99ms 全部超预算 · 全 FP8 会让动作粗糙约 71%，所以动作专家保持 BF16 · 自研臂控制器把端到端跟踪延迟从 P50 88.2ms 压到 25.2ms（P99 153.2→33.7ms），150mm 圆轨迹误差 18.9/26.3mm 降到 5.3/8.5mm，再调增益到 1.6/2.2mm · 硬件：两台 7 自由度 Tianji Marvin M6S 臂 + WUJI Hand 2 灵巧手（20 自由度）+ Orbbec Gemini 335L 头相机 + 两台 RealSense D405 · 沙包抛接 32 次运行共 5 小时 25 分：23,352/23,414 = 99.7%；最长一次连续 3 小时 11 分无人干预 14,282/14,287；此前 30Hz 重规划的模型只有 63/105 · 60Hz 数据训练、30Hz 执行仍有 99.23%，30Hz 数据训练降到 97.41% · 从相机时间戳到首条指令 P50 35.35ms · 用跟踪 MPC 替代块平均后峰值速度保留中位数 0.94→0.97 · 局限：只在一个抛接任务上用 SFT 验证，没有多任务或泛化实验，也没有公开代码",
      "code_status": "技术报告 · 未见代码",
      "abs_url": "https://arxiv.org/abs/2612.42549",
      "pdf_url": "https://arxiv.org/pdf/2612.42549"
    },
    {
      "arxiv_id": "2612.44071",
      "title": "TouchOrPose: Auditing Whether Vision-to-Touch Models See Force or Only Hand Pose",
      "authors_short": "Zhuoyu Wu, Wenhui Ou, Yixing Zhang, Dongjun Wu, Xuhong Qiu, Jiachi Zhang",
      "affiliation": "莫纳什大学 · 香港科技大学 · 北京大学 · Infyness.ai",
      "route": "力控与触觉",
      "verdict_title": "视觉预测触觉？动捕查表就追平 HOPE",
      "pain": "从人类视频预测压力图的模型看着很准，但压力和手型高度相关，只读手型也能拿高分，现有指标分不出这两者。",
      "bet": "造一批手型几乎相同但按压不同的时刻对，再加纯手型基线与无图像重训版，最后用动捕把多出来的部分拆成力还是更细的手型。",
      "io_spec": "成对的第一视角帧（手型差小于阈值）→ 判断哪一帧按得更重；附纯手型与动捕查表两条参照",
      "fig_path": "issues/media/2026-12-30/2612.44071.png",
      "fig_guide": "看图：左为同手型不同力的一对帧，中为 217 个手套单元的压力，右为配对准确率。",
      "grounding": "莫纳什大学 · 香港科技大学 · 北京大学 · 东南大学 · 华南理工 · 日本国立情报学研究所 · 中科院深圳先进院 · Infyness.ai（Zhuoyu Wu 通讯）· 数据集 EgoTouch：1,422 训练 / 172 验证 / 250 测试片段，测试集 99,374 个同手型配对、其中 128 个片段配对数不少于 30，手套 217 个测力单元 · 纯手型基线 0.552 [0.539, 0.565]，高于作者预设的有效性门槛（下界不超过 0.52），按他们自己的规则确认性分析作废，全部结论改为事后分析、只看配对差 · HOPE 0.701、TouchAnything 0.747；去掉像素后 HOPE 掉 0.082 · 有动捕的 77 个片段：用动捕关节查最近 50 帧的平均压力得 0.726，高于 HOPE 的 0.691，与 TouchAnything 的 0.741 无显著差别；用视频估计的手型查表只有 0.550 · 在 EgoTouch 上一张常量压力图就能拿到最好模型重叠分数的 66% · 局限：只审了两个模型一个数据集，TouchAnything 还是作者自己用单相机、更少轮次重训的；多数手戴手套；没有机器人上的下游验证",
      "code_status": "代码、工具包与在线演示已开",
      "abs_url": "https://arxiv.org/abs/2612.44071",
      "pdf_url": "https://arxiv.org/pdf/2612.44071",
      "project_url": "https://reaganwu.github.io/TouchOrPose/",
      "code_url": "https://github.com/ReaganWu/TouchOrPose"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "VLA 人形第一次进商用零售",
      "platform_source": "公开检索聚合（arXiv 12/28 新文；小红书无登录态、未实采）",
      "heat_label": "商用落地",
      "hot_take": "智元 X-Lab 报告 XMan-VLA 在四个以上城市的零售 kiosk 无人干预完成一万多单、98% 履约，X-sim 里 π0.5 从 40/100 提到 98/100。",
      "sober_note": "内参冷思考：98/100 靠真值检测框叠加，真机只给总体 98%、没有分场景拆解；X2 是固定底座，任务只有取瓶装饮料。",
      "source_url": "https://arxiv.org/abs/2612.44350"
    },
    {
      "topic_title": "全身智能的基准和数据同时开打",
      "platform_source": "公开检索聚合 + HF 社区高票（γ0 8 票）",
      "heat_label": "人形全身",
      "hot_take": "BEHAVIOR Humanoid 给出 50 个全身任务和 161 小时示范，最好策略也只完成约三分之一；γ0 用约一万一千小时第一视角视频把真机四任务做到 30/40。",
      "sober_note": "内参冷思考：γ0 在未见任务与未见场景都只排第二；BEHAVIOR 真机上只有收篮子能迁，扔垃圾与开抽屉全是 0。",
      "source_url": "https://arxiv.org/abs/2612.44088"
    },
    {
      "topic_title": "排练式自改进接棒写一次程序",
      "platform_source": "HF 社区高票（昨日头版 33 票居日榜第二）+ 公开检索聚合",
      "heat_label": "RSI 排练",
      "hot_take": "RUA-RSI 让智能体先在自建世界里排练，640 个留出场景从 63.3% 提到 79.7%，Franka 真机 10/10；昨天的头版 Speak-Plan-Switch 还在日榜第二。",
      "sober_note": "内参冷思考：排练一次约 8 分钟、成本是实时智能体的 4 倍；真机只有两台机器人 8 个任务；世界用参数化形状，真机抓握仍会滑。",
      "source_url": "https://arxiv.org/abs/2612.43061"
    },
    {
      "topic_title": "视觉触觉预测被审计",
      "platform_source": "公开检索聚合（arXiv 12/28 新文；HF 4 票）",
      "heat_label": "触觉审计",
      "hot_take": "TouchOrPose 用 99,374 个同手型配对审计两个视觉预测触觉模型：HOPE 0.701、TouchAnything 0.747，纯手型 0.552，但动捕查表就有 0.726。",
      "sober_note": "内参冷思考：作者预设的有效性检验自己没过，所有结论都是事后分析；只审了两个模型一个数据集，TouchAnything 还是作者自己重训的。",
      "source_url": "https://arxiv.org/abs/2612.44071"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.45387",
      "route": "灵巧与跨本体",
      "title": "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation",
      "affiliation_or_authors": "Yu-Yang Sheng, Chang-Hsun Wu, Kuei-Chun Wang, Hung-Kai Chung, Yu-Chiang Frank Wang（台湾大学）",
      "one_liner": "共享预测大脑 + 各自动作专家：RoboFactory 86.8%、RoboTwin 2.0 73.5%",
      "abs_url": "https://arxiv.org/abs/2612.45387"
    },
    {
      "arxiv_id": "2612.42774",
      "route": "人形与足式",
      "title": "POINSOT: A Five-Point View of Simulation-Only Training for Humanoid Loco-Manipulation",
      "affiliation_or_authors": "Hongming Chen, Yudong Fan, Qize Yu, Xinhang Liu, Hongxi Wang, Ziliang Li",
      "one_liner": "五点目标接口：G1 只在仿真微调 π0.5，台阶取物 98.9% 对 40.9%",
      "abs_url": "https://arxiv.org/abs/2612.42774"
    },
    {
      "arxiv_id": "2612.45377",
      "route": "Agentic · Harness",
      "title": "PodeRUA: Pointing and Coding Turn Small VLMs into Robot-Use Agents",
      "affiliation_or_authors": "Chongyu Fan, Gaowen Liu, Ramana Rao Kompella, Sijia Liu",
      "one_liner": "2B 小模型全程写代码：LIBERO 90.2%、真机 Franka 84.4%，每轮 0.22 秒",
      "abs_url": "https://arxiv.org/abs/2612.45377"
    },
    {
      "arxiv_id": "2612.43260",
      "route": "力控与触觉",
      "title": "DexTacMimic: Toward Long-Horizon Dexterous Manipulation via Touch World Modeling",
      "affiliation_or_authors": "Yibiao Hu, Haoyu Zhao, Xudong Wang, Weiguang Zhao, Xun Xu, Ziyi Ye",
      "one_liner": "触觉世界模型跨阶段纠错：减摩擦 LiftTray 成功率 +16 点",
      "abs_url": "https://arxiv.org/abs/2612.43260"
    },
    {
      "arxiv_id": "2612.44465",
      "route": "RL 后训练",
      "title": "CAPO: Real-World Reinforcement Learning for VLA via Corrective Adjoint Policy Optimization",
      "affiliation_or_authors": "Guojin Zhong, Weiyao Zhang, Xingyao Lin, Tianyi Lu, Shengqi Xu, Ziyi Ye",
      "one_liner": "真人纠正同时喂价值与策略：六个真机任务自主成功率 93.3%",
      "abs_url": "https://arxiv.org/abs/2612.44465"
    },
    {
      "arxiv_id": "2612.43532",
      "route": "力控与触觉",
      "title": "FARVLA: A Force-Aligned Real2Sim2Real Pipeline with Residual Reinforcement Learning for Force-Aware VLA Models",
      "affiliation_or_authors": "Jiawei Gu, Yao Li, Shikun Lyu, Yuxuan Xiao, Yanyong Zhang",
      "one_liner": "力对齐 Real2Sim2Real 加残差策略：真机 72.0%，比 TA-VLA 高 6 点",
      "abs_url": "https://arxiv.org/abs/2612.43532"
    },
    {
      "arxiv_id": "2612.45193",
      "route": "Agentic · Harness",
      "title": "ORA: A Controlled Study of Scaffolding and Action Abstraction for Open Robot-Use Agents",
      "affiliation_or_authors": "Yuanbo Yang, Yulun Wu, Shaoxiong Duan, Quanquan Peng, Junda Chen, Yi Sun",
      "one_liner": "开源 harness 对照：开放模型要校准 3D 测量，RoboTwin 2.0 达 80%",
      "abs_url": "https://arxiv.org/abs/2612.45193"
    },
    {
      "arxiv_id": "2612.43279",
      "route": "RL 后训练",
      "title": "Value Sim-to-Real: Simulation Values for Efficient Real-World RL",
      "affiliation_or_authors": "Weijun Dong, Yilin Wang, Jiawei Fu, Yuchen Zhou, Henrik I. Christensen, Zhao-Heng Yin",
      "one_liner": "在仿真里学状态价值当稠密奖励，替代真机奖励模型，接触任务更省样本",
      "abs_url": "https://arxiv.org/abs/2612.43279"
    }
  ]
});
