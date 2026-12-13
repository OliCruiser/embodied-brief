window.__registerBriefIssue && window.__registerBriefIssue("2026-12-13", {
  "date": "2026-12-13",
  "issue_no": "NO.15 · 2026.12.13",
  "editor_headline": "百卡时炼出人形自主，单次前向让4B模型20Hz控机",
  "editor_deck": "今日 8 篇精选与 8 条快讯：BodyHarness、Unified-RUA 领衔，黑盒物理动作蒸馏与因果世界模型齐发。",
  "route_focus": "百卡时人形Harness / 原生连续轨迹RUA / 跨家族黑盒动作蒸馏 / 因果世界模型蒸馏与双路记忆VLA",
  "source_window": "arXiv 周末精选深挖 (12/08–12/10) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.16041",
      "title": "BodyHarness: An Efficient Path Toward General-Purpose Humanoid Autonomy",
      "authors_short": "Zhen Yang, Peizhong Ge, Muzi Wang, Yihan Fang, Ruixiang Wang, Hengyan Liu, Yuxin Tian, Kui Jia 等",
      "affiliation": "香港中文大学(深圳) · 跨维智能 (DexForce) · 港大 · 哈工大(深圳)",
      "route": "Agentic · Harness",
      "verdict_title": "100 A800卡时训人形自主，世界模型预演精准抓涨50点",
      "pain": "人形全自主常靠数千至上万GPU小时从头训共享基座策略（如Humanoid-VLA 1728卡时、Ψ0 16320卡时），换新本体成本极高。",
      "bet": "冻结VLM拆子目标并调用共享FSQ生成控制器+轻量CoLA适配器，用可微世界模型快训专家并在精细操作前预演修改离散动作Token。",
      "io_spec": "RGB-D画面+本体状态+指令 → 冻结GPT-6 Astra拆子目标并传参 → iGPC适配器+WM预演修Token出全身关节动作",
      "fig_path": "issues/media/2026-12-13/2612.16041.png",
      "fig_guide": "看图：左与右示真机步态/台阶/后空翻/搬运实拍，中柱图对比100卡时与万卡级基线算力差距。",
      "grounding": "仅需100 A800 GPU小时(较Ψ0省99.4%) · 仿真96.7%(5项SIMPLE 99.3% vs GPC 21.4%) · 精准抓取预演微调35%→85% · 自研灵巧手人形真机4任务85%",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.16041",
      "pdf_url": "https://arxiv.org/pdf/2612.16041"
    },
    {
      "arxiv_id": "2612.16356",
      "title": "Unified-RUA: Unifying Multimodal Reasoning and Continuous Trajectory Generation in a Robot-Use Agent",
      "authors_short": "Dijia Zhan, Zhuo Li, Songhua Yang, Xuemiao Xu, Jie Tang",
      "affiliation": "华南理工大学 (SCUT) · 香港中文大学 (CUHK) · 武汉大学",
      "route": "Agentic · Harness",
      "verdict_title": "冻结词表子集单次前向出20Hz连续轨迹，零外设不伤VQA",
      "pain": "工具/文本RUA靠外部IK或逐词吐坐标慢达18–198秒；硬接外挂动作头又让梯度外泄，把VLM原本的VQA与工具调用彻底训崩。",
      "bet": "在冻结语言头中挑256个与自然语言近正交的生僻Token建隔离动作子词表，配互补掩码与25槽并行勒让德查询单次前向出连续块。",
      "io_spec": "原始RGB+指令 → 4B VLM首Token路由直接控机或先思考调工具 → 隔离冻结子词表单次前向出0.4s连续轨迹",
      "fig_path": "issues/media/2026-12-13/2612.16356.png",
      "fig_guide": "看图：(a)对比三类旧范式取舍，(b)示冻结词表隔离与统一生成流，(c)示LIBERO速度精度与7项VLM能力全保。",
      "grounding": "仅离线SFT在LIBERO达95.4%(超Fast-RUA-27B 88.8%/GPT-6 Astra 80.6%) · 单卡中位95ms/块(≥20Hz) · 4,933项VQA/工具测试0%动作泄露 · 未见桌面零样本交互",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.16356",
      "pdf_url": "https://arxiv.org/pdf/2612.16356"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.14407",
      "title": "Physical-Action Distillation: Learning VLA Policies from Heterogeneous Black-Box Teachers",
      "authors_short": "Linglin Jing, Junpan Wu, Yuki Huang, Bin Hu, Jun Yang",
      "affiliation": "NVIDIA",
      "route": "RL 后训练",
      "verdict_title": "只取黑盒老师物理动作：跨架构蒸馏让π0.5飙至91.9%",
      "pain": "把专精策略蒸馏回通用VLA时，速度场/词表蒸馏需白盒同构且要求归一化一致，连两个公开π0.5权重在旋转维都相差14.7倍。",
      "bet": "PAD把老师当纯黑盒物理动作源：在师生混合滚动状态问老师要执行动作，改用学生自有统计量归一化，直接跑学生原生流匹配损失。",
      "io_spec": "师生混合滚动状态 → 黑盒专家输出物理动作块 → 按学生统计量重归一化+通用示范回放 → 学生原生流匹配训练",
      "fig_path": "issues/media/2026-12-13/2612.14407.png",
      "fig_guide": "看图：(a)对比白盒速度场匹配与PAD黑盒物理动作重归一化，(b)示跨同构/异归一化/GR00T/OpenVLA-OFT通吃。",
      "grounding": "LIBERO-Long零示范π0.5从0.2%→91.9%(老师93.8%/速度蒸馏67.9%) · 归一化错配仅掉4点(87.9% vs 57.2%) · 无修改直蒸π0/GR00T N1.5/OpenVLA-OFT",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.14407",
      "pdf_url": "https://arxiv.org/pdf/2612.14407"
    },
    {
      "arxiv_id": "2611.38678",
      "title": "Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation",
      "authors_short": "Jingyang Ou, Ziheng Chen, Hongzhou Zhu, Liangyu Yuan, Yicheng Ji, Wenbo Su, Bo Zheng, Chongxuan Li",
      "affiliation": "中国人民大学高瓴 · 阿里巴巴 · 清华 · 上交 · 浙大",
      "route": "World Model · WAM",
      "verdict_title": "高噪上下文打分遮漂移：因果教师蒸馏首胜双向教师",
      "pain": "少步自回归视频世界模型多从双向教师蒸馏导致结构错配；换因果教师却总变弱，过去归咎于教师自身采样累积误差。",
      "bet": "点破DMD中教师只打分不采样，让Diffusion-Forcing因果教师在重度加噪历史上下文下给学生自生成滚动打分，遮蔽误差且只占1倍Token。",
      "io_spec": "学生自回归干净历史滚动 → 全序列各块加高噪(1×Token) → 因果DF教师与评判器单次前向打分更新学生",
      "fig_path": "issues/media/2026-12-13/2611.38678.png",
      "fig_guide": "看图：四步闭环演示学生自回归滚动→高噪扩散为单序列→因果DF教师与评判器单次前向求分数差更新。",
      "grounding": "Wan2.2-5B上WBench达75.7(超双向教师SolarWM-5B 72.8 / 因果Full CMD 72.3 / 多步原教师69.6) · 60秒长视频优势进一步拉大 · HF +27",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2611.38678",
      "pdf_url": "https://arxiv.org/pdf/2611.38678"
    },
    {
      "arxiv_id": "2612.14078",
      "title": "GPS-VLA: Grounded Perceptual and Symbolic Memory for Vision-Language-Action Models",
      "authors_short": "Kumar Manas, Sanjay Haresh, Pankhuri Vanjani, Zhuoyue Li, Rudolf Lioutikov, Georgia Chalvatzaki",
      "affiliation": "达姆施塔特工大 (TU Darmstadt) · 高通AI研究 · 卡尔斯鲁厄理工 (KIT)",
      "route": "端到端 VLA",
      "verdict_title": "感知压缩+符号账本双记忆：Franka真机8.3%飙至75%",
      "pain": "长程非马尔可夫操作既要记住物体藏在哪个杯子，又要记住精细轨迹细节；单靠全帧算不动，单塞文本历史又丢几何还会被策略无视。",
      "bet": "在π0.5上分流双记忆：冻结5.5M压缩器每帧压4 Token限512槽做跨层FiLM调制，无参写入器记结构化符号并配训练期目标格损失强制读账本。",
      "io_spec": "RGB+指令 → 固定512槽视觉记忆交叉注意/FiLM调动作专家 + 结构化符号记录入前缀 → π0.5流匹配动作块",
      "fig_path": "issues/media/2026-12-13/2612.14078.png",
      "fig_guide": "看图：上示换杯猜块需符号记忆，下示复现路径需感知记忆，右与底示双路互补及四基准与真机全面暴涨。",
      "grounding": "RoboMME 16任务17.9%→86.0%(超Oracle子目标84.1%) · LIBERO-Mem未见36.5%→66.8% · Franka真机3任务8.3%→75.0%(95ms/轮 vs MemoryVLA 279ms)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.14078",
      "pdf_url": "https://arxiv.org/pdf/2612.14078",
      "project_url": "https://kumarmanas.github.io/GPS-VLA/"
    },
    {
      "arxiv_id": "2612.16143",
      "title": "Visual State-Attention Stagnation for Detecting and Escaping VLA Failures",
      "authors_short": "Hyeonbeom Choi, Daechul Ahn, Taewook Kang, Jonghyun Choi",
      "affiliation": "首尔国立大学 (SNU)",
      "route": "端到端 VLA",
      "verdict_title": "盯视觉与注意力双停滞：免训练单前向真机涨16.6点",
      "pain": "VLA遇卡阻或微动停滞时会陷入死循环直到超时；现有失败检测要挂辅助模型、标失败数据或跑多次前向，部署负担重。",
      "bet": "发现死循环必伴随视觉状态与动作注意力同步停滞(VSAS)，用CUSUM累计即可免训练报警；再按停滞分放大视觉残差(AVS)把冻结策略推离僵局。",
      "io_spec": "单次前向内读视觉Token与动作注意力变化 → 经验CDF算VSAS停滞分 → CUSUM报警并门控放大视觉残差破循环",
      "fig_path": "issues/media/2026-12-13/2612.16143.png",
      "fig_guide": "看图：(a)量视觉与注意力相对EMA双变化得停滞分，(b)CUSUM判失败，(c)门控放大视觉残差助冻结VLA脱困。",
      "grounding": "LIBERO-ID四类VLA检测AUROC≥98.8% · RoboCasa365超SAFE-MLP 10.4–17.9点 · UR10e真机GR00T N1.7四任务49.0%→65.6%(+16.6点) · 零训练单前向",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.16143",
      "pdf_url": "https://arxiv.org/pdf/2612.16143",
      "project_url": "https://hyeonbeomchoi.github.io/projects/vsas/"
    },
    {
      "arxiv_id": "2612.12968",
      "title": "Motion Atlas: Zero-Shot Humanoid Control via Execution-Aware Graph Search",
      "authors_short": "Gao Zhu, Weyl Lu, Weijie Lai, Yifan Xu, Yubei Chen",
      "affiliation": "加州大学戴维斯分校 (UC Davis) · Open Path AI Foundation",
      "route": "灵巧与跨本体",
      "verdict_title": "动作库标实测成败与1秒预测：单卡人形胜BFM-Zero",
      "pain": "人形通用控制器发出的名义指令不等于实际执行效果，高目标常够不到、动作切换易跌倒，多专家蒸馏又耗数十张卡。",
      "bet": "单卡8小时端到端训出可提示控制器，再把350万段1秒动作与241万次实测切换建图谱+1秒执行预测器，测试期每0.5秒按预测打分与低风险图搜索。",
      "io_spec": "当前状态+新奖励/目标/参考动作 → 图谱1秒执行预测器打分或风险校准最短路搜索 → 冻结提示控制器出全身关节目标",
      "fig_path": "issues/media/2026-12-13/2612.12968.png",
      "fig_guide": "看图：中为350万段动作图谱空间，蓝/红/紫轨迹示奖励提示、目标导航与低风险动作切换实测路径。",
      "grounding": "单B200 8小时零蒸馏 · 16项奖励零样本0.89 vs BFM-Zero最优0.69 · 1000N推力不倒88% vs Metatron 0% · 切换跌倒降4.7×(成功率74%→94.5%) · Unitree G1真机部署",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.12968",
      "pdf_url": "https://arxiv.org/pdf/2612.12968"
    },
    {
      "arxiv_id": "2612.16264",
      "title": "Reflexshield: Force-Estimated Action Blending for Compliant Humanoid Control",
      "authors_short": "Cunwang Liu, Zhixiang Liu, Yujie Xiong, Zhiqi Li, Peng Zhai, Lihua Zhang",
      "affiliation": "复旦大学智能机器人与先进制造学院",
      "route": "力控与触觉",
      "verdict_title": "冻结步态加装退缩反射层：G1悬空卸力、拉臂顺从",
      "pain": "人形遇到吊绳提离或外力猛拉手腕等意外接触时，常规步态策略仍僵硬死磕原目标，直接调软PD又会毁掉正常行走稳定性。",
      "bet": "冻结原步态策略，外挂历史本体力估计器估7维躯干/双手接触力，由三分支轻量PPO输出逐关节权限系数，把名义动作动态混合到零力矩松弛目标。",
      "io_spec": "6步本体历史 → 力估计器出7维躯干/双手力+32维潜变量 → 三头安全层出29关节权重混合名义与松弛目标",
      "fig_path": "issues/media/2026-12-13/2612.16264.png",
      "fig_guide": "看图：冻结Loco策略出名义动作，右侧力估计与三部位安全头动态算α_j与零力矩松弛目标加权进PD控制。",
      "grounding": "29-DoF Unitree G1真机实测悬空腿部卸力、落地0.095s恢复站立、单臂随外力定向退让且对侧臂保姿 · 腿部力矩RMS降53%(5.32→2.49 N·m)",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.16264",
      "pdf_url": "https://arxiv.org/pdf/2612.16264"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "通用大模型下场控机，垂直“具身基模”还值不值百亿估值？",
      "platform_source": "公开检索聚合（小红书 / 虎嗅 / InfoQ）",
      "heat_label": "基模生存激辩",
      "hot_take": "随着前沿大模型直出双臂控制，小红书与创投圈热议“悲伤五阶段”，质疑垂直具身基模会被通用大模型吞噬，认为护城河只剩数据与硬件部署。",
      "sober_note": "内参冷思考：今日 BodyHarness(100卡时VLM+可微WM专家)与 Unified-RUA(冻结LM头直出20Hz轨迹)指向折中终局——把通用VLM当大脑，把算力省在高效物理接口。",
      "source_url": "https://arxiv.org/abs/2612.16041"
    },
    {
      "topic_title": "纯VLA被吐槽“高级条件反射”：长程记忆与卡死自救成工程刚需",
      "platform_source": "公开检索聚合（小红书 / 36kr / 搜狐科技）",
      "heat_label": "VLA 工程破局",
      "hot_take": "一线开发者复盘称纯模仿学习VLA一遇长程遮挡、物体位移或微卡阻就反复空抓，实验室Demo亮眼但车间常态化独立干活比例仍偏低。",
      "sober_note": "内参冷思考：今日 GPS-VLA 用双路记忆把真机拉升66.7点，VSAS+AVS 零训练单前向把真机卡死率打掉16.6点，工程补丁正快速填平纯VLA短板。",
      "source_url": "https://arxiv.org/abs/2612.14078"
    },
    {
      "topic_title": "人形量产元年后的“安全与柔顺账单”：物理接触不能靠硬刚",
      "platform_source": "公开检索聚合（小红书 / 36kr / 中国经营报）",
      "heat_label": "人机安全合规",
      "hot_take": "多款人形进厂试岗与《智能机器人研发伦理指引》出台后，社区高频追问意外碰撞、人机交互推拉及悬空失稳时如何确保不伤人、不毁机。",
      "sober_note": "内参冷思考：今日 ReflexShield 不重训步态就给G1装上本体估力退缩反射层，Motion Atlas 用实测风险图谱把动作切换跌倒砍掉4.7倍，安全正成显性指标。",
      "source_url": "https://arxiv.org/abs/2612.16264"
    },
    {
      "topic_title": "HF 周末榜单风向：3D Coding(+129) 领跑，世界模型蒸馏成暗线",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +129 / +36 / +27 / +14",
      "hot_take": "今日 HF Daily Papers 由 3D Coding(+129)、大模型隐知识(+86) 与 Code as Pixels(+36) 霸榜；世界模型方向 Causal Self Forcing(+27) 与 Worlds at Anchor(+14) 领衔。",
      "sober_note": "内参冷思考：因果教师蒸馏(CSF)与多视角3D锚点(Worlds at Anchor)正打通长时交互世界模型，配合PAD黑盒跨家族蒸馏，未来仿真到策略的算力杠杆将陡升。",
      "source_url": "https://huggingface.co/papers/2611.38678"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.14899",
      "route": "World Model · WAM",
      "title": "MT-RWM: A Multi-Terrain Robotic World Model for Sample-Efficient Training of Quadrupedal Locomotion Policies",
      "affiliation_or_authors": "华南理工 · 深圳大学 (Yifan Liu · Yang Cong 等)",
      "one_liner": "地形VAE+触地约束投影修正器，4M仿真交互实测Unitree Go2跨楼梯草地胜200M PPO",
      "abs_url": "https://arxiv.org/abs/2612.14899"
    },
    {
      "arxiv_id": "2612.13359",
      "route": "灵巧与跨本体",
      "title": "WholeDex: Hand Pose as an Interface for Whole-Body Dexterous Interaction Generation from Human Videos",
      "affiliation_or_authors": "香港科技大学 · 深圳河套学院 (Hok Wai Tsui · Ping Tan 等)",
      "one_liner": "手姿作双向接口免重建物轨，单目视频直出G1灵巧手全身交互，穿模降76.8–97.7%",
      "abs_url": "https://arxiv.org/abs/2612.13359"
    },
    {
      "arxiv_id": "2612.13611",
      "route": "端到端 VLA",
      "title": "VAGA: Towards Scalable Subtask Supervision for Robot Foundation Models",
      "affiliation_or_authors": "Zijing Hu · Fengda Zhang · Kun Kuang 等",
      "one_liner": "检测机械臂运动突变边界帧引导VLM自动标子任务，开源VAGA-Bench与代码，HF +2",
      "abs_url": "https://arxiv.org/abs/2612.13611"
    },
    {
      "arxiv_id": "2612.14717",
      "route": "力控与触觉",
      "title": "FlashVLA: Wiener-Gated Asynchronous Event-VLA for High-Speed, Extreme Low-Light, and 3D Dynamic Manipulation",
      "affiliation_or_authors": "Zizhe Wang · Yi Huang · Jia Deng · Jianing Li",
      "one_liner": "维纳门控10Hz VLM+50Hz事件流异步融合，暗光/频闪/0.7m/s高速拦截92.4%超PUMA 6.4×",
      "abs_url": "https://arxiv.org/abs/2612.14717"
    },
    {
      "arxiv_id": "2612.14388",
      "route": "端到端 VLA",
      "title": "RoboMemo: Semantic-Guided Online Memory for Long-Horizon Vision-Language-Action Policies",
      "affiliation_or_authors": "Shulin Tian · Shoukang Hu · Yasuyuki Matsushita 等",
      "one_liner": "状态头预判记忆更新窗+冻结写入器提炼关键帧，RoboMME 60.13%、真机42.5%居首",
      "abs_url": "https://arxiv.org/abs/2612.14388"
    },
    {
      "arxiv_id": "2612.14488",
      "route": "Agentic · Harness",
      "title": "ViewLA: Recovering Frozen VLA Performance through Active Camera Control",
      "affiliation_or_authors": "Woojin Jang · Seojin Ji · Hyung-Sin Kim 等",
      "one_liner": "复用冻结VLA特征主动调云台变焦对齐训练视角，扰动下LIBERO从21.7–88.1%救回96.2%",
      "abs_url": "https://arxiv.org/abs/2612.14488"
    },
    {
      "arxiv_id": "2612.12622",
      "route": "灵巧与跨本体",
      "title": "MimicPhys: Execution-Aware Video Motion Capture for Humanoids with a Differentiable World Model",
      "affiliation_or_authors": "Zejian Kang · Mingyu Ma · Wentao Yang 等",
      "one_liner": "用可微世界模型反传跟踪与平衡损失改视频动捕，AIST++ G1误差降6.1%且跌倒最少",
      "abs_url": "https://arxiv.org/abs/2612.12622"
    },
    {
      "arxiv_id": "2612.09618",
      "route": "World Model · WAM",
      "title": "Worlds at Anchor: Consistent Multi-Agent World Generation with 3D Anchors",
      "affiliation_or_authors": "Woonho Ko · Minjun Kim · Eunbyung Park 等",
      "one_liner": "沿相机射线采样并精修共享3D锚点对齐多智能体世界模型视角，已开源代码，HF +14",
      "abs_url": "https://arxiv.org/abs/2612.09618"
    }
  ]
});
