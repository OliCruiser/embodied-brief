window.__registerBriefIssue && window.__registerBriefIssue("2026-12-19", {
  "date": "2026-12-19",
  "issue_no": "NO.21 · 2026.12.19",
  "editor_headline": "动作专家免去噪、RUA砍八成算力：效率账今天算到底",
  "editor_deck": "今日 8 篇精选与 8 条快讯：北大把动作专家压成一次前向，新加坡国立把 RUA 训练成本砍掉八成。",
  "route_focus": "免去噪动作专家 / RUA 强化学习降本 / 流式跨本体世界模型 / 抽象目标执行基准 / 真机无人值守自进化",
  "source_window": "arXiv 周五新文 (12/17–12/18) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.29037",
      "title": "DirectAct: Action Experts Can Just Predict the Action Chunk without Denoising",
      "authors_short": "Yuanhao Guo, Junhao Tan, Hejun Zhang, Boxuan Dong, Bin Xiao, Junyi Hu, Zhenxiong Tan, Weihao Yu",
      "affiliation": "北京大学 · 南方科技大学 · 新加坡国立大学",
      "route": "端到端 VLA",
      "verdict_title": "动作专家一次前向出整块动作：提速9.47倍真机88.5%",
      "pain": "WAM与VLA的动作专家靠流匹配从噪声迭代去噪出动作块，推理默认要跑十步，实时真机部署被延迟卡住。",
      "bet": "把动作内容嵌入固定为零、去掉噪声采样，直接用示范回归整块动作；不蒸馏不积分，单次前向就出结果。",
      "io_spec": "观测+指令→条件主干与动作专家→零内容嵌入一次前向直出H步动作块，训练用Huber损失回归示范",
      "fig_path": "issues/media/2026-12-19/2612.29037.png",
      "fig_guide": "看图：左为流匹配十步迭代，右为DirectAct零嵌入一次前向，右侧三组成功率与动作专家延迟。",
      "grounding": "HF +18 · 代码已开源 · RoboTwin 91.03% 对十步流匹配 91.26%（一步积分 79.06%、MeanFlow 79.14%、Endpoint FM 88.89%）· LIBERO 94.15% 反超十步 93.48%（MeanFlow 94.65%）· 真机 Franka 四任务 88.5% 对 89.5%（翻支架 43/50 胜 37/50、装篮 45/50 胜 42/50，插圆柱 41/50 负 50/50）· 动作专家提速 7.74–9.47×，整策略 1.19–1.98× · 1.5 万步更新即达 88.24%，比十步基线早收敛 · 局限：同场景示范两条路线时跌至 75.25%（流匹配 90.56%）",
      "code_status": "代码已开源",
      "abs_url": "https://arxiv.org/abs/2612.29037",
      "pdf_url": "https://arxiv.org/pdf/2612.29037",
      "code_url": "https://github.com/iPPLab/DirectAct"
    },
    {
      "arxiv_id": "2612.29072",
      "title": "PEAR-Go: Learning to Use Robots Efficiently",
      "authors_short": "Zigeng Chen, Zhenxiong Tan, Ruonan Yu, Xinchao Wang",
      "affiliation": "新加坡国立大学 (NUS)",
      "route": "Agentic · Harness",
      "verdict_title": "RUA后训练砍掉八成算力：LIBERO反涨到76.5%",
      "pain": "机器人使用智能体用二值成功奖励做RL，初期几乎全失败，88%分组被丢弃，rollout还越滚越长到43k token。",
      "bet": "按夹爪动作把示范切成可验证的原子任务先练，再用每轮思考额度折扣奖励压住冗余推理，推理期按子任务丢上下文。",
      "io_spec": "子任务指令+仿真起始状态→Qwen3.8-27B多轮思考出文本动作→GRPO按成功与超额思考token计奖励",
      "fig_path": "issues/media/2026-12-19/2612.29072.png",
      "fig_guide": "看图：示范按夹爪动作切成抓取与放置原子任务，右上对比PEAR与本方法的卡时与每局token。",
      "grounding": "HF +41 · 代码+项目页开源 · 训练 16×B200 共 3k 卡时，PEAR 需 256×H100 共 33k 卡时 · LIBERO 76.5% 对 73.4%、LIBERO-PRO 63.3% 对 61.8%、LIBERO-Plus 64.8% 对 60.7% · 零样本 RoboLab-120 26.8% 对 20.4%（基座 4.8%），每局生成 token 39k 对 196k · 单步动作延迟 LIBERO 6.3s 对 37.6s、RoboLab 4.8s 对 54.6s · 有用分组占比由 12% 提到 40% · 全程仿真，无真机结果",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.29072",
      "pdf_url": "https://arxiv.org/pdf/2612.29072",
      "code_url": "https://github.com/czg1225/PEAR-Go",
      "project_url": "https://czg1225.github.io/PEAR-Go-Project-Page/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.28590",
      "title": "RoboForcing: Streaming Action-Conditioned World Models across Embodiments",
      "authors_short": "Runjia Qian, Yuhan Zhou, Fan Wu, Jiaxing Li, ..., Yaohui Wang, Yang Liu, Yangguang Li",
      "affiliation": "Riemann Dynamics · 南洋理工大学 · 上海交通大学 · 中国科学技术大学 · 香港中文大学 · 清华大学",
      "route": "World Model · WAM",
      "verdict_title": "30B流式世界模型：4步反超40步教师，手部误差降七成",
      "pain": "动作条件视频世界模型要同时学人类与机器人视频，但两者动作空间与相机配置不同，逐块自回归生成又太慢。",
      "bet": "把人手与夹爪关键点统一投影成图像平面2D轨迹并配相机位姿，再用块因果训练加一致性蒸馏压成4步流式生成器。",
      "io_spec": "首帧+场景描述+2D关键点轨迹+逐帧相机位姿→30B MoE视频DiT→每块4步流式吐出未来潜态",
      "fig_path": "issues/media/2026-12-19/2612.28590.png",
      "fig_guide": "看图：(a)7227小时人机数据，(b)统一动作接口，(c)三段蒸馏配方，(e)手部关键点误差对比。",
      "grounding": "HF +22 · 代码+项目页已开 · 30.09B 参数、每 token 激活 2.91B，7,227 小时 / 618 万片段（机器人 6,068 小时、第一人称人类 1,159 小时，12 个数据源等权采样）· 4 步生成器每段 101 次块前向对 40 步教师 1,621 次（省 93.8%），全帧 PSNR 中位反超 +0.45 dB · 手部关键点误差 0.075，对 Cosmos3 Nano 0.230、Super 0.245（降 67.4% / 69.4%，30 例全胜）· 尚无策略闭环与真机控制验证",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.28590",
      "pdf_url": "https://arxiv.org/pdf/2612.28590",
      "code_url": "https://github.com/UNIA0735/roboforcing-code",
      "project_url": "https://unia0735.github.io/roboforcing/"
    },
    {
      "arxiv_id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "authors_short": "Haoyuan Chen, Shuo Liang, Hexin Wang, ..., Wangbo Zhao, Lei Wang, Pengfei Zhou",
      "affiliation": "InfRec · 中国科学院大学 · 西安电子科技大学 · UC Berkeley · 新加坡国立大学 · 香港科技大学 · 中科院先进院 等",
      "route": "Agentic · Harness",
      "verdict_title": "抽象目标执行大考：最强智能体45.8%，人类88.1%",
      "pain": "现有3D基准要么用命名技能泄漏可用动作，要么把推理与运动控制耦在一起，没人测过从抽象目标出发的闭环执行。",
      "bet": "48个任务各配标准与抽象两版提示且同起始同判据，再分高层决策轨与原生关节控制轨，把认知与控制分开考。",
      "io_spec": "双视角图像+抽象或标准指令+能量预算→高层轨走导航与位姿交互，原生轨开放底盘关节夹爪与传感接口",
      "fig_path": "issues/media/2026-12-19/2612.28817.png",
      "fig_guide": "看图：上为五域十二场景与四级任务，中为抽象指令拆解流程，右下为人类与十种智能体成功率榜。",
      "grounding": "HF +74 · 代码+项目页开源 · 12 场景 5 域 48 任务 96 变体，抽象提示平均隐去 66.49% 语义槽 · 高层轨（MuJoCo 4.1 宇树 G1）：VISTA 45.83%、Codex 40.63%、Claude Code 25.00%、Continual Harness 23.96%、GPT-6 Astra 17.71%、Claude Opus 5.5 10.42%，人类 88.13%（20 人 960 次首试）· L4 突发状况仅解出 4/240 · 原生轨开放五种机器人接口，特权状态回放确认 48/48 可解，视觉运动自主评测仍留空",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.28817",
      "pdf_url": "https://arxiv.org/pdf/2612.28817",
      "code_url": "https://github.com/Tulirous/ARC-AGI-3D",
      "project_url": "https://www.cardinal-agi.com/benchmark/arc-agi-3d"
    },
    {
      "arxiv_id": "2612.28344",
      "title": "GrimoDex: How Far Can Robot-Use Agents Reach in Cross-Embodiment Dexterous Manipulation?",
      "authors_short": "Wenhui Huang, Tianyu Li, Yuman Gao, Daoyuan Zhu, Jianfei Yang",
      "affiliation": "Sharpa Robotics · 南洋理工大学",
      "route": "灵巧与跨本体",
      "verdict_title": "代码即策略打进灵巧手：Bench2Dex 80.3%登顶",
      "pain": "RUA在夹爪任务上已能自进化，但灵巧手多指协同需要每只手自己的物理知识与接触状态，纯视觉判断并不可靠。",
      "bet": "把关节限位、可对指、开合范围、触觉覆盖写成物理手册，配物体无关手势与跨本体原语，靠触觉反馈迭代抓取。",
      "io_spec": "任务+物理手册+原语库→探索智能体并行试错修订→冻结成独立Python策略，测试时不再调用大模型",
      "fig_path": "issues/media/2026-12-19/2612.28344.png",
      "fig_guide": "看图：左为学习探索蒸馏成策略四步，中为6臂12手物理层，右为Bench2Dex榜单与四条经验。",
      "grounding": "项目页已开 · Bench2Dex 26 项接触密集双臂任务、12 种臂手组合：成功率 80.3%、LSCR 91.6%、总分 86.4，领先 TouchWAM-preview 79.0、UniTacWAM 76.9、PyRUA-Dex 72.9 与 π0.5 42.0 · 扰动下几乎不掉（无扰动 79.5% → 全扰动 79.8%），14 个训练基线平均掉 14.7 点 · 探索用 Claude Code + Opus 5.5，约 123 亿 token（≈7.6 千美元）· 四条经验：物理先验让柑橘盘 27/64→63/64、分担受力让锤子 1/64→44/64、借桌面承重 42/64→60/64 · 纯仿真，未上真机",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.28344",
      "pdf_url": "https://arxiv.org/pdf/2612.28344",
      "project_url": "https://oscarhuangwind.github.io/GrimoDex/"
    },
    {
      "arxiv_id": "2612.27471",
      "title": "Scaling Unattended Evolution of Robot-Use Agents in the Real World",
      "authors_short": "Ting Mao, Bin Qiu, Kai Cheng, Hao Shi, Yiming Meng, Yanming Shao, Yao Mu, Ping Luo",
      "affiliation": "浙江大学 · Kinetix AI · 东南大学 · 香港大学 · 上海交通大学",
      "route": "自改进 · RSI",
      "verdict_title": "五台真机无人值守200小时：技能库让新智能体十题全通",
      "pain": "真机自进化有四道坎：人工复位场景、单智能体规划执行过载、推理延迟卡住机械臂、同步反思打断执行。",
      "bet": "执行者与复位者各配System 2规划器并共用一个System 1，后台异步写手与审稿人从完整轨迹蒸馏技能和工具。",
      "io_spec": "任务清单→复位者摆好初始场景→执行者拆子目标交System 1调工具库→后台Writer与Reviewer更新共享库",
      "fig_path": "issues/media/2026-12-19/2612.27471.png",
      "fig_guide": "看图：五台双臂真机并行无人值守运行，思考气泡汇入共享技能与工具库，随小时数不断变厚。",
      "grounding": "项目页已开 · 5 台双臂工站（2×AgileX Piper X、2×Piper、1×ARX X5）连续 200.6 机时、311 局零人工干预、零硬件损伤 · 137 次更新把库从 4 个运动原语 + 2 条技能扩到 37 个工具 53 条技能 · 新智能体用种子库只完成 2/10 任务，换成进化库 10/10 零样本完成 · 跨臂型复用 51 条技能中的 44 条、33 个工具中的 29 个 · 推理与 93.9% 机械臂运动时间重叠，写手与审稿人后台累计 40 小时 · 仅限双臂平行夹爪与桌面任务",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.27471",
      "pdf_url": "https://arxiv.org/pdf/2612.27471",
      "project_url": "https://hydrofoooil.github.io/COHERE/"
    },
    {
      "arxiv_id": "2612.29333",
      "title": "WISP: Dexterous Manipulation Policies from Scratch via Weight Space Programming",
      "authors_short": "Ziqian Wang, Haoyang Wu, Fan Yang, Dmitry Berenson",
      "affiliation": "密歇根大学 · 三星研究院美国",
      "route": "灵巧与跨本体",
      "verdict_title": "让VLM直接写神经网络权重：真机2–13次试错就出策略",
      "pain": "把VLM放进控制环每步都要查询、反应太慢；让它指挥冻结的VLA又只能靠提示词，接触密集的多指协同传不进去。",
      "bet": "让VLM从零设计并写出一个小网络的权重，rollout中网络只看关节与指尖力做闭环，两次之间靠图像与传感轨迹改权重。",
      "io_spec": "任务描述+URDF+历史策略与录像→VLM在沙箱里算权重→小网络按关节与指尖力反馈高频出指关节动作",
      "fig_path": "issues/media/2026-12-19/2612.29333.png",
      "fig_guide": "看图：上为VLM写权重、网络控手、机器人手三段链路，下为六项真机任务的实拍。",
      "grounding": "无代码与项目页 · 仿真三任务最多 32 次 rollout 即逼近 PPO（PPO 需 2 万–27.5 万次），转网球 67.50% 对 68.75%、拧螺母 97.50% 对 100%、拧螺丝刀 88.13% 对 87.50% · 真机六任务 2–13 次 rollout、3.3–20 分钟：拧螺母、拧瓶盖、转网球三项 30/30 全成，拧螺丝刀 26/30，转管 17/30，对准螺丝头仅 11/30 · 全程无梯度、无示范、无奖励、无成功标签 · 对照 ASPIRE（改控制器代码）全面领先，VLM 同为 ChatGPT Astra 6.3",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.29333",
      "pdf_url": "https://arxiv.org/pdf/2612.29333"
    },
    {
      "arxiv_id": "2612.28160",
      "title": "GoWAM: World Action Models with Subgoal Imagination",
      "authors_short": "Jindi Lv, Junyi Bao, Chenxi Cheng, ..., Guan Huang, Zheng Zhu",
      "affiliation": "四川大学 · 浙江大学 · 极佳科技 (GigaAI)",
      "route": "World Model · WAM",
      "verdict_title": "子目标想象补上进度感知：20子任务装包超π0.5五十点",
      "pain": "WAM只预测环境怎么变，却说不清当前子任务该达到什么状态，长程任务里局部合理的动作会一路跑偏。",
      "bet": "训练时同时预测短程未来帧与子任务完成态，配子任务结构化历史记忆，再把带记忆的知识蒸馏给无记忆推理路径。",
      "io_spec": "当前观测+指令→视频DiT与动作DiT联合训练出动作块；推理期不需历史记忆、子目标生成与视频推演",
      "fig_path": "issues/media/2026-12-19/2612.28160.png",
      "fig_guide": "看图：左为LIBERO-Plus与RoboDojo对比，中为短程想象加子目标监督，右为三项真机成功率。",
      "grounding": "项目页已开 · 不做机器人数据预训练：LIBERO-Plus 78.7%（同类最强 SG-WAM 73.0%、Fast-WAM 51.5%）、RoboDojo 均分 10.64 / 成功率 7.25% · 真机 PiperX 三任务总成功率 90%：微波炉与叠盘 100%，20 子任务装包 70%（Fast-WAM 10%、π0.5 20%），末段拉链 70% 对 40% 与 15% · 装包吞吐 24 次/小时为 π0.5 的 4 倍 · 消融显示去掉子目标监督由 78.7% 掉到 66.3%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.28160",
      "pdf_url": "https://arxiv.org/pdf/2612.28160",
      "project_url": "https://go-wam.github.io/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "动作生成祛魅：十步去噪未必必要，一次前向够用",
      "platform_source": "HF 社区高票（DirectAct +18）",
      "heat_label": "动作生成效率",
      "hot_take": "社区在争流匹配是不是被过度使用：动作块只有几十步，直接回归为什么不行？也有人担心确定性回归在多解场景会取平均而崩。",
      "sober_note": "内参冷思考：DirectAct 在 RoboTwin 与真机 Franka 上几乎追平十步基线、动作专家提速 9.47 倍，但同场景示范两条路线时确实跌到 75.25%，多解仍是硬伤。",
      "source_url": "https://huggingface.co/papers/2612.29037"
    },
    {
      "topic_title": "RUA 训练账单吵翻：二值奖励太浪费，原子任务成标配",
      "platform_source": "HF 社区高票（PEAR-Go +41）",
      "heat_label": "RUA 训练成本",
      "hot_take": "做机器人使用智能体的团队最痛的是算力账单：早期几乎全失败导致 88% 分组白跑，rollout 还越滚越长，大家在找更细的奖励信号。",
      "sober_note": "内参冷思考：PEAR-Go 把 3.3 万卡时压到 3 千还涨点，RoboLab 零样本 26.8%；但全部在仿真，真机在线 RL 的成本账还没人算清。",
      "source_url": "https://huggingface.co/papers/2612.29072"
    },
    {
      "topic_title": "真机无人值守自进化：谁来复位、谁来反思、谁来把关",
      "platform_source": "公开检索聚合（arXiv cs.RO 当日新文）",
      "heat_label": "真机 RSI",
      "hot_take": "RUA 落地真机的讨论集中在三件事：场景复位要不要人、反思会不会拖慢执行、共享技能库怎么防止一条坏工具污染整队机器。",
      "sober_note": "内参冷思考：COHERE 用执行者加复位者加后台审稿人跑满 200 机时零干预，跨臂型复用 44/51 条技能；GrimoDex 则提醒抓法必须按手重探。",
      "source_url": "https://arxiv.org/abs/2612.27471"
    },
    {
      "topic_title": "评测转向：抽象目标、突发状况与世界一致性成新考点",
      "platform_source": "HF 社区高票（ARC-AGI-3D +74 / WorldAtlas +56 / Flint +7）",
      "heat_label": "HF +74 / +56 / +7",
      "hot_take": "日榜高票全在补评测：抽象指令怎么执行、突发状况怎么应对、生成的世界是否前后一致，投票说明大家不再只看单点刷榜。",
      "sober_note": "内参冷思考：ARC-AGI-3D 最强智能体 45.8% 对人类 88.1%、突发状况仅 4/240；WorldAtlas 44 模型 113 轮评测里画质好的反而一致性差。",
      "source_url": "https://huggingface.co/papers/2612.28817"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.29238",
      "route": "World Model · WAM",
      "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
      "affiliation_or_authors": "OpenEnvision（Enze Xie · Wanhua Li · Felix Heide 等）",
      "one_liner": "HF +56 · 开源 · 44模型113轮评测：画质强的世界一致性反而差",
      "abs_url": "https://arxiv.org/abs/2612.29238"
    },
    {
      "arxiv_id": "2612.28983",
      "route": "World Model · WAM",
      "title": "Pelican-Sim 2.0: A Unified World Model Simulator for Open-World Embodied Interaction",
      "affiliation_or_authors": "北京人形机器人创新中心 X-Humanoid",
      "one_liner": "HF +13 · 权重待放 · 三流扩散加关键帧记忆横扫四榜，SV分超基线5.5–10.5点",
      "abs_url": "https://arxiv.org/abs/2612.28983"
    },
    {
      "arxiv_id": "2612.29393",
      "route": "Agentic · Harness",
      "title": "Benchmarking Embodied Fluid Intelligence",
      "affiliation_or_authors": "Apple · 斯坦福大学",
      "one_liner": "HF +7 · 开源 · 283个物理谜题：失败率半年降39倍，98.1%已超人类92.9%",
      "abs_url": "https://arxiv.org/abs/2612.29393"
    },
    {
      "arxiv_id": "2612.28606",
      "route": "端到端 VLA",
      "title": "Graph2Act-VLA: Enhancing Long-Horizon Manipulation with Object-Centric Graph Representations of Stage Goals",
      "affiliation_or_authors": "中国科学技术大学 · 苏州人工智能实验室",
      "one_liner": "物体状态图当阶段目标：仿真62.4%、四项真机长程73.5%，超最强基线9.7与22.5点",
      "abs_url": "https://arxiv.org/abs/2612.28606"
    },
    {
      "arxiv_id": "2612.21677",
      "route": "端到端 VLA",
      "title": "ActAlign: Action-Aware Representation Alignment for Generalizable Vision-Language-Action Models",
      "affiliation_or_authors": "悉尼科技大学 · CSIRO",
      "one_liner": "HF +17 · 开源 · 动作嵌入对齐VLM表征，LIBERO-Plus域外78.4%居首",
      "abs_url": "https://arxiv.org/abs/2612.21677"
    },
    {
      "arxiv_id": "2612.29055",
      "route": "灵巧与跨本体",
      "title": "URA: Universal Real-World Adaptation for Humanoid Motion Tracking in Minutes",
      "affiliation_or_authors": "Galbot · 北京大学 · 清华大学 · 香港大学 等",
      "one_liner": "61台人形预训动力学先验：G1真机5–10分钟数据降跟踪误差5–21%，舞蹈4分钟降69%",
      "abs_url": "https://arxiv.org/abs/2612.29055"
    },
    {
      "arxiv_id": "2612.28978",
      "route": "力控与触觉",
      "title": "ForceLab: A Benchmark for Exploring Force Integration in Contact-Rich Manipulation",
      "affiliation_or_authors": "天津大学",
      "one_liner": "开源 · 八任务力反馈基准：多步力输入涨11.5点，GR00T N1.7较无反馈涨23.5点",
      "abs_url": "https://arxiv.org/abs/2612.28978"
    },
    {
      "arxiv_id": "2612.28310",
      "route": "RL 后训练",
      "title": "PianoDream: Sample-Efficient Dexterous Piano Playing through Differentiable World Models",
      "affiliation_or_authors": "清华大学 · Manifold AI",
      "one_liner": "可微世界模型弹钢琴：12曲均F1 0.785对DroQ 0.561，64k步即达0.522",
      "abs_url": "https://arxiv.org/abs/2612.28310"
    }
  ]
});
