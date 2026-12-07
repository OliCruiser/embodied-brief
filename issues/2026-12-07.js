window.__registerBriefIssue && window.__registerBriefIssue("2026-12-07", {
  "date": "2026-12-07",
  "issue_no": "NO.09 · 2026.12.07",
  "editor_headline": "零演示视觉迁移VLA，8B代理真机验证式纠错快8倍",
  "editor_deck": "今日 8 篇精选与 8 条快讯：RCVA 与 ActiveMoMa 领衔，UA-WAM、DC-HIL+VRA、R²RL 与 ToolCraft 齐发。",
  "route_focus": "零演示视觉增广 VLA / 验证式主动恢复与步级记忆 / 跨灵巧手统一 WAM / 真机残差与在线 RL",
  "source_window": "arXiv 近期精选 (12/01–12/03 批次) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.03293",
      "title": "RCVA: Reality-Consistent Visual Augmentation for Trajectory-Compatible Task Transfer and Instruction Grounding in VLA Models",
      "authors_short": "Shijie Zhou, Zhuoxin Liu, Bin Zhu, Jingjing Chen, Yu-Gang Jiang",
      "affiliation": "复旦大学可信具身智能研究院 · 新加坡管理大学 (SMU)",
      "route": "端到端 VLA",
      "verdict_title": "物理一致图编辑免采新演示：杂乱三物真机冲87.5%",
      "pain": "VLA 每换新物体或指令都要重采昂贵真机演示，直接套图编辑模型会造出穿模悬空伪影，多物体场景也常走捷径抓错。",
      "bet": "保留源轨迹动作、用图编辑替换物体并加物理与相机域精修；配解耦对比指令接地辅助头训 VLM 主干，推理期丢弃零增负。",
      "io_spec": "单任务源轨迹+目标物体参考图 → 物理/域精修合成数据+DCIG训VLA → 多目标真机操作",
      "fig_path": "issues/media/2026-12-07/2612.03293.png",
      "fig_guide": "看图：左从源任务方块换香蕉篮保轨迹合成，右实测单物体均超70%、杂乱三物π0.5从34.7%飙至87.5%。",
      "grounding": "Franka FR3 真机实测 (零目标演示三新任务均>70% · 三物杂乱 π0.5 34.7%→87.5% / OpenVLA-OFT 16.7%→75.0%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.03293",
      "pdf_url": "https://arxiv.org/pdf/2612.03293"
    },
    {
      "arxiv_id": "2612.03729",
      "title": "ActiveMoMa: Distilling Verified Active Recovery for Efficient Agentic Mobile Manipulation",
      "authors_short": "Lin Qian, Yuehao Huang, Xinhai Li, Chenjia Bai, Xuelong Li 等",
      "affiliation": "中国电信人工智能研究院 (TeleAI) · Gamma Robotics · 曼大 · 浙大 · 上交",
      "route": "Agentic · Harness",
      "verdict_title": "仿真存档实跑纠错再蒸馏：8B移动代理快8倍稳迁真机",
      "pain": "把云端前沿大模型蒸馏给本地小模型做移动操作时，老师没实跑就口头指点，导致学生遇死局疯狂硬试同一失败目标。",
      "bet": "在学生失败的仿真存档点实跑多组候选重试，能救回标重试与参数、全败则标重规划目标，让 8B 模型学会主动放弃绕路。",
      "io_spec": "RGB相机观测+工具实测回报 → 8B主动恢复代理判重试或改目标 → 跨房抓取与放置",
      "fig_path": "issues/media/2026-12-07/2612.03729.png",
      "fig_guide": "看图：上排仿真验证蒸馏经Qwen3-VL-8B零样本迁Astribot S1真机，下排决策1.65s快8×、不可救重规划54%。",
      "grounding": "真机+仿真 (BEHAVIOR-1K 未见任务 72.4% 追平教师 · RTX 5090 1.65s/步 · 零样本迁 Astribot S1 省时 40%)",
      "code_status": "代码、权重与数据集已开",
      "abs_url": "https://arxiv.org/abs/2612.03729",
      "pdf_url": "https://arxiv.org/pdf/2612.03729",
      "code_url": "https://github.com/Gamma-Robot/ActiveMoMa",
      "project_url": "https://activemoma.github.io/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.03374",
      "title": "UA-WAM: Unified Action Representation For World Action Model",
      "authors_short": "Dong Fang, Youjun Wu, Feixuan Huang, Yunlong Wang, Yuanxin Zhong 等",
      "affiliation": "复旦大学 · 合工大 · 东南大学 · 北邮 · Rimbot",
      "route": "World Model · WAM",
      "verdict_title": "异构灵巧手共享编码码本：跨手重建误差直降99%",
      "pain": "灵巧手自由度、关节序与单位各不相同，跨本体方法还要每只手单训编解码器，真实多手与人手数据根本拼不到一起训 WAM。",
      "bet": "用统一 22 自由度手模对齐人手与多款机械手，再用全共享编解码与分解码本 UniDexTok 把状态离散化，接入 OpenWAM-α 共训。",
      "io_spec": "腕部/第三视角RGB-D+规范化手态 → UniDexTok统一离散码+OpenWAM-α → 未来视频与动作",
      "fig_path": "issues/media/2026-12-07/2612.03374.png",
      "fig_guide": "看图：上排46.1M帧覆盖多手与人手、MPJAE/MPJPE降约99%，下排先预训统一状态分词器再后训WAM。",
      "grounding": "真机实测 (46.1M真实手帧 · 误差降99% · Wuji/LinkerHand L6/O6 三手八任务均率 61% vs 53%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.03374",
      "pdf_url": "https://arxiv.org/pdf/2612.03374"
    },
    {
      "arxiv_id": "2612.05206",
      "title": "Dual-Channel Human Intervention Learning and Variable Residual Authority for Frozen-VLA Residual RL",
      "authors_short": "Shohei Kamiguchi, Fabio Cuccaro, Cristian C. Beltran Hernandez, Masashi Hamaya",
      "affiliation": "OMRON SINIC X (东京)",
      "route": "端到端 VLA",
      "verdict_title": "单卡冻结VLA人工介入三吃：插销真机20%拉到80%",
      "pain": "单卡在线微调大 VLA 算力吃不消，冻结主干挂残差 RL 又常把人工接管当普通回放数据，且残差幅度边界全靠拍脑袋手调。",
      "bet": "让每次人工接管同步流向三处：按原提案投影监督残差 Actor、压低接管前失误动作 Critic 值、并按超界频次自动学残差边界。",
      "io_spec": "双目RGB+末端位姿+冻结π0.5提案 → 可变边界残差生成+Critic择优(人工三路更新) → 10Hz执行",
      "fig_path": "issues/media/2026-12-07/2612.05206.png",
      "fig_guide": "看图：上排人工接管同步驱动Actor投影、Critic降权与边界β学习，下排UR5e三真机任务大涨至65–80%。",
      "grounding": "UR5e 真机单卡在线实测 (冻结 π0.5：抓块 34.3%→65.7% · 按杆 6.7%→70.0% · 插销 20.0%→80.0%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.05206",
      "pdf_url": "https://arxiv.org/pdf/2612.05206"
    },
    {
      "arxiv_id": "2612.02847",
      "title": "Replay and Reinforce: Reusing One Demonstration to Learn Cross-Object Contact-Rich Manipulation",
      "authors_short": "Chengyandan Shen, Wilbert Peter Empleo, Iñigo Iturrate",
      "affiliation": "南丹麦大学 (SDU Robotics)",
      "route": "力控与触觉",
      "verdict_title": "两条演示半小时真机RL：不确定度Q门跨物体精操90%+",
      "pain": "开盖、插拔等接触密集任务换个刚度或公差略异的新物体，原演示直接回放就撞歪卡死，重新采几十条真机演示又太费人工。",
      "bet": "把单条源演示当常驻回放策略，每步用集成 Critic 不确定度 Q 门在回放动作与在线 RL 间择优，前期借力、后期脱轨适应。",
      "io_spec": "单条源演示轨迹+实时力矩/位姿状态 → 不确定度Q门择优回放或RL动作 → 跨物体接触精操",
      "fig_path": "issues/media/2026-12-07/2612.02847.png",
      "fig_guide": "看图：左用单条开盖演示驱动Q门在回放与RL间切换，右在UR5e仅10–30分钟真机驯服不同刚度硬盒。",
      "grounding": "UR5e+Robotiq 真机实测 (2条源演示学会5项接触任务 · 10–30分钟在线训练达 90%–100%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.02847",
      "pdf_url": "https://arxiv.org/pdf/2612.02847",
      "project_url": "https://impala-shen.github.io/r2rl-project/"
    },
    {
      "arxiv_id": "2612.03794",
      "title": "Beyond Hitting: Learning Diverse Humanoid Badminton Skills with Targeted Return Control",
      "authors_short": "Chenhao Liu, Ningyuan Tian, Leyun Jiang, Yu Zhang, Xiaoyu Ren 等",
      "affiliation": "斐波科技 (Phybot Technology)",
      "route": "灵巧与跨本体",
      "verdict_title": "2分44秒参考动作训出人形羽毛球：定点回球连打超40拍",
      "pain": "人形打羽毛球不仅要 0.7 秒内满场截球，还得按来球与目标落点灵活切换高远/正反手，硬切空间边界或纯 PPO 根本打不了多拍。",
      "bet": "用三组对抗运动先验软引导高球、正手与反手风格，学任务条件选技器替代硬边界，并用退火课程直接把落点指令喂给全身策略。",
      "io_spec": "来球轨迹+目标落区+全身本体状态 → 价值选技器挑击球风格+条件全身策略 → 24-DoF击球步法",
      "fig_path": "issues/media/2026-12-07/2612.03794.png",
      "fig_guide": "看图：真机频闪连拍呈现(a)人机多拍拉锯 (b)高球/正反手多招切换 (c)大步法覆盖与(d)全身协调挥拍。",
      "grounding": "24-DoF 人形真机实测 (4.4m×4.4m 拦截域 · 2分44秒参考动作 · 与三人连打均超 40 拍/均值 11 拍)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.03794",
      "pdf_url": "https://arxiv.org/pdf/2612.03794",
      "project_url": "https://beyond-hitting.github.io"
    },
    {
      "arxiv_id": "2612.04995",
      "title": "ToolCraft: Learning State-Changing Manipulation Skills For Robotic Tool Use",
      "authors_short": "Priyanka Mandikal, Shivin Dass, Roberto Martín-Martín, Kristen Grauman",
      "affiliation": "得克萨斯大学奥斯汀分校 (UT Austin)",
      "route": "灵巧与跨本体",
      "verdict_title": "把切削压泥拆成“在哪+怎么动”：人手视频起手真机微调",
      "pain": "切菜、削皮、压泥要反复改变物体物理形态，同一条轨迹切软香蕉行、切硬胡萝卜就卡刀，直接在 6D 空间试错探索效率极低。",
      "bet": "把工具使用拆成空间落点与复用交互原语并压进低维技能流形，无监督提炼代表模式，部署时由粗到细试探几下即可适配新物体。",
      "io_spec": "全局场景+局部物体图 → 分解落点与技能流形采样(部署期粗到细探索) → 连续工具状态改变",
      "fig_path": "issues/media/2026-12-07/2612.04995.png",
      "fig_guide": "看图：左从切/削/压演示学紧凑工具技能流形与典型模式，右在Franka Panda真机快速探索并跨位置复用。",
      "grounding": "真机+ToolCraftBench (Franka Panda 从人手视频初始化再交互精修 · 零样本跨刀具几何稳超 ACT/BC)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.04995",
      "pdf_url": "https://arxiv.org/pdf/2612.04995",
      "project_url": "https://vision.cs.utexas.edu/projects/toolcraft"
    },
    {
      "arxiv_id": "2612.05148",
      "title": "CARE-VLA: Context-Aware Retrieval of Execution Experience for Agentic VLA Planning",
      "authors_short": "Wei Wang, Lei Jia, Yang Luo, Guang Dai, Jingdong Wang, Mengmeng Wang 等",
      "affiliation": "SGIT AI · 西安交大 · 哈工大 · 西工大 · 百度 · 浙工大",
      "route": "Agentic · Harness",
      "verdict_title": "步级图文记忆卡免训外挂：真机超Harness VLA 11.7点",
      "pain": "现有 Agentic VLA 把整条任务轨迹写成纯文本总结塞给规划器，不仅对不上当前一步的视觉死局，冗余历史还容易把规划器带偏。",
      "bet": "建只读步级多模态经验库，把每次原语执行绑定前后画面与成败；决策边界按语境与视觉融合重排，只塞 3 条多样记忆卡进上下文。",
      "io_spec": "当前画面+任务与前序原语语境 → 步级多模态检索生成3条Memory Card → 冻结规划器与VLA",
      "fig_path": "issues/media/2026-12-07/2612.05148.png",
      "fig_guide": "看图：对比(a)纯VLA与(b)文本记忆Agentic VLA在空抓处翻车，(c)CARE-VLA靠步级图检索先调位再抓稳。",
      "grounding": "真机+仿真 (LIBERO-Pro 80.3%/+8.1pp · RoboTwin C2R 61.6%/+3.6pp · Franka FR3 真机 85.0% vs 73.3%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.05148",
      "pdf_url": "https://arxiv.org/pdf/2612.05148"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "VLA 真机适应卷向“不动主干”：数据增广与残差 RL 成共识",
      "platform_source": "公开检索聚合（小红书 / 知乎 / 36kr）",
      "heat_label": "VLA 后训练",
      "hot_take": "工程师普遍反馈：离线纯模仿学习已撞天花板，全量微调大 VLA 既烧卡又忘旧技，圈内正全面转向合成增广、优势条件与冻结主干挂轻量残差 RL。",
      "sober_note": "内参冷思考：今天三篇真机工作正好切开三条低成本路径——RCVA 改图保轨迹、DC-HIL+VRA 单卡榨干人工接管、R²RL 靠 Q 门复用单条旧演示。",
      "source_url": "https://arxiv.org/abs/2612.03293"
    },
    {
      "topic_title": "Agentic Harness 告别盲试错：社区紧盯失败恢复与步级记忆",
      "platform_source": "公开检索聚合（知乎 / 开发者社区）",
      "heat_label": "Harness 演进",
      "hot_take": "随着 Harness VLA 与 RoboHarness 走红，讨论焦点已从“要不要加编排壳”转向“抓空卡死后怎么不陷入死循环”，整段文本日志被吐槽太粗太慢。",
      "sober_note": "内参冷思考：ActiveMoMa 用仿真存档实跑教 8B 代理学会果断放弃，CARE-VLA 把记忆切到步级图文卡，编排层正从粗糙提示词走向可验证工程。",
      "source_url": "https://arxiv.org/abs/2612.03729"
    },
    {
      "topic_title": "灵巧手跨本体破局“数据孤岛”：硬件收敛后拼统一动作表征",
      "platform_source": "公开检索聚合（小红书 / 知乎 / 36kr）",
      "heat_label": "跨本体灵巧手",
      "hot_take": "社群热议 2026 灵巧手自由度已向 20–25 DoF 收敛且价格下探，但各家关节定义与 SDK 割裂仍是最大拦路虎，跨手数据复用率极低。",
      "sober_note": "内参冷思考：UA-WAM 用统一手模与共享码本把多款真实灵巧手与人手压进同一套词表，跨手误差直降 99%，正中工业界最痛的数据互通命门。",
      "source_url": "https://arxiv.org/abs/2612.03374"
    },
    {
      "topic_title": "HF 社区高票风向：单步指向决策、异构训练加速与经验自进化",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +13 / +7 / +4 / +3",
      "hot_take": "今日 HF Daily 具身相关榜单干货集中：ReadPoint(+13) 让小 VLM 单次前向出指向概率图，ViewNeXt(+7) 精控视频视角，EmbodiEvo(+3) 推经验图自进化。",
      "sober_note": "内参冷思考：搭配 LoongForge-Embodied(+3) 把异构 VLA/WAM 训练吞吐拉高至 4.38×，社区正同步补齐端侧低延迟、训练基建与长期经验闭环。",
      "source_url": "https://huggingface.co/papers/2611.38866"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.03276",
      "route": "自改进 · RSI",
      "title": "EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents",
      "affiliation_or_authors": "xpeng-robotics (Zhifeng Gu · Wenwei Zhang · Yixiao Ge · Bing Wang 等)",
      "one_liner": "组合经验图驱动状态接地经验组合与联合演化，三大基准稳超强基线 5.7–10 点",
      "abs_url": "https://arxiv.org/abs/2612.03276"
    },
    {
      "arxiv_id": "2612.05318",
      "route": "World Model · WAM",
      "title": "Taming First-Order Gradients in Differentiable World Models for Agile Humanoid Control",
      "affiliation_or_authors": "Han Yu · Yubiao Ma",
      "one_liner": "29-DoF G1 一阶世界模型梯度提纯，算力省约 3 倍且运动学误差降 23–34%",
      "abs_url": "https://arxiv.org/abs/2612.05318"
    },
    {
      "arxiv_id": "2612.04860",
      "route": "灵巧与跨本体",
      "title": "QLIMB: End-to-End Whole-Body Control for Quadruped Loco-Manipulation and Balance on Complex Terrains",
      "affiliation_or_authors": "Quancheng Qian · Peng Zhai · Mingyu Liu · Lihua Zhang 等",
      "one_liner": "潜在信念混合解耦移动与操作估计，小尺寸四足机械臂复杂地形真机稳健控制",
      "abs_url": "https://arxiv.org/abs/2612.04860"
    },
    {
      "arxiv_id": "2612.03777",
      "route": "端到端 VLA",
      "title": "Where Should VLA Policies Take Over? Learning Capability Regions for Handoff State Selection",
      "affiliation_or_authors": "Xu Han · Ziyi Liu · Xin Liu · Zhijun Li 等",
      "one_liner": "学能力区域为冻结 VLA 挑交接位姿，π0.5/OpenVLA-OFT/GR00T 全任务稳涨",
      "abs_url": "https://arxiv.org/abs/2612.03777"
    },
    {
      "arxiv_id": "2612.04960",
      "route": "力控与触觉",
      "title": "FINEST: A Benchmark for Submillimeter Robotic Insertion with Exploratory Demonstrations and Force Feedback",
      "affiliation_or_authors": "Pengwei Zhang · Fang Deng · Ce Hao · Long Cheng 等",
      "one_liner": "亚毫米精密插拔基准实证：探索演示与力反馈互补降载，真机增益同步复现",
      "abs_url": "https://arxiv.org/abs/2612.04960"
    },
    {
      "arxiv_id": "2612.05026",
      "route": "灵巧与跨本体",
      "title": "HuGEM: A Humanoid Manipulation Dataset with Paired Goal- and Execution-Level Instructions",
      "affiliation_or_authors": "Yeongjae Choi · Woo-han Yun · Jaeho Shin · ByungOk Han 等",
      "one_liner": "33,365 条双粒度真机人形数据集，揭露高完成率策略仍常无视执行细节指令",
      "abs_url": "https://arxiv.org/abs/2612.05026"
    },
    {
      "arxiv_id": "2611.38866",
      "route": "Agentic · Harness",
      "title": "Small Vision-Language Models Are Fast Self-Checking Pointing Decision Models",
      "affiliation_or_authors": "HyperCLOVA X (Geewook Kim)",
      "one_liner": "把数字坐标读成单次前向概率图，小 VLM 指向快 2.4–2.8× 且自带拒答自检",
      "abs_url": "https://arxiv.org/abs/2611.38866"
    },
    {
      "arxiv_id": "2612.02474",
      "route": "灵巧与跨本体",
      "title": "LeBox: A Self-Resetting, Self-Scoring Task Board for Low-Cost Real-World Evaluation of Robot Manipulation Policies",
      "affiliation_or_authors": "Simon Cowling",
      "one_liner": "面向 LeRobot 与 SO-101 的开源自复位自打分任务板，单总舵机免人工重置",
      "abs_url": "https://arxiv.org/abs/2612.02474"
    }
  ]
});
