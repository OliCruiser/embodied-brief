window.__registerBriefIssue && window.__registerBriefIssue("2026-12-27", {
  "date": "2026-12-27",
  "issue_no": "NO.29 · 2026.12.27",
  "editor_headline": "自写笔记库上真机，拆主板到位 7.6%→66.2%",
  "editor_deck": "今日 2 篇头版 6 篇精选：真机拆解靠自写笔记库到位；只加两个预测头，抽纸巾 58.9%→98.2%。",
  "route_focus": "VLA 记忆监督 / 真机工业拆解自改进 / 机器人使用智能体与物理校验 / 双臂灵巧智能体策略 / 单目视频灵巧操作 / 运动世界模型 / 人形全身控制",
  "source_window": "arXiv cs.RO 12/23–12/25 公告新文（去重已上刊后 48 篇候选）· Hugging Face Daily Papers · 社区公开检索（小红书未实采）",
  "lead_papers": [
    {
      "arxiv_id": "2612.40330",
      "title": "STARS*: Staged Agentic Robotic Disassembly System with a Self-Improving Frontier Model",
      "authors_short": "Chang Liu, Sibo Tian, Jiuzhou Lei, Xiao Liang, Minghui Zheng",
      "affiliation": "德州农工大学（Texas A&M University）",
      "route": "自改进 · RSI",
      "verdict_title": "自写一套笔记，真机拆板到位 7.6%→66.2%",
      "pain": "前沿模型直接控臂又慢又贵，毫米级到位常失败；VLA 换个型号就废。",
      "bet": "只在一块源板上练：模型自己写并递归修订一套测量与移动的笔记库，另一个模型审计后冻结。",
      "io_spec": "侧视+腕视 RGB 与机器人状态→Astra 读笔记库三次决策→代码技能拆件并分拣",
      "fig_path": "issues/media/2026-12-27/2612.40330.png",
      "fig_guide": "看图：左为拆解系统，中为核心与子智能体三次决策，右为自改进写出并冻结的笔记库。",
      "grounding": "德州农工大学；真机 UR5e + Robotiq 2F-85 加长指，只用一路侧视和一路腕视 RGB，不用深度、标定和力传感；GPT-6.2 Astra（xhigh 推理）权重固定，另一个模型 Claude Fable 5.2 审计自改进过程是否泄漏信息 · 在一块源板上练出 CALIPER（文字笔记 + 代码例程），每种元件的接触密集技能由一次人工示范生成；源板新摆放 100% 到位，同模型直接控制加 π0.5 harness 只有 18% · 五块陌生主板（含两块随机旋转）64.6% 到位，π0.5 harness 3.2%；E 板 66.2%，同模型直接控制 7.6%，π0.5 harness 3.8%；末端到起始位姿平均距离 20.6 毫米降到 5.9 毫米；每个成功任务省 94% 时间、50% token · 自改进三阶段：只在线练习 52.5% → 加离线修订 66.2% → 再离线更新 75.0%；最难的内存条即使离线更新后也只有 30% · 每种元件每个摆放跑 10 次；局限：薄而视觉不清的元件（内存条）仍是硬骨头，接近过程限三次决策",
      "code_status": "项目页已开 · 论文未提代码",
      "abs_url": "https://arxiv.org/abs/2612.40330",
      "pdf_url": "https://arxiv.org/pdf/2612.40330",
      "project_url": "https://stars-disassembly.github.io"
    },
    {
      "arxiv_id": "2612.40741",
      "title": "R3M-WAM: Rethinking End-to-End Memory Supervision for History-Dependent Robotic Manipulation",
      "authors_short": "Yiqi Deng, Jiafeng Xu, Haoming Xu, Xiaowen Chang, Xiurui Guo, Yaqing Xu, Hao Dong",
      "affiliation": "北京航空航天大学 · 北京大学 · 中国科学院大学 · 北京理工大学 · 中国人民大学 · QYRO",
      "route": "端到端 VLA",
      "verdict_title": "只加两个预测头：抽纸巾 58.9%→98.2%",
      "pain": "同一画面该往左还是往右取决于历史；记忆分支只靠动作去噪学，等于把两种答案平均。",
      "bet": "冻结预训练 VLA/WAM，只给记忆分支加潜动作预测和未来特征预测两个非去噪目标，一阶段微调。",
      "io_spec": "图像+指令+本体状态+定长循环记忆→预训练骨干→20 或 32 步动作块；辅助头只在训练时用",
      "fig_path": "issues/media/2026-12-27/2612.40741.png",
      "fig_guide": "看图：(a) 同画面两种正确动作；(b) 只靠去噪；(c) 加预测目标后记忆选对分支。",
      "grounding": "北京航空航天大学 · 北京大学 · 中国科学院大学 · 北京理工大学 · 中国人民大学 · QYRO（实习期间完成）；底座是开源 LaWAM（视频流来自 Wan2.2-5B），记忆用定长 GRU 或 Mamba2 状态，在动作块边界在线更新 · RMBench 九个任务：单任务策略平均 66.6%，一个联合 Mamba2 策略覆盖九任务 61.1%；DiM-WAM 总分 69.8% 仍领先，但依赖历史交互的 M(n) 组本法 67.3% 对 56.3% · 真机 AGIBot G2 抽纸巾（头相机加双腕相机，143 条示范，30Hz，每块 32 步）：无记忆 33/56（58.9%）→ 本法 55/56（98.2%），两者同数据同预训练同 2 万步更新 · 2.6B 参数，RTX 5090 上每块 107.6 毫秒（OpenWAM-α 6B 约 170 毫秒）· 局限：真机只测一个任务；不需要子任务标注但依赖每任务 50 条公开示范",
      "code_status": "论文未提代码与项目页",
      "abs_url": "https://arxiv.org/abs/2612.40741",
      "pdf_url": "https://arxiv.org/pdf/2612.40741"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.40549",
      "title": "LoopRUA: A Self-Improving Robot-Use Agent: the Winning Solution to PhyRC 2027 Phase 1",
      "authors_short": "Jiaming Wang",
      "affiliation": "Dexmate · 新加坡国立大学",
      "route": "Agentic · Harness",
      "verdict_title": "两台机器人给人台穿 T 恤：35 队第一",
      "pain": "机器人使用智能体多在桌面任务；两台机器人协调穿衣服这种长程可变形任务没人碰。",
      "bet": "开发期让编码智能体在仿真里提假设做实验，验证通过才准改程序，运行时只跑冻结的纯相机程序。",
      "io_spec": "五路 RGB-D+关节状态→冻结程序（运行时无 VLM）→两台机器人各 9 维速度指令",
      "fig_path": "issues/media/2026-12-27/2612.40549.png",
      "fig_guide": "看图：左为开发期假设与验证判据，右为运行时纯相机程序，下为四个阶段实拍帧。",
      "grounding": "单作者 Jiaming Wang（Dexmate 与新加坡国立大学）；编码智能体是 Claude Code + Claude Opus 5.5，权重固定；Isaac Sim 6.0.1 里两台 Hello Robot Stretch 4 给坐姿人台穿 V 领短袖，布局随机（人台与椅子最多偏 10 厘米、30 度）· PhyRC 2027 第一阶段 35 支队伍第一：三个隐藏布局各拿满 50 分、0.393 分/秒，唯一另一个满分队 0.163（2.4 倍），22 队只拿到捡起衣服的 5 分 · 本地评测每局满分，0.60±0.10 分/秒，控制步中位 4.9 毫秒（CPU）；验证否掉 15 次修改中的 7 次，其中 5 次曾被回放或小样本看好 · 局限：全在仿真；衣服尺寸缩放 ±5% 满分局只占 38% 与 63%；隐藏布局得分率明显低于本地，原因无法查；单局仿真超过一小时",
      "code_status": "论文未提代码",
      "abs_url": "https://arxiv.org/abs/2612.40549",
      "pdf_url": "https://arxiv.org/pdf/2612.40549"
    },
    {
      "arxiv_id": "2612.41331",
      "title": "GroundedRUA: Local Physical Grounding for Long-Horizon Robot-Use Agents",
      "authors_short": "Yuanshuai Li, Yuping Yan, Yunqi Zhao, Jiaqi Cheng, Bingxun Guo, Yaochu Jin",
      "affiliation": "西湖大学",
      "route": "Agentic · Harness",
      "verdict_title": "不训练只加物理校验：100 任务 70.7%",
      "pain": "机器人使用智能体只看图像和控制器状态，动作没到位、进度被修复弄坏都不知道。",
      "bet": "给冻结模型接一层确定性的本地物理计算：动作前验可达，动作后诊断偏差，跨步保住已有进度。",
      "io_spec": "机载图像+本体状态→可达性校验/偏差诊断/进度保护→冻结 GPT-6.2-Sol 决策修复",
      "fig_path": "issues/media/2026-12-27/2612.41331.png",
      "fig_guide": "看图：左为到位不等于完成的两种失败，中为执行层校验与进度保护，右为 BEHAVIOR-1K 对比。",
      "grounding": "西湖大学可信与通用人工智能实验室；单个冻结 GPT-6.2-Sol，不训练策略、不用特权状态、不建持久地图、不写脚本化恢复 · BEHAVIOR-1K 全部 100 个任务 300 局零样本：完成率 70.7%、平均进度 0.809，第二次独立 rollout 的 Pass@2 为 78.0%；同推理开销下把 MobileRUA 的 42.0% 抬到 63.0% · 消融：去掉动作级校验和进度保护，20 任务严格完成率 75.0%→30.0%，手臂卡死次数翻三倍；已完成的运行里 53.8% 至少出现十次手臂动作没做完 · 真机 Galaxea R1 Lite 与 Unitree G1-D 零样本跑通多阶段移动操作（真机换 GPT-6.3-Astra，只给定性视频，未给成功率）· 局限：14 个任务单次 rollout 全败，多为精细可变形操作与遮挡下的多步状态跟踪",
      "code_status": "项目页已开 · 论文未提代码",
      "abs_url": "https://arxiv.org/abs/2612.41331",
      "pdf_url": "https://arxiv.org/pdf/2612.41331",
      "project_url": "https://behavior1k-champion.com/"
    },
    {
      "arxiv_id": "2612.41434",
      "title": "ProDigi: Towards Generalized Dexterous Manipulation with Agentic Policies",
      "authors_short": "Sooyoung Kim, Nicolas Dickenmann, Sai Haneesh Allu, Daniel Wu, Jack Xu, Ankit Goyal",
      "affiliation": "Proception AI",
      "route": "灵巧与跨本体",
      "verdict_title": "57 关节双臂：120 个任务解掉 110 个",
      "pain": "让大模型直接当策略的方案都在平行夹爪上；多指双手加腰的 57 个关节没人验证。",
      "bet": "见任务前先让智能体自己写好感知、规划、抓取代码并自测，任务中每秒规划一次再观察结果。",
      "io_spec": "三路相机+57 关节测量→GPT-6.3 Astra 每秒给全身动作→看结果后重规划",
      "fig_path": "issues/media/2026-12-27/2612.41434.png",
      "fig_guide": "看图：五行真机任务（分垃圾、叠碗、抽屉放罐、香蕉入碗、形状插块）各一次成功过程。",
      "grounding": "Proception AI 技术报告；机器人 Proception 1（双臂多指加可动腰，共 57 关节），Newton 物理 + Isaac Sim 渲染 · RoboLab-Dex 把 RoboLab-120 的 120 个任务换成仿真 Proception 1：按原评分解 110 个（91.7%），改正三处误判后 113 个（94.2%）；此前最好公开成绩 89.2% 用的是单臂平行夹爪；同一批任务换回 Franka Panda 只解 67 个（55.8%）· 真机五个任务各三次零样本 12/15（分垃圾、叠碗、抽屉放罐、香蕉入碗、形状插块）· 消融：准备阶段和可动腰贡献最大，换更新的模型比加推理更管用；承诺开源 ProDigi 与 RoboLab-Dex，当前未放出",
      "code_status": "代码待公开 · 公司页已开",
      "abs_url": "https://arxiv.org/abs/2612.41434",
      "pdf_url": "https://arxiv.org/pdf/2612.41434",
      "project_url": "https://www.proception.ai/"
    },
    {
      "arxiv_id": "2612.40788",
      "title": "DexTrust: Learning Dexterous Manipulation from Noisy Hand-Object Estimates in Monocular Videos",
      "authors_short": "Haoxuan Xu, Yinghao Liu, Chengfeng Zhao, Haoran Xu, Yao Sun, Liang Pan, Yuan Liu",
      "affiliation": "香港科技大学 · 哈尔滨工业大学（深圳）· ACE Robotics",
      "route": "灵巧与跨本体",
      "verdict_title": "单目视频学灵巧操作：真机十任务 76/100",
      "pain": "单目视频估出的手和物体位姿有噪声，接触前后的误差影响完全不同，强化学习容易学崩。",
      "bet": "用指尖力做接触门：接触前奖励跟手物距离，接触后跟参考物体运动，并在线纠偏、从前接触态重启。",
      "io_spec": "单目视频估计参考+指尖力→残差强化学习策略→多指手关节动作；单卡 4090 约半小时",
      "fig_path": "issues/media/2026-12-27/2612.40788.png",
      "fig_guide": "看图：(a) 接触门切换奖励信任；(b) 共模与差模误差；(c) 三款灵巧手结果。",
      "grounding": "香港科技大学 · 哈尔滨工业大学（深圳）· ACE Robotics；参考轨迹用 HaMeR + MegaPose 从单视角估计 · DexYCB 45 段、TACO 30 段：Wuji / Inspire / XHand 三款手 82.2% / 82.2% / 80.0% 与 50.0% / 46.7% / 43.3%，同用估计输入的最强基线 CHORD 为 44.4% 与 23.3% · ACE-Data-0 上参考视角从 8 个减到 1 个仍有 94.5%，REGRIND 平均只有 38.5% · 训练每任务约 31.5 分钟（CHORD 1.44 小时、DexMachina 8.9 小时）· 真机天机臂加一代 Wuji 手，十个日常任务各 10 次共 76/100：擦鞋、装水果入袋、放球入篮、碗放盘各成 9 次，叠积木和切豆腐各只成 5 次",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.40788",
      "pdf_url": "https://arxiv.org/pdf/2612.40788",
      "code_url": "https://github.com/HaoxuanXU1024/DexTrust",
      "project_url": "https://haoxuanxu1024.github.io/DexTrust/"
    },
    {
      "arxiv_id": "2612.41448",
      "title": "Motion World Models for Robot Control",
      "authors_short": "Xiang Li, Yichi Zhang, Kanchana Ranasinghe, Ryan Burgert, Michael S. Ryoo",
      "affiliation": "纽约州立大学石溪分校",
      "route": "World Model · WAM",
      "verdict_title": "多预测两样东西：真机装水果 17→33",
      "pain": "世界模型只预测 RGB，画面怎么变全靠外观硬学，能给策略的线索太少。",
      "bet": "把像素运动、相对深度和 RGB 拼成一张图一起预测，只训 LoRA，动作头读一次前向的特征。",
      "io_spec": "多路 RGB+指令+本体→Wan2.2-TI2V-5B（LoRA）→动作头一次前向出 17 步动作块",
      "fig_path": "issues/media/2026-12-27/2612.41448.png",
      "fig_guide": "看图：上为 RGB 世界模型与分支式做法，下为本法把三视角三模态拼成一张图联合预测。",
      "grounding": "纽约州立大学石溪分校；底座 Wan2.2-TI2V-5B，只训 DiT 的 LoRA；推理时不解码未来画面，动作头一次前向直接出动作块 · CALVIN ABC→D 只用 CALVIN 数据：1,000 条链平均链长 4.743/5，基础版 4.625；消融里多模态预测明显好过只预测 RGB · 真机 xArm7 按顺序装五种水果：装进 33/50 对 RGB 世界模型 17/50，十个回合里 4 次装满五个（基线 0 次）· 真机摆水果：2 厘米内 32/50，π0.5 为 29/50 · 双臂 Galaxea A1X 端锅上灶 3/10，RGB 世界模型 0/10，π0.5 1/10；局限：真机样本都只有十次，双臂任务成功率仍低",
      "code_status": "代码与权重已开",
      "abs_url": "https://arxiv.org/abs/2612.41448",
      "pdf_url": "https://arxiv.org/pdf/2612.41448",
      "code_url": "https://github.com/LostXine/MWMs",
      "project_url": "https://lostxine.github.io/MWMs/"
    },
    {
      "arxiv_id": "2612.40660",
      "title": "SteerWBC: Precise and Steerable Whole-Body Control for Humanoids",
      "authors_short": "Jingze Zhang, Ziyu Meng, Dianyi Yang, Min Yang, Haoyu Shao, Xianhao Wang, Zimeng Yuan, Song-Chun Zhu, Baoxiong Jia, Siyuan Huang",
      "affiliation": "北京大学 · BIGAI · 清华大学 · 山东大学 · 北京理工大学 · 中国科学技术大学 · 北京航空航天大学",
      "route": "灵巧与跨本体",
      "verdict_title": "一个策略追六个关键点：腕部误差 7 毫米",
      "pain": "人形操作数据少，但人手的、手持夹爪的、别的机器人的示范很多，现有全身控制器会漂几厘米。",
      "bet": "用掩码 Transformer 直接强化学习训一个策略，按指令只追头、双腕、骨盆、踝里任意几个关键点。",
      "io_spec": "稀疏 6D 关键点轨迹（50Hz）+本体历史→掩码 Transformer→29 自由度关节位置偏移",
      "fig_path": "issues/media/2026-12-27/2612.40660.png",
      "fig_guide": "看图：上为空中写字与行走，(b)(c) 为异构示范映射到可选关键点接口，(d) 为 G1 真机三任务。",
      "grounding": "北京大学 · BIGAI 通用人工智能国家重点实验室 · 清华大学等；1,383 段未见动作上腕部位置误差约 7.0–7.2 毫米，比 Anchor 1 低近 3 倍、比 ScaleBFM 低 7 倍 · EgoDex（人手）、HiFi-UMI-2K（手持夹爪）、H1-2（人形）三套数据腕部跟踪成功率都不低于 99.94%；SIMPLE 358 段示范回放成功率 88.8% · Isaac Sim 里配 GR00T N1.7 闭环三任务平均 86.7%（Anchor 1 为 56.0%）· 真机 Unitree G1 左手腕装 UMI 夹爪：开环回放 53/60（插笔 17/20），GR00T N1.7 闭环 41/60（68.3%），腕部误差 11.1–15.9 毫米、姿态 2.9–3.6 度；闭环成功率逐任务 80% / 65% / 60%",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.40660",
      "pdf_url": "https://arxiv.org/pdf/2612.40660",
      "code_url": "https://github.com/zhangjingze21/SteerWBC",
      "project_url": "https://steerwbc.github.io/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "HF 日榜：具身只剩一条，榜首全是智能体自改",
      "platform_source": "HF 社区高票（RSIBench +181 · 3DGameAgentBench +142 · Multivac-RSI +48 · LLaVA-OneVision-2.5 +32）",
      "heat_label": "HF 日榜",
      "hot_take": "今天 HF 日榜 50 条里，票数过 30 的十条有四条在讲智能体改自己的 harness 或组织；具身相关最高的是 +32 的 LLaVA-OneVision-2.5。",
      "sober_note": "内参冷思考：OV2.5 是 30fps 流式多模态理解，22 个离线视频基准赢过 Qwen3.5-9B，但不直接产动作；具身票数被智能体话题挤走。",
      "source_url": "https://huggingface.co/papers/2612.38897"
    },
    {
      "topic_title": "机器人使用智能体：一天三篇，全靠冻结权重",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "3 篇 RUA",
      "hot_take": "STARS* 真机拆主板、LoopRUA 仿真给人台穿衣、GroundedRUA 跑 BEHAVIOR-1K，三篇都不训权重，只改程序或加本地物理校验。",
      "sober_note": "内参冷思考：三篇都压在闭源前沿模型上（GPT-6.2 Astra / Sol、Claude Opus 5.5）；LoopRUA 衣服尺寸变 5% 满分局就掉到 38%，GroundedRUA 真机只有定性视频。",
      "source_url": "https://arxiv.org/abs/2612.41331"
    },
    {
      "topic_title": "真机样本还是小：十几次、几十次就报成功率",
      "platform_source": "公开检索聚合（arXiv 12/24 新文；小红书无登录态、未实采）",
      "heat_label": "真机样本",
      "hot_take": "DexTrust 真机十任务共 100 次 76%，ProDigi 真机五任务 15 次成 12 次，SteerWBC 在 G1 上开环 60 次、闭环 60 次。",
      "sober_note": "内参冷思考：ProDigi 每个任务只有 3 次，DexTrust 叠积木和切豆腐各只成 5 次，SteerWBC 闭环三任务 60%–80% 区间很宽，都不足以下结论。",
      "source_url": "https://arxiv.org/abs/2612.41434"
    },
    {
      "topic_title": "记忆这件事：只靠去噪学不会",
      "platform_source": "公开检索聚合（arXiv 12/24 新文 + 当日上刊；小红书无登录态、未实采）",
      "heat_label": "记忆监督",
      "hot_take": "R3M-WAM 说动作去噪对记忆是错的监督信号，加潜动作和未来特征预测后，真机抽纸巾从 58.9% 涨到 98.2%。",
      "sober_note": "内参冷思考：真机只测了一个任务、143 条示范；RMBench 总分 66.6% 仍低于 DiM-WAM 的 69.8%，优势集中在依赖历史的 M(n) 组。",
      "source_url": "https://arxiv.org/abs/2612.40741"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.39819",
      "route": "灵巧与跨本体",
      "title": "SSPARC: Stable Streaming Parallel Text-to-Motion Humanoid Robot Controller",
      "affiliation_or_authors": "Jinyi Sun, Zuxing Lu, Yangsong Zhang, Han Zhou, Kangjie Ye 等",
      "one_liner": "流式多轨语言直出全身动作：仿真执行 97.1%，零样本上 G1",
      "abs_url": "https://arxiv.org/abs/2612.39819"
    },
    {
      "arxiv_id": "2612.41084",
      "route": "自改进 · RSI",
      "title": "World2Code: Rethinking the Role of Video Diffusion in Code World Models",
      "affiliation_or_authors": "Xuechen Wang, Yangguang Zhang, Yanming Yang, Bingshan Hu, Wenguan Wang 等",
      "one_liner": "视频模型造事件、代码管状态：单目视频反推可执行世界（定性）",
      "abs_url": "https://arxiv.org/abs/2612.41084"
    },
    {
      "arxiv_id": "2612.41132",
      "route": "Agentic · Harness",
      "title": "COLD: Correcting Open-Loop Dexterous Trajectories from Reinforcement Learning with LLMs and Human Feedback",
      "affiliation_or_authors": "Xing Liu, Jun Wan, Haochen Liu, Zhenyu Zou, Yunlong Dong 等",
      "one_liner": "不重训策略：七次修改、40 次真机把装配做到 52 秒全程",
      "abs_url": "https://arxiv.org/abs/2612.41132"
    },
    {
      "arxiv_id": "2612.40587",
      "route": "端到端 VLA",
      "title": "EquiKey: Object-Centric SE(3)-Equivariant Keypose Guidance for One-Shot VLA Adaptation",
      "affiliation_or_authors": "Zhian Su, Wei Yu, Yicheng Ma, Xidan Zhang, Weijie Kong 等",
      "one_liner": "一条示范适配：RoboTwin 2.0 十个新任务 77.1%，真机 73.3% 对 18.3%",
      "abs_url": "https://arxiv.org/abs/2612.40587"
    },
    {
      "arxiv_id": "2612.40558",
      "route": "力控与触觉",
      "title": "SuTaR: Surrogate-Guided Tactile Residual Learning for Vision-Language-Action Models",
      "affiliation_or_authors": "Bo Yin, Jingyun Chang, Yifan Chen, Kaiyou Song 等",
      "one_liner": "触觉残差加代理校验：真机三任务 62.7%，GR00T 基线 26.7%",
      "abs_url": "https://arxiv.org/abs/2612.40558"
    },
    {
      "arxiv_id": "2612.38303",
      "route": "灵巧与跨本体",
      "title": "DexGauge: Benchmarking Dexterous Manipulation Beyond Task Success",
      "affiliation_or_authors": "Langyong Shi, Pengfei Wang, Runru Zhang, Chengjin Pi, Yulong Zhao 等",
      "one_liner": "七任务 11 个控制器：只有两项有成功，差异要靠约束违规区分",
      "abs_url": "https://arxiv.org/abs/2612.38303"
    },
    {
      "arxiv_id": "2612.39744",
      "route": "力控与触觉",
      "title": "Belief in Hand: Purely Tactile Object Reorientation from Unknown Initial Poses",
      "affiliation_or_authors": "Lennart Röstel, Johannes Pitz, Leon Sievers, Berthold Bäuml",
      "one_liner": "纯触觉无视觉：仿真 92%，零样本上力控人形手 76%–95%",
      "abs_url": "https://arxiv.org/abs/2612.39744"
    }
  ]
});
