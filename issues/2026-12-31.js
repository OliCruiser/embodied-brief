window.__registerBriefIssue && window.__registerBriefIssue("2026-12-31", {
  "date": "2026-12-31",
  "issue_no": "NO.33 · 2026.12.31",
  "editor_headline": "不训机器人只给身体：智能体 163/234",
  "editor_deck": "2 篇头版 6 篇精选：智能体零训练操作 G1 全身，234 任务解 163；改写视频过八项校验，RoboTwin 29.2%→38.3%。",
  "route_focus": "零样本全身操作智能体 / 视频-动作数据质检扩增 / 统一技能预训练 / 0.9B 紧凑 WAM / 仿真与策略共演化 / 机器人中心点图 VLA / 第一视角触觉接口 / 特权蒸馏",
  "source_window": "arXiv cs.RO 12/27–12/30 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.43096",
      "title": "Giving LLM Agents a Body: Zero-Shot Whole-Body Operation of Humanoid Robots",
      "authors_short": "Yan Gong, Zheng Chu, Hari Mohan Pandey, Jingrui Hou",
      "affiliation": "伯恩茅斯大学 · 宁波诺丁汉大学 · 武汉大学",
      "route": "Agentic · Harness",
      "verdict_title": "不训模型只给身体：234 任务解 163",
      "pain": "VLA 在训过的任务上能到 86%，换成同房间的新任务就掉到 33.3%；每学一个新任务都要重新采一批示范。",
      "bet": "不训机器人，把现成的命令行智能体接到全身控制器上：发一条短指令，回一张图加一张回执，写明走了多远、还差多少、手指有没有阻力。",
      "io_spec": "一句任务 + 头相机 RGB-D + 指令历史 → 短指令（伸手/握/走/蹲）→ 50Hz 全身控制 + 图像与回执",
      "fig_path": "issues/media/2026-12-31/2612.43096.png",
      "fig_guide": "看图：左为未见三段任务（拉开抽屉取苹果）的四步，右为已见/未见/未见场景的成功率。",
      "grounding": "伯恩茅斯大学 · 宁波诺丁汉大学 · 武汉大学（Yan Gong 通讯）· 仿真里是 MuJoCo 的 Unitree G1 加两只三指手，13 个场景、234 个任务（100 已见 / 123 同房间未见 / 11 新房间未见），VLA 基线用 LocoManiLab 放出的 XR-1、DM0.5、GR00T N1.7 与自己训的 π0.5 · Astra（GPT-6.3 Astra 跑在 Codex 里）163/234 = 69.7%，XR-1 129 = 55.1%；已见 70.0% 对 86.0%，未见 68.3% 对 33.3%，未见场景 9/11 对最好的 VLA 3/11 · 四个 VLA 都做不出的 76 个未见任务里 Astra 解掉 49 个；组合任务 76.6% 对 36.4% · 163 次成功里 113 次（69%）含自我纠错，共 420 次 · 只给 RGB 的 Astra-RGB 未见任务 61 个，深度再加 23 个；开源 DeepSeek-V4.1-Flash 在本地四卡 H200 上解掉 34/123 · 局限：全部在仿真里、仿真会等智能体思考；没有真机结果；每任务一次尝试、30 分钟墙钟上限",
      "code_status": "代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.43096",
      "pdf_url": "https://arxiv.org/pdf/2612.43096"
    },
    {
      "arxiv_id": "2612.43752",
      "title": "One Trajectory, Many Worlds: Scaling Robot Video-Action Data with Quality-Aware Generative Re-Rendering",
      "authors_short": "Yuzhuo Chen, Xinyu Wang, Huafeng Shi, Haoqin Hong, Jiahang Tu, Yucheng Wang",
      "affiliation": "中国科学技术大学 · 清华大学 · 香港城市大学 · 浙江大学 · 香港科技大学 · 哈尔滨工业大学",
      "route": "数据扩增 · WAM",
      "verdict_title": "先筛后训：改写视频 RoboTwin 29.2%→38.3%",
      "pain": "视频生成器能把厨房重画一遍，可手指还没合上、瓶子就先被提起来；按「像不像真的」挑模型，挑出来的反而最不能用。",
      "bet": "动作标签一律沿用原录制，只把改写视频和源视频逐项对账：相机、机器人轨迹、物体路径、有没有多画手臂、起始状态、改动是否真的生效，八项全过才入库。",
      "io_spec": "源视频 RGB + 改写请求 → 冻结的 H3-turbo 四步渲染 → 八项校验通过的「视频-动作」对",
      "fig_path": "issues/media/2026-12-31/2612.43752.png",
      "fig_guide": "看图：外圈是 25 种本体的来源，中间是同一段示范的六类改写，下排是被判不合格的例子。",
      "grounding": "中国科学技术大学 · 清华大学 · 香港城市大学 · 浙江大学 · 香港科技大学 · 哈尔滨工业大学，另有独立研究者（Huafeng Shi、Zehua Ma 共同通讯）· 生成器是冻结的 MiniMax-H3-turbo 四步版，动作标签沿用源录制；八项校验覆盖相机位姿、机器人运动（对称 PCK ≥ 0.6701）、物体路径、多画的手臂、起始状态、时序、曝光与改动是否生效 · 数据集 80,894 对视频-动作、162 小时、25 种本体，来自 6,414 段示范；129,272 个请求保留 62.6%，生成加校验约 4,508.6 GPU 小时 · 人工审计 100 段：动作不兼容比例 23.9% → 3.3%，覆盖率从 99.0% 掉到 61.5% · RoboTwin 四任务各 50 条示范：源示范 15.6%、随机 29.2%、2D 增强+ 32.9%、过筛 38.3%；干净场景 41.7% → 56.5%，换新背景 0.0% → 30.7% · 真机 Franka FR3 + Robotiq 2F-85，110 条示范，三种视觉变化下 35.6% → 45.0%；腕部视角 410 次只过 2 次 · 局限：约 28% 的入库视频仍有两帧以上错位；真机只有两个任务一个实验室",
      "code_status": "代码、项目页与 81K 数据集已开",
      "abs_url": "https://arxiv.org/abs/2612.43752",
      "pdf_url": "https://arxiv.org/pdf/2612.43752",
      "project_url": "https://suchenl.github.io/ManyWorlds/",
      "code_url": "https://github.com/Suchenl/ManyWorlds"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.44790",
      "title": "HERON-E0: Scaling Unified Skill Learning for Humanoid Loco-Manipulation",
      "authors_short": "Puyue Wang, Zhiliang Zhu, Zijie Yang, Zihao Zhang, Yixuan Liu, Jiankun Yang",
      "affiliation": "Scalabot（代码仓库挂在 Noetix-Robotics）",
      "route": "人形与足式",
      "verdict_title": "一万小时动作预训练：G1 五任务 72%→90%",
      "pain": "任务示范只给手腕或底盘轨迹，全身怎么配合没人教；只靠目标机器人的遥操作数据，System 1 学不到能迁移的全身动作表征。",
      "bet": "把人类第一视角、机器人操作与导航轨迹统一重定向到同一套人形骨架，让 System 1 预测未来全身动作，再用三维交互点告诉它「在哪里动手」。",
      "io_spec": "单张 256×256 RGB + 43 维本体状态 + 子任务指令与三维交互点 → 64 维全身运动 latent + 14 维手部指令",
      "fig_path": "issues/media/2026-12-31/2612.44790.png",
      "fig_guide": "看图：上排是一万小时动作数据与统一运动目标，下排是同一预训练策略的五个落地方向。",
      "grounding": "Scalabot 署名，代码仓库挂在 Noetix-Robotics（Chen Yu 项目负责人）· System 1 用约 10,000 小时人类与机器人动作预训练未来全身动作（图 1 标 10,912.55 小时、约 19.6 亿帧），统一重定向到同一套人形骨架；E0-Ground 从语言加 RGB 视角预测度量三维交互点 · 真机 Unitree G1 五任务各 10 次：HERON-E0 90.0%，不做动作预训练的基线 72.0%，GR00T N1.7 76.0%、Ψ0 70.0%、π0.5 62.0%；只用一半示范也是 72.0% · 真机 Noetix N3 三任务 70.0%（21/30）对 Ψ0 60.0%，递水 30% 落后 · 加三维交互点作空间目标：三任务 86.7% → 100.0% · AFFORA-4M 有 4,007,305 条样本；E0-Ground 8B 在 AFFORA-Bench 上 Acc@10 39.95%、平均误差 0.16 m，17 个对比模型里最好的 Gemini-4-Argon 只有 13.73% 与 0.34 m · 局限：真机每任务 10 次；10cm 阈值下定位准确率也只有四成",
      "code_status": "代码已开",
      "abs_url": "https://arxiv.org/abs/2612.44790",
      "pdf_url": "https://arxiv.org/pdf/2612.44790",
      "code_url": "https://github.com/Noetix-Robotics/HERON-E0"
    },
    {
      "arxiv_id": "2612.44425",
      "title": "Hi-AM: Efficient World-Action Modeling for Humanoid Loco-Manipulation",
      "authors_short": "Zhaowei Lu, Ziluo Ding, Xin Deng, Ming Yang, Weicong Liang, Siyu Chen",
      "affiliation": "北京人形机器人创新中心",
      "route": "World Model · WAM",
      "verdict_title": "0.9B 从零训：LIBERO-Plus 68.5% 压过 6B",
      "pain": "WAM 的视频生成骨干动辄几十亿参数，人形机载算力跑不动；现有高效 WAM 一压就丢分布外鲁棒性。",
      "bet": "不在像素或 VAE 潜空间里预测未来，改在冻结视觉编码器的语义特征空间里预测；又宽又浅的速度头只在训练时用，部署直接丢掉。",
      "io_spec": "RGB + 指令 + 本体状态 → 冻结 DINOv3 特征空间里的未来特征（单次前向）→ 2 步去噪的动作块",
      "fig_path": "issues/media/2026-12-31/2612.44425.png",
      "fig_guide": "看图：横轴参数量、纵轴 LIBERO-Plus 成功率，圆面积是 RTX 5090 上的推理延迟。",
      "grounding": "北京人形机器人创新中心（Ziluo Ding、Zhiyuan Xu 项目负责）· 部署 0.9B 参数，冻结 DINOv3-L，在语义特征空间预测未来；深而窄的 DiT 骨干加只在训练时用的浅而宽 DDT 速度头 · 从零训练、2 步去噪 70.36 ms：LIBERO 94.15%、LIBERO-Plus 68.14%，Fast-WAM 6B 53.82%、Light-WAM 58.30%、Efficient-WAM 25.28%、OpenWAM-α 6B 67.67%（466 ms）；LIBERO 到 LIBERO-Plus 只掉 25.58 点 · 加多源具身预训练后同样 0.9B：LIBERO-Plus 82.16%、RoboTwin 2.0 随机化 8.00% → 42.50% · 消融：预测空间换回视频 VAE 潜变量掉到 32.23%，去掉宽 DDT 头 55.29% · SIMPLE 六任务 112/180（62.2%），长距离移动类仍不如预训练 VLA · 真机全尺寸双足人形、机载 Jetson Thor、从零训练：全身控制四任务 34/40（85%），π0.5 17/40、Fast-WAM 12/40；解耦控制四任务 28/40（70%）· 局限：真机每任务 10 次且没有预训练模型对照",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.44425",
      "pdf_url": "https://arxiv.org/pdf/2612.44425",
      "project_url": "https://hi-am.github.io"
    },
    {
      "arxiv_id": "2612.46234",
      "title": "Recursive Sim-to-Real: Co-Evolving a Simulator and a Policy through Physical Self-Improvement",
      "authors_short": "Hanjiang Hu, Silong Yong, Cheng Yang, Menglei Chai, Spencer Ma, Bowei Li",
      "affiliation": "Persim Labs · 卡内基梅隆大学",
      "route": "自改进 · RSI",
      "verdict_title": "仿真与策略共演化：钢琴 245 个错音归零",
      "pain": "灵巧接触任务里仿真差几毫米就废：用 URDF 搭的仿真器对《土耳其进行曲》预测零错音，真机第一次弹错 245 个。",
      "bet": "策略空间和仿真参数空间轮流更新：真机跑完把轨迹冻住，重新拟合键盘位姿、触发角、摩擦与手臂滞后，下一轮从真机最好的一版接着训。",
      "io_spec": "人类演奏视频 + 61 键电子琴 MIDI 自动评分 → 54 关节参考轨迹 → 残差策略 + 反复重拟合的仿真器",
      "fig_path": "issues/media/2026-12-31/2612.46234.png",
      "fig_guide": "看图：左为「仿真训练→真机弹→重拟合」的循环，右为《献给爱丽丝》五次测试的错音数。",
      "grounding": "Persim Labs · 卡内基梅隆大学（Hanjiang Hu 项目负责）· 两条 7 自由度臂各带 20 自由度五指手共 54 关节，面前 61 键电子琴；琴键自己回弹、MIDI 给每次运行打分；只用钢琴家多视角视频，不遥操作 · 策略空间用安全 RL 训残差，仿真空间冻结轨迹后重拟合键盘位姿（偏 2–7 mm）、触发角（实测 3.15°）、摩擦（0.5 → 0.6–0.7）与手臂滞后（24–40 ms）· 四首曲子全部零错音：Canon 271 音 48 → 0（19 次迭代）、土耳其进行曲 368 音 245 → 0（34 次）、Jingle Bells 194 音 145 → 0（8 次）、献给爱丽丝 292 音 93 → 0（5 次，第二套实现由 Codex 写）· 对照：同样从 Canon 的 48 错音出发，直接在真机改轨迹又改 22 版最好仍是 38 个错音 · 局限：零错音最后一段靠真机逐音局部修正，RL 在第 18 次迭代后不再提升；最终仿真器对零错音版本仍预测 6–21 个错音；机器人听不到琴键、全程开环；每首曲子都要重拟合",
      "code_status": "技术报告 · 只有博客与演示视频",
      "abs_url": "https://arxiv.org/abs/2612.46234",
      "pdf_url": "https://arxiv.org/pdf/2612.46234",
      "project_url": "https://persimlabs.ai/blog/announcement/"
    },
    {
      "arxiv_id": "2612.43639",
      "title": "PointmapVLA: Scaling Robot Learning with Robot-Centric Pointmaps",
      "authors_short": "Dongyoon Hwang, Dongjin Kim, Byungkun Lee, Kyungmin Lee, Dohyun Lee, Hojoon Lee",
      "affiliation": "KAIST AI · Holiday Robotics",
      "route": "端到端 VLA",
      "verdict_title": "把点图喂进预训练：LIBERO-Plus 92.4%",
      "pain": "只吃 RGB 的 VLA 得自己从二维图像里猜三维结构，换个机位或光照就飘；点图这种输入，VLM 骨干也从没见过。",
      "bet": "把每个像素的度量三维坐标换到机器人基座系当输入，同时用一千万条三维空间问答教骨干读懂这种新模态，再加动作专家出连续动作。",
      "io_spec": "多视角 RGB + 机器人基座系点图 + 指令 → 离散动作 token 与三维空间答案 → DiT 动作专家出连续动作",
      "fig_path": "issues/media/2026-12-31/2612.43639.png",
      "fig_guide": "看图：左为 21 万条示范与 1070 万条空间问答，右为 LIBERO-Plus、RoboCasa 与真机成绩。",
      "grounding": "KAIST AI · Holiday Robotics（ICLR 2027 录用，Jaegul Choo 通讯）· 骨干 Qwen3.5-4B 加点图编码器，两阶段预训练；语料是 210.3K 条带点图的机器人示范（DROID 加 InternData-M1 仿真回合）与 10.7M 条三维空间问答 · LIBERO 99.0%、LIBERO-Plus 92.4%（最强 VLA 基线 91.4%）、RoboCasa 78.2%（SA-WAM 76.6%、Xiaomi-Robotics-1 74.5%）· 真机三任务各 20 次：已见 77%、未见 48%，最强基线 52% 与 27%；未见高度与新机位下都是 50% · 相机子集上 LIBERO-Plus 保持 88.0%，相机系点图与纯 RGB 只有 61.1% 与 51.1% · 遮挡一路相机 80% → 65%，两路全遮仍 50%，Pose-VLA 是 65 → 25 → 20 · 局限：必须要有深度与相机标定；仿真用真值深度，真机靠 Fast-FoundationStereo（约 15Hz）；真机每任务只有 60 条示范",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.43639",
      "pdf_url": "https://arxiv.org/pdf/2612.43639",
      "project_url": "https://godnpeter.github.io/PointmapVLA-projectpage/",
      "code_url": "https://github.com/DAVIAN-Robotics/PointmapVLA"
    },
    {
      "arxiv_id": "2612.44148",
      "title": "EgoTUI: Egocentric Tactile Universal Interface from Human to Humanoid",
      "authors_short": "Junhang Wei, Wenjia Li, Chaofan Zhang, Ziming Dou, Wenkai Xie, Zhentao Fu",
      "affiliation": "ImprintX Robotics · 中国科学院自动化研究所",
      "route": "力控与触觉",
      "verdict_title": "同一枚指尖触觉模块：人手指和机器人手指通用",
      "pain": "第一视角人类视频好扩，但手指一包住物体，接触就被头相机挡掉；手套式触觉又稀疏，还把裸手外观遮住。",
      "bet": "人手指和机器人手指装同一款指尖模块、共用同一坐标系，掌心与指节留空保住裸手；用五轴位移台标定加有限元把原始触觉图还原成三维位移与力场。",
      "io_spec": "30Hz 立体 RGB + 10 路 30Hz 指尖触觉 + 3 个 200Hz IMU → 三维位移与接触力场 + 去标识化的三维手部轨迹",
      "fig_path": "issues/media/2026-12-31/2612.44148.png",
      "fig_guide": "看图：(a) 人机同构的指尖模块，(b) 触觉可视化，(c) 三段数据流水线，(d) 两个下游应用。",
      "grounding": "ImprintX Robotics · 中国科学院自动化研究所（Shaowei Cui 通讯）· 技术报告：人手指与机器人手指装同一款电容触觉模块、共用坐标系，掌心与指节留空；硬件触发把 30Hz 立体 RGB、10 路 30Hz 触觉（192×192 读出、0.5 mm 分辨率、0–25 N）与 3 个 200Hz IMU 同步到 0.53 ms（P95）· 传感模型用五轴位移台标定加有限元增广，把触觉图映射成 32×32×3 的三维位移与接触力场 · Tac2Ego2Tac：PressureVision 强度 MAE 0.57（HOPE 0.88），OpenTouch 1.21 最低；作者说明这是多域有监督评测而非严格零样本 · Tac2Dex：仿真里倒豆子杯子位姿误差 0.98 mm 与 0.82°，5mm / 5° 容差下成功率 71.88%（两个基线 0%）；穿透违规率 7.7%（基线 47.1–54.8%）、接触满足率 46.5%（最强基线 9.5%）· 真机只在装了 ImpTac-R 的五指 Linker Hand 上做倒豆子与写字演示，没有成功率表 · 局限：数据与代码都还没开源；被遮挡时单目 RGB 推不出压力",
      "code_status": "技术报告 · 数据与代码未开源",
      "abs_url": "https://arxiv.org/abs/2612.44148",
      "pdf_url": "https://arxiv.org/pdf/2612.44148",
      "project_url": "https://dev.imprintx.cn/egotui"
    },
    {
      "arxiv_id": "2612.46308",
      "title": "Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation",
      "authors_short": "Peiran Wu, Yunze Liu, Jing Wang, Haonan Ge, Yuchao Gu, Jin Cao",
      "affiliation": "NVIDIA",
      "route": "Agentic · Harness",
      "verdict_title": "特权蒸馏：推理砍半，训练算力省 2.7 倍",
      "pain": "把 VLM 放进控制回路后，长思维链拖慢每一步，纯强化学习训练又贵到上万 GPU 小时；直接预测位姿的策略还会在真图上丢精度。",
      "bet": "同一起点让冻结的老师多想一会儿或看仿真真值，学生只从自己的 rollout 里学：结果不同才给额外奖励，老师做不到而学生做到的反而加权。",
      "io_spec": "Qwen3.8-27B + RGB 感知 harness（读标定、测距、定位）→ 多轮工具调用与动作；老师额外拿到仿真真值",
      "fig_path": "issues/media/2026-12-31/2612.46308.png",
      "fig_guide": "看图：上为四种「学生/老师结果组合」的奖励规则，下为推理长度与训练算力两组对比。",
      "grounding": "NVIDIA（Han Cai 通讯）· 全部基于 Qwen3.8-27B，训练与评测都在仿真里，没有真机操作实验 · Robota-PD-Fast：从 PEAR 检查点出发，老师用最高推理档、学生用最低档，40 步后低档成功率 LIBERO 四套 13.3% → 46.3%、零样本 RoboDojo 17.7% → 29.3%，每轮思维 token 少 2.5–2.7 倍 · Robota-PD-Lite：老师拿仿真真值、学生只有 RGB 并走感知 harness，LIBERO 三套 72.7%（4k+ GPU 小时），官方 PEAR 用 13k+ 才 73.6%，同算力复现的 PEAR 只有 33.9%；四套 71.3%（6k+）对 PEAR 20k+ 的 74.4% · 让 PEAR 改走这套 harness，成功率从 81.4% 掉到 21.3% · 真实图像（BOP YCB-Video）零样本三维定位误差 2.85 cm，PEAR 3.30 cm · 通用能力没掉：文本推理平均 89.0%（基座 87.2%）· 局限：只在 LIBERO 与 RoboDojo 里评测，上限仍低于 PEAR；harness 依赖相机标定与三角化",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.46308",
      "pdf_url": "https://arxiv.org/pdf/2612.46308",
      "project_url": "https://robota-ai.github.io/robota-pd/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "HF 日榜第一是世界模型，但不是机器人",
      "platform_source": "HF Daily Papers 日榜 + 公开检索聚合（小红书无登录态、未实采）",
      "heat_label": "榜单错位",
      "hot_take": "GWM-Elysium-v1 以 181 票居今日 HF 日榜第一，做的是实时全模态流式生成；具身相关里 PixelWorld 与 ManyWorlds 各 20 票。",
      "sober_note": "内参冷思考：榜首服务的是可交互音视频与数字人，不输出机器人动作；具身圈真正在投的是数据质检、点图这类能改输入的活。",
      "source_url": "https://arxiv.org/abs/2612.45408"
    },
    {
      "topic_title": "零训练智能体对上训练过的 VLA",
      "platform_source": "公开检索聚合（arXiv 12/27 新文；小红书未实采）",
      "heat_label": "范式之争",
      "hot_take": "Agent2Body 让 Codex 直接操作 G1，234 个任务解掉 163 个，未见任务 68.3% 对 XR-1 的 33.3%，还自己纠错 420 次。",
      "sober_note": "内参冷思考：全部在 MuJoCo 里、仿真会停下来等智能体思考；真机只说「读数都有」没有数据；每任务一次尝试、30 分钟墙钟上限。",
      "source_url": "https://arxiv.org/abs/2612.43096"
    },
    {
      "topic_title": "数据扩增先做质检",
      "platform_source": "HF 社区高票（ManyWorlds 20 票）+ 公开检索聚合",
      "heat_label": "数据质检",
      "hot_take": "ManyWorlds 用八项校验把改写视频的动作不兼容率从 23.9% 压到 3.3%，RoboTwin 从 29.2% 提到 38.3%，放出 80,894 对。",
      "sober_note": "内参冷思考：仍有约 28% 的入库视频带两帧以上错位；腕部视角 410 次只过 2 次；真机只有两个任务一个实验室。",
      "source_url": "https://arxiv.org/abs/2612.43752"
    },
    {
      "topic_title": "仿真器也要被真机教",
      "platform_source": "公开检索聚合（arXiv 12/29 技术报告；小红书未实采）",
      "heat_label": "真机反哺",
      "hot_take": "RS2R 让仿真器和策略轮流更新，《土耳其进行曲》从 245 个错音弹到零错音，钢琴自己复位并用 MIDI 打分。",
      "sober_note": "内参冷思考：零错音靠的是最后阶段在真机上逐音局部修正；每首曲子都要重拟合仿真；机器人听不到琴键，全程开环。",
      "source_url": "https://arxiv.org/abs/2612.46234"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.46176",
      "route": "力控与触觉",
      "title": "Online Impedance Adaptation for Contact-Rich Manipulation via Diferentiable Reward Gradients",
      "affiliation_or_authors": "Ziqi Wang, Bruce Qing Tang, Lingbo Feng, Chang Liu, Zhibo Pang",
      "one_liner": "400 次真机试探内在线调阻抗：换低摩擦表面约 6 次恢复，峰值法向力只有贝叶斯优化一半",
      "abs_url": "https://arxiv.org/abs/2612.46176"
    },
    {
      "arxiv_id": "2612.41909",
      "route": "World Model · WAM",
      "title": "DexWAR: Reliable Dexterous Manipulation via World Model-Guided Action Refinement",
      "affiliation_or_authors": "Changhong He, Xuetao Xing, Zhibo Zhang",
      "one_liner": "力矩增强世界模型反传梯度改动作：真机工业装配 41.5%，比基础策略高 14.5 点",
      "abs_url": "https://arxiv.org/abs/2612.41909"
    },
    {
      "arxiv_id": "2612.47147",
      "route": "World Model · WAM",
      "title": "PixelWorld: Physically Consistent Video Generation with Pixel Programming",
      "affiliation_or_authors": "Siyuan Ma, Ruotian Peng, Yuntian Wang 等（香港中文大学 SphereLab）",
      "one_liner": "LLM 直接写 Python 算动力学并吐 RGB 帧：9 个基准胜过扩散与混合基线（HF 20 票）",
      "abs_url": "https://arxiv.org/abs/2612.47147"
    },
    {
      "arxiv_id": "2612.44305",
      "route": "灵巧与跨本体",
      "title": "Unifying Fingertip Motion and Joint Posture for Dexterous Hand Retargeting",
      "affiliation_or_authors": "Juhan Park, Yeoncheol Jang, Joong Gil Kim, Hansol Park, Junha Cha, Kyungjae Lee",
      "one_liner": "按关节语义对齐手型：八款灵巧手屈曲相关 0.88/0.91，只对指尖只有 0.47/0.58",
      "abs_url": "https://arxiv.org/abs/2612.44305"
    },
    {
      "arxiv_id": "2612.42300",
      "route": "Agentic · Harness",
      "title": "DexHarness: Harness Learning for Dexterous Manipulation",
      "affiliation_or_authors": "Dongjae Jeon, Hyunseung Kim, Kangwook Lee",
      "one_liner": "两阶段 harness 学习不改权重：DexBench 15 任务把 Astra 从 44.7% 提到 76.3%",
      "abs_url": "https://arxiv.org/abs/2612.42300"
    },
    {
      "arxiv_id": "2612.46225",
      "route": "系统与效率",
      "title": "ED-WAM: Execution-Aware Adaptive Denoising for World Action Models",
      "affiliation_or_authors": "Hongbo Gao, Sifan Zhou, Ao Li, Yicheng Tang, Yumeng Ji, Zefan Feng",
      "one_liner": "执行感知自适应去噪：Fast-WAM 在 LIBERO 快 1.7 倍、RoboTwin 2.0 快 3.5 倍",
      "abs_url": "https://arxiv.org/abs/2612.46225"
    },
    {
      "arxiv_id": "2612.41662",
      "route": "自改进 · RSI",
      "title": "Uni-MemRSI: Recursive Self-Improvement through Generalizable Memory for Robot-Use Agents",
      "affiliation_or_authors": "Zefan Feng, Yaoyu Yang, Tianqi Ni, Zhi Tao, Sifan Zhou, Fengyu Yang",
      "one_liner": "工具与场景参数解耦的递归自改进：RoboDojo 平均 94.35 分、成功率 93.15%",
      "abs_url": "https://arxiv.org/abs/2612.41662"
    },
    {
      "arxiv_id": "2612.47093",
      "route": "World Model · WAM",
      "title": "MixWorld: Sim-and-Real Co-Training for Robotic World Models",
      "affiliation_or_authors": "Lei Huang, Abhay Deshpande, Samuel M. Batema, Edison Zhu, Muhammad Zubair Irshad, Sergey Zakharov",
      "one_liner": "真机加仿真联合训练世界模型：策略评估 Spearman 从 0.196 升到 0.475",
      "abs_url": "https://arxiv.org/abs/2612.47093"
    }
  ]
});
