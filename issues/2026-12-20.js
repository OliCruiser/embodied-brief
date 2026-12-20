window.__registerBriefIssue && window.__registerBriefIssue("2026-12-20", {
  "date": "2026-12-20",
  "issue_no": "NO.22 · 2026.12.20",
  "editor_headline": "人机协作帮倒忙，动作先彩排再出手",
  "editor_deck": "今日 2 篇头版与 6 篇精选：厨房协作基准里没有智能体赢过单人，VLM 先审轨迹再执行把 π0.5 抬到 94.2%。",
  "route_focus": "人机协作评测 / 动作彩排与技能树 RSI / 动作图像跨本体 WAM / 免示范 VLA 适配 / 世界模型系统辨识 / 人形精密装配",
  "source_window": "arXiv 周中未上刊新文 (12/15–12/17，周日无新列表) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.27404",
      "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
      "authors_short": "Jin Hyeon Kim, Seonghu Jeon, Hyunkoo Lee, Tongmin Kim, Junsu Kim, ..., Yuke Zhu, Danfei Xu, Jiajun Wu, Marc Pollefeys, Sunghwan Hong, Youngjae Yu, Seungryong Kim, Yunsung Lee",
      "affiliation": "KAIST · maum.ai · 首尔大学 · 佐治亚理工 · ETH Zürich 等",
      "route": "Agentic · Harness",
      "verdict_title": "人机厨房协作大考：四个前沿智能体全拖慢人类",
      "pain": "现有基准要么没人、要么搭档是脚本、要么把推理延迟排除在外，机器人跟真人协作到底行不行没人算过。",
      "bet": "造五个长程厨房任务加会沟通的 VLM 人类搭档，延迟与沟通两两交叉成四种模式，再用真人真机复核一遍。",
      "io_spec": "多视角图像+任务说明+语音消息→前沿智能体或 VLA 出位姿/关节目标→按墙钟计时算团队效率与人类负担",
      "fig_path": "issues/media/2026-12-20/2612.27404.png",
      "fig_guide": "看图：(a)五个任务，(b)动态分工对话，(e)带延迟时没有智能体赢过单人，(f)仿真与真机同款失败。",
      "grounding": "HF +50 · 排行榜已开 · 仿真 MuJoCo/RoboCasa 厨房，400 个智能体回合 + 500 个 VLA 回合；真机双臂 I2RT YAM + 头显相机 + 双腕相机，5 名参与者、每组 3 次 · 四个前沿智能体（GPT-6 Astra、Gemini 4 Argon、Claude Opus 5.5、Claude Fable 5.2）带延迟时团队效率 S 全为负（−2.14 至 −3.39），人类被拖慢 36–47.5%，机器人贡献仅 0.1–2.1% · 真机 S −2.05 至 −2.69、拖慢 32.7–52.9%，40 组里 39 组为负；π0.5 只做到 −0.23 但一个子任务都没完成 · 遥操对照 H-R 达 +0.69、贡献 27.6%、拖慢 7.5%，说明瓶颈在策略不在硬件 · 水果串与清理两任务里延迟让被挡时间翻倍（62→130 秒、19→41 秒），Gemini 4 Argon 单次决策 35.9 秒 · 真机每个任务各暴露一次安全事故：四次撞到场景，一次夹爪压到参与者手上 · 局限：真机只有 5 名实验室成员，样本小",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.27404",
      "pdf_url": "https://arxiv.org/pdf/2612.27404",
      "code_url": "https://github.com/worv-ai/COOK-E",
      "project_url": "https://worv-ai.github.io/COOK-E/"
    },
    {
      "arxiv_id": "2612.24235",
      "title": "ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree",
      "authors_short": "Mu Huang, Yubin Hu, Liangjun Xing, Kerui Ren, Tao Lu, Bo Dai, Yinghao Xu",
      "affiliation": "复旦大学 · Robbyant（蚂蚁集团）· 上海交通大学 · 布朗大学 · 香港大学 · 香港科技大学",
      "route": "自改进 · RSI",
      "verdict_title": "动作先彩排再执行：冻结 π0.5 从 76.8% 抬到 94.2%",
      "pain": "VLM 只管高层规划和事后补救，策略给出的轨迹一旦歪掉就不可逆，低层动作精度没人管。",
      "bet": "让 VLM 在执行前逐段审 TCP 轨迹并按需改写，再用离线 RSI 把纠错沉淀成跨任务共享的阶段技能树。",
      "io_spec": "多视角图像+策略提议的 TCP 轨迹+按需 3D 点查询→VLM 判继续或改写→机器人执行改写后的动作块",
      "fig_path": "issues/media/2026-12-20/2612.24235.png",
      "fig_guide": "看图：(a)技能树三层与离线演化，(b)冻结策略与执行之间的彩排环节，(c)94.2%/58.1% 与 2.4 倍更小的树。",
      "grounding": "HF +13 · RoboTwin 2.0 Hard 50 任务 500 回合：冻结 π0.5 76.8%→94.2%（+17.4 点），同设置 Harness VLA 84.6%、Spotter 71.8%，GPT-6.2 Astra 直接控 72.0% · RoboDojo 42 任务 420 回合：冻结 InternW0-∆ 24.0%→58.1%（+34.1 点），最强智能体基线 RoboDawn 47.2% · 技能树零样本迁到 LingBot-VLA2 92.8%→96.0%（失败率降 44.4%）· 树 74,040 词对扁平提示 177,463 词（42%），18 个共享阶段模块只占 4.6% 词量却提供 60.2% 检索到的指导，每轮只长 1.0%，验证只跑 92 任务中的 46 个 · 消融（10 任务×10 种子）：去掉彩排 90.0%→75.0%、关节行程 22.9→36.5 rad、VLM 决策 8.94→13.37 次；去掉 3D 点查询最低 74.0% · 真机双臂 Franka FR3 零样本 sim-to-real：GPT-6.2 直接控 3/10，彩排自己的动作后 10/10 · 局限：VLM 推理带来延迟，只适用准静态操作",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.24235",
      "pdf_url": "https://arxiv.org/pdf/2612.24235"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.26898",
      "title": "WAIM: Scaling Cross-Embodiment Manipulation with World Action Image Models",
      "authors_short": "Xuan Lv, Yuhang Huang, Junyan Xu, Yijie Tang, Zhiyuan Yu, Zhinan Yu, ..., Xinwang Liu, Wei Chen, Renjiao Yi, Chenyang Zhu, Ruizhen Hu, Kai Xu",
      "affiliation": "国防科技大学 · 武汉大学 · 北京人形机器人创新中心 · 北京大学 · 深圳大学 · 中科院工业人工智能研究所",
      "route": "World Model · WAM",
      "verdict_title": "把动作画成图像：7000 小时跨本体单模型四榜 SOTA",
      "pain": "跨本体 WAM 的动作分支各训各的，动作与未来画面分在两个空间，视频先验用不上，机器人之间也共享不了。",
      "bet": "把末端位姿和夹爪状态渲染成动作图像序列，与未来 RGB 一起用视频扩散主干预测，本体专属解码器再读出数值动作。",
      "io_spec": "多源本体图像+指令→视频扩散主干联合预测未来画面与动作图像→本体专属解码器出数值动作",
      "fig_path": "issues/media/2026-12-20/2612.26898.png",
      "fig_guide": "看图：(a)传统 WAM 的异质空间，(b)WAIM 的共享动作图像，(c)数据量曲线与四榜对比。",
      "grounding": "约 7,000 小时跨本体示范（AgiBot World、RoboCasa、RoboCasa365、RoboTwin 2.0、Genie Sim 3.0、LIBERO）· 单模型不做基准专属后训练：LIBERO 均值 99.2%、LIBERO-Plus 86.86%（此前最好 ACoT-VLA 86.6、π0.5 84.4）、RoboTwin 2.0 Clean2Random 81.5%（InternW0-∆ 81.0）、RoboColiseum 指令遵循 90.43 / 鲁棒 88.09（GO-3 Nano 89.1 / 82.78）· 数据 1k→7k 小时：LIBERO-Plus 74.10→86.86、RoboTwin C2R 53.16→73.4、RoboColiseum 77.39→90.43 · 真机 Franka（7 轴单臂）与 AgiBot G2（16 轴双臂）三任务各 20 次：WAIM 71.67% 对单独训练的 π0.5 60.83%、FastWAM 43.33%，倒水 30%→60%、收拾桌面 70%→90% · 消融：动作图像 74.10% 对末端位姿 60.10%、光流 63.40%；去掉高斯平滑掉 5.76 点 · 局限：真机只有三任务、每任务 20 次，尚未开源",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.26898",
      "pdf_url": "https://arxiv.org/pdf/2612.26898"
    },
    {
      "arxiv_id": "2612.25949",
      "title": "Demonstration-Free VLA Adaptation by Inferring Actions from Task-Agnostic Probing",
      "authors_short": "Donghyun Shin, Jimin Ryu, Byeonghwi Kim, Yejun Kim, Seongwon Cho, Jonghyun Choi",
      "affiliation": "首尔大学 · 成均馆大学",
      "route": "端到端 VLA",
      "verdict_title": "换相机不重采示范：UR10e 真机 54.2% 涨到 92.4%",
      "pain": "VLA 换个相机位置或底座朝向就掉成功率，重新采示范又贵，而且每个任务都得重来一遍。",
      "bet": "让机器人在新配置里随便动十分钟，用同一套动作专家从前后两帧反推刚才执行的动作，再按层正则保住操作能力。",
      "io_spec": "探测时记录的图像对+自身动作→同一动作专家做逆动力学回归→按层放缩更新得到适配后的 VLA",
      "fig_path": "issues/media/2026-12-20/2612.25949.png",
      "fig_guide": "看图：(a)源配置 97% 到目标 17%，(b)随机探测加逆动力学更新，(c)零示范 82.5% 超带示范 57.5%。",
      "grounding": "基础策略 π0.5（LIBERO 源配置 96.9%）· 仿真 LIBERO 40 任务、三档视角偏移加 10/20/30° 动作坐标系旋转共六种配置，每种子 2,000 回合、三个种子：均值 54.0%→87.7%，比要用目标示范的 DART 高 11.7 点 · 真机 UR10e 四个任务（堆方块、按订书机、放柠檬、挂胶带）每任务 36 次，第三人称相机挪位加 30° 旋转：54.2%→92.4%，比 DART 高 27.1 点 · 探测数据：仿真 20 Hz 每配置 5 万帧约 42 分钟；真机 30 Hz 清空桌面约 1.8 万帧 10 分钟 · 适配：仿真 1 万步更新、真机 1 千步 · 局限：真机只测了一种目标配置",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.25949",
      "pdf_url": "https://arxiv.org/pdf/2612.25949",
      "project_url": "https://donghyun1228.github.io/projects/probe/"
    },
    {
      "arxiv_id": "2612.28387",
      "title": "GAF-WAM: Geometry-Aligned Features for Direct Geometric Conditioning within the Action Expert in World Action Models",
      "authors_short": "Ying Chai, Chenghong Li, Yu Li, Rong Zhang, Yushuo Chen, Kaida Shi, Wei Min, Yebin Liu",
      "affiliation": "清华大学 · 北京航空航天大学 · Shadow AI",
      "route": "World Model · WAM",
      "verdict_title": "几何直连动作专家：LIBERO 99.15%，真机叠块 16/20",
      "pain": "WAM 的动作专家只能隔着视频表征间接看几何，叠放、折盒这类空间关系一复杂就偏。",
      "bet": "冻结 VGGT 提当前几何，再用轻量适配器把视频特征映射成未来几何，两者经并行交叉注意力直接条件化动作专家。",
      "io_spec": "多视角图像+指令→视频专家与几何适配器出当前/未来几何→动作专家交叉注意力条件化出动作块",
      "fig_path": "issues/media/2026-12-20/2612.28387.png",
      "fig_guide": "看图：(a)观测、几何、动作三段，(b)LIBERO/RoboTwin/真机雷达图，(c)真机三任务与仿真示例。",
      "grounding": "主干 Wan2.2-TI2V-5B（视频专家 30 层 3072 维、动作专家 30 层 1024 维，共享注意力）+ 冻结 VGGT 第 23 层特征 · 同数据同初始化对比：LIBERO 均值 99.15%（LingBot-VA 96.85、Fast-WAM 95.40、X-WAM 91.90、ACG-WAM 94.35），RoboTwin 2.0 均值 92.37%（Clean 92.98 / Rand 91.76，Fast-WAM 91.36）· 真机双臂 AgileX（每臂腕部相机加高低两路中央相机），每任务 20 次：放水果 18/20、叠方块 16/20、折盒装物 12/20，X-WAM 17/11/3、Fast-WAM 16/8/5 · 部署：17 Hz 执行、50 Hz 下发、约 1 秒一块、单张 RTX 4090 · 局限：未来几何要迭代去噪，推理更贵",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.28387",
      "pdf_url": "https://arxiv.org/pdf/2612.28387"
    },
    {
      "arxiv_id": "2612.24470",
      "title": "Knowing Where to Go: Generalizing Mobile Manipulation to Unseen Environments from a Single Video",
      "authors_short": "Albert Wilcox, Carl Brander, Isar Meijer, Animesh Garg, Marc Pollefeys, Oier Mees",
      "affiliation": "佐治亚理工 · ETH Zürich · 微软",
      "route": "端到端 VLA",
      "verdict_title": "一段看房视频救回移动操作：XR-1 成功率 4%→18.5%",
      "pain": "VLA 在熟悉的房间很稳，一换多房间户型就乱逛进错房间，成功率直接塌掉。",
      "bet": "先给一段户型导览视频，让 VLM 规划器显式预测 3D 结构并给出导航目标的距离和方位，冻结的 VLA 只管执行。",
      "io_spec": "导览视频+任务指令+当前第一视角→VLM 出子任务与极坐标导航提示→冻结 VLA 输出移动操作动作",
      "fig_path": "issues/media/2026-12-20/2612.24470.png",
      "fig_guide": "看图：(1)平铺 VLA 走错房间，(2)给真值空间提示就成功，(3)点云表示把放置率拉到接近神谕。",
      "grounding": "纯仿真（RoboCasa365 改造的多房间户型 + MolmoSpaces），10 个任务每设置 200 回合 · XR-1 执行器最难陌生户型：任务成功率 4.0%→18.5%，放置率 19.5%→49.6%，追平真值几何神谕（54.6%），是零样本 GPT-6 Astra 规划器 24.6% 的两倍多 · π0.5 执行器放置率 10.9%→24.8%（真值几何 32.5%）· 放置率与导航方位准确率强相关（Pearson r=0.89 / 0.85）· 关键发现：显式 3D（点云 + 3D RoPE）泛化最好，隐式几何与相机位姿损失在同分布更准却迁移更差，全量微调反而掉 12–17 点 · XR-1 预训练 10 万小时移动操作数据，换户型仍掉 69.8% · 局限：无真机，依赖导览视频与深度估计（Depth Anything 3 + 在线 SLAM）",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.24470",
      "pdf_url": "https://arxiv.org/pdf/2612.24470",
      "project_url": "https://pairlab.github.io/know-where-to-go"
    },
    {
      "arxiv_id": "2612.25700",
      "title": "World-Model-Based System Identification and Adaptive Humanoid Control",
      "authors_short": "Wenxi Chen, Vittorio Pastore, Alessandro Roncone, Mac Schwager",
      "affiliation": "Foundation Future Industries（Foundation Robotics）· 普渡大学 · 科罗拉多大学 · 斯坦福大学",
      "route": "RL 后训练",
      "verdict_title": "世界模型反推真机参数：人形多余踏步 24.9%→5.9%",
      "pain": "域随机化的范围全靠人拍：范围宽了策略变钝，范围没覆盖真机就站不稳，系统辨识又慢到要跑几小时。",
      "bet": "把可微世界模型当辨识器，直接对真机轨迹的多步预测误差求梯度反推动力学参数，再用损失曲率判断哪些参数可信。",
      "io_spec": "真机轨迹+动力学参数初值→世界模型多步预测误差反向传播→更新参数与可信度，再喂给条件化策略",
      "fig_path": "issues/media/2026-12-20/2612.25700.png",
      "fig_guide": "看图：左为 2.9 公斤初值被修正到 5.5 公斤（真值 5.8），右为带负载站立踏步距离 1.03 米降到 0.04 米。",
      "grounding": "硬件 MK1 全尺寸人形（27 个驱动关节）· 仿真：复用 MBRL 训练的世界模型（85 个随机化参数），64 条行走轨迹归一化误差 0.15 只用 8 秒，CMA 加仿真要 5.2 小时；65 个人形参数联合估计误差 0.073，直接回归基线 0.153 / 0.217 · 跨本体：Unitree G1/Go1/Go2、Agility Digit、Franka Panda 六个机器人-仿真器组合，5 到 94 个参数 · 真机 6 分钟数据做不确定性感知随机化修正：多余踏步 24.9%→5.9%（仿真神谕 4.5%），前倾 8.4°→5.6°，偏航误差 0.32→0.15 rad/s；点估计法虽到 5.6% 但盲改 78 个范围里的 45 个，全拉普拉斯只改 11 个 · 在线负载辨识：初始猜 2.9 公斤（真值 5.8）修正到 5.5，停下后多余踏步 32.2%→19.0%，收敛要 1–3 分钟 · 局限：编码器偏置等弱敏感参数仍辨识不准",
      "code_status": "项目页已开 · 代码待公开",
      "abs_url": "https://arxiv.org/abs/2612.25700",
      "pdf_url": "https://arxiv.org/pdf/2612.25700",
      "project_url": "https://wenxichen2746.github.io/WMsysID/"
    },
    {
      "arxiv_id": "2612.24612",
      "title": "CHIMERA: Compact Hybrid Intelligence for Precise Long-Horizon Robotic Assembly",
      "authors_short": "Kei Suzuki, Alexander Schperberg, Jing Liu, Toshiaki Koike-Akino",
      "affiliation": "三菱电机研究实验室 MERL · 三菱电机",
      "route": "Agentic · Harness",
      "verdict_title": "G1 装完宜家桌：π0.5 零成功，混合架构 80% 收尾",
      "pain": "长程精密装配要插、要拧、要翻桌，IROS 2026 宜家挑战赛上没有一支队伍用人形机器人把整串做完。",
      "bet": "高层推理调度学习策略与模型控制，人在环残差策略补精度和恢复，再用权重量化压缩把一堆模型塞进单卡。",
      "io_spec": "图像+机器人状态→VLM 判定子任务是否完成并切换→MPC/扩散/VLA/残差策略出动作，全程单张 RTX 5090",
      "fig_path": "issues/media/2026-12-20/2612.24612.png",
      "fig_guide": "看图：01 走到桌边、02 抓取对正、03 插入、04 旋入三圈、05 反复拧 20 圈、06 翻桌立起。",
      "grounding": "硬件 Unitree G1 人形，IROS 2026 宜家家具挑战赛任务：行走、抓取对正、插入、旋入、拧紧、翻桌 · 每子任务 30 次真机：抓取对正 83.3%→100%、插入 0→93.3%、旋入 0→93.3%、拧紧 53.3%→96.7%、翻桌 36.7%→90.0%，整串 0→80.0%（平均 230.2 秒）· 运行时用 Qwen3-VL-8B-Instruct 判定子任务完成 · 压缩（AutoEinSort）：Qwen 显存降 50.0%、π0.5 降 9.5%，成功率无退化；40% 权重量化下 π0.5 保留 81.50%、Qwen3-VL-8B 81.17%；RTX 5090 上 INT4/INT8 打包核单 token 提速 4.47× · 局限：残差策略要人在环教，只测了单一任务单一环境",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.24612",
      "pdf_url": "https://arxiv.org/pdf/2612.24612"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "人机协作大考出炉：机器人不是帮手是负担",
      "platform_source": "HF 社区高票（COOK-E +50）",
      "heat_label": "HF +50",
      "hot_take": "厨房协作基准挤进日榜前十：四个前沿智能体带延迟时团队效率全为负，争议点在于评测是不是太苛刻。",
      "sober_note": "内参冷思考：真机遥操对照能到 +0.69、贡献 27.6%，说明瓶颈在策略与延迟不在硬件；但真机只有 5 名实验室成员。",
      "source_url": "https://huggingface.co/papers/2612.27404"
    },
    {
      "topic_title": "动作先彩排再执行：VLM 开始管低层精度",
      "platform_source": "HF 社区高票（ARISE +13）",
      "heat_label": "HF +13",
      "hot_take": "高票说明大家盯着执行层：VLM 逐段审轨迹能拦下不可逆失败，但推理延迟和技能树膨胀是明摆着的代价。",
      "sober_note": "内参冷思考：冻结 π0.5 抬到 94.2%、技能树只占扁平提示 42% 词量，但作者自己承认只适用准静态操作。",
      "source_url": "https://huggingface.co/papers/2612.24235"
    },
    {
      "topic_title": "跨本体动作表示之争：数值向量还是渲染成图",
      "platform_source": "公开检索聚合（arXiv cs.RO 本周新文）",
      "heat_label": "动作表示",
      "hot_take": "同一批新文里两篇 WAM 走了两条路：WAIM 把动作渲染成图像去蹭视频先验，GAF-WAM 把几何直接接进动作专家。",
      "sober_note": "内参冷思考：WAIM 真机 71.67% 对 π0.5 60.83%、GAF-WAM 折盒 12/20，但两篇都没开源，数字暂时没人复现。",
      "source_url": "https://arxiv.org/abs/2612.26898"
    },
    {
      "topic_title": "免示范适配与系统辨识：真机部署前的两道补丁",
      "platform_source": "公开检索聚合（arXiv cs.RO 本周新文）",
      "heat_label": "真机部署",
      "hot_take": "换相机、换负载就掉链子最戳痛点：ProBE 十分钟探测把 UR10e 从 54.2% 拉到 92.4%，WMsysID 六分钟真机数据把踏步压到 5.9%。",
      "sober_note": "内参冷思考：两篇都是小样本验证，一个只测一种目标配置，一个只测一台 MK1，离通用部署还差得远。",
      "source_url": "https://arxiv.org/abs/2612.25949"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.26742",
      "route": "Agentic · Harness",
      "title": "Can Astra Guide a VLA to Solve RoboMME? A Self-Evolving Harness for Memory-Dependent Manipulation",
      "affiliation_or_authors": "中山大学 · TengenX",
      "one_liner": "800 回合 16 任务 97.1% 成功，54.9% 控制步免复核，比神谕参考高 13 点",
      "abs_url": "https://arxiv.org/abs/2612.26742"
    },
    {
      "arxiv_id": "2612.26546",
      "route": "灵巧与跨本体",
      "title": "FreeStrike: Learning Humanoid Badminton with Compatible Task Objectives",
      "affiliation_or_authors": "北京大学 · Booster Robotics",
      "one_liner": "开源 · Booster T1 真机 27 场 84 球里 54 球达标，中位出球速度 12.48 m/s",
      "abs_url": "https://arxiv.org/abs/2612.26546"
    },
    {
      "arxiv_id": "2612.28134",
      "route": "力控与触觉",
      "title": "ViViTac: A Gripper with Vision, Vibration, and Tactile Sensing for Operating Hinged Tools",
      "affiliation_or_authors": "清华大学深圳国际研究生院 · 鹏城实验室",
      "one_liner": "视触振三合一夹爪：五把剪刀识别 98.1%，八层裁剪 88% 对无多模态 18%",
      "abs_url": "https://arxiv.org/abs/2612.28134"
    },
    {
      "arxiv_id": "2612.28528",
      "route": "World Model · WAM",
      "title": "A²-JEPA: From Continuation to Consequences, Learning Action Dynamics in JEPA World Models",
      "affiliation_or_authors": "清华大学 · 北京智源人工智能研究院 · Tensorwell",
      "one_liner": "HF +7 · 扰动示范指令加逆动力学：Meta-World 专家外目标 23.9%→71.9%",
      "abs_url": "https://arxiv.org/abs/2612.28528"
    },
    {
      "arxiv_id": "2612.25982",
      "route": "灵巧与跨本体",
      "title": "DextraVerse: A Unified Platform for Tactile-Rich Bimanual Dexterous Manipulation",
      "affiliation_or_authors": "南洋理工大学 MARS Lab",
      "one_liner": "开源平台 · 仿真 RL 手技辅助遥操，单人每小时采 75 条示范；力输入比形变图更稳",
      "abs_url": "https://arxiv.org/abs/2612.25982"
    },
    {
      "arxiv_id": "2612.27871",
      "route": "端到端 VLA",
      "title": "Outcome or Process? Rethinking Supervision for Flow-Matching VLA Policies",
      "affiliation_or_authors": "宾夕法尼亚大学 · Synthoid.ai · 米兰理工",
      "one_liner": "蒸馏学速度场不学动作块：ManiSkill 四步部署涨 9.9 点，Meta-World 涨 12 点",
      "abs_url": "https://arxiv.org/abs/2612.27871"
    },
    {
      "arxiv_id": "2612.17766",
      "route": "RL 后训练",
      "title": "Rethinking Exploration in Online RL with Diffusion-Based Robot Policies",
      "affiliation_or_authors": "Inria（ENS · CNRS · PSL）",
      "one_liner": "HF +5 · 开源 · 结构化扰动探索：π0.5 真机 UR5 16.7%→36.7%",
      "abs_url": "https://arxiv.org/abs/2612.17766"
    },
    {
      "arxiv_id": "2612.26902",
      "route": "Agentic · Harness",
      "title": "StreamRUA: Full-Duplex Streaming Robot-Use Agents",
      "affiliation_or_authors": "上海交通大学 · 中关村学院",
      "one_liner": "开源 · 边生成边执行：首动 290.9 毫秒，LIBERO-PRO 63.8%、RoboSuite 92.0%",
      "abs_url": "https://arxiv.org/abs/2612.26902"
    }
  ]
});
