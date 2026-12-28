window.__registerBriefIssue && window.__registerBriefIssue("2026-12-28", {
  "date": "2026-12-28",
  "issue_no": "NO.30 · 2026.12.28",
  "editor_headline": "人类视频自带动作标签，真机回放 23%→66%",
  "editor_deck": "今日 2 篇头版 6 篇精选：伪标签协同训出动作标注；0.56M 修正头补上 VLA 一秒延迟。",
  "route_focus": "人类视频动作标注 / VLA 延迟逐步修正 / 灵巧重定向参考设计 / 全身智能体真机迭代 / 双臂主动观察 / 跨本体功能抓取 / 世界模型物理对齐 / 人形行为基础模型",
  "source_window": "arXiv cs.RO 12/22–12/25 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.40520",
      "title": "Semi-Supervised Inverse Dynamics Models: Labeling Human Videos with Robot Actions",
      "authors_short": "Junsung Park, Jaehwi Song, Byeongguk Jeon, Suchae Jeong, Sungdong Kim, Minjoon Seo, Hyungmok Son, Kimin Lee",
      "affiliation": "Config · KAIST · 首尔大学",
      "route": "灵巧与跨本体",
      "verdict_title": "人类视频自带动作标签：真机回放 23%→66%",
      "pain": "人类视频没有动作标签；只在机器人数据上训的逆动力学模型，一跨到人手就失准。",
      "bet": "先用只带腕部视角的老师模型给人类视频打伪标签，再和机器人真动作一起协同训练学生模型。",
      "io_spec": "两帧三视角图像（左右腕+正面）→ 每臂 6 维相对位姿+夹爪状态，14 维动作",
      "fig_path": "issues/media/2026-12-28/2612.40520.png",
      "fig_guide": "看图：左为只用机器人数据，右为伪标签协同训练，跨本体鸿沟被填平。",
      "grounding": "Config · KAIST · 首尔大学；人手用与机器人同款手指设计的手持夹爪，腕相机位置也一致 · 阶段一只用两条腕视角训老师 IDM 给人类视频打伪动作，阶段二用腕+正面三视角把机器人真动作与伪动作一起训学生 IDM · 500 段人类视频、200 个任务，标签来自追踪器实测：累计平移误差比老师 IDM 低 23%，也胜过潜动作与视觉 SLAM 基线 · 真机回放三个操作任务，平均进度成功率从老师 IDM 的 23% 提到 66% · 只用 IDM 标注的人类视频训流匹配策略，四个真机任务平均 57%，接近用同样数量机器人示范微调的 70% · 放出 10000 小时带动作标签的人类示范；机器人侧为双臂 Robotiq 2F-85；局限是学生模型学的是老师模型的偏差，伪标签本身仍带误差",
      "code_status": "项目页已开 · 代码与数据集见项目页",
      "abs_url": "https://arxiv.org/abs/2612.40520",
      "pdf_url": "https://arxiv.org/pdf/2612.40520",
      "project_url": "https://semi-supervised-idm.github.io/"
    },
    {
      "arxiv_id": "2612.38437",
      "title": "NUDGE: Efficient Structured Action Correction for Vision-Language-Action Models under Latency",
      "authors_short": "Youngjin Hong, Tian Xie, Mingen Li, Hantao Ye, Ross Worobel, Houjian Yu, Yang Zhao, Changhyun Choi",
      "affiliation": "明尼苏达大学",
      "route": "端到端 VLA",
      "verdict_title": "冻结 VLA 加 0.56M 修正头：一秒延迟 53%→70%",
      "pain": "VLA 推理比控制节拍慢，等新动作块算出来机器人状态已经变了，命令对不上当前状态。",
      "bet": "不碰 VLA 权重，只学一个有界近恒等变换（增益、偏置、平面旋转）逐步修正过期命令。",
      "io_spec": "当前状态+16×16 图像+最近动作+延迟步数 → 15 维修正参数，VLA 全程冻结",
      "fig_path": "issues/media/2026-12-28/2612.38437.png",
      "fig_guide": "看图：(a) 朴素异步抓空，(b) NUDGE 修正 3.4 毫米抓到；下为修正量曲线。",
      "grounding": "明尼苏达大学电气与计算机工程系，NSF 与韩国 NRF 资助 · LIBERO 头 0.56M 参数，三层宽 256 的 SiLU MLP，末层零初始化即恒等；输入 1658 维运动上下文（8 维本体状态、动作差分、5 条已执行动作、16×16 图像与帧差、执行相位、延迟），不用语言也不用 VLA 隐层 · LIBERO 40 个任务：两个最大训练延迟下 80.63%，A2C2 为 80.25%、朴素异步 77%，动作加加速度比 A2C2 低 12.9%；NUDGE+ 在 LIBERO Spatial 未见延迟上 74.7%（朴素 63.3%、A2C2 64.0%），RTC 总分 84.75% 仍最高 · 真机 ALOHA2 双臂 + SmolVLA，左臂香蕉插入每条件 30 次：自然延迟 80.0%、约一秒延迟 70.0%，朴素异步为 70.0% 与 53.3% · 局限：真机只有一个任务；NUDGE+ 训练要用延迟 rollout 数据",
      "code_status": "项目页已开 · 代码未见",
      "abs_url": "https://arxiv.org/abs/2612.38437",
      "pdf_url": "https://arxiv.org/pdf/2612.38437",
      "project_url": "https://hongyoungjin.github.io/nudge_website/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.40583",
      "title": "LeanRetarget: Are We Overcomplicating Physics-Based Dexterous Retargeting?",
      "authors_short": "Mingrui Yu, Yufei Jia, Hao-Fang Cheng, Changhao Wang, Yongpeng Jiang, Shuqi Zhao, Yixiao Wang, Masayoshi Tomizuka",
      "affiliation": "UC Berkeley · 清华大学 · 斯坦福大学",
      "route": "灵巧与跨本体",
      "verdict_title": "50 条灵巧重定向全过：给 RL 好起点就够",
      "pain": "物理重定向越堆越复杂：动力学课程、接触奖励、虚拟物体控制器，精度和耗时还是下不来。",
      "bet": "先把运动学参考和考虑驱动的动作参考做扎实，让 RL 只管接触交互与反馈修正。",
      "io_spec": "人手位姿+物体参考轨迹（30Hz）→ Sharpa Wave 手关节指令，MuJoCo/MJWarp 内训练",
      "fig_path": "issues/media/2026-12-28/2612.40583.png",
      "fig_guide": "看图：上为 50 条任务全成功，下为换参考掉分、加训练机制反而不涨。",
      "grounding": "UC Berkeley · 清华大学 · 斯坦福大学（Masayoshi Tomizuka 通讯）· 在 DexRetargetBench 第一组 50 条序列上评测，覆盖 ARCTIC、OakInk2、HOT3D、TACO、DexterHand 五个数据集的双臂、多物体、铰接物体与手内操作，机器人手为 Sharpa Wave，10 个评测种子 · 成功率 100%，物体跟踪 AUC 97.1%，算力约为 RL 基线的十分之一 · 消融：运动学参考换成 FlashCHORD 掉到 58.6%、ReGrind 88.0%、TopoRetarget 96.0%；去掉动作参考掉到 81.8%；加手部跟踪奖励 AUC 96.4%、加接触奖励 92.6%、加 VOC 课程成功率掉到 77.0% · 局限：只做仿真，未上真机；物体质量与关节摩擦是补的合理值",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.40583",
      "pdf_url": "https://arxiv.org/pdf/2612.40583",
      "project_url": "https://lean-retarget.github.io/"
    },
    {
      "arxiv_id": "2612.37604",
      "title": "Body-of-Thought: Benchmarking Agentic Programming with Whole-body Physical Reasoning",
      "authors_short": "Bowen Li, Ziyong Ma, Yifan Lin, Jonathan Li, Zihan Wang, Wenshan Wang, Deva Ramanan, Guanya Shi, Sebastian Scherer",
      "affiliation": "卡内基梅隆大学 · 多伦多大学 · UC Berkeley · 富士通",
      "route": "Agentic · Harness",
      "verdict_title": "全身推理靠真机反馈：四轮迭代到 80%",
      "pain": "编码智能体写得出桌面抓取程序，但需要全身平衡与接触的任务没人系统评过。",
      "bet": "20 个全身任务加可控沙盒看它依赖什么抽象，再用真机执行反馈迭代 real2sim2real。",
      "io_spec": "特权物体位姿+本体状态 → 智能体写的推理程序与混合技能 → Unitree G1 的 PD 指令",
      "fig_path": "issues/media/2026-12-28/2612.37604.png",
      "fig_guide": "看图：上为 20 个任务与可控沙盒，下为真机七分钟清障搬运的时间线。",
      "grounding": "卡内基梅隆大学 · 多伦多大学 · UC Berkeley · 富士通；43 关节人形，评测了 20 个任务域中的 8 个（易/中/难三档），每种方法 48 小时墙钟与 20 美元 token 预算，八卡 H200 · 沙盒分白盒与黑盒两轨、五种配置 A0–A4；难档（多物体非抓取操作、工具使用）三种模型全部 0%，中档最高 67% · 同一策略同一初始状态从 IsaacLab 零样本搬到 MuJoCo 全部失败（爬楼梯后翻、端箱子后仰）· 真机 Unitree G1 加 OptiTrack 动捕，Obstructions 加重箱子任务每轮 5 次：两个智能体初始都很差，四轮迭代后都到 80%，中间轮次会因收紧前置条件而回落 · 局限：现用特权物体位姿与动捕状态，尚无视觉；不含示范数据",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.37604",
      "pdf_url": "https://arxiv.org/pdf/2612.37604",
      "project_url": "https://jaraxxus-me.github.io/BoTBench/"
    },
    {
      "arxiv_id": "2612.37531",
      "title": "PER: Learning Active Perception for Bimanual Manipulation via Role and Viewpoint Prediction",
      "authors_short": "Wenjiang Xu, Yanan Hao, Pengfei Yi, Yingjie Ma, Wanting Li",
      "affiliation": "中国科学院自动化研究所 · 中国科学院大学",
      "route": "端到端 VLA",
      "verdict_title": "闲手臂当观察手：真机双臂 45.25% 居首",
      "pain": "双臂平台的头相机离得远，任务区域只占几个像素；手臂一动，腕相机又被挡住或出画。",
      "bet": "每步预测每条手臂的角色和五维相对视点，再据此联合生成两条手臂的动作。",
      "io_spec": "头+双腕图像+指令+本体 → 每臂角色分数与 5 维视点 → 双臂动作块（30Hz 执行）",
      "fig_path": "issues/media/2026-12-28/2612.37531.png",
      "fig_guide": "看图：π0.5 左臂空转挂不上杯子；PER 让左腕相机跟拍右夹爪后挂上。",
      "grounding": "中国科学院自动化研究所 · 中国科学院大学；每任务 20k 步训练（四卡 A100），前 15k 用真值角色与视点 · 仿真 RoboTwin 2.0（ALOHA-AgileX、ARX5）八任务：Clean 57.38%、Randomized 31.63%，比最强基线 RAIL 高 2.25 与 2.38 点；真机双臂 Piper 四任务：45.25% 与 28.00%，比 RAIL 高 3.75 与 1.50 点 · 消融：去掉角色与视点 Clean 51.25%/Randomized 19.25%，只加角色 53.75%/29.50%，完整 PER 58.50%/31.25% · 换角色任务（Hang Mug、Handover Microphone）比 RAIL 高 11 与 7 点 · 参数 3.79B、每 50 步动作块推理 92.8 毫秒（RTX 4090）· 局限：提升幅度只有几个点；推理耗时略高于 π0.5 的 73.8 毫秒",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.37531",
      "pdf_url": "https://arxiv.org/pdf/2612.37531",
      "project_url": "https://hea1or.github.io/PER/"
    },
    {
      "arxiv_id": "2612.38805",
      "title": "CrossFunGrasp: Cross-Embodiment Functional Grasp Synthesis via Coordinated Optimization of Functional Contacts and Grasp Stability",
      "authors_short": "Xiangyu Zhang, Aiguo Song, Linhu Wei, Xinyi Li, Xianyi Zhu, Zhiyuan Wu",
      "affiliation": "东南大学",
      "route": "灵巧与跨本体",
      "verdict_title": "不训机器人手：功能抓取 29.6%→80%",
      "pain": "跨本体抓取只求稳不求能用；功能抓取又都要针对每只手单独训练或做重定向。",
      "bet": "把人手接触拆成操作接触与保持接触，功能指对准功能部件，其余手指按保持接触做先验。",
      "io_spec": "物体点云+任务说明 → 接触/部件/角色图 → X-Hand、Shadow、Allegro 的腕位姿与关节",
      "fig_path": "issues/media/2026-12-28/2612.38805.png",
      "fig_guide": "看图：手指角色映射到三只手，功能指都扣在扳机上，下为真机 X-Hand。",
      "grounding": "东南大学仪器科学与工程学院；只用 AffordPose 与 OakInk 的人类抓取训练，不在任何机器人手上训练 · CVAE 预测接触概率、16 个 MANO 手部部件标签与操作/保持角色，任务过滤留下真正操作功能部件的样本 · 九个物体三只手：平均功能成功率 80.0%、抓取成功率 85.5%，五个最新方法最高只有 29.6% 与 78.5%；真机 X-Hand 功能成功率 78.0% · 稳定优化只调腕位姿与支撑指，功能指对齐保持不变 · 局限：角色标注靠任务指定或从人类抓取推断；真机只测一只手",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.38805",
      "pdf_url": "https://arxiv.org/pdf/2612.38805",
      "project_url": "https://shanexyzhang.github.io/Crossfungrasp/"
    },
    {
      "arxiv_id": "2612.40834",
      "title": "WorldPACE: Physically Aligned Post-Training for Reliable World Modeling",
      "authors_short": "Yuquan Xue, Chuanrui Zhang, Zhiliang Zhu, Zhirui Fang, Jinwei Liu, Baorui Ma, Ziwei Wang",
      "affiliation": "南洋理工大学 · 哈尔滨工程大学 · Noetix Robotics",
      "route": "World Model · WAM",
      "verdict_title": "世界模型后训练：真机汉诺塔 20%→45%",
      "pain": "世界模型看着像但不守物理：接触动力学、物体状态变化和任务边界都会凭空编，长时预测越滚越偏。",
      "bet": "用价值引导的探索补齐失败与偏差交互，再让模型在自己的预测历史上做物理对齐的自强制训练。",
      "io_spec": "冻结 π0.5 的引导轨迹与真实执行结果 → 后训练 Cosmos 3 → 动作条件的未来视频预测",
      "fig_path": "issues/media/2026-12-28/2612.40834.png",
      "fig_guide": "看图：左为接触保真与长时一致，中为两段式后训练，右为综合分与下游指标。",
      "grounding": "南洋理工大学 · 哈尔滨工程大学 · Noetix Robotics；骨干为 Cosmos 3，Wan 2.2 做跨骨干验证 · 价值引导探索用公开的 RoboTwin 微调 π0.5 检查点并冻结，引导权重取 -0.1 至 -0.8，记录成功、部分成功与失败结果 · WorldArena 2.0 综合分 33.72→46.36，分布外 +50.5%；作为模拟器策略成功率 75%（+50%），空间准确率 0.782（+24.7%），PSNR 21.3 dB（+10.6 dB），作为评估器的结果判断误差 3.7 个百分点（-87.6%）· 真机操作：用其做模型式 RL 时 Stacking 60%→75%、Picking 20%→45%、Adjust Bottle 80%→90% · 局限：朴素 SFT 在同样数据上反而掉到 26.02，说明收益全靠引导数据；跨骨干结果与主对比分开看",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.40834",
      "pdf_url": "https://arxiv.org/pdf/2612.40834",
      "project_url": "https://xxreinsno.github.io/worldpace/"
    },
    {
      "arxiv_id": "2612.39159",
      "title": "LatentBFM: A Latent-Predictive Behavioral Foundation Model for Zero-Shot Humanoid Whole-Body Control",
      "authors_short": "Zeru Zhao, Junhao Li, Yujun Liang, Yuzhi Jiang, Aoyang Li, Han Ding, Lijun Zhu",
      "affiliation": "华中科技大学",
      "route": "RL 后训练",
      "verdict_title": "换掉 FB 表示：姿态目标 241→270",
      "pain": "无监督 RL 的人形行为基础模型几乎都靠 FB 表示，对比目标和正交约束压住了潜空间的表达力。",
      "bet": "改用 TD-JEPA 预测未来潜特征，并用训练与推理共享的参考度量搭统一的零样本接口。",
      "io_spec": "29 自由度 G1 状态 + 提示向量 z（奖励/姿态/动作跟踪）→ 50Hz 关节指令，权重冻结",
      "fig_path": "issues/media/2026-12-28/2612.39159.png",
      "fig_guide": "看图：一套冻结权重同时做奖励控制、姿态目标、动作跟踪与受扰恢复。",
      "grounding": "华中科技大学；29 自由度 Unitree G1 仿真，训练动作数据比基线更少 · 300 个姿态目标达成 270 个，UFO-192M 为 241 个；关节跟踪误差 8.85°→8.02° · 对比 UFO 官方 WR10 读出：速度 RMSE 降 39.3%，42 个技能平均奖励高 16.34%，下蹲幅度范围 2.17 倍；八种动力学扰动下 RMSE 全部更低 · 同一冻结策略在真机 G1 上以 50Hz 跑三种接口，不做机上更新 · 局限：主结果在仿真；真机只报与仿真接近，未给成功率",
      "code_status": "论文未提代码",
      "abs_url": "https://arxiv.org/abs/2612.39159",
      "pdf_url": "https://arxiv.org/pdf/2612.39159"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "人类视频终于带上动作标签，还开源一万小时",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "数据规模",
      "hot_take": "Config 与 KAIST 用半监督 IDM 给人类视频打机器人动作标签，累计平移误差降 23%，真机回放 23%→66%，并放出 10000 小时带标签示范。",
      "sober_note": "内参冷思考：标签是伪标签，学生模型学的是老师模型的偏差；策略仍只到机器人示范的 70%（57% 对 70%）；评测是 500 段 200 任务，硬件只有双臂 2F-85。",
      "source_url": "https://arxiv.org/abs/2612.40520"
    },
    {
      "topic_title": "延迟这件小事：0.56M 参数就够",
      "platform_source": "公开检索聚合（arXiv 12/23 新文；小红书无登录态、未实采）",
      "heat_label": "VLA 延迟",
      "hot_take": "NUDGE 冻结 VLA 只加 0.56M 参数的修正头，LIBERO 40 任务与 A2C2 持平，真机一秒延迟下 53.3%→70%。",
      "sober_note": "内参冷思考：RTC 的 84.75% 仍是最高；真机只有左臂香蕉插入一个任务、每条件 30 次；修正头不读语言也不读 VLA 隐层。",
      "source_url": "https://arxiv.org/abs/2612.38437"
    },
    {
      "topic_title": "智能体自改 harness 的风，吹到全身控制",
      "platform_source": "HF 社区高票 + 公开检索聚合（HF 日榜；arXiv 12/22 新文）",
      "heat_label": "Harness 跨界",
      "hot_take": "HF 日榜前两名仍是智能体自改评测（3DGameAgentBench +230、RSIBench +186）；机器人侧 BoT 把同一范式搬上 Unitree G1，四轮真机迭代到 80%。",
      "sober_note": "内参冷思考：BoT 难档任务三种模型全 0%，真机每轮只有 5 次、靠动捕特权状态；沙盒里的解法换个物理引擎就全崩。",
      "source_url": "https://arxiv.org/abs/2612.37604"
    },
    {
      "topic_title": "世界模型开始被要求交物理作业",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "物理对齐",
      "hot_take": "WorldPACE 在 Cosmos 3 上做物理对齐后训练，WorldArena 2.0 综合分 33.72→46.36，真机汉诺塔 20%→45%。",
      "sober_note": "内参冷思考：同样数据不做价值引导的朴素微调反而掉到 26.02，说明收益全靠引导数据；真机三格每格样本很小，跨骨干结果单列。",
      "source_url": "https://arxiv.org/abs/2612.40834"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.40608",
      "route": "Agentic · Harness",
      "title": "Auriga-Atom: Hierarchical Composition of Deliberative Planners and Action Models for Bimanual Manipulation",
      "affiliation_or_authors": "Chengcheng Wang, Yuheng Shi, Jinjing Zhao, Yutong Wang 等",
      "one_liner": "冻结规划器+冻结动作模型分层组合：16 任务 52.3% 对 49.5%",
      "abs_url": "https://arxiv.org/abs/2612.40608"
    },
    {
      "arxiv_id": "2612.39252",
      "route": "灵巧与跨本体",
      "title": "Ego2Dex: Learning Dexterous Manipulation through Shared Human-Robot Hand Latents",
      "affiliation_or_authors": "Qingyu Fan, Yong Wang, Lei Zhou, Jinkun Hao 等",
      "one_liner": "共享手部潜空间把第一视角人手示范迁到多只灵巧手",
      "abs_url": "https://arxiv.org/abs/2612.39252"
    },
    {
      "arxiv_id": "2612.38187",
      "route": "力控与触觉",
      "title": "Exo-UMI: An In-the-Wild Robot Teaching System with Exoskeleton Tracking and the Action-Conditioned Tactile Expert",
      "affiliation_or_authors": "Pengyu An, Yancong Wei, Yu Zhang, Sicheng Liu 等",
      "one_liner": "外骨骼定位 3.6 毫米+触觉专家：软方块堆叠 65%→90%",
      "abs_url": "https://arxiv.org/abs/2612.38187"
    },
    {
      "arxiv_id": "2612.39884",
      "route": "World Model · WAM",
      "title": "SwiftRTC: Accelerating Real-Time Chunking in World Action Models Without Retraining",
      "affiliation_or_authors": "Jiaming Tan, Guodong Lv, Yixing Zhang, Daquan Zhou 等",
      "one_liner": "不重训给 WAM 实时分块提速 1.71–2.40 倍，传送带抓取 86.7%",
      "abs_url": "https://arxiv.org/abs/2612.39884"
    },
    {
      "arxiv_id": "2612.37569",
      "route": "力控与触觉",
      "title": "Sensorless Bilateral Force Feedback for Low-Cost Scaled Teleoperation",
      "affiliation_or_authors": "Leonardo Camacho Peláez（单作者）",
      "one_liner": "无力传感器的双臂力反馈，约 3000 美元，14 人检出 91% 障碍",
      "abs_url": "https://arxiv.org/abs/2612.37569"
    },
    {
      "arxiv_id": "2612.40345",
      "route": "力控与触觉",
      "title": "Fast Touch Processing via Tactile Token Pruning",
      "affiliation_or_authors": "Max Haufe, Christian Mayr, Roberto Calandra",
      "one_liner": "触觉 ViT 剪掉 88% token，Jetson 上提速 3.5 倍",
      "abs_url": "https://arxiv.org/abs/2612.40345"
    },
    {
      "arxiv_id": "2612.38897",
      "route": "系统与效率",
      "title": "LLaVA-OneVision-2.5: Towards Codec-Native Full-Frame-Rate Streaming Intelligence",
      "affiliation_or_authors": "Yin Xie, Yunyao Yan, Weisong Liu 等（LMMs-Lab）",
      "one_liner": "码流原生 tokenization：4B/9B 模型 30fps 流式理解，HF +32 票",
      "abs_url": "https://arxiv.org/abs/2612.38897"
    }
  ]
});
