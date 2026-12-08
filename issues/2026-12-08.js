window.__registerBriefIssue && window.__registerBriefIssue("2026-12-08", {
  "date": "2026-12-08",
  "issue_no": "NO.10 · 2026.12.08",
  "editor_headline": "视频去噪变JEPA世界模型，Ψ0.1让人形自主连干5分钟",
  "editor_deck": "今日 8 篇精选与 8 条快讯：DPC-WAM 与 Ψ0.1 领衔，CDS、小米U1、SnowBall、AFP 与 TouchHub 齐发。",
  "route_focus": "端到端潜态 WAM / 可控人形全身 VLA / 免微调流空间引导 / 代码代理数据治理与跨手触觉",
  "source_window": "arXiv 周一上新批次 (12/04–12/07) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.07941",
      "title": "Denoising Predictive Coding: End-to-End Generative World Models",
      "authors_short": "Dongwon Kim, Yeho Gwon, Gawon Seo, Ying Wang, Gaoyue Zhou, Jeany Son, Suha Kwak",
      "affiliation": "韩国科学技术院 (KAIST) · 浦项工大 (POSTECH) · 纽约大学 (NYU)",
      "route": "World Model · WAM",
      "verdict_title": "只回传上下文梯度防坍塌：1.5B DPC-WAM真机干到82%",
      "pain": "现有随机世界模型要么在像素里硬算，要么锁死预训 VAE 编码器；直接解冻端到端训又会让表征坍塌成单通道捷径。",
      "bet": "在教师强制潜态扩散中把未来帧噪声输入断梯度，仅让去噪误差经历史干净上下文回传编码器，免新损失把生成模型变随机 JEPA。",
      "io_spec": "历史干净帧上下文+未来加噪潜态与动作 → 断梯度MoT去噪器联合生成 → 未来潜态与16步动作块",
      "fig_path": "issues/media/2026-12-08/2612.07941.png",
      "fig_guide": "看图：左示DPC对未来加噪帧加stop-gradient仅训上下文编码器，右示DPC-WAM真机82%胜Cosmos3与π0.5。",
      "grounding": "Franka FR3 真机实测 (82% vs Cosmos3-Edge 72% / π0.5 64% · 1.5B 从零训 4500h · RoboCasa-365 47.6%)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.07941",
      "pdf_url": "https://arxiv.org/pdf/2612.07941",
      "code_url": "https://github.com/kdwonn/DPC",
      "project_url": "https://kdwonn.github.io/dpc/"
    },
    {
      "arxiv_id": "2612.06431",
      "title": "Ψ0.1: A Steerable Humanoid VLA Model for Long-Horizon Loco-Manipulation",
      "authors_short": "Hongyi Jing, Jionghao Wang, Songlin Wei, Weiduo Yuan, Liang Heng, Di Huang, Yue Wang 等",
      "affiliation": "南加州大学 (USC) · 德州农工 (TAMU) · WorldEngine AI",
      "route": "端到端 VLA",
      "verdict_title": "未来图显式控方向：Ψ0.1让G1全身自主连干5分钟",
      "pain": "端到端 VLA 遇新场景常死背训练轨迹无视指令，而直接上视频世界模型推理太慢，撑不住人形全身实时走操联动。",
      "bet": "把可控性拆成异步两段：时间条件图像世界模型按子任务画未来图，变长动作块预训的 VLA 把现状推向目标图并流式喂给 SONIC。",
      "io_spec": "头戴RGB+指令+时间跨度Δt → 图像世界模型画未来图+Qwen3-VL/MM-DiT出块 → SONIC全身控制",
      "fig_path": "issues/media/2026-12-08/2612.06431.png",
      "fig_guide": "看图：上排三段串起未来图预测、变长动作规划与SONIC全身控制，下排展示子任务切换与多跨度未来图。",
      "grounding": "Unitree G1+双Dex3-1 真机实测 (7任务 · 新场景胜率 +25% · 跨任务进度 +43% · 长程自主执行达 5 分钟)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.06431",
      "pdf_url": "https://arxiv.org/pdf/2612.06431",
      "project_url": "https://psi-lab.ai/Psi01/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2611.39249",
      "title": "Unlocking Hidden Skills of Generalist Robot Policies by Steering Them in the Right Direction",
      "authors_short": "Ahmet Berke Gökmen, Atakan Topcu, Fiona Ryan, Yutong Bai, Sergey Levine, Trevor Darrell",
      "affiliation": "加州大学伯克利分校 (UC Berkeley)",
      "route": "端到端 VLA",
      "verdict_title": "每步去噪轻推流方向免改权重：Franka真机32%飙79%",
      "pain": "通用 VLA 常并非不会抓，而是固执伸向训练常见的错物体；只调采样初始噪声会被去噪过程拉回原分布，得靠极小概率碰运气。",
      "bet": "无监督从旧演示对比学出 64 条跨场景一致的动作表征偏置，推理时按点击、VLM 或方向键在每步去噪轻推，零权重改动重赋概率。",
      "io_spec": "冻结VLA/WAM+3D目标点(点击/VLM/键盘) → 每步去噪叠学到的流方向偏置 → 重定向动作块",
      "fig_path": "issues/media/2026-12-08/2611.39249.png",
      "fig_guide": "看图：左纠偏错抓物体，右对比初噪引导易拉回而流引导步步推中目标，底示64条无监督方向发现与复用。",
      "grounding": "Franka 真机实测 (32%→79% · 冻结权重免微调 · LIBERO 未见提 3.7–7.8× · RoboLab-120 相对 +25%)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2611.39249",
      "pdf_url": "https://arxiv.org/pdf/2611.39249",
      "code_url": "https://github.com/berkegokmen1/contrastive-direction-steering",
      "project_url": "https://berkegokmen1.github.io/contrastive-direction-steering/"
    },
    {
      "arxiv_id": "2612.01730",
      "title": "Xiaomi-Robotics-U1: Controllable Multi-View Generation and Editing for Embodied Intelligence",
      "authors_short": "Xinghang Li, Jiahang Cao, Jun Guo, Huaping Liu, Tao Kong 等 (Xiaomi Robotics)",
      "affiliation": "小米机器人 (Xiaomi Robotics)",
      "route": "RL 后训练",
      "verdict_title": "34B自回归多视角具身编辑器：免后筛双臂OOD暴涨71点",
      "pain": "依赖深度图或法线做具身风格迁移常抹掉卡扣缝隙等精细触碰线索，前代 U0 要筛掉八成生成样本才不伤策略精度，且改不了布局。",
      "bet": "用 34B 统一自回归模型直吃头+双腕源 RGB 支持迁移、替换、增删与平移，共训状态生景配 VLM-GRPO，并用 scanAR 提速 13.1×。",
      "io_spec": "头+双腕同步RGB与编辑指令 → 34B统一自回归模型+GRPO与scanAR解码 → 3D一致多视角图",
      "fig_path": "issues/media/2026-12-08/2612.01730.png",
      "fig_guide": "看图：上左状态生景、上右XR-1五双臂真机OOD均涨+71.1点，下排展示迁移/替换/增删/移位四类多视角编辑。",
      "grounding": "双臂真机 OOD 实测 (11.1%→82.2% 免过滤 · RoboDojo 4.4%→16.3% · 336例评测指令6.75/一致性6.54居首)",
      "code_status": "代码、权重与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.01730",
      "pdf_url": "https://arxiv.org/pdf/2612.01730",
      "code_url": "https://github.com/XiaomiRobotics/Xiaomi-Robotics-U1",
      "project_url": "https://robotics.xiaomi.com/xiaomi-robotics-u1.html"
    },
    {
      "arxiv_id": "2612.05284",
      "title": "Robots Should Not Start Over",
      "authors_short": "Zeyu Lou, Yanhong Zeng, Shaohan Yu, Yong Wang, Yujun Shen, Chenyang Si 等",
      "affiliation": "南京大学 · 蚂蚁集团 (Robbyant) · 浙大 · 帝国理工 · NTU",
      "route": "自改进 · RSI",
      "verdict_title": "带适用条件的经验滚雪球：冻结VLM跨任务越干越省步",
      "pain": "机器人每开一局都从零重来，而粗放囤积历史经验又不记抓姿与接触前提，换个场景盲目套用反而把策略带进坑里。",
      "bet": "给冻结 VLM 套动作原生 Harness 与记忆代理，把执行回执沉淀为带适用条件和证据链的条件案例与知识，边干边修订闭环滚雪球。",
      "io_spec": "任务指令+图像与历史条件经验库 → 冻结VLM核验测量并执行+记忆代理修订 → 可复用动作与知识",
      "fig_path": "issues/media/2026-12-08/2612.05284.png",
      "fig_guide": "看图：上排冻结VLM经Snowball Harness直控并覆盖四类物理关系，下排原始证据逐级沉淀为条件案例与知识。",
      "grounding": "Franka 真机+RoboDojo (RoboDojo 均率 56.50% · 固定库未见 27.3%→35.5% · 后续真机控制决策更少)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.05284",
      "pdf_url": "https://arxiv.org/pdf/2612.05284",
      "code_url": "https://github.com/robbyant-research/Agentic-SnowBall",
      "project_url": "https://robbyant-research.github.io/Agentic-SnowBall/"
    },
    {
      "arxiv_id": "2612.06252",
      "title": "Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates",
      "authors_short": "Xinyue Zhu, Shuangyu Xie, Kaiyuan Chen, Uksang Yoo, Yuke Zhu, Linxi \"Jim\" Fan, Ken Goldberg 等",
      "affiliation": "加州大学伯克利分校 (UC Berkeley) · NVIDIA",
      "route": "Agentic · Harness",
      "verdict_title": "代码代理替人修仿真数据缺陷：策略胜率34.5%冲到98%",
      "pain": "特权教师代码在仿真里 97%+ 稳过，但训出的学生策略常掉到三成，停顿、多义策略和无容错轨迹等隐蔽数据毛病全靠人肉看片排雷。",
      "bet": "让 Coding Agent 全自动闭环写图策略教师代码、加扰动采数据、按节点对齐分析学生失败录像并改代码配方，把师生落差磨平。",
      "io_spec": "仿真环境+节点对齐失败诊断工具 → 代码代理迭代修订教师代码与扰动配方 → 满血学生策略与VLA",
      "fig_path": "issues/media/2026-12-08/2612.06252.png",
      "fig_guide": "看图：(a)师生落差，(b)写代码-训策略-析失败-修配方闭环，(c)去停顿消歧义，(d)11单任务从34.5%飙98%。",
      "grounding": "9 基准 25 任务 + 真机零样本迁移 (11 单任务均值 34.5%→98.0%，覆盖 BC-RNN / ACT / SmolVLA / π0.5)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.06252",
      "pdf_url": "https://arxiv.org/pdf/2612.06252"
    },
    {
      "arxiv_id": "2612.07133",
      "title": "Beyond Motion Priors: Adversarial Force Priors for Generalizable Humanoid Parkour",
      "authors_short": "Haizhou Wang, Yiting He, Chaoyue Xing, Cailan Ling, Yiding Ji, Chencheng Dong 等",
      "affiliation": "香港科技大学(广州) · 智元机器人 (AgiBot) · 澳国立 (ANU)",
      "route": "灵巧与跨本体",
      "verdict_title": "一条演示补足全身接触力先验：A3 Ultra跑酷真机95%",
      "pain": "参考动作跟踪被地形配对数据锁死，纯 AMP 运动先验又只管姿态不管接触力，遇到高箱支撑攀爬等强交互跑酷就抓瞎。",
      "bet": "单条跑酷参考在仿真里补录全身 13 关键连杆接触力与加速度，配障碍条件 AMP+AFP 双判别器训单策略，部署期免力传感器。",
      "io_spec": "单条参考仿真补录力与加速度 → 障碍条件AMP+AFP双判别器训PPO → 深度+本体单策略跑酷",
      "fig_path": "issues/media/2026-12-08/2612.07133.png",
      "fig_guide": "看图：A3 Ultra单策略真机实拍：(a)连跨70/100/130cm障碍，(b)±30°偏航斜攀，(c)绳拉跌落后自主重攀。",
      "grounding": "A3 Ultra 人形真机实测 (单演示训单策略 · 70–130cm 与 ±30° 20 次实测 95% 胜率 · 零部署力传感器)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.07133",
      "pdf_url": "https://arxiv.org/pdf/2612.07133"
    },
    {
      "arxiv_id": "2612.07347",
      "title": "TouchHub: Tactile Retargeting from Human Gloves to Dexterous Hands without Retraining",
      "authors_short": "Junhao Gong, Jiawei Lin, Chenze Yu, Chuqiao Lyu, Xiaojun Liang, Wenbo Ding",
      "affiliation": "清华大学 (SIGS) · 鹏城实验室 · 哈尔滨工业大学",
      "route": "力控与触觉",
      "verdict_title": "免配对免重训跨皮肤转译触觉：人手套直喂原生灵巧手",
      "pain": "运动重定向早已跨本体，但触觉手套与各家灵巧手在电阻/电容/光学原理、点阵布局与非线性响应上完全割裂，硬喂反拖垮策略。",
      "bet": "把几何落点与响应标度解耦：共享 MANO 表面投影定位、传感器内自监督局域 Transformer 锐化印迹、单调分位校准器对齐幅值。",
      "io_spec": "人手触觉手套信号+目标3D点阵 → MANO投影+局域表面Transformer+单调校准 → 原生灵巧手触觉",
      "fig_path": "issues/media/2026-12-08/2612.07347.png",
      "fig_guide": "看图：(a)四款手套经共享MANO转译至四款异构灵巧手，(b)跨指串扰大幅收敛，(c)XHand与Sharpa三任务暴涨。",
      "grounding": "XHand 1 Pro / Sharpa W01 真机实测 (分纸杯 50%→100% / 0%→90% · 拧灯泡 60%→80% / 40%→93%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.07347",
      "pdf_url": "https://arxiv.org/pdf/2612.07347",
      "project_url": "https://touchhub2027.github.io/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "“VLA 已死、WAM 当立”再掀论战：潜态预测正取代像素硬算",
      "platform_source": "公开检索聚合（小红书 / 知乎 / 36kr）",
      "heat_label": "WAM 路线之争",
      "hot_take": "社区热议纯模仿 VLA 缺物理因果难泛化，但直接拿视频生成模型做 WAM 又太重太慢，争论正从“要不要世界模型”转向“该在哪一层预测未来”。",
      "sober_note": "内参冷思考：今日 DPC-WAM 用断梯度把视频去噪变成端到端 JEPA，VLD-WAM 干脆直测帧间潜态差分，Ψ0.1 则用异步未来图驱动全身控制，三条路线全在绕开像素重算瓶颈。",
      "source_url": "https://arxiv.org/abs/2612.07941"
    },
    {
      "topic_title": "Coding Agent 下场造数据与写策略：算力正从推理期迁向开发期",
      "platform_source": "公开检索聚合（知乎 / 开发者社区）",
      "heat_label": "Agentic Harness",
      "hot_take": "一线开发者吐槽“在线每步调大模型既慢又烧钱”，讨论风向正猛转“外骨骼脚手架 + 离线代码代理闭环迭代”，希望把大模型算力花在打磨数据与控制器上。",
      "sober_note": "内参冷思考：今日 UC Berkeley 的 Agentic Data Curation 把仿真策略从 34.5% 修到 98%，BennuFork 靠开发期分叉代理跑出零 LLM 推理 81% 胜率，离线工程杠杆极猛。",
      "source_url": "https://arxiv.org/abs/2612.06252"
    },
    {
      "topic_title": "“身体过剩、大脑上学”？社群紧盯全身交互力与触觉最后一公里",
      "platform_source": "公开检索聚合（小红书 / 知乎）",
      "heat_label": "人形与触觉",
      "hot_take": "小红书与知乎普遍观察到 2026 人形与灵巧手硬件交付明显跑在算法前面，展会看热闹已过，大家更关心接触密集场景下的真机鲁棒性与异构触觉数据互通。",
      "sober_note": "内参冷思考：AFP 只靠一条演示补齐全身接触力先验就能 95% 翻越 1.3 米高障，TouchHub 免重训打通电阻/电容/光学异构皮肤，正补齐物理交互最硬的两块短板。",
      "source_url": "https://arxiv.org/abs/2612.07347"
    },
    {
      "topic_title": "HF 社区高票风向：长时程世界模型记忆、经验滚雪球与 DPC 领跑",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +31 / +29 / +17 / +14",
      "hot_take": "今日 HF Daily 榜单世界模型与持续记忆霸屏：Zoooo-WM(+31) 探社会演进、PokéWorld(+29) 攻克数小时游戏逻辑一致性，机器人侧 SnowBall(+17) 与 DPC(+14) 领跑。",
      "sober_note": "内参冷思考：加上小米 34B 多视角编辑器 U1(+6) 与 StereoViT(+4)，社区正同步补齐长程一致性、可执行经验库与低成本多视角几何底座。",
      "source_url": "https://huggingface.co/papers/2612.07941"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.06958",
      "route": "Agentic · Harness",
      "title": "Genie Master-Harness: An Embodied Continual Harness for Persistent Multi-Robot Work",
      "affiliation_or_authors": "智元机器人 AgiBot · 北大 · 北航 · 上交 · 同济 (JianHeng Song 等)",
      "one_liner": "EEP 双向协议配异步反思记忆，6 真机任务 78.67%、千 SKU 未见品 20%→92%",
      "abs_url": "https://arxiv.org/abs/2612.06958"
    },
    {
      "arxiv_id": "2612.07080",
      "route": "Agentic · Harness",
      "title": "BennuFork: Scaling Agent Forks at Development Time for LLM-Free Robot Policies",
      "affiliation_or_authors": "Embodion (Zheng Sun · Ge Wang · Lin Shao 等)",
      "one_liner": "开发期并行分叉代码代理配双盲门控，零 LLM 推理在 RoboDojo 冲 81.0% 胜率",
      "abs_url": "https://arxiv.org/abs/2612.07080"
    },
    {
      "arxiv_id": "2612.07087",
      "route": "World Model · WAM",
      "title": "Beyond Generative Modeling: Harnessing Visual Latent Dynamics for Action Learning",
      "affiliation_or_authors": "Robbyant Research (Jiangyong Huang · Song-Chun Zhu · Siyuan Huang 等)",
      "one_liner": "丢掉去噪改前馈直测帧间潜态差分，RoboCasa-GR1 达 82.2%、LIBERO-Plus 85.7%",
      "abs_url": "https://arxiv.org/abs/2612.07087"
    },
    {
      "arxiv_id": "2612.06802",
      "route": "端到端 VLA",
      "title": "GRACE-VLA: Geometry-Guided Rapid and Adaptive Contact-Aware Execution for Flow-Matching Vision-Language-Action Models",
      "affiliation_or_authors": "Zhuolun Zhong · Yaolin Wang · Hao Li 等",
      "one_liner": "冻结 VLM 3000 步学 3D 运动学锚点与动态步长，π0.5 提速 5.52× 跑 211Hz",
      "abs_url": "https://arxiv.org/abs/2612.06802"
    },
    {
      "arxiv_id": "2612.06941",
      "route": "端到端 VLA",
      "title": "TRACE: Tracking Intra- and Inter-Chunk Evolution via Action-to-Action Attention for VLA Failure Detection",
      "affiliation_or_authors": "Mingxiang Shen · Tianhao Lyu · Ningyi Xu 等",
      "one_liner": "复用 VLA 单次前向动作注意力演化做零开销故障预警，覆盖 π0/π0.5 真机",
      "abs_url": "https://arxiv.org/abs/2612.06941"
    },
    {
      "arxiv_id": "2612.06923",
      "route": "灵巧与跨本体",
      "title": "CURRY: A Vision-Conditioned Residual Learning Framework for Agile Whole-Body Loco-Manipulation",
      "affiliation_or_authors": "Zhixing Zhang · Yinhuai Wang · Ping Tan 等",
      "one_liner": "保本体底座只学视觉深度残差修正，Unitree G1 真机 50Hz 抓抛与单手运球",
      "abs_url": "https://arxiv.org/abs/2612.06923"
    },
    {
      "arxiv_id": "2612.07985",
      "route": "端到端 VLA",
      "title": "StereoViT: Stereo Vision Transformer for Robust Robot Manipulation",
      "affiliation_or_authors": "ETH Zurich CVG (Dingxi Zhang · Bernt Schiele · Marc Pollefeys · Haofei Xu)",
      "one_liner": "单次前向双目 ViT 兼顾视差 SOTA 与冻结特征复用，RoboTwin 2.0 与真机稳抗域移",
      "abs_url": "https://arxiv.org/abs/2612.07985"
    },
    {
      "arxiv_id": "2612.06735",
      "route": "World Model · WAM",
      "title": "World Model Predictive Safety Filtering",
      "affiliation_or_authors": "Madison Bland · Albert Lin · Somil Bansal · Jaime Fisac 等",
      "one_liner": "拿世界模型想象当预测安全滤波器并评估多路兜底，7-DoF 真机故障减半、胜率涨 60%",
      "abs_url": "https://arxiv.org/abs/2612.06735"
    }
  ]
});
