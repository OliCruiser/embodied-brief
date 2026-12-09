window.__registerBriefIssue && window.__registerBriefIssue("2026-12-09", {
  "date": "2026-12-09",
  "issue_no": "NO.11 · 2026.12.09",
  "editor_headline": "触觉WAM统一8048小时，G1热力约束举起20.4kg杠铃",
  "editor_deck": "今日 8 篇精选与 8 条快讯：TouchWAM、MuscleMan 领衔，ReEmbody、LinearEWM、JAM、R²SI 与盲滑板齐发。",
  "route_focus": "统一触觉灵巧 WAM / 热力约束人形重载 / 跨本体零样本迁移 / 线性世界模拟器与递归自改进",
  "source_window": "arXiv 周二上新批次 (12/04–12/07) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.09653",
      "title": "TouchWAM: Unification Unlocks Scale for Tactile Dexterous World Action Models",
      "authors_short": "Jianyi Zhou, Yunhao Li, Jiangbo Pei, Feiyang Hong, Maosheng Sun, Weili Guan, Shuo Yang 等",
      "affiliation": "哈尔滨工业大学(深圳) · PHANES AI",
      "route": "力控与触觉",
      "verdict_title": "三统一格式跑通8048h触觉WAM：十真机60.1%全线领跑",
      "pain": "灵巧手与触觉数据既贵又碎，12种多指手、17类传感器与各异手臂坐标系互不兼容，硬拼数据反让动作误差卡死。",
      "bet": "统一触觉潜态、手部槽位与手臂坐标，用视觉触觉模型从无传感器人手视频估4500h触觉，再配触觉流与块内触觉反射纠偏。",
      "io_spec": "头腕RGB+本体+指尖触觉+指令 → 视频-动作-触觉三流DiT+块内触觉反射 → 30Hz 32步动作块",
      "fig_path": "issues/media/2026-12-09/2612.09653.png",
      "fig_guide": "看图：(a)异构数据，(b)三统一格式，(c)8048h规模缩放与触觉反射，(d)四仿真及十真机60.1%胜率。",
      "grounding": "双臂双22-DoF触觉灵巧手真机 (10任务520局均率60.1% vs OpenWAM 45.8% / π0.5 12.5% · 8048h预训)",
      "code_status": "代码、权重与数据集已开",
      "abs_url": "https://arxiv.org/abs/2612.09653",
      "pdf_url": "https://arxiv.org/pdf/2612.09653",
      "code_url": "https://github.com/PhanesAI/TouchWAM",
      "project_url": "https://touchwam.phanes-ai.com/"
    },
    {
      "arxiv_id": "2612.10181",
      "title": "MuscleMan: Safe Humanoid Whole-Body Dexterous Loco-Manipulation of Heavy Objects",
      "authors_short": "Haoyang He, Jay Karhade, Karan Khanna, Sebastian Scherer, Xue Bin Peng, Shayegan Omidshafiei 等",
      "affiliation": "FieldAI · 卡内基梅隆大学 (CMU) · 西蒙菲莎大学 (SFU)",
      "route": "灵巧与跨本体",
      "verdict_title": "把力矩和温升写进RL：原装G1挺举20.4kg、推315kg车",
      "pain": "人形重载作业会双路撞墙：瞬时力矩超限直接失稳，持续负重又把关节与手指电机烤到过热保护、中途停机。",
      "bet": "先自动优化参考轨迹将力矩与温升压回红线，再借跨注意力融合预训全身与灵巧手先验，用CBF/拉格朗日热约束微调RL。",
      "io_spec": "本体+力矩史+物体与手指状态 → 跨注意力耦合全身/手双流+热约束PPO → 29全身+14手指关节目标",
      "fig_path": "issues/media/2026-12-09/2612.10181.png",
      "fig_guide": "看图：原装Unitree G1配Dex3-1实拍20.4kg挺举、14.2kg扛梯、19.5kg手推车与315kg液压车。",
      "grounding": "原装 Unitree G1+Dex3-1 真机实测 (挺举20.4kg为臂额定3.4× · 14.2kg梯5/5 · 19.5kg车4/5 · 推315kg车)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.10181",
      "pdf_url": "https://arxiv.org/pdf/2612.10181",
      "project_url": "https://muscleman-robot.github.io"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.11007",
      "title": "ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer",
      "authors_short": "Yichen Liu, Guodong Lv, Yintianrun Zhang, Quanwei Zhang, Shilong Li, Daquan Zhou 等",
      "affiliation": "北京大学 (PKU)",
      "route": "灵巧与跨本体",
      "verdict_title": "关系契约+LLM写目标控：零真机示教跨本体跑出85%",
      "pain": "老机器人攒下大量演示，但机械构型、动作接口与相机视角全变，传统末端位姿IK重定向一换本体就断接触。",
      "bet": "把源演示绑定任务关系契约并回放提取接触时序，驱使LLM代理为目标本体编写并按物理反馈打磨控制器，再同步渲染多视角。",
      "io_spec": "源演示重建+任务关系契约 → LLM代理依物理诊断迭代目标控制器+多视角渲染 → 目标本体π0.5微调数据",
      "fig_path": "issues/media/2026-12-09/2612.11007.png",
      "fig_guide": "看图：上对比传统重定向15.1%易断接触，下示ReEmbody保接触达67.7%且实机S1 78.3%、FR3 Duo 85%。",
      "grounding": "Astribot S1 / FR3 Duo 真机实测 (零目标示教三任务均值78.3%/85.0% · RoboTwin 2.0 67.7% · HF +32)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.11007",
      "pdf_url": "https://arxiv.org/pdf/2612.11007",
      "project_url": "https://dagroup-pku.github.io/ReEmbody.github.io/"
    },
    {
      "arxiv_id": "2612.10559",
      "title": "LinearEWM: Linear-Time Action-Conditioned Embodied World Model as Robot Simulator",
      "authors_short": "Hongyu Yan, Jiahang Cao, Hang Lai, Hangjun Ye, Tao Kong, Xinghang Li, Yadong Mu",
      "affiliation": "北京大学 · 上海交通大学 · 小米 (Xiaomi)",
      "route": "World Model · WAM",
      "verdict_title": "1秒生40帧三视角模拟器：虚拟数据训策略匹敌真机",
      "pain": "真机强化试错贵且险，物理引擎又存在域差；现有动作条件视频模型靠全注意力太慢，难撑长程闭环交互。",
      "bet": "用双腕射线位置编码与多视角Plücker构成0.2×轻量适配器，搭Sana Video 2.0混合线性注意力与4步蒸馏提速。",
      "io_spec": "头+双腕历史RGB与双臂位姿/夹爪序列 → URAE+线性混合DiT四步蒸馏 → 闭环三视角未来视频",
      "fig_path": "issues/media/2026-12-09/2612.10559.png",
      "fig_guide": "看图：上下为RoboTwin与π0.5真机闭环推演，中示40帧1秒延迟2.8×加速、TWB 67.63及策略暴涨。",
      "grounding": "双臂真机三任务实测 (π0.5 5%→48%匹敌人工DAgger · RoboTwin 71.5%→98.0% · LIBERO 72.7 FPS 96.8%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.10559",
      "pdf_url": "https://arxiv.org/pdf/2612.10559"
    },
    {
      "arxiv_id": "2612.10944",
      "title": "JAM: A Joint-Embedding Predictive Action Model for Visual Robot Control",
      "authors_short": "Yanxu Meng, Yibin Yan, Ya Zhang, Weidi Xie",
      "affiliation": "上海交通大学 (SJTU)",
      "route": "World Model · WAM",
      "verdict_title": "0.09B潜态JEPA：比π0.5快10×、LIBERO 98.4%",
      "pain": "视频WAM锁死预训VAE表征，JEPA系世界模型又得靠在线CEM搜索动作，无法一条前向直出语言条件控制。",
      "bet": "把每帧多视角压成单个场景Token，共训编码器与因果预测器：喂动作预测潜态转移，喂语言一步直出动作块且免本体状态。",
      "io_spec": "多视角RGB历史+文本指令(无本体状态) → 单Token编码+共享因果预测器单次前向 → 动作块与潜态转移",
      "fig_path": "issues/media/2026-12-09/2612.10944.png",
      "fig_guide": "看图：左将多视角观测压入统一场景潜态，中示潜态演化轨迹，右为诊断解码的预测帧与闭环动作。",
      "grounding": "LIBERO 98.4% (0.09B单次前向快π0.5 10.1× / Fast-WAM 20.1×) · RoboTwin 2.0 84.64% (0.37B)",
      "code_status": "项目页已开 (代码待公开)",
      "abs_url": "https://arxiv.org/abs/2612.10944",
      "pdf_url": "https://arxiv.org/pdf/2612.10944",
      "project_url": "https://mengmouxu.github.io/Jam/"
    },
    {
      "arxiv_id": "2612.11024",
      "title": "R2SI: Recursive Robot Self-Improvement for Generalizable Embodied Agents",
      "authors_short": "Honglin Zhang, Xvyuan Liu, Zhaolu Wang, Wentao Jiang, Chen Gao, Yong Li 等",
      "affiliation": "清华大学 · 西安交通大学 · Manifold AI",
      "route": "自改进 · RSI",
      "verdict_title": "不动权重递归改写共享工具库：未见任务稳涨14.13分",
      "pain": "机器人单局出错能靠重试救回，但若只按任务硬路由各自维护核心或临时补丁，换新物体与新场景经验无法迁移。",
      "bet": "锁死推理与策略权重，用递归代理跨局复盘失败，迭代修订唯一的共享技能文档与Python工具库并在验证集择优留存。",
      "io_spec": "跨局失败记录+共享技能与Python工具库 → 递归代理提改并验证择优 → 跨任务/跨机通用脚手架",
      "fig_path": "issues/media/2026-12-09/2612.11024.png",
      "fig_guide": "看图：左批一任务一核心遇未见任务失效，右示R²SI沉淀单一共享技能库，见任务63.13%、未见+14.13分。",
      "grounding": "RoboDojo 56.69→70.85 (63.13%胜率 · 8未见任务60.0%) · 跨仿真迁至RoboCasa365 Franka 62%→72%",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.11024",
      "pdf_url": "https://arxiv.org/pdf/2612.11024"
    },
    {
      "arxiv_id": "2612.10781",
      "title": "The Illusion of Success: Why Valid Demonstrations Break Visuomotor Policies",
      "authors_short": "Hanyun Cui, Lingwei Cao, Kangye Ji, Yuan Meng, Zhi Wang",
      "affiliation": "清华大学 · 华南理工大学",
      "route": "端到端 VLA",
      "verdict_title": "成功演示为何反把π0.5冻死：切停顿+防裁切真机翻倍",
      "pain": "行业默认只要演示成功就能入库，但长于动作块的停顿会把静帧与零动作绑定制造冻结陷阱，3D重渲染又常把目标裁出视野。",
      "bet": "免标注三连治理：离线裁掉超窗口停顿、3D视角增强加可见性守卫防出画，部署期冻结权重采样多组前缀跳出残留卡死。",
      "io_spec": "已有成功演示(无需新采) → 停顿裁剪+可见性守卫3D重渲染+冻结权重多采样 → 抗冻结与大视角VLA",
      "fig_path": "issues/media/2026-12-09/2612.10781.png",
      "fig_guide": "看图：(a)Franka-GELLO真机54.9%演示含长停顿，(b)普通3D视角增强把货架与毛巾目标裁出视野对比。",
      "grounding": "Franka FR3 GELLO 真机 (GR00T N1.7 17.5%→40.0% · π0.5 4.4%→70.4% · OpenWAM 1%→88.6% · HF +5)",
      "code_status": "论文已发 (代码待公开)",
      "abs_url": "https://arxiv.org/abs/2612.10781",
      "pdf_url": "https://arxiv.org/pdf/2612.10781"
    },
    {
      "arxiv_id": "2612.11084",
      "title": "The Blind Skateboarder: Unlocking Dexterous Robotic Skateboarding via Interactive Perception",
      "authors_short": "Aditya Bhatt, Ansh Prakash, João Carvalho, Puze Liu, Jan Peters",
      "affiliation": "德国人工智能研究中心 (DFKI) · 达姆施塔特工大 · 同济大学",
      "route": "灵巧与跨本体",
      "verdict_title": "零视觉纯本体靠脚探板：G1盲踩滑板连秀8大特技",
      "pain": "滑板是强欠驱动动态交互，传统动作模仿只能从极窄初始站姿启动，离开外部动捕或视觉定位根本找不准起跳踩点。",
      "bet": "靠漏斗课程加预备空闲阶段并逐步放宽随机初始站姿，逼迫纯本体策略用脚主动探触板尾和桥位，先寻点再弹跳起招。",
      "io_spec": "纯机载关节编码器+IMU历史(无视觉/触觉/板位姿) → 漏斗课程模仿RL → 8套盲踩滑板全身控制",
      "fig_path": "issues/media/2026-12-09/2612.11084.png",
      "fig_guide": "看图：Unitree G1真机零视觉实拍0.7秒豚跳(Ollie)与4秒翘板平衡(Manual)，标注脚底探点与起跳阶段。",
      "grounding": "Unitree G1 真机实测 (完整8套特技含踢翻/豚跳/184秒翘板 · 探点将板位误差11cm压至<2cm · 泛化+1m长板)",
      "code_status": "论文已发 (真机视频已开)",
      "abs_url": "https://arxiv.org/abs/2612.11084",
      "pdf_url": "https://arxiv.org/pdf/2612.11084"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "触觉元年遇上跨本体壁垒：统一格式比盲目堆自由度更迫切",
      "platform_source": "公开检索聚合（小红书 / 36kr / 知乎）",
      "heat_label": "触觉与跨本体",
      "hot_take": "社群将触觉称作“唯一必须向人借的模态”，一线吐槽各家电子皮肤与灵巧手自由度各玩各的，昨天采的手感换只手就报废，行业正放弃盲目卷高自由度。",
      "sober_note": "内参冷思考：今日 TouchWAM 用三统一协议合流 12 款灵巧手与 17 种传感器并开源，ReEmbody 用关系契约零真机示教跨本体跑出 85%，正从底座拆墙。",
      "source_url": "https://arxiv.org/abs/2612.09653"
    },
    {
      "topic_title": "WAM 路线继续内卷速度：视频模拟器与极简 JEPA 双向突围",
      "platform_source": "公开检索聚合（知乎 / 小红书 / CSDN）",
      "heat_label": "WAM 提速战",
      "hot_take": "知乎与小红书开发者认可 WAM 比纯模仿 VLA 更有物理常识，但都在追问“视频扩散这么慢，单卡怎么跑进真机闭环、训练期又怎么省下真机损耗”。",
      "sober_note": "内参冷思考：今日两条解法极鲜明——LinearEWM 用线性注意力 1 秒生 40 帧当离线模拟器，JAM 压到 0.09B 单步比 π0.5 快 10×，一重离线一重在线。",
      "source_url": "https://arxiv.org/abs/2612.10559"
    },
    {
      "topic_title": "Coding Agent 与 RSI 降温审视：真自进化还是脚手架迭代？",
      "platform_source": "公开检索聚合（知乎 / 36kr / 开发者社区）",
      "heat_label": "RSI 冷思考",
      "hot_take": "围绕“不动权重、只让代理改代码修自己”，社区一边为高胜率兴奋，一边也有高管泼冷水：把开发期自动化调优叫作无限递归自进化（RSI）还为时过早。",
      "sober_note": "内参冷思考：今日 R²SI 坦诚报告了不同任务上的收益与回退，也证明共享工具库确能跨机泛化到 Franka；配 RUAcc-3D 芯片协同，Harness 正进深水区。",
      "source_url": "https://arxiv.org/abs/2612.11024"
    },
    {
      "topic_title": "HF Daily Papers 高票风向：跨本体数据迁移与演示陷阱登榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +47 / +32 / +30 / +19",
      "hot_take": "今日 HF 榜单具身与 3D 热度极高：ManyUp(+47) 补齐多视角特征上采样，ReEmbody(+32) 领跑跨本体迁移，GigaEvo(+30) 与 WorldGround3D(+19) 紧随。",
      "sober_note": "内参冷思考：同期《The Illusion of Success》(+5) 直戳“成功演示反冻死 VLA”的行业盲区，社区正从盲目扩量转向数据闭环质量与跨机复用。",
      "source_url": "https://huggingface.co/papers/2612.11007"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.08956",
      "route": "Agentic · Harness",
      "title": "LoopVLN: A Dual-Brain Harness Coupling Reasoning and VLA Execution Loops for Agentic Vision-and-Language Navigation",
      "affiliation_or_authors": "中科院自动化所 · 南京大学 · 北航 · FiveAges (Ning Yang 等)",
      "one_liner": "外环冻结VLM配内环VLA闭环导航，VLM调用减69%提速8.9×，G1真机30/30全过",
      "abs_url": "https://arxiv.org/abs/2612.08956"
    },
    {
      "arxiv_id": "2612.11135",
      "route": "World Model · WAM",
      "title": "AnyWM: One World Model Reads Any VLA's Trajectory to Anticipate Hidden Motion",
      "affiliation_or_authors": "清华大学 THUAI (Chongkei Chang · Zhidong Deng)",
      "one_liner": "外挂世界模型切片读懂任意VLA轨迹预判遮挡运动，6款VLA均涨+25.3点、真机76.7%",
      "abs_url": "https://arxiv.org/abs/2612.11135"
    },
    {
      "arxiv_id": "2612.11498",
      "route": "灵巧与跨本体",
      "title": "Humanoid World: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World",
      "affiliation_or_authors": "Kuangji Zuo · Jiaqi Bai · Zhuoyuan Yu · Jianfei Yang 等",
      "one_liner": "50个3DGS真实场景+千件代码代理资产+100人形任务，打通Unitree G1跨场景虚实评测",
      "abs_url": "https://arxiv.org/abs/2612.11498"
    },
    {
      "arxiv_id": "2612.10702",
      "route": "灵巧与跨本体",
      "title": "EMBODY: From Egocentric Human Demonstrations to Whole-Body Humanoid Loco-Manipulation",
      "affiliation_or_authors": "Ilyass Taouil · Angela Schoellig · Angela Dai · Majid Khadiv 等",
      "one_liner": "单段Aria眼镜第一视角人手视频经代理修物理与手身解耦优化，直驱真机G1推车",
      "abs_url": "https://arxiv.org/abs/2612.10702"
    },
    {
      "arxiv_id": "2612.10940",
      "route": "灵巧与跨本体",
      "title": "OneExo: From One Demonstration to Generalizable Humanoid Loco-Manipulation with Exocentric Imagination",
      "affiliation_or_authors": "Xuhang Chen · Yi-Lin Wei · Wei-Shi Zheng 等",
      "one_liner": "单条真机演示搭3DGS孪生合成3200条轨迹并想象第三视角，G1零样本胜少样本实训17.5%",
      "abs_url": "https://arxiv.org/abs/2612.10940"
    },
    {
      "arxiv_id": "2612.11103",
      "route": "Agentic · Harness",
      "title": "RUAcc-3D: Toward Practical Robot-Use Agents via Chip and Harness Co-Design",
      "affiliation_or_authors": "Dongzhan Zhou · Xinchi Zhou · Wanli Ouyang · Weinan Zhang 等",
      "one_liner": "3D堆叠DRAM芯片(3300tok/s)配无状态几何工具层协同，RoboDojo单任务160分压至3分内",
      "abs_url": "https://arxiv.org/abs/2612.11103"
    },
    {
      "arxiv_id": "2612.10357",
      "route": "Agentic · Harness",
      "title": "CARIO: Coding Agents for Long-Horizon Mobile Manipulation",
      "affiliation_or_authors": "Honglei Jin · Haoyang Yu · Yutao Yue · Xianda Guo 等",
      "one_liner": "“简代理+强工具”让通用代码代理闭环控移动双臂，BEHAVIOR 0.681且真机3/3通关",
      "abs_url": "https://arxiv.org/abs/2612.10357"
    },
    {
      "arxiv_id": "2612.10013",
      "route": "RL 后训练",
      "title": "RoboProgress: Dense Reward Prediction with Spatio-Temporal Reasoning",
      "affiliation_or_authors": "Inria WILLOW (Paul Pacaud · Cordelia Schmid · Shizhe Chen 等)",
      "one_liner": "粗到细局部放大VLM进度奖励模型配8万条含失败轨迹基准，助力在线RL与真机数据过滤",
      "abs_url": "https://arxiv.org/abs/2612.10013"
    }
  ]
});
