window.__registerBriefIssue && window.__registerBriefIssue("2026-12-14", {
  "date": "2026-12-14",
  "issue_no": "NO.16 · 2026.12.14",
  "editor_headline": "纯仿真渲染与人手视频破数据墙，LeCun拆解世界模型",
  "editor_deck": "今日 8 篇精选与 8 条快讯：RobotDLSS 与纯人手 WAM 领衔，EgoExoWM、FlashRUA 及全尺寸人形真机齐发。",
  "route_focus": "单步仿真渲染Sim2Real / 1.75万小时纯人手WAM / Ego-Exo因子化世界模型 / 视觉Token路由与全尺寸人形感知行走",
  "source_window": "arXiv 周一精选深挖 (12/08–12/10) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.14021",
      "title": "RobotDLSS: Sim-to-Real Rendering from Reference Images",
      "authors_short": "Xinyu Zhang, Tobias Jülg, Naman Shah, Max Argus, Jason Lee, Winson Han, Sumeet Batra, Rohun Tripathi, Jiafei Duan, Dieter Fox",
      "affiliation": "艾伦人工智能研究所 (Ai2) · 斯坦福 · 新加坡国立大学 · 纽伦堡理工",
      "route": "端到端 VLA",
      "verdict_title": "仿真帧14.5FPS直出真机画质，纯仿真训π0.5真机飙80%",
      "pain": "仿真渲染与真机视觉鸿沟卡死数据扩容，传统光追换贴图失真，视频编辑与3DGS孪生又慢又难跨新场景泛化。",
      "bet": "借游戏DLSS思路用DINOv3+多视角/参考交叉注意调制FLUX.2，单步扩散输出像素对齐真机帧，并回读锚点Token稳住时序。",
      "io_spec": "多视角仿真帧(+可选深度/法线/掩码)+少量目标参考图 → 射线与实例调制骨干 → FLUX.2单步渲染14.5FPS写实帧",
      "fig_path": "issues/media/2026-12-14/2612.14021.png",
      "fig_guide": "看图：顶行示四类机器人仿真帧与参考小卡，经RobotDLSS单步渲染后，中底两行直出像素级对齐写实真机画面。",
      "grounding": "单H100达14.5 FPS(448×256) · 纯仿真训真机：DP均值17%→61%、π0.5 36%→80%、MolmoBot 47%→63% · SIMPLER真机对齐MAE 12.5→9.5点/偏差-11.2→-3.4",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.14021",
      "pdf_url": "https://arxiv.org/pdf/2612.14021",
      "project_url": "https://allenai.github.io/RobotDLSS"
    },
    {
      "arxiv_id": "2612.15069",
      "title": "Lend Me Your Hands: Exploring Egocentric-Only Pretraining of World Action Models",
      "authors_short": "Kaiwen Song, Tenghui Wang, Kerui Ren, Yuping He, Jinkai Cui, Haoyu Guo, Chunhua Shen, Tao Lu, Junting Dong, Mulin Yu, Juyong Zhang",
      "affiliation": "上海人工智能实验室 · 中科大 · 上海交通大学 · 浙江大学",
      "route": "World Model · WAM",
      "verdict_title": "零真机数据：1.75万小时人手视频预训WAM追平90%增益",
      "pain": "真机遥操采集昂贵，第一视角人类视频已破万小时，但人手动作咋表征、头戴相机晃动咋办，一直缺乏严格控制变量结论。",
      "bet": "固定Wan2.2-5B+RynnBrain动作专家做单变量消融：统一80维人机动作空间+PRoPE相对相机编码，纯人手17.5k小时缩放对标8.3k真机。",
      "io_spec": "RGB+指令+状态 → 冻结RynnBrain提语义 + PRoPE相机条件视频/动作双专家共享注意 → 流匹配联合出未来视频与动作块",
      "fig_path": "issues/media/2026-12-14/2612.15069.png",
      "fig_guide": "看图：(a)视频与动作专家共享注意框架，(b)80维人机统一动作掩码，(c)纯人手17.5k小时预训与真机对照评测。",
      "grounding": "零真机预训在LIBERO-Plus(81.0%)与RoboTwin C2R(47.9%)追平8.3k小时真机预训约90%增量 · PRoPE在视角变化下救回10.2点(56.0%→66.2%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.15069",
      "pdf_url": "https://arxiv.org/pdf/2612.15069",
      "project_url": "https://kevin2000a.github.io/lend_me_your_hands/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.13857",
      "title": "EgoExoWM: Agent-Environment Factorization for World Models",
      "authors_short": "Raktim Gautam Goswami, Prashanth Krishnamurthy, Mike Rabbat, Farshad Khorrami, Yann LeCun",
      "affiliation": "AMI Labs · 纽约大学 (NYU) · Yann LeCun 团队",
      "route": "World Model · WAM",
      "verdict_title": "LeCun拆分本体与环境：1/3参数胜基线13点、换频免重训",
      "pain": "传统世界模型把机械臂自身确定性运动与复杂环境互动塞进同一大网络重学，既浪费参数容量，换控制增益或频率即失效。",
      "bet": "按Ego-Exo自然拆解：先用极简解析本体模型前推意图姿态，再以此条件化轻量交互网络预测接触后真实环境与本体状态。",
      "io_spec": "当前图像+本体状态+动作序列 → 解析Ego模型算意图位姿 → 轻量Exo交互网络输出接触后环境隐状态与真实位姿",
      "fig_path": "issues/media/2026-12-14/2612.13857.png",
      "fig_guide": "看图：(a)(b)对比整包学习与Ego-Exo拆解，(c)小参数完胜，(d)增益0.5–4×与10–25Hz免重训稳居82%以上。",
      "grounding": "OGBench 7任务均值55%(超AD-WM 42%/LeWM 31%)且预测器仅2.02M/6.30M(~1/3参数) · 换增益/频率免重训稳82–91% · Franka真机无子目标抓取80%/抬起40%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.13857",
      "pdf_url": "https://arxiv.org/pdf/2612.13857",
      "project_url": "https://raktimgg.github.io/egoexowm-website/"
    },
    {
      "arxiv_id": "2612.13580",
      "title": "FlashRUA: Slow-Early, Fast-Late Robot-Use Agents via Amortized Action Queues, Quick Preemption, and Queue-Level RL",
      "authors_short": "Lin Yao",
      "affiliation": "上海交通大学 · 中关村学院",
      "route": "Agentic · Harness",
      "verdict_title": "慢规划配快队列抢占：RUA汉诺塔唤醒82次压到5次",
      "pain": "Robot-Use Agent把底层运动与视觉终止绑死，每步重规划慢至半小时，硬写开环脚本遇偏差又立刻崩盘。",
      "bet": "把停机外包给1-Token三态快哨兵(GO/PASS/ABORT)与0ms接触反射，AST提参建技能库发多段队列，再配PAP-GRPO队列强化学习。",
      "io_spec": "双视角RGB+编码器位姿 → 慢规划器发多段AST盲操队列 → 7B快哨兵+0ms接触反射无唤醒推进或抢占重规划",
      "fig_path": "issues/media/2026-12-14/2612.13580.png",
      "fig_guide": "看图：(a)盲操三角色直觉（慢规划+快哨兵+执行器），(b)AST技能库、多段队列与三态抢占执行架构。",
      "grounding": "物理3盘汉诺塔(Franka MuJoCo)免训练唤醒82→5次、耗时1709s→276s(提速5.6×) · LIBERO-10/RoboSuite唤醒降2.77× · 7B SFT在未见布局0%→50%严零违规",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.13580",
      "pdf_url": "https://arxiv.org/pdf/2612.13580"
    },
    {
      "arxiv_id": "2612.13296",
      "title": "Knowing Where It Matters: Branching Off Demonstrations for On-Policy and Corrective Preferences in VLA Post-Training",
      "authors_short": "Sibo Tian, Chang Liu, Minghui Zheng, Xiao Liang",
      "affiliation": "得克萨斯农工大学 (Texas A&M University)",
      "route": "RL 后训练",
      "verdict_title": "在分岔态长偏好树与回拉桥：π0.5真机拆电子垃圾涨38点",
      "pain": "VLA轨迹级偏好优化把失败轨迹里全步动作一锅端打负分，既误杀好动作，又没法教模型偏离后怎么拐回正轨。",
      "bet": "ADAPT以成功示范为树干，仅在探针分歧的关键态与偏离态分岔采同态动作+示范插值纠偏支，靠实测接管成功率打动作级偏好对。",
      "io_spec": "成功示范树干 → 关键/偏离态采同态分支+插值纠偏与回拉桥 → 策略接管实测胜率标偏好对 → 动作级DPO微调π0/π0.5",
      "fig_path": "issues/media/2026-12-14/2612.13296.png",
      "fig_guide": "看图：上示示范树干生长兄弟支/纠偏支/回拉桥，下框汇总相对基线与TPO在LIBERO及扰动基准的全面跃升。",
      "grounding": "LIBERO上π0 78.4%→87.8%、π0.5 80.9%→90.6%(超TPO +8.7/+8.5点) · LIBERO-Plus未见扰动涨+10.8/+6.7点 · UR5e真机拆CPU风扇/内存条大涨+36/+38点",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.13296",
      "pdf_url": "https://arxiv.org/pdf/2612.13296",
      "project_url": "https://adapreferencetree.github.io/"
    },
    {
      "arxiv_id": "2612.16444",
      "title": "FocalRoute: Where to Focus, What to Preserve for Visual Token Compression in Vision-Language-Action Models",
      "authors_short": "Shenli Zheng, Yu Zhong, Jiacheng Yang, Rongyu Zhang, Zhou Fang, Enyu Li, Peiwen Lin, Chuang Wang, Yuan Du, Yijiang Liu, Li Du",
      "affiliation": "南京大学 · 智元机器人 (AGIBOT) · 南京信息工程大学",
      "route": "端到端 VLA",
      "verdict_title": "跨视角挑细节点+压全局上下文：VLA减80%Token反涨6点",
      "pain": "多视角VLA每步把所有稠密视觉Token硬塞进主干太耗算力；但按注意力硬剪枝易受高范数视觉汇点误导，剪掉关键几何线索。",
      "bet": "离线用VLM+SAM标任务角色监督选择器跨视角动态分配细节预算，并行加聚合分支把全视角压成少量全局Token互补保上下文。",
      "io_spec": "多视角图像Token+指令 → 选择器跨视角Top-K挑细节 + 聚合器软汇全局Token → 压缩前缀送π0.5/GR00T出动作块",
      "fig_path": "issues/media/2026-12-14/2612.16444.png",
      "fig_guide": "看图：(a)Qwen3-VL+SAM离线标角色定预算，(b)选择器+聚合器双路跨视角路由，(c)拼压缩前缀送入VLA主干。",
      "grounding": "LIBERO上π0.5减75%Token(128)反达97.05%(4090延迟27.39→16.76ms,1.63×) · AgileX NERO减75%保72.67%(1.43×) · 智元A3 Ultra自充电减80%Token 80%→86%",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.16444",
      "pdf_url": "https://arxiv.org/pdf/2612.16444"
    },
    {
      "arxiv_id": "2612.17331",
      "title": "DexReach: GPU-Accelerated, Task-Driven Whole-Body Grasp and Contact-Aware Motion Generation with Online Safety Filtering",
      "authors_short": "Clinton Enwerem, John S. Baras, Calin Belta",
      "affiliation": "马里兰大学帕克分校 (University of Maryland, ISR)",
      "route": "力控与触觉",
      "verdict_title": "GPU全链抓力规划+在线安全滤镜：8GB Orin双臂灵巧避障",
      "pain": "浮手抓握评估没算机械臂IK后的重力矩与接触雅可比变化，搬运插装遇外力或移动障碍时，抓-规-控三段脱节极易掉物碰撞。",
      "bet": "GPU批量并行跑接触闭合、臂IK重闭合与多面体任务力旋LP验证，再做带状高斯牛顿力轨共优，把同一GPU原语复用为在线安全滤镜。",
      "io_spec": "任务力旋/倾角界+RGB-D+指尖触觉 → GPU全链LP认证抓握与带状力轨共优 → 在线CLF-CBF防倾/避障滤镜出安全控制",
      "fig_path": "issues/media/2026-12-14/2612.17331.png",
      "fig_guide": "看图：(a)离线GPU任务力旋认证与穿槽合成，(b–d)26自由度双灵巧手在5070Ti与Orin NX上实时触觉门控避障。",
      "grounding": "177物体/4本体较浮手增24–182%转移 · GPU LP较C++ HiGHS快3.01× · 26-DoF双RealHand真机8GB Orin NX 1.51s构网/36ms求解、5070Ti 4.3ms闭环避障",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.17331",
      "pdf_url": "https://arxiv.org/pdf/2612.17331",
      "project_url": "https://clintonenwerem.com/dexreach"
    },
    {
      "arxiv_id": "2612.16671",
      "title": "BriLL: Bridging the Perception Gap in LiDAR Height Maps for Humanoid Locomotion",
      "authors_short": "Yiwen Wang, Sicen Li, Xi-kun Liu, Ruiqi Yu, Linqiang Zheng, Chao Li, Jun Wu, Qiuguo Zhu",
      "affiliation": "浙江大学 · 云深处科技 (DEEP Robotics)",
      "route": "灵巧与跨本体",
      "verdict_title": "去均值高程+100Hz建图：全尺寸人形夜行趟水零样本过障",
      "pain": "人形靠激光雷达高程图跨楼梯高台时，里程计竖向漂移、遮挡空洞与更新滞后让真机高程图偏离仿真，落脚频频踢阶失稳。",
      "bet": "高程图减均值抹去统一竖向偏移，拼本体历史做无噪重构监督；机载端10Hz多帧踏面结构补全+100Hz高频位姿重采样消除滞后。",
      "io_spec": "10Hz激光点云+IMU/关节 → 踏面补全与100Hz高频去均值高程图 → 编码融合本体历史+速度估计 → PPO单策略出全身步态",
      "fig_path": "issues/media/2026-12-14/2612.16671.png",
      "fig_guide": "看图：左示1.75m全尺寸DR02人形下阶与机载雷达高程图叠加，右示零样本横跨高台、深坑与积水实拍。",
      "grounding": "仿真5类地形95.15%逼近理想图96.48% · 1.75m/75kg DR02全尺寸人形零样本真机：20cm楼梯20/20、20°斜坡20/20、70cm沟19/20、50cm高台18/20，且夜行/水坑/深草稳走",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.16671",
      "pdf_url": "https://arxiv.org/pdf/2612.16671"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "千亿融资后的“动手元年”：真机数据太贵，纯仿真与人手能救场吗？",
      "platform_source": "公开检索聚合（小红书 / 36kr / 人民网）",
      "heat_label": "数据成本焦虑",
      "hot_take": "社区热议具身赛道融资破千亿但算力与真机遥操烧钱失控，展台Demo难转7×24车间闭环，一线团队正急寻低成本替代数据源。",
      "sober_note": "内参冷思考：今日头版双作直接交答卷——RobotDLSS用单步渲染让纯仿真训π0.5真机飙到80%，上海AI Lab证1.75万小时纯人手视频可顶90%真机预训增量。",
      "source_url": "https://arxiv.org/abs/2612.14021"
    },
    {
      "topic_title": "硬件降价与大脑溢价剪刀差：VLA“模仿者”何时补物理常识？",
      "platform_source": "公开检索聚合（小红书 / 东方财富 / 搜狐科技）",
      "heat_label": "世界模型争论",
      "hot_take": "开发者与投资人热议本体价格下探但世界模型/RL人才飙涨，普遍吐槽纯VLA缺乏重力与因果认知，换视角或长程扰动即断崖掉点。",
      "sober_note": "内参冷思考：今日LeCun团队EgoExoWM把解析本体与学习环境拆开，1/3参数涨13点且换控制频免重训；同时持续学习WAM被证实遗忘多是读出漂移而非失忆。",
      "source_url": "https://arxiv.org/abs/2612.13857"
    },
    {
      "topic_title": "从实验室到室外工厂：端侧延迟、双臂安全与全天候行走成硬门槛",
      "platform_source": "公开检索聚合（小红书 / 新华网 / 凤凰网）",
      "heat_label": "真机工程落地",
      "hot_take": "实景实训专项推进与灵巧手迈向万台量产后，社区焦点转向端侧算力卡顿、双臂避障力控与暗光积水等非结构化环境稳定作业。",
      "sober_note": "内参冷思考：今日三篇硬核落地作精准对标——FocalRoute帮智元A3 Ultra减80%视觉Token反涨6点，DexReach在8GB Orin跑通双灵巧手安全滤镜，BriLL让DR02夜行趟水过障。",
      "source_url": "https://arxiv.org/abs/2612.16444"
    },
    {
      "topic_title": "HF 日榜：3D Coding(+136) 领跑，世界模型“编解码作弊”引警醒",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +136 / +90 / +40 / +5",
      "hot_take": "今日HF Daily Papers由3D Coding(+136)、大模型隐知识(+90)与Code as Pixels(+40)领跑；世界模型侧DONK(+8)与时间箭头作弊揭露(+5)受关注。",
      "sober_note": "内参冷思考：视频与世界模型竟能靠非对称压缩编解码伪影偷答“时间正倒放”，提醒具身团队建基准与数据管线时必须做无编码快捷键体检。",
      "source_url": "https://huggingface.co/papers/2612.17284"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.13298",
      "route": "World Model · WAM",
      "title": "What Do Continual World Action Models Actually Forget?",
      "affiliation_or_authors": "萨里大学 · 新加坡管理大学 (Vishal Thengane · Xiatian Zhu · Shengfeng He 等)",
      "one_liner": "证持续学习WAM遗忘主因是读出漂移非擦除，SPARK无回放将成功率9.6–37%拉回85–97%",
      "abs_url": "https://arxiv.org/abs/2612.13298"
    },
    {
      "arxiv_id": "2612.16464",
      "route": "力控与触觉",
      "title": "AssetWeave: Closing the Asset-to-Data Loop for Contact-Rich Robot Learning",
      "affiliation_or_authors": "华中科技大学 · 吉利 (Zhifei Teng · Yiqun Li 等)",
      "one_liner": "参数化接触资产+TacForge触觉+WeaveLab闭环实验，将静态仿真推向自适应虚拟实验室",
      "abs_url": "https://arxiv.org/abs/2612.16464"
    },
    {
      "arxiv_id": "2612.13867",
      "route": "灵巧与跨本体",
      "title": "Proprioceptive Generalist Humanoid Skateboarding Trick Lines Distilled from Reference-Free Specialist RL Trick Policies",
      "affiliation_or_authors": "William Thibault · William Melek · Katja Mombaur",
      "one_liner": "无参考专家RL配因果Transformer蒸馏，纯本体让Unitree G1在MuJoCo连贯完成滑板连招",
      "abs_url": "https://arxiv.org/abs/2612.13867"
    },
    {
      "arxiv_id": "2612.17024",
      "route": "RL 后训练",
      "title": "DoS-VLA: Distilling Optimized Safety Policies into Vision-Language-Action Models",
      "affiliation_or_authors": "Diyuan Hou · Yifan Tang · Zhicheng Li 等",
      "one_liner": "RL自适应CBF-QP安全教师配事件感知流匹配蒸馏，SafeLIBERO免在线优化安全率66.94%",
      "abs_url": "https://arxiv.org/abs/2612.17024"
    },
    {
      "arxiv_id": "2612.16278",
      "route": "端到端 VLA",
      "title": "SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery",
      "affiliation_or_authors": "Boxiang Wang · Huizhi Chen · Chao Yao 等",
      "one_liner": "仅用成功轨迹造伪异常做物理归因与局部修复，不重训VLA将任务成功率从85.5%提至92.2%",
      "abs_url": "https://arxiv.org/abs/2612.16278"
    },
    {
      "arxiv_id": "2612.16079",
      "route": "World Model · WAM",
      "title": "ExFlow: Learning Executable Control Plans through Rollout-Grounded Training across Diverse World Models",
      "affiliation_or_authors": "Jiaxiang Zhou · HaoRan Wang · Qiyuan Zhang 等",
      "one_liner": "两阶段滚动接地流规划器，LeWM五任务98.4%较CEM快62–84×，通吃DINO/JEPA-WM",
      "abs_url": "https://arxiv.org/abs/2612.16079"
    },
    {
      "arxiv_id": "2612.17284",
      "route": "World Model · WAM",
      "title": "Video and World Models Should Understand the Arrow of Time, but Can Secretly Cheat with Compression Artifacts Instead",
      "affiliation_or_authors": "Jessica Bader · Serge Belongie · Dawid Rymarczyk 等",
      "one_liner": "揭露视频/世界模型借非对称编解码伪影作弊过时间箭头评测，开源无编码基准与代码，HF +5",
      "abs_url": "https://arxiv.org/abs/2612.17284"
    },
    {
      "arxiv_id": "2612.15873",
      "route": "端到端 VLA",
      "title": "Showing Its Hand: Gradient Inversion Attacks Against Vision-Language-Action Models",
      "affiliation_or_authors": "Fei Wang",
      "one_liner": "首个针对VLA联邦微调的梯度反演攻击：沿窄动作通路逐层求解即可泄露站点私有动作与任务",
      "abs_url": "https://arxiv.org/abs/2612.15873"
    }
  ]
});
