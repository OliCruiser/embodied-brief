window.__registerBriefIssue && window.__registerBriefIssue("2026-12-10", {
  "date": "2026-12-10",
  "issue_no": "NO.12 · 2026.12.10",
  "editor_headline": "5万小时人手训出DexWAM，英伟达统一Harness自进化",
  "editor_deck": "今日 8 篇精选与 8 条快讯：DexWAM、Robota-RSI 领衔，FAR、LiteVA、AgentMimic、触觉WAM与长记忆齐发。",
  "route_focus": "5万小时人手灵巧 WAM / 统一 Harness 递归自改进 / 极简高速策略与零梯度改权重 / 三尺度触觉闭环",
  "source_window": "arXiv 周三上新批次 (12/04–12/08) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.09718",
      "title": "DexWAM: Learning General Dexterous World Action Model from Egocentric Human Data",
      "authors_short": "Ruowen Zhao, Rongxu Cui, Jingrui Pang, Zuyan Liu, Jiangfeng Liu, Hengkai Tan, Jun Zhu 等",
      "affiliation": "清华大学 · 生数科技 (ShengShu)",
      "route": "灵巧与跨本体",
      "verdict_title": "5万小时人手视频预训灵巧WAM：未见场景OOD翻4.5倍",
      "pain": "高自由度灵巧手真机遥操作极贵难扩量；直接拿野生第一视角人手视频预训，又会因头动抖动和腕部视角缺失导致迁移崩塌。",
      "bet": "建过滤-重定向-对齐-分层标注管线攒出5万小时规范人手数据，引入相机外参Token解耦头动，再配50%腕视角Dropout与训练期RTC。",
      "io_spec": "头+双腕RGB+指令+相机外参Token → 三阶段视频/动作双专家DiT 10步共去噪 → 双臂+双20-DoF灵巧手动作块",
      "fig_path": "issues/media/2026-12-10/2612.09718.png",
      "fig_guide": "看图：左为5万小时人手数据管线，中示三阶段渐进人机迁移，右示四类真机实测全面碾压π0.5与OpenWAM-α。",
      "grounding": "天机双臂+双20-DoF无极灵巧手真机 (叠杯100%/喷花90%/翻盒45%/抓管70%/分拣65% · OOD均值53.3% vs 11.7% · HF +27)",
      "code_status": "项目页与代码已开",
      "abs_url": "https://arxiv.org/abs/2612.09718",
      "pdf_url": "https://arxiv.org/pdf/2612.09718",
      "code_url": "https://github.com/zhaorw02/DexWAM",
      "project_url": "https://zhaorw02.github.io/DexWAM/"
    },
    {
      "arxiv_id": "2612.13193",
      "title": "Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents",
      "authors_short": "Yunze Liu, Jing Wang, Jin Cao, Haonan Ge, Yuke Zhu, Linxi \"Jim\" Fan, Song Han, Han Cai 等",
      "affiliation": "NVIDIA",
      "route": "自改进 · RSI",
      "verdict_title": "预训-凝练-后训统一Harness：不动权重跨模型与真机YAM",
      "pain": "面向单任务演进的机器人脚手架易退化成零散脚本，执行慢、API费高，换个底座模型或新任务便得重头再调。",
      "bet": "锁死大模型权重，让编码代理三段自进化：跨任务预训共享策略工具库，凝练成原生技能API，再在目标任务或实转仿中做后训。",
      "io_spec": "头腕RGB+本体+指令 → 冻结LLM调用凝练原生技能(含感知/运动/核验与恢复) → 闭环双臂机械臂动作",
      "fig_path": "issues/media/2026-12-10/2612.13193.png",
      "fig_guide": "看图：上示Robota-Harness跨四平台原生工具调用，下示RoboDojo提速1.49×、跨模型迁移与真机YAM麻将杠牌。",
      "grounding": "双臂YAM真机实测(麻将杠牌/Logo拼装) · RoboDojo Opus 9.1%→49.4%(省费45.5%) · 零改迁GPT-6.2 Astra 65.3% / LIBERO 80%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.13193",
      "pdf_url": "https://arxiv.org/pdf/2612.13193",
      "project_url": "https://robota-ai.github.io/robota-rsi/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.07966",
      "title": "A Simple World Action Model",
      "authors_short": "Haodong Li, Shaoteng Liu, Wei Huang, Tianyu Wang, Xiaojuan Qi, Yukang Chen, Zhe Lin, Manmohan Chandraker 等",
      "affiliation": "加州大学圣迭戈分校 (UCSD) · Adobe",
      "route": "World Model · WAM",
      "verdict_title": "砍掉未来想象与去噪：冻结视觉+L1单步5.7ms赢传送带",
      "pain": "主流WAM叠满视觉微调、未来视频想象与多步扩散去噪，推理延迟动辄百毫秒，面对动态移动目标根本追不上节拍。",
      "bet": "提出极简配方FAR：完全冻结通用预训视觉编码器提取多层特征，单次前向用纯L1损失直出动作块，训练推理均不做未来想象。",
      "io_spec": "当前RGB+任务ID → 冻结预训视觉多层特征+AdaLN动作Transformer单步直出 → L1回归动作块",
      "fig_path": "issues/media/2026-12-10/2612.07966.png",
      "fig_guide": "看图：(A)重型WAM多步去噪对比(B)FAR单步直出，(C)LIBERO 98.5%/RoboTwin 93.0%精度-延迟帕累托前沿。",
      "grounding": "Unitree G1 真机6cm/s传送带动态抓杯60% vs FastWAM/π0.5 0% · LIBERO 98.5% / RoboTwin 93.0% · H100 5.7ms · HF +12",
      "code_status": "项目页与代码已开",
      "abs_url": "https://arxiv.org/abs/2612.07966",
      "pdf_url": "https://arxiv.org/pdf/2612.07966",
      "code_url": "https://github.com/adobe-research/ASimpleWAM",
      "project_url": "https://haodong2000.github.io/FAR/"
    },
    {
      "arxiv_id": "2612.07734",
      "title": "LiteVA: A Compact Task-Conditioned Vision-Action Policy for Real-Time Industrial Manipulation",
      "authors_short": "Bo Zhan, Junhao Tan, Rouru Ruan, Heshuai Li, Dongxu Zhou, Wenhai Hu, Weihao Yu 等",
      "affiliation": "杰克科技 · 艾图具身 · 北京大学 · 纽约大学",
      "route": "端到端 VLA",
      "verdict_title": "9.54M极简工业策略：Orin 14.2ms、胜SmolVLA 48.2点",
      "pain": "工业工位任务早由上游调度定好，十亿级VLA却把绝大多数算力耗在冗余语言理解上，端侧卡顿且难以塞进边缘盒子。",
      "bet": "用离散任务ID替代自由语言，拿3.39M预训ConvNeXt V2 Atto保留多视角空间Token，接前缀MoT融合与本体先验流匹配。",
      "io_spec": "多视角RGB+离散任务ID+本体状态 → ConvNeXt V2 Atto+前缀MoT流匹配 → 14.2ms生成50步动作块",
      "fig_path": "issues/media/2026-12-10/2612.07734.png",
      "fig_guide": "看图：左对比VLA重语言底座与LiteVA任务ID直通架构，右示9.54M参数在RoboTwin 2.0达78.5%领跑各基线。",
      "grounding": "Franka FR3真机4任务67/100 vs SmolVLA 50/100 · RoboTwin 78.5%(+48.2点·少47×参数) · Orin TRT 14.2ms · HF +28",
      "code_status": "代码已开",
      "abs_url": "https://arxiv.org/abs/2612.07734",
      "pdf_url": "https://arxiv.org/pdf/2612.07734",
      "code_url": "https://github.com/aitu-tech/LiteVA"
    },
    {
      "arxiv_id": "2612.12289",
      "title": "AgentMimic: Cross-Embodiment Transfer for Humanoid Whole-Body Control with Agentic Weight Editing",
      "authors_short": "Jason Chen, Toan Nguyen, Yue Wang, Daniel Seita",
      "affiliation": "南加州大学 (USC)",
      "route": "灵巧与跨本体",
      "verdict_title": "零梯度零GPU手改权重：4个LLM代理把G1策略直迁真机H2",
      "pain": "全身运动追踪策略强绑定单台人形的腿长与质量分布，换一台新构型机器人往往要重攒运动数据并耗费大量GPU重训。",
      "bet": "不跑反向传播，组网络/研究/编辑/实转仿4个LLM代理闭环：先仿真探明各层机理，直接写权重补丁并经随机物理压力测试迭代。",
      "io_spec": "源G1预训WBC权重+目标H2模型 → 四代理仿真探究/权重直改/抗扰验证闭环 → 目标人形可部署全身策略",
      "fig_path": "issues/media/2026-12-10/2612.12289.png",
      "fig_guide": "看图：四代理闭环流——(1)选层、(2)MuJoCo验证机理假设、(3)生成权重编辑、(4)延迟随机物理压测反馈。",
      "grounding": "Unitree H2真机实测 · SONIC由G1直迁H2归一化回报0.16→0.80(胜H2原训TRACE 0.76) · 67,953动作验证且扩至R1/T1",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.12289",
      "pdf_url": "https://arxiv.org/pdf/2612.12289",
      "project_url": "https://agentmimic.github.io/"
    },
    {
      "arxiv_id": "2612.13532",
      "title": "Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation",
      "authors_short": "Moyang Liu, Chen Gao, Yuhang Zheng, Yujie Zang, Shuicheng Yan, Si Liu, Wenchao Ding 等",
      "affiliation": "北航 · 新加坡国立 · TARS · 复旦 · 中科院自动化所",
      "route": "力控与触觉",
      "verdict_title": "3.2万条触觉库+三尺度闭环WAM：实时触觉直调下块去噪",
      "pain": "传统视触觉闭环只在执行端做高频微调，实时接触误差传不回下一块动作生成，导致新动作块与刚修完的状态反复打架。",
      "bet": "发32,081条含失败恢复的TouchAtlas数据集；推三尺度TouchCompass：慢WAM共测视触动，快模块瞬纠，中层聚合交互态调下块去噪。",
      "io_spec": "外/腕RGB+实时触觉+指令 → 慢WAM+中层交互态调去噪+快触觉残差纠偏 → 接触敏感双闭环动作",
      "fig_path": "issues/media/2026-12-10/2612.13532.png",
      "fig_guide": "看图：左为TouchAtlas 105任务26类接触，中示三尺度实时触觉闭环调制，右示8项真机均分73.75全面领先。",
      "grounding": "xArm 7 + Robotiq 2F-85 + Xense触觉8项真机任务 (均分73.75超强基线+23分 · 加TouchAtlas预训升至79.75)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.13532",
      "pdf_url": "https://arxiv.org/pdf/2612.13532",
      "project_url": "https://bl9cksheep.github.io/touch-in-the-loop/"
    },
    {
      "arxiv_id": "2612.12774",
      "title": "Forget-Me-Not: Long-horizon Visual Memory for Humanoid Control with Large-Scale Reinforcement Learning",
      "authors_short": "Nico Bohlinger, Jan Peters, Carmelo Sferrazza",
      "affiliation": "达姆施塔特工业大学 · Amazon FAR",
      "route": "灵巧与跨本体",
      "verdict_title": "注意力淘汰视觉长记忆：G1过梅花桩等30秒盲倒走不踏空",
      "pain": "人形感知RL通常只看当前帧或不足一秒短史，FIFO固定滑窗一遇长时间等待或抱箱遮挡，就把身后地形彻底忘光。",
      "bet": "10Hz Transformer-XL改按累积注意力得分淘汰旧记忆，配里程计网络给每条记忆打位姿标签，辅以特权高程预测头塑形特征。",
      "io_spec": "10Hz前视深度图+50Hz本体/指令 → 注意力淘汰长记忆+里程计位姿标签+50Hz残差头 → 全身PD关节目标",
      "fig_path": "issues/media/2026-12-10/2612.12774.png",
      "fig_guide": "看图：左示G1过桩等待30秒后盲倒走过不可见梅花桩，右示抱箱挡住前视深度镜头仍凭记忆安全返程。",
      "grounding": "Unitree G1板载算力真机实测 (无箱过桩等待返程5/5 · 抱大小箱盲返 · 588.5秒近10分钟杂乱环境追踪抑漂)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.12774",
      "pdf_url": "https://arxiv.org/pdf/2612.12774",
      "project_url": "https://forget-me-not-rl.github.io/"
    },
    {
      "arxiv_id": "2612.12927",
      "title": "Structured Experience Distillation for VLA Self-Improvement",
      "authors_short": "Yuchen Yang, Yue Wu, Shilin Zhang, Wenhao Wu, Xinyi Xie, Pichao Wang, Zhi Wang 等",
      "affiliation": "南京大学 · 宁波大学 · NVIDIA · 阿德莱德大学 · 澳国立",
      "route": "自改进 · RSI",
      "verdict_title": "MCTS多样搜索+Q值加权蒸馏：4B小VLA三轮反超27B 6.7点",
      "pain": "VLA自改进若只采同质成功轨并均匀模仿，会锁死单一行为模式，且忽视同一状态下不同成功动作的优劣差异。",
      "bet": "用强分支探索MCTS采多样成功轨并记录同态备选动作经验Q值，再按Q值加权原生监督损失蒸馏策略，并用新Q评估器迭代搜树。",
      "io_spec": "多视角RGB+指令 → MCTS搜索与Q评估器收集结构化经验 → Q值加权原生监督蒸馏出直出VLA策略",
      "fig_path": "issues/media/2026-12-10/2612.12927.png",
      "fig_guide": "看图：(a)常规同质采样+均匀模仿遇新初态易败，(b)StED保多样成功解并按动作价值加权蒸馏提升泛化。",
      "grounding": "AgileX PiPER-X双臂6项真机任务38.3%→57.8%(+19.5点) · RoboTwin +8.1点 · EB-Habitat 4B三轮反超27B +6.7点",
      "code_status": "代码已开",
      "abs_url": "https://arxiv.org/abs/2612.12927",
      "pdf_url": "https://arxiv.org/pdf/2612.12927",
      "code_url": "https://github.com/NJU-RL/StED"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "端侧轻量派反攻重型VLA/WAM：固定工位真需要十亿语言壳？",
      "platform_source": "公开检索聚合（知乎 / 小红书 / 36kr）",
      "heat_label": "端侧实时性激辩",
      "hot_take": "知乎与小红书工程帖直言“大模型给了眼睛，轻量化端侧才决定能否出厂”，吐槽百毫秒推理在动态抓取与边缘算力盒上根本撑不起30Hz闭环。",
      "sober_note": "内参冷思考：今日 LiteVA(9.54M/14.2ms/HF+28) 砍语言换任务ID、FAR(5.7ms) 砍未来想象与去噪，外加 vla-hip 跑通AMD核显，正把实时底座打实。",
      "source_url": "https://arxiv.org/abs/2612.07734"
    },
    {
      "topic_title": "人手视频预训练+WAM合流：灵巧手能否绕开天价遥操作？",
      "platform_source": "公开检索聚合（小红书 / GitHub / 36kr）",
      "heat_label": "人手数据破局",
      "hot_take": "开源社群热议“VLA+WAM+灵巧手”铁三角，同时质疑纯靠真机遥操作烧钱难出Scaling Law，焦点转向海量第一视角人手视频能否跨越域差。",
      "sober_note": "内参冷思考：今日 DexWAM 用5万小时精洗人手视频加相机Token与腕Dropout把OOD翻4.5倍，TouchAtlas再补3.2万条接触失败恢复，数据范式正分层成型。",
      "source_url": "https://arxiv.org/abs/2612.09718"
    },
    {
      "topic_title": "具身自改进三条路线正面交锋：改脚手架、改权重还是蒸馏树？",
      "platform_source": "公开检索聚合（InfoQ / 开发者社区）",
      "heat_label": "RSI 三路竞速",
      "hot_take": "社区讨论从单一微调转向系统级Harness工程与零梯度适应，一方面赞叹冻结权重也能大幅提效，另一方面担忧真机反复试错损耗硬件、重度依赖仿真重置。",
      "sober_note": "内参冷思考：今日三篇同台对照极佳——Robota-RSI凝练统一Harness跨机迁移，AgentMimic用LLM直接改写G1→H2权重，StED把MCTS价值蒸馏回小VLA。",
      "source_url": "https://arxiv.org/abs/2612.13193"
    },
    {
      "topic_title": "HF Daily Papers 风向：RSI/Harness 霸榜，轻量与灵巧紧随",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +70 / +65 / +28 / +27",
      "hot_take": "今日 HF 榜单被递归自改进与脚手架话题刷屏：Armil(+70)、RSI-Exam 1.0(+70) 与 HarnessTax(+65) 稳居前四，具身侧 LiteVA(+28) 与 DexWAM(+27) 领跑。",
      "sober_note": "内参冷思考：同期 ReViSE(+14) 与极简 WAM FAR(+12) 也进榜单，说明社区一边追通用自改进范式，一边用真机延迟与效率指标给重架构祛魅。",
      "source_url": "https://huggingface.co/papers/2612.07734"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.13474",
      "route": "自改进 · RSI",
      "title": "CoEvoDAgger: A Self-Improving Agentic DAgger Framework for Robot Manipulation",
      "affiliation_or_authors": "北京大学 · QYRO · UC Berkeley (Hangtian Hu · Hao Dong 等)",
      "one_liner": "可逆探索树与交还机制共进化代理教师与π0.5学生，降API费12.6%并护旧技不退化",
      "abs_url": "https://arxiv.org/abs/2612.13474"
    },
    {
      "arxiv_id": "2612.13120",
      "route": "端到端 VLA",
      "title": "vla-hip: Real-Time Vision-Language-Action Inference on an AMD APU with HIP Kernels and Reference-Gated Numerics",
      "affiliation_or_authors": "Alex He · Andy Luo",
      "one_liner": "开源HIP引擎在AMD核显8060S跑11款VLA/WAM，比ROCm快1.7–3.7×、G1延迟腰斩至65ms",
      "abs_url": "https://arxiv.org/abs/2612.13120"
    },
    {
      "arxiv_id": "2612.01887",
      "route": "端到端 VLA",
      "title": "ReViSE: From Expert Intervention to Corrective Visual Supervision for Iterative Policy Improvement",
      "affiliation_or_authors": "AgiBot World (Xiaoya Lu · Guanghui Ren 等 · HF +14)",
      "one_liner": "用VLM离线把失败轨迹转纠错VQA与动作共训，LIBERO-PRO+8.4%、真机零售+11.73%",
      "abs_url": "https://arxiv.org/abs/2612.01887"
    },
    {
      "arxiv_id": "2612.12764",
      "route": "灵巧与跨本体",
      "title": "Motion2Force: Motion-Conditioned Interaction-Force Augmentation for Humanoid Whole-Body Control",
      "affiliation_or_authors": "Dixuan Jiang · Weitao Zhang · Wei Gao · Shaqi Luo 等",
      "one_liner": "无需建物体模型按动量与足撑生成可行手力增强，35kg G1真机推130kg、拉168kg、抱4kg箱",
      "abs_url": "https://arxiv.org/abs/2612.12764"
    },
    {
      "arxiv_id": "2612.13510",
      "route": "力控与触觉",
      "title": "Contact-Informed Visuomotor Interface: Learning Force-Vision Fusion in Image Space for Contact-Rich Manipulation",
      "affiliation_or_authors": "Chenxi Liu · Haorun Jia · Guoshai Yang · Feng Wang · Chenyu Liu",
      "one_liner": "把六维力矩蒸馏成RGB图像残差零改架构复用，真机π0稳涨+20.0点、DP涨+18.3点",
      "abs_url": "https://arxiv.org/abs/2612.13510"
    },
    {
      "arxiv_id": "2612.12567",
      "route": "端到端 VLA",
      "title": "Task-Level Compute Energy of Asynchronous VLA Execution: A Preregistered Real-Robot Study",
      "affiliation_or_authors": "Ruiyang Zhang · Tinghua Zhang · Wu Yuan",
      "one_liner": "Jetson Thor+SO101预注册246组实测：异步π0.5首过省电20%，但17%超时吃掉半数能耗",
      "abs_url": "https://arxiv.org/abs/2612.12567"
    },
    {
      "arxiv_id": "2612.11989",
      "route": "灵巧与跨本体",
      "title": "HumanoidDojo: A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks",
      "affiliation_or_authors": "Erxin Guo · Cewu Lu · Liang Lin · Tianmiao Wang · Shuo Yang 等",
      "one_liner": "40主任务+20-DoF灵巧+8触觉+4真机与分阶段进度评测，系统摸底VLA/WAM/代理基线",
      "abs_url": "https://arxiv.org/abs/2612.11989"
    },
    {
      "arxiv_id": "2612.13192",
      "route": "World Model · WAM",
      "title": "GraphGit: A Robotic Manipulation System with Scene-Graph Memory and Checkable World Modeling",
      "affiliation_or_authors": "Xin Long · Yue Cao · Xueqian Wang · Bokui Chen 等",
      "one_liner": "把场景变化记成带归因的Git提交树配可核验世界模型，Piper X真机计数与永久性胜π0.5",
      "abs_url": "https://arxiv.org/abs/2612.13192"
    }
  ]
});
