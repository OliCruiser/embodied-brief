window.__registerBriefIssue && window.__registerBriefIssue("2026-12-16", {
  "date": "2026-12-16",
  "issue_no": "NO.18 · 2026.12.16",
  "editor_headline": "告别纯像素幻觉：3D几何注入WAM，人形评测撕开真机鸿沟",
  "editor_deck": "今日 8 篇精选与 8 条快讯：AuxGeoWAM/TAM/ScaleMore 共推 3D 几何运动，CurrentDojo 揭人形 51 分落差。",
  "route_focus": "WAM训练期3D几何去噪 / 人形灵巧手真机大模型评测 / 3D点轨与物体运动Scaling / 物理练习场与Agent协同进化 / 人形约束安全RL",
  "source_window": "arXiv 周三新文 (12/10–12/14) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.21728",
      "title": "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models",
      "authors_short": "ZhiYuan Feng, Zhenhua Liu, Yu Deng, Jianfeng Xiang, Sicheng Xu, Qixiu Li, Sen Ye, Chengbo Yuan, Zelong Lv, Lin Luo, Jiaolong Yang, Baining Guo",
      "affiliation": "清华大学 · 微软亚洲研究院 (MSRA) · 北京大学",
      "route": "World Model · WAM",
      "verdict_title": "推理拆几何分支零开销：WAM靠XYZ去噪真机涨+22.5点",
      "pain": "WAM靠重建RGB外观学操作，几厘米深度误差就会抓空或放偏；若推理硬喂深度图又怕传感器噪点与高算力开销。",
      "bet": "训练期挂单向注意力Geometry DiT去噪当前与未来XYZ点图，只让几何梯度反哺视觉主干；推理直接卸掉分支，纯RGB零开销运行。",
      "io_spec": "RGB+指令+本体 → 训练期Video-Action DiT与单向Geometry DiT联合去噪XYZ → 推理拆掉几何支直出动作块",
      "fig_path": "issues/media/2026-12-16/2612.21728.png",
      "fig_guide": "看图：MoT架构左为Video-Action DiT，右虚线框Geometry DiT仅训练期去噪XYZ点图，推理直接移除。",
      "grounding": "HF +43 · LIBERO 99.25%、RoboTwin 2.0 93.17% · LIBERO-Plus零适配超Fast-WAM-Joint +6.35点，RoboTwin纯Clean迁Random超+6.80点 · AGIBOT G1四项真机抓放75.0%(60/80)，超LingBot-VA基线+25点、最强基线+22.5点",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.21728",
      "pdf_url": "https://arxiv.org/pdf/2612.21728"
    },
    {
      "arxiv_id": "2612.19531",
      "title": "Tabletop Benchmarks Hide the Gap: Evaluating Frontier LLMs on Real Humanoids and Dexterous Hands",
      "authors_short": "Current Robotics Research Team: Yaxuan Li, Yefei Chen, Zhongyi Zhou, Yu Chen, Chenguang Cui, Jinming Li, Junjie Wen, Yichen Zhu",
      "affiliation": "Current Robotics",
      "route": "灵巧与跨本体",
      "verdict_title": "桌面基准掩盖51分鸿沟：首测前沿LLM控真实人形与灵巧手",
      "pain": "现有真机LLM评测扎堆固定底座夹爪桌面，各前沿模型得分接近，完全测不出移动视角、全身步态协同与多指接触的真实差距。",
      "bet": "推出CurrentDojo四平台18任务真机基准与统一安全Harness，超千次真机打分正面横评八款前沿LLM的物理控制硬实力。",
      "io_spec": "实时多视角图+本体状态 → 共享Harness驱动前沿LLM输出单步/序列动作与步态/20指节指令 → 底层SONIC/臂手闭环执行",
      "fig_path": "issues/media/2026-12-16/2612.19531.png",
      "fig_guide": "看图：四平台18项真机实测全景——固定双臂、移动双臂、G1人形跨障装洗衣机、Wuji灵巧手拧灯泡插笔。",
      "grounding": "4真机平台(Unitree G1 31DoF / 天机M6S+Wuji手54DoF / 固定&移动双臂YAM)超1,000次打分 · 固定桌面Gemini 4 Neon 64.4略胜GPT-6.2 Astra 56.5，但人形彻底反转Astra 87.3 vs Neon 36.3(+51分)、灵巧手78.3 vs 45.0(+33.3分)",
      "code_status": "基准页已开",
      "abs_url": "https://arxiv.org/abs/2612.19531",
      "pdf_url": "https://arxiv.org/pdf/2612.19531",
      "project_url": "https://current-robotics.com/currentdojo"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.22942",
      "title": "Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy",
      "authors_short": "Jini Yang, Chenglin Cui, Seungryong Kim, Changjae Oh",
      "affiliation": "KAIST AI · 伦敦玛丽女王大学 (QMUL)",
      "route": "端到端 VLA",
      "verdict_title": "3D点追踪器变操作策略：4万合成零样本迁真机抗遮挡",
      "pain": "像素视频生成容易产生几何幻觉且拖慢控制；已有3D点轨策略常把轨迹预测与动作解码割裂，换布局就失灵。",
      "bet": "改造视频扩散3D追踪器TrackCraft3R，用可学未来潜变量预测锚定首帧的稠密3D运动，动作头同源读出完整TCP位姿序列。",
      "io_spec": "单帧RGB-D+指令+初始状态 → Video DiT预测共享3D运动潜向量 → 轨迹头与参考点交叉注意动作头单次前向直出全轨迹",
      "fig_path": "issues/media/2026-12-16/2612.22942.png",
      "fig_guide": "看图：(a)首帧参考潜变量配可学锚点经Video DiT共出轨迹与动作，(b)掩码选点融合几何与运动解码TCP。",
      "grounding": "HF +30 · 仅4万合成轨迹预训零样本迁Franka Panda+Robotiq真机：遮挡70%、定位100%、细物80%、倒杏仁90%(远胜MolmoBot/NovaFlow) · 10条真机示范迁大幅偏移布局开盒4/5、搭桥OOD 5/5(π0.5/DP3/μ0多为0/5)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.22942",
      "pdf_url": "https://arxiv.org/pdf/2612.22942",
      "project_url": "https://cvlab-kaist.github.io/TAM"
    },
    {
      "arxiv_id": "2612.22658",
      "title": "ScaleMore: Scaling Object Motion Representations for Robotic Manipulation",
      "authors_short": "Shouwang Huang, Zihui Zhang, Jinxi Li, Hao Li, Yafei Yang, Peng Yun, Jianan Wang, Bo Yang",
      "affiliation": "香港理工大学 (PolyU) vLAR · 星尘智能 (Astribot)",
      "route": "World Model · WAM",
      "verdict_title": "弃像素卷物体潜运动：5.8B现缩放律，π0.5真机+16.7点",
      "pain": "视频WAM把大量容量浪费在背景纹理像素，而直接生成显式3D点坐标又对遮挡、追踪噪声和剧烈形变极度敏感。",
      "bet": "用3D基础模型提物体中心时空潜运动Token，在异构无动作标签视频上按Scaling Law预训运动专家，双向注意注入π0.5。",
      "io_spec": "异构人/机/仿真视频 → 双流编码物体时空潜运动(0.2B–5.8B流匹配预训) → 双向注意力与π0.5动作专家联合后训练",
      "fig_path": "issues/media/2026-12-16/2612.22658.png",
      "fig_guide": "看图：上示异构视频抽取物体3D时空潜运动，下左为运动先验引导真机执行，下右为四大基准压过π0.5柱状对比。",
      "grounding": "HF +7 · 0.2B→5.8B运动专家现对数线性Scaling Law · 赋能π0.5令RoboTwin Random 46.0%→61.24%、LIBERO-Plus 84.4%→90.0%、RoboCasa24 41.4%→70.72%(23/24胜) · Astribot S1真机4任务45.83%→62.50%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.22658",
      "pdf_url": "https://arxiv.org/pdf/2612.22658",
      "project_url": "https://vlar-group.github.io/ScaleMore.html"
    },
    {
      "arxiv_id": "2612.17324",
      "title": "PhysHow: Grounding Procedural Knowledge into Physical Experience",
      "authors_short": "Jieneng Chen, Ruihong Shen, Chengxin Qian, Evans Han, Haowen Zhou, Sean Wu, Joshua B. Tenenbaum, Zhanpeng He, James Zou, Jiajun Wu",
      "affiliation": "斯坦福大学 · 约翰霍普金斯 (JHU) · MIT",
      "route": "自改进 · RSI",
      "verdict_title": "说明书编译500物理练习场：零遥操真机插管5/5完胜",
      "pain": "20万篇教程只写“冲洗试管”却不写倾角会洒水、夹片太窄会压碎玻片；物理任务缺软件单测那种自动fail-to-pass验真。",
      "bet": "Coding Agent据教程在Blender+MuJoCo写场景、安全约束与专家，靠零动作必败+专家5/5必过闭环验真，攒经验直迁真机。",
      "io_spec": "文字操作指南 → Coding Agent生成场景/物理规则/目标安全谓词与专家 → 仿真诊断迭代过fail-to-pass → 练策略迁真机",
      "fig_path": "issues/media/2026-12-16/2612.17324.png",
      "fig_guide": "看图：接水管、装显微镜玻片、叠露营桌三例，拆解说明书漏写的倾角≤0.5°、间隙≤0.2mm等物理硬约束。",
      "grounding": "HF +18 · 物理有效率>90%产出500个环境PhysHow-Studio · 练习令两Agent模型未见任务25.0%→37.5%、零遥操令π0.5 0%→14.5% · 真机Franka插试管两模型均5/5胜人工引导3/5且耗时减半",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.17324",
      "pdf_url": "https://arxiv.org/pdf/2612.17324",
      "project_url": "https://physhow.github.io"
    },
    {
      "arxiv_id": "2612.18192",
      "title": "CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks",
      "authors_short": "Kaichen He, Siyuan Cao, Zihao Wang, Yitao Liang, Zilong Zheng, Yiwu Zhong",
      "affiliation": "北京大学智能学院 · 北京通用人工智能研究院 (BIGAI)",
      "route": "Agentic · Harness",
      "verdict_title": "规划树与PPO双环共进化：RoboCasa涨21%、Craftax+77%",
      "pain": "长程Agent常见规划与控制错配：子技能切太粗底层学不会，切太细规划器管不过来；只改一边很快撞上能力天花板。",
      "bet": "CoGrow围绕执行瓶颈协同进化：先对卡壳技能从实达入口态做定向PPO强化，学不动了就重构SeqAnd/Xor技能树粒度再练。",
      "io_spec": "长程任务 → 可执行SeqAnd/Xor技能树调度底层PPO策略 → 定位瓶颈优先在线RL，停滞则改写技能粒度并重训受影响节点",
      "fig_path": "issues/media/2026-12-16/2612.18192.png",
      "fig_guide": "看图：(a)规划Harness与控制器策略闭环协同进化，(b)按瓶颈成功率触发先训控制器权重、停滞再重构技能树。",
      "grounding": "HF +26 · 相对最强基线全面领先：Minecraft 30任务58.6%(相对+9.3%)、Craftax四目标从零训40.13% vs PPO-RNN 22.68%(+76.9%)、RoboCasa九任务72.36% vs 人工先验PPO 59.62%(+21.4%，原生态PPO仅9.70%)",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.18192",
      "pdf_url": "https://arxiv.org/pdf/2612.18192",
      "code_url": "https://github.com/PKU-VaLuE-Lab/CoGrow",
      "project_url": "https://pku-value-lab.github.io/CoGrow-homepage/"
    },
    {
      "arxiv_id": "2612.20951",
      "title": "AGenCode: Agents Synthesize Generalizable Low-Level Code Policies for Dexterous Manipulation and Humanoid Control",
      "authors_short": "Zixuan Liu, Mingkai Jia, Ziyue Zhu, Lizhi Bi, Rui Wang, Jinlin Wang, Qixin Zeng, Lin Shao",
      "affiliation": "新加坡国立大学 (NUS) · RoboScience",
      "route": "Agentic · Harness",
      "verdict_title": "零神经网络纯代码控灵巧手：真机抓96%、旋物胜HORA",
      "pain": "高维灵巧手与人形策略训练极吃数据与调参，而以往LLM写代码大多停留在调用高层原语，鲜少直写底层闭环控制律。",
      "bet": "AGenCode放权Claude多Agent查文献跑并行仿真诊断物理失效，自动合成体素闭合规划、切向力前馈等冻结纯代码策略，推理零LLM调用。",
      "io_spec": "任务包+仿真反馈 → 多Coding Agent迭代写出纯几何/力学闭环Python控制码 → 冻结后纯读点云/本体直出16–38维关节目标",
      "fig_path": "issues/media/2026-12-16/2612.20951.png",
      "fig_guide": "看图：四类冻结纯代码策略与控制片段——XHand抓98.95%、双臂97.19%、手内旋94.4%、人形100%/71%。",
      "grounding": "未见测试：XHand抓握98.95%(18.2k例)、双臂抬升97.19%、Allegro手内旋94.4%胜HORA 68.4% · 真机xArm7+XHand 50物48/50(96%)、LinkHou双臂搬箱、LEAP手转灯泡(注：人形系全态MPC暂未上真机)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.20951",
      "pdf_url": "https://arxiv.org/pdf/2612.20951",
      "project_url": "https://agencodeweb.github.io/"
    },
    {
      "arxiv_id": "2612.22962",
      "title": "SuperSafe: Safe Humanoid Whole-Body Control via Constrained Reinforcement Learning",
      "authors_short": "Sangli Teng, Huixuan Cheng, Andy Yat Ho Liu, Qiayuan Liao, Koushil Sreenath",
      "affiliation": "加州大学伯克利分校 (UC Berkeley)",
      "route": "RL 后训练",
      "verdict_title": "可微世界模型解安全约束：G1单策略跟40动捕真机跃棍",
      "pain": "人形运动跟踪不带安全约束，遇障碍硬套安全滤波破坏最优性，而传统拉格朗日约束RL因乘子爆炸极难扩展到多动作全身控制。",
      "bet": "将安全跟踪写成Epigraph双层优化，内层借可微世界模型BPTT训预算条件策略与安全集，外层搜索最优跟踪代价预算并蒸馏部署。",
      "io_spec": "本体+参考动作+障碍球包络 → 蒸馏预算网络输出最优妥协预算z* → 预算条件全身策略直出G1 29关节目标兼顾跟踪与闪避",
      "fig_path": "issues/media/2026-12-16/2612.22962.png",
      "fig_guide": "看图：G1真机单策略跟踪LAFAN1舞蹈同时，遇袭自发涌现(a)下蹲、(b)侧闪、(c)抬腿、(d)跃棍四类闪避。",
      "grounding": "单策略覆盖LAFAN1全40段动作：掷球闪避88.8%(ResSafe 37.0%)、扫地棒90.6%(ResSafe 4.2%) · 认证安全集覆盖97.2%胜EFPPO 21.4%(集内碰撞8.53% vs 集外59.44%) · Unitree G1真机验证",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.22962",
      "pdf_url": "https://arxiv.org/pdf/2612.22962",
      "project_url": "https://supersafe-humanoid.github.io/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM路线激辩：纯像素视频已到头，3D几何与物体潜运动成新共识",
      "platform_source": "公开检索聚合（小红书 / 机器之心 / 36kr）",
      "heat_label": "WAM 3D 转向",
      "hot_take": "社区吐槽纯RGB世界模型把算力全烧在背景纹理上，生成画面虽美却差几厘米深度就抓空；业界转向「3D几何监督+物体运动隐空间」以控Sim2Real误差。",
      "sober_note": "内参冷思考：今日三篇正面呼应——AuxGeoWAM训练加XYZ去噪推理拆掉零开销涨22.5点，TAM把3D点追踪器变策略，ScaleMore验证物体潜运动5.8B缩放律。",
      "source_url": "https://arxiv.org/abs/2612.21728"
    },
    {
      "topic_title": "人形真机去泡沫：桌面Benchmark刷满后，全身+灵巧手才见真章",
      "platform_source": "公开检索聚合（36kr / 量子位 / 智东西）",
      "heat_label": "真机硬评测",
      "hot_take": "一线讨论指出桌面夹爪基准已趋近饱和，难以拉开前沿大模型身位；行业呼吁引入跨本体常态化真机评测，重点考核灵巧手接触与移动全身协同。",
      "sober_note": "内参冷思考：CurrentDojo超千次真机打分直接揭底——固定桌面仅差7.9分且Neon领先，但一上Unitree G1和54DoF灵巧手榜单反转，Astra暴拉51分差距。",
      "source_url": "https://arxiv.org/abs/2612.19531"
    },
    {
      "topic_title": "Agentic代码策略能取代神经网络吗？真机物理安全划出清晰边界",
      "platform_source": "公开检索聚合（小红书 / CSDN / GitHub）",
      "heat_label": "代码 vs RL 安全",
      "hot_take": "极客圈热捧Coding Agent免训练直写控制代码与Agentic工作流，但工业界担忧高频多指接触和人形动态避障离不了闭环RL与可认证物理安全护栏。",
      "sober_note": "内参冷思考：今日双视角对照最清醒——AGenCode纯代码真机抓50物96%却坦言人形仍卡全态MPC；SuperSafe则靠可微世界模型+安全集让G1真机跃棍躲袭。",
      "source_url": "https://arxiv.org/abs/2612.20951"
    },
    {
      "topic_title": "HF日榜3D与具身爆发：ArcheOne-3D(+70)与AuxGeoWAM(+43)领跑",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +70 / +43 / +30 / +26",
      "hot_take": "今日HF Daily Papers具身与3D空间方向多点开花：ArcheOne-3D(+70)、AuxGeoWAM(+43)、TAM(+30)、CoGrow(+26)、PhysHow(+18)、LiveSpace(+18)集体上榜。",
      "sober_note": "内参冷思考：高票清一色指向两大硬趋势——给MLLM/WAM补足3D度量与动态记忆，以及用自动fail-to-pass练习场和瓶颈共进化打通长程闭环。",
      "source_url": "https://huggingface.co/papers/2612.21728"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.19038",
      "route": "端到端 VLA",
      "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
      "affiliation_or_authors": "华中科技大学 · ArcheOne AI (Dingkang Liang · Xiang Bai 等)",
      "one_liner": "HF +70 · 858K图/8.5M指令原生3D定位MLLM，初始化VLA令RoboTwin2.0涨4.2%",
      "abs_url": "https://arxiv.org/abs/2612.19038"
    },
    {
      "arxiv_id": "2612.20074",
      "route": "Agentic · Harness",
      "title": "Self-Shot In-Context Learning for Robot-Use Agents",
      "affiliation_or_authors": "NTU · Microsoft Research · NUS · 浙大 (Qihao Zhao 等)",
      "one_liner": "HF +6 · 无专家无奖励自挑历史交互拼上下文示范，RoboDojo 40.9→53.8、真机+11.6点",
      "abs_url": "https://arxiv.org/abs/2612.20074"
    },
    {
      "arxiv_id": "2612.18693",
      "route": "灵巧与跨本体",
      "title": "LiveSpace: Online Spatial Memory and Real-Time Reasoning for Streaming Spatial Intelligence",
      "affiliation_or_authors": "Youngbeom Yoo · Seoung Wug Oh · Seon Joo Kim",
      "one_liner": "HF +18 · 免训练在线建持久3D物体记忆与时空索引，流式问答助冻结MLLM控预算提精度",
      "abs_url": "https://arxiv.org/abs/2612.18693"
    },
    {
      "arxiv_id": "2612.19892",
      "route": "端到端 VLA",
      "title": "Ego-MINT: Learning Generalist Manipulation Policies from Ego-Centric Human and Robot Data",
      "affiliation_or_authors": "Renming Huang · Junxi Lai · Panpan Cai · Cewu Lu",
      "one_liner": "HF +3 · 1.1万小时人机混训将人手映虚拟夹爪学粗到细行为词表，多基准胜π0.5与GR00T",
      "abs_url": "https://arxiv.org/abs/2612.19892"
    },
    {
      "arxiv_id": "2612.22772",
      "route": "World Model · WAM",
      "title": "Direct Text-Driven Humanoid Control as Motion Diffusion",
      "affiliation_or_authors": "Zichong Meng · Zeyu Han · Huaizu Jiang",
      "one_liner": "HF +2 · 砍掉独立跟踪器做单步文本人形扩散控制，省千倍算力且零样本部署Unitree G1",
      "abs_url": "https://arxiv.org/abs/2612.22772"
    },
    {
      "arxiv_id": "2612.22294",
      "route": "灵巧与跨本体",
      "title": "CoMaR: Collecting Contact Map Representation for Cross-Embodiment Dexterous Manipulation",
      "affiliation_or_authors": "Jia Zuo · Tianhao Long · Yuyang Cai · Shiqi Pan 等",
      "one_liner": "241触觉元+21关节外骨骼采跨本体接触图，误差5.26mm、快遥操4.4×并开百小时数据",
      "abs_url": "https://arxiv.org/abs/2612.22294"
    },
    {
      "arxiv_id": "2612.21978",
      "route": "灵巧与跨本体",
      "title": "SoloXR: Streamlined XR Teleoperation for Humanoid Data Collection",
      "affiliation_or_authors": "Matteo Calabria · Marvin Lichtsteiner · Hao Zhu · Jorge Peña Queralta",
      "one_liner": "开源单人头显机载人形采数栈，G1单条耗时45.7→21.5s(省4.3×人时)、900次复位零撞桌",
      "abs_url": "https://arxiv.org/abs/2612.21978"
    },
    {
      "arxiv_id": "2612.20216",
      "route": "力控与触觉",
      "title": "PHABS: A Handheld Haptic Device for Force-Annotated Bimanual Teleoperation Data",
      "affiliation_or_authors": "Calvin Joyce · Vela Benedicto · Florian Richter · Tania Morimoto 等",
      "one_liner": "1.94kg自平衡手持双臂力反馈遥操器，把易碎花瓶内力从5.81降至3.02N、碎蛋率33%→6%",
      "abs_url": "https://arxiv.org/abs/2612.20216"
    }
  ]
});
