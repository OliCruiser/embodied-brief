window.__registerBriefIssue && window.__registerBriefIssue("2026-12-17", {
  "date": "2026-12-17",
  "issue_no": "NO.19 · 2026.12.17",
  "editor_headline": "10万小时统一WAM登场，零传感器力控与物理沙盒破局",
  "editor_deck": "今日 8 篇精选与 8 条快讯：地平线发 HWM-0 统一世界模型，ExTra 免力传感器翻倍 π0.5 真机接触成功率。",
  "route_focus": "10万小时统一世界动作模型 / 免力传感器柔顺力控残差 / 灵巧手物理一致性WAM / 多视角边缘专家降算力 / 物理沙盒排练与RSI考场",
  "source_window": "arXiv 周四新文 (12/10–12/15) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.24933",
      "title": "HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling",
      "authors_short": "Horizon Robotics World Model Team (Xinjiang Wang, Xia Chen, Zhihao Sun, ..., Ruigang Yang, Liu Liu, Zhizhong Su)",
      "affiliation": "地平线机器人 (Horizon Robotics)",
      "route": "World Model · WAM",
      "verdict_title": "10万小时统一世界模型：单权重横扫五基准并迁灵巧手",
      "pain": "通用具身策略受限于稀缺遥操数据，而现有VLA与视频模型把语义理解、视觉动力学预测和跨本体动作割裂，难以规模化复用人类视频。",
      "bet": "构建三合一统一世界动作模型HWM-0，在9.8万小时第一视角人手与9.2K小时15本体机器人数据上联合建模语义、潜视频与共享末端动作。",
      "io_spec": "指令+历史多帧+状态 → 统一VLM推理+Wan2.2潜视频DiT+非对称注意动作头 → 共享末端动作块(可接外置Agent)",
      "fig_path": "issues/media/2026-12-17/2612.24933.png",
      "fig_guide": "看图：五板块总览——10万小时异构数据、三合一世界动作架构、八大基准雷达图、指令跟随与缩放曲线。",
      "grounding": "代码与项目页已开 · 单Stage3权重免基准微调直测RoboDojo(40.89%)、RoboLab-120(52.0%)、InstructMove、LIBERO-Plus/Pro五榜 · HandsOn 43.0%超OpenWAM +13.9点，Bench2Dex 67.16登顶 · 真机双7DoF臂+20DoF灵巧手3–6h微调叠熨80%、挂衣85%、拧灯泡30%(总65.0%)",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.24933",
      "pdf_url": "https://arxiv.org/pdf/2612.24933",
      "code_url": "https://github.com/HorizonRobotics/HWM",
      "project_url": "https://horizonrobotics.github.io/HWM"
    },
    {
      "arxiv_id": "2612.24864",
      "title": "Camera is All You Need: Teaching VLA Contact-rich Manipulation without Force Sensors",
      "authors_short": "Wenrui Xie, Ziyu Wan, Jialong Li, Davide Tateo, Maj Stenmark, Lin Zhao, Volker Krueger",
      "affiliation": "隆德大学 (Lund Univ.) · 新加坡国立大学 (NUS)",
      "route": "力控与触觉",
      "verdict_title": "零力传感器翻倍接触操作：靠位置差残差把π0.5提至85%",
      "pain": "插拔按压需控力度，但外挂腕部力矩传感器贵且扰乱预训VLA；若直接用指令位姿训策略，毫米级按压偏移会被厘米级运动淹没。",
      "bet": "柔顺臂的指令与实达位姿差本就编码了接触力；ExTra冻结实达位姿VLA管走位，另挂轻量残差网从电机力矩估测外力矩并补按压偏移。",
      "io_spec": "RGB+指令→冻结VLA出走位；关节运动+电机电流→广义动量观测器估外力矩→残差网补接触偏移合成指令",
      "fig_path": "issues/media/2026-12-17/2612.24864.png",
      "fig_guide": "看图：(a)纯VLA到位不施力，(b)指令-实达差即按压力，(c)ExTra动量力矩残差插件，(d)真机40%→85%。",
      "grounding": "免力传感器、免改VLA结构，仅需13分钟无接触辨识 · 双臂KUKA iiwa 7四任务(插拔/USB/按钮)π0.5从40.0%→85.0%、TA-VLA 65%→85%、FACT 47.5%→78.8%(均胜外挂实测力矩基线) · 跨机迁UR5e让π0.5从42.5%→82.5%、FACT达90.0%",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.24864",
      "pdf_url": "https://arxiv.org/pdf/2612.24864"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.24998",
      "title": "Grounding Dexterous World Action Models in Physical Representations",
      "authors_short": "Chaojian Shi, Xulan Qiu, Hangxu Liu, Kaipeng Fang, Xuekun Jiang, Jinghao Yan, Jiafei Cao, Zhaoyang Lyu, Jiarong Xu, Yunsong Zhou",
      "affiliation": "上海人工智能实验室 (Shanghai AI Lab)",
      "route": "World Model · WAM",
      "verdict_title": "物理因果链绑紧灵巧手WAM：真机六任务暴涨+16.7点",
      "pain": "现有WAM直接把视频像素隐式映射到高维灵巧手动作，手指自遮挡与接触细节丢失，导致预测画面合理但执行动作全错。",
      "bet": "提出Sage-DexMan物理接地链，让视频模型同步生成视频、3D接触点流、正运动学手部拓扑与动作，并施加光度、运动与FK三重物理一致性约束。",
      "io_spec": "RGB-D+状态+指令 → 视觉对齐mRoPE联合去噪[视频,3D点流,FK手部拓扑,动作] → 三重物理约束监督输出54维动作",
      "fig_path": "issues/media/2026-12-17/2612.24998.png",
      "fig_guide": "看图：(a)朴素WAM像素到动作跨度大易幻觉，(b)Sage-DexMan用3D点流与手部拓扑串起上下双向物理校验链。",
      "grounding": "Bench2Dex 22项五指任务平均53.2%(超最强基线+5.6点) · 真机双天机7DoF臂+20DoF Wuji灵巧手(54维动作)6项精细任务(含移液、剪纸、拧盖)平均62.5%，超Cosmos 3(45.8%) +16.7点、远胜Fast-WAM(28.3%)与π0.5(19.2%)",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.24998",
      "pdf_url": "https://arxiv.org/pdf/2612.24998"
    },
    {
      "arxiv_id": "2612.24835",
      "title": "Anneal: Hand Pose, Camera Trajectory, and Action Language from a Single World Model for Egocentric Video",
      "authors_short": "Pingxin Ku, Runze Lv, Siyuan Chen, Jiahong Zhang, Irvine Lu, Xinlei Yi",
      "affiliation": "同济大学 · DexGEM Lab · 上海交通大学",
      "route": "World Model · WAM",
      "verdict_title": "单世界模型吞第一视角视频：一次吐双手3D+相机+动作语",
      "pain": "把人类第一视角视频转机器人监督需串联检测器、SLAM、深度网与VLM，手一遮挡就断轨、尺度漂移且多模态时间轴错位。",
      "bet": "对冻结15.2B Cosmos 3 MoT做轻量LoRA微调，整段视频一次前向同时回归双手3D骨架、度量相机轨迹与双栏动作语言，借世界先验隐式补遮挡。",
      "io_spec": "单目/双目第一视角视频片段+相机内参 → 冻结15.2B Cosmos 3 MoT双塔LoRA单步前向 → 同步输出双手3D+度量轨+动作语",
      "fig_path": "issues/media/2026-12-17/2612.24835.png",
      "fig_guide": "看图：(a)左右手分栏时间轴动作语言，(b)世界坐标系双手3D与相机轨迹，(c)ARCTIC 3D手部指标雷达碾压。",
      "grounding": "HF +12 · 单卡6.7s处理16s片段(快于逐帧检测器4×) · ARCTIC/HOT3D/EgoStandard手部帧准确率1.000/0.992/1.000、MP-p 9.19–15.33mm、相机RPE-T 14.4/13.3mm · AnnealBench 69.33逼近GPT-6.3 Astra(72.39) · 扩至2万小时手腕误差降61%未饱和",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.24835",
      "pdf_url": "https://arxiv.org/pdf/2612.24835",
      "project_url": "https://anneal.dex-gem.com"
    },
    {
      "arxiv_id": "2612.23701",
      "title": "Σ0: From Human Interaction and Motion to Humanoid Loco-Manipulation",
      "authors_short": "Zerong Guan, Xuhua Song, Duo Liu, Erxin Guo, Jiaxu Kang, Feifan Wen, Shuo Yang, Weili Guan",
      "affiliation": "哈尔滨工业大学(深圳) (HIT-SZ)",
      "route": "灵巧与跨本体",
      "verdict_title": "手眼交互与全身步态双先验解耦：G1十条示范打赢百条",
      "pain": "人形全身移动操作遥操采集极贵，而第一视角人类手部精细交互与稀疏全身骨架运动粒度不对等，硬做重定向混训反而互相拖累。",
      "bet": "Σ0分拆学习手部交互先验与全身骨架预测协调先验，后训练时借本体状态门控串行交叉注意融合，免重定向直出机器人原生全身与手部动作。",
      "io_spec": "指令+视觉+本体状态 → 交互专家与运动专家分提特征 → 门控串行交叉注意动作专家(单步去噪) → G1全身29DoF+双手动作",
      "fig_path": "issues/media/2026-12-17/2612.23701.png",
      "fig_guide": "看图：左列三类人类/机器人数据喂入交互+运动+动作三专家，右列示仿真与真机四任务成功率全面领跑。",
      "grounding": "SIMPLE六任务整体92.8%(超最强OpenWAM-α +8.1点、Cosmos 3 +8.9点) · 仅用10条/任务示范达83.3%，反超无人类先验100条示范(75.0%)实现10×省数 · 真机Unitree G1+Dex3-1四项全身移动操作(含单膝跪地取物、踩踏板丢瓶)86.0%，超Ψ0 +13.0点",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.23701",
      "pdf_url": "https://arxiv.org/pdf/2612.23701"
    },
    {
      "arxiv_id": "2612.15996",
      "title": "Edge-Expert VLA: Efficient Multi-View Integration for Vision-Language-Action Models",
      "authors_short": "Sohyun An, Jieyu Lin, Anxhelo Diko, Ziyun Li, Vikas Natesh, Gianmarco Ottavi, Ennio Salemi, Cho-Jui Hsieh, Yuchen Cui, Chiao Liu, Barbara De Salvo, Stefano Ambrogio",
      "affiliation": "Meta Reality Labs · UCLA",
      "route": "端到端 VLA",
      "verdict_title": "多相机绕开大VLM：边缘专家增五视角仅加25%算力",
      "pain": "机械臂加腕部与多视角相机可消遮挡，但每增一路画面就把数百Token硬塞进大VLM，五视角令推理算力暴涨214.5%、端侧延迟爆表。",
      "bet": "EE-VLA保留主视角走宿主VLM，为其余相机各配轻量86M DINOv3边缘专家，每路只压出1个紧凑Token直喂动作头，彻底绕开大VLM。",
      "io_spec": "主视角+指令→原VLM；4路辅视角→并行86M边缘专家各压1个Token → 旁路直连动作专家DiT/交叉注意出动作",
      "fig_path": "issues/media/2026-12-17/2612.15996.png",
      "fig_guide": "看图：(a)多视角消遮挡，(b-c)传统塞VLM vs EE-VLA旁路对比，(d-h)成功率持平反超而算力/延迟锐减。",
      "grounding": "HF +17 · RoboCasa-GR1五视角：GR00T N1.7达66.3%(超传统全塞66.1%、单视角51.2%)，π0.5飙至59.2%反超传统45.2%(+14点) · 1→5视角FLOPs仅增25.0%(传统+214.5%)，Jetson AGX Thor延迟仅增7%(传统+48%)，ColosseumV2同步验证",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.15996",
      "pdf_url": "https://arxiv.org/pdf/2612.15996"
    },
    {
      "arxiv_id": "2612.24939",
      "title": "RehearseBot: Specification-Grounded Rehearsal in Physical Sandboxes for Agentic Manipulation",
      "authors_short": "Jixin Yan, Simon Sinong Zhan, Yiyan Peng, Feishi Wang, Changhe Chen, Xiangyu Shi, Philip Wang, Ruohan Zhang, Manling Li, Qi Zhu",
      "affiliation": "西北大学 (Northwestern University)",
      "route": "Agentic · Harness",
      "verdict_title": "动手前先在物理沙盒彩排：安全成功率68.3%碾压微调策略",
      "pain": "代码智能体在软件沙盒可零成本反复试错，但真机机器人一旦打翻、撞坏或抓滑就不可逆，且静态仿真很快因动力学偏差漂移失真。",
      "bet": "用BDDL形式化规范建MuJoCo沙盒，三智能体闭环让策略代码先在分叉沙盒过安全验真再放行真机，并快慢双环同步物理参数。",
      "io_spec": "指令+RGB-D → 建BDDL形式化MuJoCo沙盒 → 彩排/修错直至满足条件与零回退再放行执行 → 快慢双环纠偏并沉淀技能库",
      "fig_path": "issues/media/2026-12-17/2612.24939.png",
      "fig_guide": "看图：三阶段闭环——左规划BDDL子任务，中在物理沙盒试跑改码过检再发真机，右快同步位姿+慢修正摩擦质量。",
      "grounding": "HF +1 · RoboDojo(双ARX X5)与RoboLab(Franka)八项长程任务达75%成功率(胜最强基线40%)，单子任务真机执行次数少27% · ManiGuard十二项安全任务安全成功率68.3%，远超微调π0.5/GR00T最佳11.7%(+56.6点)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.24939",
      "pdf_url": "https://arxiv.org/pdf/2612.24939",
      "project_url": "https://rehearsebot.github.io/"
    },
    {
      "arxiv_id": "2612.25122",
      "title": "RoboRSIBench: Benchmarking Recursive Self-Improvement in Embodied Agents",
      "authors_short": "Weiye Hu, Baijun Chen, Zhangzheng Tu, Chen Jing, Zeming Yang, Zihuan Peng, ..., Mingyu Ding, Weinan Zhang, Xiaokang Yang, Yao Mu",
      "affiliation": "上海交通大学 · 上海AI Lab · 浙大 · NUS · UNC",
      "route": "自改进 · RSI",
      "verdict_title": "戳破具身RSI过拟合：三层技能DAG拆开练习场与考场",
      "pain": "具身Agent在单任务反复试错涨分，往往只是死记硬背轨迹或过拟合环境参数，根本测不出递归自改进（RSI）能否跨任务迁移复用。",
      "bet": "推出首个具身RSI基准RoboRSIBench，在厨房/生物实验室/超市设30项三层技能依赖DAG任务，实行6000步练习场+冻结快照+无反馈单次考场隔离评测。",
      "io_spec": "前置A/B级任务6000步自主试错 → 冻结经验/代码/记忆快照 → 无反馈单次盲考未见下游DAG组合任务对比零样本与直练",
      "fig_path": "issues/media/2026-12-17/2612.25122.png",
      "fig_guide": "看图：三场景30项A/B/C三级技能DAG结构、练习场-冻结快照-盲考协议，以及EmbodiedEvo与RPent迁移对比。",
      "grounding": "覆盖移动双臂ALOHA等三域30项动态/限时任务 · 实测EmbodiedEvo与RPent在15项基础任务自练均涨40+分，但迁至15项未见B/C任务净增均仅+5.3% SR(进度+8.3/+3.7分)，并在生物实验室等任务暴露明显负迁移，8项高难任务仍为0%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.25122",
      "pdf_url": "https://arxiv.org/pdf/2612.25122",
      "project_url": "https://scalelab-evolve.github.io/roborsibench.github.io"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM军备竞赛 vs 端侧算力现实：大一统与轻量化同步破冰",
      "platform_source": "公开检索聚合（小红书 / 36kr / CSDN）",
      "heat_label": "WAM 算力博弈",
      "hot_take": "小红书与工程圈激辩“VLA已死、WAM当立”是否脱离端侧算力现实，一方面追捧10万小时统一世界模型，一方面焦虑多视角大模型在机载芯片上跑不动。",
      "sober_note": "内参冷思考：今日刚好给出两端标杆——地平线HWM-0把10万小时人机经验压进单权重横扫五榜，Meta的EE-VLA则把多视角旁路出大VLM，Jetson延迟仅增7%。",
      "source_url": "https://arxiv.org/abs/2612.24933"
    },
    {
      "topic_title": "视-触-力控深水区：堆传感器还是榨干本体信号？触觉故障先泼冷水",
      "platform_source": "公开检索聚合（量子位 / 钛媒体 / 36kr）",
      "heat_label": "免传感力控 vs 触觉鲁棒",
      "hot_take": "产业界共识精细操作离不开力与触觉，但电子皮肤和六维力传感器成本高、易磨损漂移，一线工程师普遍头疼加了传感器后系统反而更脆。",
      "sober_note": "内参冷思考：今日两文一正一反极具启发——ExTra证明零力传感器靠位置差残差就能把π0.5真机从40%提到85%；RoboTouch则实测14类触觉故障会让模型反逊于纯视觉。",
      "source_url": "https://arxiv.org/abs/2612.24864"
    },
    {
      "topic_title": "“真伪RSI”冷静期：物理世界自进化如何跳过不可逆试错与过拟合？",
      "platform_source": "公开检索聚合（36kr / 腾讯云 / 具身研习社）",
      "heat_label": "具身 RSI 验真",
      "hot_take": "代码域自进化火爆后，社区质疑很多具身RSI只是单任务背答案；大家普遍认为物理世界试错不可逆，必须经“代码→仿真中介→真机”三段闭环。",
      "sober_note": "内参冷思考：RoboRSIBench直接用三层DAG+考场盲测揭露现有RSI智能体跨任务仅涨5.3%且会负迁移；RehearseBot则用实时同步物理沙盒先行排练，把安全成功率拉到68.3%。",
      "source_url": "https://arxiv.org/abs/2612.25122"
    },
    {
      "topic_title": "HF日榜热点：JiT-World(+64)领跑，多视角VLA与灵巧手分层综述上榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +64 / +17 / +14 / +12",
      "hot_take": "今日HF日榜高票聚焦世界模型工程落地与灵巧手体系化：腾讯ARC JiT-World(+64)、Meta EE-VLA(+17)、Sage灵巧手System 2/1/0综述(+14)、Anneal(+12)、DRAWAM(+8)。",
      "sober_note": "内参冷思考：高票共识清晰——一边用编码Agent+视频流或单世界模型降低世界/数据构建门槛，一边把灵巧手瓶颈精准下沉到System 0接触执行与物理一致性。",
      "source_url": "https://huggingface.co/papers/2612.22951"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.22951",
      "route": "World Model · WAM",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "affiliation_or_authors": "腾讯 ARC Lab · 浙大 (Canyu Zhao · Ying Shan · Chunhua Shen 等)",
      "one_liner": "HF +64 · 编码Agent按需生成3D框与NPC脚本，投影2D框驱动流式视频实时生长交互世界",
      "abs_url": "https://arxiv.org/abs/2612.22951"
    },
    {
      "arxiv_id": "2612.24999",
      "route": "灵巧与跨本体",
      "title": "Hierarchical Policy Learning for Dexterous Manipulation: Status and Future",
      "affiliation_or_authors": "Sage Physical AI · 上交 · 上海AI Lab (Yunsong Zhou · Cewu Lu · Weinan Zhang 等)",
      "one_liner": "HF +14 · 灵巧手系统拆解为System 2决策/1运动/0接触三层，直指瓶颈已下沉至接触数据",
      "abs_url": "https://arxiv.org/abs/2612.24999"
    },
    {
      "arxiv_id": "2612.24271",
      "route": "World Model · WAM",
      "title": "From States to Transitions: Revisiting Representation Alignment in World-Action Models",
      "affiliation_or_authors": "Zhihao Xie · Yuanhao Wang · Xinting Hu · Li Jiang 等",
      "one_liner": "HF +8 · 动态潜动作转移对齐剥离背景干扰，LIBERO-Plus零样本OOD达83.7%(+9.7%)",
      "abs_url": "https://arxiv.org/abs/2612.24271"
    },
    {
      "arxiv_id": "2612.21000",
      "route": "World Model · WAM",
      "title": "I-WAM: Data-Efficient In-Context Learning from Human Videos with Supervised Interaction Tokens",
      "affiliation_or_authors": "澳门大学 · HKU · HKUST(GZ) 等 (Wenzhen Li · Haojian Huang · Li Zhang 等)",
      "one_liner": "HF +5 · 开源 · 4.4K配对视频显式监督交互Token，单段人手视频真机10未见任务57.4%",
      "abs_url": "https://arxiv.org/abs/2612.21000"
    },
    {
      "arxiv_id": "2612.24575",
      "route": "力控与触觉",
      "title": "RoboTouch: Benchmarking the Robustness of Visuo-Tactile Manipulation under Tactile Observation Failures",
      "affiliation_or_authors": "Lei Yang · Ziyang Liu · Haibao Yu · Yuanpei Chen 等",
      "one_liner": "开源 · 注入14类触觉故障测406组条件，成功率掉8.5–41.2%且两模型反逊于无触觉基线",
      "abs_url": "https://arxiv.org/abs/2612.24575"
    },
    {
      "arxiv_id": "2612.23210",
      "route": "World Model · WAM",
      "title": "RoboWorld4D: A Coherent 4D World Model Toward Real-Time Scene Forecasting for Robotic Manipulation",
      "affiliation_or_authors": "剑桥大学 · TUM (Penglin Li · Guangming Wang · Benjamin Busam 等)",
      "one_liner": "免掩码刚体运动耦合单次前向预测3D目标流，快DiT近20×，Franka 10Hz真机成功率翻倍",
      "abs_url": "https://arxiv.org/abs/2612.23210"
    },
    {
      "arxiv_id": "2612.23524",
      "route": "端到端 VLA",
      "title": "A Few Minutes of Robot Motion Make Location Words Usable for a VLA",
      "affiliation_or_authors": "Zhengcheng Shen · Florian Fleckner · Jens Lambrecht · Linh Kästner 等",
      "one_liner": "揭LIBERO换位VLA 0/400死记路线；相对方位词+18分无接触运动把π0.5提至83.2%",
      "abs_url": "https://arxiv.org/abs/2612.23524"
    },
    {
      "arxiv_id": "2612.20732",
      "route": "灵巧与跨本体",
      "title": "Nav2Manip: Bridging Long-Horizon Navigation and Physical Manipulation with a Unified Model",
      "affiliation_or_authors": "北大 · 银河通用等 (Jiahang Liu · Zhizheng Zhang · He Wang 等)",
      "one_liner": "首个跨房间导航与物理抓取统一模型，纯仿真训零样本迁真机，Nav2Manip-Bench涨+18.8点",
      "abs_url": "https://arxiv.org/abs/2612.20732"
    }
  ]
});
