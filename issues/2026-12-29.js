window.__registerBriefIssue && window.__registerBriefIssue("2026-12-29", {
  "date": "2026-12-29",
  "issue_no": "NO.31 · 2026.12.29",
  "editor_headline": "开口改任务不重置：真机指令成功率 24.2%→60.0%",
  "editor_deck": "今日 2 篇头版 6 篇精选：四智能体 harness 接管 π0.5；经验被编译成可执行工具；关系建模破掉视觉目标捷径。",
  "route_focus": "口头改任务 harness / 经验编译成工具 / 几何关系破捷径 / 端子插装恢复 / 单片段多步态 / 功能握姿奖励 / 关键点闭式重定向 / 双模触觉仿真",
  "source_window": "arXiv cs.RO 12/22–12/25 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.37610",
      "title": "Speak, Plan, Switch: A Benchmark and Interactive Agent Harness for Acting on Evolving User Intent",
      "authors_short": "Geyi Fan, Yuji Wang, Yi Su, Tong Zhang, Shilin Ma, Mu Lin, Peilang Zou, Yansong Tang",
      "affiliation": "清华大学深圳国际研究生院",
      "route": "Agentic · Harness",
      "verdict_title": "开口改任务不重置：真机指令成功率 24.2%→60.0%",
      "pain": "用户中途开口改任务，机器人得从上一动作留下的状态接着做；现有 VLA 改任务方法听不了话，也说不清该撤销哪些物理后果。",
      "bet": "措辞、规划、验证、恢复四个智能体共用带时间戳的场景记忆去指挥微调过的 π0.5，失败反馈再递归修采集代码。",
      "io_spec": "语音+RGB-D+本体状态 → 任务管理动作或回答 + π0.5 的子目标动作块",
      "fig_path": "issues/media/2026-12-29/2612.37610.png",
      "fig_guide": "看图：左为改任务示例（先放回橙子再放碗），右为三种口头交互。",
      "grounding": "清华大学深圳国际研究生院（Yansong Tang 通讯）· Talk2Switch 含 LIBERO-Goal-Switch（308 种切换配置、1540 段不重置评测）与 Audio-Switch（370 例、八类口头交互、610 段 WAV）· SHINE 四个角色智能体用 Qwen3.8-27B，语音由 Qwen-Omni 处理，执行器为微调 π0.5 / SmolVLA-450M（30k 步，与原 LIBERO 数据 1:3 混合，744 段切换示范）· 仿真 LIBERO-Goal-Switch：π0.5 指令成功率 9.74%→73.57%（+63.83 点），SmolVLA 4.22%→60.39%；Audio-Switch 交互成功率比 ASR+Agent 高 41.19 点 · 真机 Franka Research 3 加场景与腕部相机，六类改任务各 20 次：宏平均目标成功率 30.8%→65.8%、指令成功率 24.2%→60.0%，物体复原类指令成功率 10%→65% · 消融：换成单智能体 73.57%→62.21%，去掉阶段验证 54.22% · 有序组合最弱，仿真与真机都只有 33.3% 与 30%；真机改任务全部以文本下达，未测语音；LIBERO-Plus-Switch 扰动下总体指令成功率 61.25%",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.37610",
      "pdf_url": "https://arxiv.org/pdf/2612.37610",
      "project_url": "https://geyi-fan.github.io/Talk2Switch/"
    },
    {
      "arxiv_id": "2612.40783",
      "title": "Obs2Act: Co-Evolving Reusable Tools and Task Experience from Structured Execution Feedback",
      "authors_short": "Weiyao Zhang, Guojin Zhong, Yue Han, Qirong Wen, Yunbo Tao, Shikun Yang, Conghan Yue, Xingsong Ye, Zhineng Chen",
      "affiliation": "复旦大学可信具身智能研究院",
      "route": "Agentic · Harness",
      "verdict_title": "经验不只写成文字：真机成功率 53.3%→93.3%",
      "pain": "智能体把过去轨迹总结成文字就完事，感知与控制原语不动，算不出 3D 几何和接触判据；多轮图像日志又把上下文撑爆。",
      "bet": "经验按功能拆开：策略教训进文本记忆，感知计算编译成会自检的可执行工具，失败沿结构化记录回溯归因。",
      "io_spec": "RGB-D+触觉+力觉 → 感知工具调用（位姿/法向/插入轴）与动作增量",
      "fig_path": "issues/media/2026-12-29/2612.40783.png",
      "fig_guide": "看图：左为工具库与经验库协同演化，右为真机三项任务对 RPent 的成功率。",
      "grounding": "复旦大学可信具身智能研究院 · 真机为 Flexiv Rizon 机械臂，腕装 RealSense D435，自带力 sensing；执行器 GPT-6 Astra，每条件 5 次 · 三个真机任务共 15 次：总体成功率 53.3%（RPent）→93.3%，USB 插入 RPent 三轮文本记忆后仍 0/5、Obs2Act 4/5；每次成功试验的摊销 token 6.00M→1.91M（−44.3%）· 冻结后相机偏移、物体偏移下仍 5/5，RPent 相机偏移掉到 2/5 · UniVTAC 上把 Qwen3.8 Flash Next 的插管成功率从 0/5 提到 3/5；RoboDojo 五任务 33.3%→53.3%，但叠碗与放瓶反而下降 · Blackboard 交接把输入 token 压掉 84.1%，失败归因仍是 7/7 · 局限：工具只在决策轮跑，接触扰动仍要底层伺服；每条件样本只有 5 次",
      "code_status": "代码与项目页待公开",
      "abs_url": "https://arxiv.org/abs/2612.40783",
      "pdf_url": "https://arxiv.org/pdf/2612.40783"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.40603",
      "title": "GRAM: Geometric Relational Action Model for Robotic Manipulation",
      "authors_short": "Yingji Zhong, Xiaoji Zheng, Xiaoyang Guo, Xiaoyu Yue, Jiawang Bai, Jiacheng Wei, Yixiao Ge, Dan Xu",
      "affiliation": "香港科技大学 · 小鹏机器人",
      "route": "端到端 VLA",
      "verdict_title": "视觉目标是捷径：真机相对高度 40%→78%",
      "pain": "靠预测视觉目标生成动作的 VLA 会学捷径，空间泛化差；就算把几何特征直接塞进去，策略也基本不用。",
      "bet": "不把几何直接喂给动作专家，先建手与目标的关系 token，再解码成动作提案去引导整段动作块。",
      "io_spec": "立体相机图像+本体状态+指令 → 16 步动作块（真机 50 步 42 维）",
      "fig_path": "issues/media/2026-12-29/2612.40603.png",
      "fig_guide": "看图：中为关系建模与动作提案，右为真机三种高度变化的成功率。",
      "grounding": "香港科技大学 · 小鹏机器人（XPENG Robotics）· 骨干 Qwen2.5-VL-3B，基于 DIAL 代码库，用 FoundationStereo 从立体图估深度反投影成点图；actor/target/proposal token 各 8/8/4 个 · RoboCasa GR1 Tabletop 官方基准 77.0%（DIAL 70.2%），RoboCasa-Geom 八类空间泛化全部第一，高度类比次优高约 10 点 · 真机 IRON 人形，6 万条遥操作轨迹训练、每格 10 次：绝对高度 66.0%（DIAL 38.0%）、相对高度 78.0%（DIAL 40.0%）、结构高度 50.0%（DIAL 27.5%）· 捷径分析：把几何特征换掉几乎不改动作，换掉视觉目标则崩；只在 20k 迭代的小模型上做 · 局限：训练数据几乎只有 90 与 100 厘米两种桌高，测试高度属内插而非外推",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.40603",
      "pdf_url": "https://arxiv.org/pdf/2612.40603",
      "project_url": "https://xpeng-robotics.github.io/gram/"
    },
    {
      "arxiv_id": "2612.38887",
      "title": "LATCH: Sim-to-Real Visual-Force Learning to Assemble a Terminal into a Connector Housing with Recovery",
      "authors_short": "Jaehyeok Oh, Yongmyeong Kwon, Joonhee Ryoo, Minho Hwang",
      "affiliation": "韩国 DGIST",
      "route": "力控与触觉",
      "verdict_title": "端子卡住就退出来重插：真机恢复 1/15→15/15",
      "pain": "压接端子插进连接器壳体时线缆会弯、壳体又挡视线，卡住后再推只会把线折弯；真机采恢复示范又太贵。",
      "bet": "把实测卡扣力曲线和传感器噪声灌进仿真，用脚本老师故意制造失败再演示恢复，只用仿真示范训一个视觉-力策略。",
      "io_spec": "前后双相机 3 帧 + 1.5 秒夹爪轴向合力 → 16 步夹爪速度（60Hz）",
      "fig_path": "issues/media/2026-12-29/2612.38887.png",
      "fig_guide": "看图：(a) 仿真对齐实测力曲线，(b) 制造失败并恢复，(d) 真机部署。",
      "grounding": "DGIST 机器人与机电工程系（Minho Hwang 通讯）· 真机为 Meca500 机械臂加定制夹爪，两只夹爪各装一个 AFT50 六轴力传感器，100Hz 采样；相机 30Hz；推理在 Ryzen 9 9950X 加 RTX 5080 · 只用 3424 段仿真示范训练（MoE-DP 八专家选二 + 一步 MeanFlow，7.42M 参数），零真机动作示范 · 仿真三个难度平均卡扣成功率 95.4%，真机 20 次成功 19 次（线缆弯曲与端子滚转误差）· 从预设失败态恢复：仿真 4.4%→89.8%，真机 1/15→15/15 · 训练时把制造失败的指令从模仿目标里剔除，但保留对应的图像与力历史 · 局限：只用轴向合力一个力通道，未上触觉；极端难度（滚转误差 25–35 度）超出训练分布",
      "code_status": "代码未公开 · 仿真基于 Newton VBD",
      "abs_url": "https://arxiv.org/abs/2612.38887",
      "pdf_url": "https://arxiv.org/pdf/2612.38887"
    },
    {
      "arxiv_id": "2612.39146",
      "title": "Learning Multi-Style and Terrain-Aware Humanoid Locomotion via Adaptive Imitated Motion Primitives",
      "authors_short": "Irfan Tito Kurniawan, Guanda Li, Wei Zhu, Mitsuhiro Hayashibe",
      "affiliation": "日本东北大学",
      "route": "人形与足式",
      "verdict_title": "每种步态只给一段平地视频：G1 户外台阶 41/42",
      "pain": "让人形机器人会多种步态还能上台阶，通常要为每种步态配奖励、采多速度多地形动捕，或加网络分阶段训练。",
      "bet": "每个步态只给一段平地单速片段，让策略自己调播放速率并加关节角残差去适配速度指令和地形。",
      "io_spec": "速度指令+高程图 → 关节动作；12 种步态一个策略，Unitree G1 零样本",
      "fig_path": "issues/media/2026-12-29/2612.39146.png",
      "fig_guide": "看图：G1 零样本踩箱体上台阶的连续帧，左右两组步态不同。",
      "grounding": "东北大学 Neuro-Robotics 实验室，JST Moonshot 资助 · 单阶段训练一个策略覆盖 12 种步态，每种只给一段 0.9–8.4 秒的平地单速片段 · 仿真：平均达到各步态标称速度的 1.89 倍（DeepMimic 1.42），台阶成功率 99.8%；同速下运输代价比端到端 DRL 平地低 42–50%、台阶低 18–33% · 真机 Unitree G1 零样本部署，七种步态户外台阶 42 次通过 41 次，步态仍可分辨 · 局限：加步态要重训；只覆盖走跑这类周期动作；台阶上比指令速度慢；依赖激光雷达里程计与高程图，下台阶时一半成功案例会跳一级",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.39146",
      "pdf_url": "https://arxiv.org/pdf/2612.39146",
      "project_url": "https://tohoku-neurobotics.github.io/aimp"
    },
    {
      "arxiv_id": "2612.36388",
      "title": "Grasp2Use: Human-Guided Grasp Scoring for Reinforcement Learning in Functional Tool Manipulation",
      "authors_short": "Zhangcong She, Teng Long, Jie Wang, Mufeng Xu, Zhiqiang Li, Pengcheng Zhou",
      "affiliation": "深圳一木科技",
      "route": "灵巧与跨本体",
      "verdict_title": "人手握法当奖励：六把工具成功率 41.9%→72.5%",
      "pain": "灵巧手抓工具要看用途，握对位置才能用；RL 只有抬举和位姿奖励，学不出能用的功能握姿。",
      "bet": "离线训一个以单帧人手握法为条件的打分器，冻结后当 RL 的即插奖励，跨手跨物体零样本迁移。",
      "io_spec": "手-物接触状态+人手参考帧 → 标量奖励；策略读点云与本体 → 动作",
      "fig_path": "issues/media/2026-12-29/2612.36388.png",
      "fig_guide": "看图：(a) 同一参考区分敲击与递交，(c) 冻结打分器跨三只手迁移。",
      "grounding": "深圳一木科技（Zhangcong She、Pengcheng Zhou 共同通讯）· 打分器在 OakInk 10 类真实工具握法上离线训练，冻结后零样本迁到 23 类未见物体与 MANO、22 自由度 Sharpa、20 自由度 Wuji 三种手，共 12086 个握姿；top-1 检索比纯几何先验高 7.0 点（已见类）与 2.6 点（未见类）· 六把铰接工具（三把电钻三把喷壶）在扰动下五周期触发成功率 41.9%→72.5% · 换一份人手参考就能改意图：单条 Sharpa 策略在相同初始位姿下意图切换准确率 91.4% · 局限：全部在仿真里完成，没有真机；触发成功只按扳机是否动来判断",
      "code_status": "代码与项目页待公开",
      "abs_url": "https://arxiv.org/abs/2612.36388",
      "pdf_url": "https://arxiv.org/pdf/2612.36388"
    },
    {
      "arxiv_id": "2612.41192",
      "title": "One-shot contact-rich manipulation via keypoint-anchored retargeting",
      "authors_short": "Xinjian Deng, Jianhua Liu, Haozhe Wang, Huishi Huang, Hao Gong, Marcelo H. Ang Jr.",
      "affiliation": "北京理工大学 · 新加坡国立大学",
      "route": "灵巧与跨本体",
      "verdict_title": "只问一道选择题：一条示范零训练，UR3 五任务 34/50",
      "pain": "换场景重做接触密集任务要毫米级精度，外观尺寸位姿全变，短批量产线没有数据预算重训策略。",
      "bet": "让视觉语言模型只做几道有限选项题（哪两个点是轴端），位姿用四个关键点闭式解出，导纳控制吸收残差。",
      "io_spec": "一段 RGB-D 示范 + 目标场景 RGB-D → SE(3) 映射 → 重定向路点",
      "fig_path": "issues/media/2026-12-29/2612.41192.png",
      "fig_guide": "看图：左为示范物体，右为新场景物体，四个关键点对应后闭式求出变换。",
      "grounding": "北京理工大学 · 新加坡国立大学（Haozhe Wang 通讯）· 真机 UR3 加 OnRobot RG2 夹爪、RealSense L515、腕部六轴力传感器，五个接触密集任务各 10 次：抓边 8/10、倾倒 7/10、开纸盒 7/10、拧瓶盖 6/10、松螺栓 6/10，合计 34/50；几何基线 Mask+ICP 合计 0.40 · 仿真五任务 300 次：离散答案全对时 81%，开源 Qwen3-VL-32B 作答时 68%，标注基线 45%、写约束基线 23%；换一个模型家族后对标注基线的领先消失 · 部署前约 60 次离线查询即可区分两个模型 · 局限：真机离散问题由 GPT-5.2 作答，与仿真不是同一模型；硬件样本量不足以支撑统计结论",
      "code_status": "匿名代码库已开",
      "abs_url": "https://arxiv.org/abs/2612.41192",
      "pdf_url": "https://arxiv.org/pdf/2612.41192",
      "code_url": "https://github.com/ThoughtToTorque/alk-retarget-anon"
    },
    {
      "arxiv_id": "2612.38778",
      "title": "Biomimetic Dual-modality Tactile Simulation Bridging Cross-Sensor Tactile Perception",
      "authors_short": "Zhengxue Cheng, Keyu Wang, Ying Liang, Yunhao Zeng, Hengdi Zhang, Li Song, Zhengchun Peng, Wenjun Zhang",
      "affiliation": "上海交通大学 · 帕西尼感知科技",
      "route": "力控与触觉",
      "verdict_title": "单卡 16000 个触觉环境：力觉与视觉同步仿真",
      "pain": "触觉传感器原理、阵列、分辨率、采样率各不相同，信号没法统一采，跨传感器的统一表征学不起来。",
      "bet": "同一个仿真器同步产出两路触觉信号，再用同步数据训一个从稀疏力信号超分的生成模型。",
      "io_spec": "接触场景 → 同步的力阵列信号 + 光学触觉图像（单 GPU 并行）",
      "fig_path": "issues/media/2026-12-29/2612.38778.png",
      "fig_guide": "看图：A 行为仿真器对齐，B–E 为跨传感器基准与六任务雷达图。",
      "grounding": "上海交通大学电子工程系 · 帕西尼感知科技（Paxini）· TacDuo 同步仿真力觉与视觉两路触觉信号，单张 GPU 上可并行 16000 个环境，吞吐比既有仿真器高 4–35 倍 · 配套的 TacSR 生成模型从稀疏力输入做 320 倍超分 · 六任务基准结论：视觉类信号擅长外观相关任务，力觉类擅长接触动力学，多模态融合在接触密集任务上收益最全 · 局限：论文以仿真与基准为主，未给出真机操作任务的端到端提升",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.38778",
      "pdf_url": "https://arxiv.org/pdf/2612.38778",
      "project_url": "https://readerek.github.io/TacDuo/",
      "code_url": "https://github.com/readerek/TacDuo"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "开口改任务成了新基准",
      "platform_source": "公开检索聚合（arXiv 12/23 新文；小红书无登录态、未实采）",
      "heat_label": "口头交互",
      "hot_take": "清华深研院把中途改任务做成 1540 段不重置基准，SHINE 带四个分工智能体把 π0.5 的指令成功率从 9.74% 抬到 73.57%。",
      "sober_note": "内参冷思考：有序组合类仿真只有 33.33%；真机每类 20 次且全部用文本下达，语音改任务只在仿真里测过。",
      "source_url": "https://arxiv.org/abs/2612.37610"
    },
    {
      "topic_title": "经验开始被编译成工具，而不只是写成文字",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "记忆形态",
      "hot_take": "复旦 Obs2Act 把感知计算编译成会自检的工具，15 次真机总体成功率 53.3%→93.3%，每次成功的 token 少 44.3%。",
      "sober_note": "内参冷思考：每条件只有 5 次；工具只在决策轮跑，叠碗与放瓶反而下降；USB 单次耗时 494 秒，离产线节奏很远。",
      "source_url": "https://arxiv.org/abs/2612.40783"
    },
    {
      "topic_title": "Harness 自改风还在 HF 日榜霸榜",
      "platform_source": "HF 社区高票（今日日榜票数）+ 公开检索聚合",
      "heat_label": "Harness 跨界",
      "hot_take": "今日 HF 日榜靠前仍是自改评测与自演化：3DGameAgentBench 240 票、RSIBench 193 票、RSI-Galaxy 34 票，机器人侧的 RSI 采集管线同日出现。",
      "sober_note": "内参冷思考：三篇高票都还是软件智能体任务；机器人侧的递归自改只体现在采集代码补丁上，真机收益样本很小。",
      "source_url": "https://huggingface.co/papers/2612.41450"
    },
    {
      "topic_title": "视觉目标预测被指走了捷径",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "空间泛化",
      "hot_take": "小鹏机器人与港科大发现换掉几何特征几乎不改动作，GRAM 改用关系 token 后真机相对高度任务从 40% 升到 78%。",
      "sober_note": "内参冷思考：捷径分析只在 20k 迭代的小模型上做；真机每格 10 次，训练数据只有两种桌高，测的其实是内插。",
      "source_url": "https://arxiv.org/abs/2612.40603"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.40440",
      "route": "力控与触觉",
      "title": "Contact Force on Demand: A Factored Diffusion Policy with Closed-Loop Compliant Execution",
      "affiliation_or_authors": "Malek Aburub, Cristian C. Beltran-Hernandez, Masashi Hamaya, Kensuke Harada",
      "one_liner": "力通道标成牛顿再加闭环执行层：25N 让翻箱 0/15→15/15",
      "abs_url": "https://arxiv.org/abs/2612.40440"
    },
    {
      "arxiv_id": "2612.40531",
      "route": "端到端 VLA",
      "title": "Constrained Chunking: Online Policy Optimization for Contact-Rich Manipulation via Inference-Time Refinement",
      "affiliation_or_authors": "Yuxing Qin, Shuai Tian, Yuhui Chen, Yupeng Zheng, Mingcai Zhou 等",
      "one_liner": "推理期用代价评论家修动作块：四个真机任务峰值力降、收敛快 1.5 倍",
      "abs_url": "https://arxiv.org/abs/2612.40531"
    },
    {
      "arxiv_id": "2612.41035",
      "route": "端到端 VLA",
      "title": "WSP4VLA: Cross-Task Generalization in Weight Space Programming for Vision-Language-Action Models",
      "affiliation_or_authors": "Hankyeol Kim, Jinwoo Park, Woojun Lee, Jaeik Park, Pilsung Kang",
      "one_liner": "权重空间编程：同规则逐任务重跑 58.0%→77.7%，但干净图会掉分",
      "abs_url": "https://arxiv.org/abs/2612.41035"
    },
    {
      "arxiv_id": "2612.38818",
      "route": "灵巧与跨本体",
      "title": "FlexIK: a fast, flexible, and differentiable solver for whole-body inverse kinematics",
      "affiliation_or_authors": "Sibo Wang-Chen, Pavan Ramdya",
      "one_liner": "Rust 写的全身逆运动学库：低延迟、可微、带 PyTorch 模块",
      "abs_url": "https://arxiv.org/abs/2612.38818"
    },
    {
      "arxiv_id": "2612.39984",
      "route": "灵巧与跨本体",
      "title": "O2RFlow: Object-to-Robot Flow for Embodiment-Agnostic One-Shot Imitation from Human Video",
      "affiliation_or_authors": "Pavan Mantripragada, Tszyu Mickey Lin, Sehaj Singh, Cornelia Fermüller, Yiannis Aloimonos",
      "one_liner": "从人类视频提物体运动再预测机器人表面流：换本体比直接预测动作更稳",
      "abs_url": "https://arxiv.org/abs/2612.39984"
    },
    {
      "arxiv_id": "2612.38929",
      "route": "Agentic · Harness",
      "title": "RoboWeave: A Probabilistic Neural Skill Graph for Continual Decoupled Manipulation",
      "affiliation_or_authors": "Zihao Li, Xihe Shao, Zihan Liu, Muqing Jiang, Ranpeng Qiu 等",
      "one_liner": "技能图接冻结策略库：RoboCasa365 连续任务 66.7%，在线零 API 调用",
      "abs_url": "https://arxiv.org/abs/2612.38929"
    },
    {
      "arxiv_id": "2612.40699",
      "route": "Agentic · Harness",
      "title": "LitchiCore: A Task-Oriented Physics Engine for Real-to-Sim-to-Real Robot Learning",
      "affiliation_or_authors": "Jiankun Zhong, Kexu Li, Tianyu Xin, Wanqi Zhong, Jiakang Jin 等",
      "one_liner": "任务导向物理引擎：75 个任务里需新求解器的比例 68%→24%",
      "abs_url": "https://arxiv.org/abs/2612.40699"
    }
  ]
});
