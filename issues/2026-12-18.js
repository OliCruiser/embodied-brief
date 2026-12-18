window.__registerBriefIssue && window.__registerBriefIssue("2026-12-18", {
  "date": "2026-12-18",
  "issue_no": "NO.20 · 2026.12.18",
  "editor_headline": "WAM甩掉视频生成，互联网预训与真机在线RL齐发力",
  "editor_deck": "今日 8 篇精选与 8 条快讯：英伟达凭1M网关免生视频降延迟5倍，字节北大8.5万小时网视频预训夺榜。",
  "route_focus": "潜态网关免视频生成WAM / 8.5万小时互联网视频预训VLA / 真机在线RL+RSI / 世界模型评测祛魅 / 挂钟实时RUA与以人为中心安全基准",
  "source_window": "arXiv 周五新文 (12/14–12/17) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.23913",
      "title": "Cosmos-Latent-Policy: Video Foundation Model is Action Policy Learner in Latent Space",
      "authors_short": "Ziyu Shan, Xiao Ma, Gaoyuan Wu, Dikai Liu, Yatian Pang, Lu Shi, Daquan Zhou, Ruihua Zhang, Duomin Wang, Ming-Yu Liu, Ziwei Wang",
      "affiliation": "NVIDIA · 南洋理工大学 (NTU) · 北京大学",
      "route": "World Model · WAM",
      "verdict_title": "1M潜态网关榨干视频先验：免生视频延迟降5倍真机81%",
      "pain": "现有世界动作模型依赖数十亿参数视频生成器逐帧去噪，导致策略训练算力高昂、闭环推理延迟大，难以实时真机部署。",
      "bet": "视频生成器的条件潜态本就蕴含运动先验；在冻结Cosmos3-Nano中插入1M参数可学习Query网关提取先验，动作阶段彻底丢弃视频生成器。",
      "io_spec": "一阶段：284万视频借冻结生成器训1M Query网关；二阶段：丢弃生成器，轻量动作专家直读Query与视觉潜态出16步动作",
      "fig_path": "issues/media/2026-12-18/2612.23913.png",
      "fig_guide": "看图：左列三类视频与真机数据，中栏两阶段潜态网关如何甩掉视频生成器，右栏仿真与UR7e真机成绩。",
      "grounding": "HF +33 · 项目页已开 · 9B参数超越16B基础WAM，同SimplerEnv成功率下后训FLOPs省2.7×、GPU时长省1.9×、动作块延迟降达5× · LIBERO 99.1%、LIBERO-Plus 91.5%(初态扰动88.1%)、RoboTwin 2.0 90.8% · 真机UR7e五项操作平均81.0% vs π0.5 54.5%(组装62.5% vs 15.0%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.23913",
      "pdf_url": "https://arxiv.org/pdf/2612.23913",
      "project_url": "https://zyshan0929.github.io/Cosmos-Latent-Policy/"
    },
    {
      "arxiv_id": "2612.25745",
      "title": "Web-VLA: Pretraining Generalist Vision-Language-Action Models on In-the-Wild Internet Videos",
      "authors_short": "Feng Jiang, YuAn Wang, Yuntian Wang, Yue Zhang, Shawn Xie, Yu Sun, ..., Haocheng Wang, Jinzhong Gu, Jiaqi Liang, Ruihai Wu",
      "affiliation": "北京大学 · 字节跳动 · UC Berkeley",
      "route": "端到端 VLA",
      "verdict_title": "150万小时网视频提纯8.5万小时动作：OOD横扫π0.5",
      "pain": "遥操与第一视角人类视频采集昂贵、场景受限；开放互联网视频覆盖海量长尾物体，但多为失控第三视角，极难抽取显式动作监督。",
      "bet": "建粗到细自动清洗与3D手部重建管线，从150万小时原始网视频提纯8.5万小时带显式动作语料，再经异构中训与Astra RSI动态调配微调配比。",
      "io_spec": "1.5M小时网视频→切片+Gemini标注+3D手势重建→85K小时预训→异构中训→Astra RSI配比微调出统一状态动作",
      "fig_path": "issues/media/2026-12-18/2612.25745.png",
      "fig_guide": "看图：背景呈现海量互联网操作素材，前景汇总1.5M→85K清洗管线及RoboTwin与双真机OOD柱状对比。",
      "grounding": "项目页已开 · 含63.5%第三视角视频，在已有大量第一视角与真机数据上仍提供显著增量 · RoboTwin 2.0 Clean 85.10%、C2R 76.22%登顶VLA(超SLA +3.88点、超π0.5 +30.22点) · 真机未见物体/桌布/光照OOD均值：双臂PiPER 67.0% vs π0.5 53.3%(+13.7点)，双灵巧手Sharpa 56.7% vs 38.9%(+17.8点)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.25745",
      "pdf_url": "https://arxiv.org/pdf/2612.25745",
      "project_url": "https://fffstrong.github.io/Web-VLA/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.26856",
      "title": "GigaBrain-R0: Recursive Self-Improvement-Empowered Online RL for Precise Robotic Manipulation",
      "authors_short": "GigaBrain Team (Angen Ye, Guan Huang, Hengyu Zhong, Kai Liu, Lv Feng, Pengfei Yi, Weijie Ke, Xiaofeng Wang, ..., Zheng Zhu)",
      "affiliation": "极佳科技 (GigaAI)",
      "route": "RL 后训练",
      "verdict_title": "Astra督导自主复位跑真机在线RL：五项精密操作达98%",
      "pain": "VLA在插拔装配等精密任务易受位姿与接触偏差影响，而传统真机在线RL依赖人工反复判成败、复位场景，且推理延迟打断连续动作。",
      "bet": "离线联合训VLA与进度分支，在线冻结底座复用进度特征更新轻量Actor-Critic，叠加训练期RTC与固定GPT-6 Astra督导实现无人值守RSI循环。",
      "io_spec": "观测+指令→冻结VLA与进度头出基线动作与特征→在线Actor-Critic修偏+训练期RTC衔接→Astra判结果并调复位例程",
      "fig_path": "issues/media/2026-12-18/2612.26856.png",
      "fig_guide": "看图：上层HIL/Astra督导判成败与复位，中层冻结VLA/进度头喂轻量Actor-Critic，配训练期RTC连真机闭环。",
      "grounding": "博客页已开，训练代码待释 · 覆盖AgileX PiPER(插头)、PiPER-X(装箱/扎带/插吸管)、Maker H01(装轴承)五项精密真机任务 · 全部运行在27–49回合内即首次达成10连胜，最终均率98.0%(4项100%、扎带90%)，胜RL Token 90.0%与DSRL 86.0%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.26856",
      "pdf_url": "https://arxiv.org/pdf/2612.26856",
      "project_url": "https://gigaai.cc/blog/gigabrain-r0"
    },
    {
      "arxiv_id": "2612.26425",
      "title": "Correlation Is Not Agreement: Rethinking World Models as Robot Policy Evaluators",
      "authors_short": "Qin Zhao, Haobo Li, Yanhong Zeng, Xinyang Wang, Zeyu Lou, Yujun Shen, Bo Dai",
      "affiliation": "浙江大学 · 蚂蚁集团 · 上海交通大学 · 南京大学 · 香港大学",
      "route": "World Model · WAM",
      "verdict_title": "给世界模型评测泼冷水：排序τ=1也能判错46%真机试验",
      "pain": "社区盛行用视频世界模型免真机评测策略并宣称相关性近1，但汇总排序掩盖了单次试验判决是否与真机一致、哪些虚构推演可信。",
      "bet": "提出TwinTrial配对协议与免外参模型Ego-100k，在同一批419条真机首帧上对齐开环回放与闭环推演，用真机校准裁判逐条核验一致性。",
      "io_spec": "419条DROID真机首帧→开环实测动作回放/闭环策略推演→真机97.1%校准裁判打分→逐条核对排序τ与单次一致率",
      "fig_path": "issues/media/2026-12-18/2612.26425.png",
      "fig_guide": "看图：(a)真机放绿块成功但回放盘空判失败，(b)粗排τ=1细粒度崩跌，(c)46.1%误判几乎全是干净假失败。",
      "grounding": "Franka DROID 419条实测轨迹配对+RoboArena验证 · 揭露相关性≠一致率：排序τ=1时单次判决错46.1%、低估成功率43点 · 开环实测动作仅复现39–61%真机判决(Ctrl-World 60.9%、Ego-100k 53.9%)，闭环一致率48–52%远低于真机复测71%，且单条置信信号漏检高置信假失败",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.26425",
      "pdf_url": "https://arxiv.org/pdf/2612.26425"
    },
    {
      "arxiv_id": "2612.23105",
      "title": "What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models",
      "authors_short": "Shuai Liu, Jiawei Gu, Li Siyao, Lingdong Kong, Jingkang Yang, Ziwei Liu",
      "affiliation": "南洋理工大学 S-Lab · 华盛顿大学 · 新加坡国立大学",
      "route": "端到端 VLA",
      "verdict_title": "VLM规划器该对VLA说什么？废话照样编码、删错暴跌91点",
      "pain": "双系统架构常由VLM给VLA传附加文本，但既有工作把文本内容、格式和训练配方混为一谈，说不清究竟哪类上下文真能提分。",
      "bet": "把文本拆为感知/知识/记忆/预测四级与三类格式轴，跨六大VLA家族在三基准逐一控变消融并做逐层探针，厘清最优人机文本接口。",
      "io_spec": "指令+四级可控上下文(感知/知识/记忆/预测)与格式变体 → 六类VLA训练及逐层探针+推理期删改干预 → 测闭环成功率",
      "fig_path": "issues/media/2026-12-18/2612.23105.png",
      "fig_guide": "看图：上层VLM规划器向底层VLA执行器传递指令，底部拆解感知、知识、记忆、预测四级候选上下文示例。",
      "grounding": "HF +17 · 代码与项目页已开 · 覆盖π0.5/GR00T N1.6/Hy-VLA/X-VLA/OpenVLA-OFT/NEO-VLA与LIBERO/RoboMME/RoboCasa365 · 复述可见信息最多涨3.8点，隐藏记忆/预测可涨超50点 · 探针证无用文本照样进动作头，删冗余文可暴跌91点 · RoboMME训9B/27B规划器输出涨15.4–34.9点",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.23105",
      "pdf_url": "https://arxiv.org/pdf/2612.23105",
      "code_url": "https://github.com/choiszt/context-for-vla",
      "project_url": "https://choiszt.github.io/context-for-vla"
    },
    {
      "arxiv_id": "2612.26246",
      "title": "HOI2ROI: Toward Reliable Indoor Humanoid Loco-Manipulation from Generated Human-Object Interaction",
      "authors_short": "Tuan Anh Tran, Phan Trong Dai, Quoc Bao Pham, Viet-Thanh Nguyen, ..., An Thai Le, Duy Minh Ho Nguyen, Jan Peters, Daniel Sonntag",
      "affiliation": "德国AI研究中心 (DFKI) · 达姆施塔特工大 · VinRobotics 等",
      "route": "灵巧与跨本体",
      "verdict_title": "让生成HOI直跑室内真机人形：G1抓取从0%飙至88.3%",
      "pain": "把现成人-物交互生成器直接串接人形追踪器SONIC在室内全军覆没(0%)：生成动作常穿模悬空，追踪器又会节奏滞后、位置漂移撞家具。",
      "bet": "冻结HOI生成器，在执行端为SONIC加免训在线潜态转向靠机载LiDAR纠偏避障，并用故意加穿模悬空瑕疵的数据微调交互专用追踪器配门控切换。",
      "io_spec": "冻结HOI参考+机载LiDAR位姿 → 在线潜态转向对齐节奏避障 → 门控近物切至瑕疵感知微调SONIC输出G1全身动作",
      "fig_path": "issues/media/2026-12-18/2612.26246.png",
      "fig_guide": "看图：(a)扫描房间内冻结HOI生成的穿行与搬箱规划，(b)真机Unitree G1仅靠机载LiDAR完成绕障搬放。",
      "grounding": "构建HOI2ROI-Bench(280实景扫描房间、3种HOI生成器、346项搬运任务) · 仅用OMOMO抓放数据微调，单房间抓取从0%升至88.7%(多房间87.1%)、场景碰撞由28.4%降至14.6%，零样本泛化至未见生成器与房间 · 真机Unitree G1 60试达88.3%抓取(vs SONIC 0%)，落箱误差3cm内",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.26246",
      "pdf_url": "https://arxiv.org/pdf/2612.26246"
    },
    {
      "arxiv_id": "2612.25287",
      "title": "RUABench: A Real-Time Dynamic Manipulation Benchmark for Robot-Use Agents",
      "authors_short": "RUABench Team (Yixian Zhang, Peihong Wang, Shengbang Liu, ..., Weinan Zhang, Guanbin Li, Yaodong Yang, Yu Wang, Chao Yu)",
      "affiliation": "清华大学 · Striding AI · 无问芯穹 · 腾讯 Robotics X 等22机构",
      "route": "Agentic · Harness",
      "verdict_title": "把推理挂钟绑进物理仿真：顶级RUA实时考场全跌破9%",
      "pain": "现有操作基准在模型推理时冻结仿真时钟，完全掩盖了机器人使用智能体(RUA)秒级思考延迟在真实动态环境里带来的灾难性失准。",
      "bet": "推出首个挂钟绑定实时动态操作基准RUABench，覆盖73配置与四类单双臂/灵巧手本体，设离线到1×实时四档严格考核时效与泛化权衡。",
      "io_spec": "实时物理环境持续推进不暂停 + 统一非阻塞Harness → 离线/8×/4×/1×实时四档压力测试RUA与端到端策略动态成功率",
      "fig_path": "issues/media/2026-12-18/2612.25287.png",
      "fig_guide": "看图：上三场景五能力，中挂钟同步仿真协议与四档时序模式，下主流RUA与端到端策略实时衰减榜单。",
      "grounding": "代码与项目页开源 · 73项家庭/物流/实验室动态任务配置+单双臂夹爪与灵巧手四本体 · 离线→1×实时断崖衰减：GPT-6.2 Astra由23.45%跌至8.03%，Claude Opus 5.5由22.32%跌至8.49%，MiniMax-M4/Qwen4-Max均跌破2.5% · 揭示同步轮次下深度推理优势在实时死线急剧收窄",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.25287",
      "pdf_url": "https://arxiv.org/pdf/2612.25287",
      "code_url": "https://github.com/RLinf/RUABench",
      "project_url": "https://ruabench.github.io/"
    },
    {
      "arxiv_id": "2612.21936",
      "title": "Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI",
      "authors_short": "Chaozhuo Li, Xin Yao, Yuhui Wang, Zihao Xiao, Zelong Yu, ..., Zheng Liu, Qiwei Ye, Zhongyuan Wang",
      "affiliation": "智源研究院 (BAAI) · 瑞莱智慧 · 中国信通院 · 北京邮电大学",
      "route": "Agentic · Harness",
      "verdict_title": "HF断层+192票安全大考：23个具身模型普遍失守人身红线",
      "pain": "既有安全评测只盯着避障、力限等“机器中心”指标，却忽略动作物理合规仍可能压伤人手、引燃火源或泄露隐私等“以人为中心”后果。",
      "bet": "提出危险世界自动生成管线，建2.16万对危险/安全任务覆盖9类风险6维度(ESW-Vista视频+ESW-Arena仿真)，并配自进化红队定向挖漏洞。",
      "io_spec": "广义安全概念→危险机制推导→合成21.6K对视频/仿真危险场景 → 测WM/VLA/WAM/LLM四族23模型+反馈式红队深挖",
      "fig_path": "issues/media/2026-12-18/2612.21936.png",
      "fig_guide": "看图：同一搬文件箱任务下，左列机器中心安全仅看避障稳抓，右列以人为中心直指压手、火灾与隐私泄露。",
      "grounding": "HF +192 断层榜一 · 项目页已开 · 实测4族23模型：8个世界模型中7个零拒答、危险执行率67.1–88.6%；VLA/WAM危险尝试77.5–92.5%(MolmoAct2致害31.8%、π0.5 24.0%、VPP2 21.3%)；LLM控制器中GPT-6-Astra拒答仅7.08%、危险完成达34.63%(Gemini 4 Argon拒答最高30.6%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.21936",
      "pdf_url": "https://arxiv.org/pdf/2612.21936",
      "project_url": "https://safeai-lab-x.github.io/embodied-safeworld"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM瘦身与评测双祛魅：免画视频快5倍，别迷信相关系数τ=1",
      "platform_source": "公开检索聚合（小红书 / 36kr / 知乎）",
      "heat_label": "WAM 效率与评测",
      "hot_take": "工程圈一边吐槽视频WAM“想太久跑不动”，一边追问用世界模型替真机打分到底靠不靠谱，担心行业陷入“用幻觉评幻觉”的自嗨。",
      "sober_note": "内参冷思考：英伟达Cosmos-Latent-Policy证1M网关即可甩掉视频生成器降延迟5×；TwinTrial则实锤τ=1也能判错46%真机试验，虚构评测仍需真机校准。",
      "source_url": "https://arxiv.org/abs/2612.23913"
    },
    {
      "topic_title": "数据荒破局组合拳：互联网第三视角视频预训 + 真机在线RL闭环",
      "platform_source": "公开检索聚合（CSDN / 具身研习社 / GitHub）",
      "heat_label": "网视频预训 × 真机RL",
      "hot_take": "社区热议纯靠遥操永远喂不饱通用模型，焦点转向“零采集成本的互联网视频打底泛化，再靠真机在线RL与自动复位打穿长尾精度”。",
      "sober_note": "内参冷思考：Web-VLA把150万小时网视频洗出8.5万小时显式动作在OOD大胜π0.5；GigaBrain-R0用Astra自主复位跑通真机RSI，30–50回合冲上98%。",
      "source_url": "https://arxiv.org/abs/2612.25745"
    },
    {
      "topic_title": "RUA延迟与安全双重现实考：快慢解耦与“以人为中心”红线落地",
      "platform_source": "公开检索聚合（雷峰网 / 36kr / 智源社区）",
      "heat_label": "RUA 实时 × 安全",
      "hot_take": "从舞台Demo迈向人机共存后，开发者最痛两大工程沟：大模型思考秒级卡顿跟不上动态环境，以及物理动作合规却伤人涉隐私的新型风险。",
      "sober_note": "内参冷思考：RUABench绑死挂钟直接把顶级RUA打到9%以下，倒逼快慢异步；Embodied-SafeWorld实测主流模型普遍零拒答，安全护栏远未就绪。",
      "source_url": "https://arxiv.org/abs/2612.25287"
    },
    {
      "topic_title": "HF日榜风向：具身安全(+192)霸榜，代码世界进化与潜态WAM紧随",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +192 / +34 / +33 / +17",
      "hot_take": "今日HF高票直指基础设施硬骨头：Embodied-SafeWorld(+192)断层第一，AuraWorld(+34)、Cosmos-Latent-Policy(+33)、Context-for-VLA(+17)与Toy Challenge(+17)齐上榜。",
      "sober_note": "内参冷思考：投票走势透出社区成熟度——不再只追单点刷榜，而是集体补齐安全红线、推理提速、上下层文本接口规范与主动探索基石。",
      "source_url": "https://huggingface.co/papers/2612.21936"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.26709",
      "route": "World Model · WAM",
      "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
      "affiliation_or_authors": "NoizAI 等 (Yaqi Zhao · Zeyue Tian · Qifeng Chen · Hongyu Liu 等)",
      "one_liner": "HF +34 · 开源 · 编码Agent审查修复代理视频迭代训专属渲染适配器，提升世界一致性",
      "abs_url": "https://arxiv.org/abs/2612.26709"
    },
    {
      "arxiv_id": "2612.25410",
      "route": "灵巧与跨本体",
      "title": "EgoTrack: Learning Humanoid Loco-Manipulation from Human Egocentric Demonstrations",
      "affiliation_or_authors": "浙大 · 上海AI Lab · 上交 · 复旦 · 清华 · 中科大 (Bin Wang · Kailin Li · Weinan Zhang 等)",
      "one_liner": "308K人手渲染剧集预训6B WAM+仿真ILC纠偏，G1真机过程成功率63.2%翻倍遥操",
      "abs_url": "https://arxiv.org/abs/2612.25410"
    },
    {
      "arxiv_id": "2612.26488",
      "route": "World Model · WAM",
      "title": "CoLa-WAM: Learning Compact Task-Aware Latents for Real-Time World Action Models",
      "affiliation_or_authors": "Zhinan Yu · Yuhang Huang · Ruizhen Hu · Kai Xu 等",
      "one_liner": "DINOv3+DA3压出紧凑任务潜态，单卡4090D免蒸馏60Hz闭环，横扫LIBERO/Plus",
      "abs_url": "https://arxiv.org/abs/2612.26488"
    },
    {
      "arxiv_id": "2612.27229",
      "route": "World Model · WAM",
      "title": "Cardea: Learning How Much Robot Policies Should Rely on Imagination",
      "affiliation_or_authors": "Xiuyu Yang · Haoyu Zhen · Yuncong Yang · Chuang Gan 等",
      "one_liner": "HF +2 · 开源 · 轻量门控按状态调节动作对想象未来的依赖，真机45%超双固定基线",
      "abs_url": "https://arxiv.org/abs/2612.27229"
    },
    {
      "arxiv_id": "2612.26920",
      "route": "RL 后训练",
      "title": "TrustIntervene: Certified Interventions via World Modeling for Real-Robot Agentic Reinforcement Learning",
      "affiliation_or_authors": "Zeyi Liu · Kexian Li · Keke Huang · Ziwei Wang 等",
      "one_liner": "RoleWorld世界模型预演过滤有害干预再执行，六项真机RL达93.8%且减人工干预9%",
      "abs_url": "https://arxiv.org/abs/2612.26920"
    },
    {
      "arxiv_id": "2612.26939",
      "route": "World Model · WAM",
      "title": "EtherWM: Large Video Models for Minute-Long Robot World Modeling",
      "affiliation_or_authors": "Shiqin Nie · Junyu Wu · Sen Cui · Changshui Zhang 等",
      "one_liner": "冻结33B MiniMax-H3加运动塔流校正，110秒视频20.2dB，真机重排提π0.5 25点",
      "abs_url": "https://arxiv.org/abs/2612.26939"
    },
    {
      "arxiv_id": "2612.26079",
      "route": "Agentic · Harness",
      "title": "Toy Challenge: How Well Have Visual Agents Mastered Basic Action Abilities?",
      "affiliation_or_authors": "Tongxu Luo · Jiaxi Bi · Benyou Wang · Xierui Song 等",
      "one_liner": "HF +17 · 开源 · 107项纯视觉儿童玩具任务，GPT-6.2感知100%但归纳跌至60.5%",
      "abs_url": "https://arxiv.org/abs/2612.26079"
    },
    {
      "arxiv_id": "2612.26945",
      "route": "灵巧与跨本体",
      "title": "MonoCatch: Learning to Intercept and Secure Thrown Objects with a Dexterous Hand",
      "affiliation_or_authors": "Xiyue Dong · Ke Zhang · Jie Tan · Renjing Xu 等",
      "one_liner": "单目RGB预判落点+多智能体RL掌心缓冲抓抛物，零样本真机12物体120抛接中88次",
      "abs_url": "https://arxiv.org/abs/2612.26945"
    }
  ]
});
