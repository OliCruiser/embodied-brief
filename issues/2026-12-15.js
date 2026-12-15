window.__registerBriefIssue && window.__registerBriefIssue("2026-12-15", {
  "date": "2026-12-15",
  "issue_no": "NO.17 · 2026.12.15",
  "editor_headline": "从训权重到传Skill：显式技能与亚秒级RUA霸榜HF",
  "editor_deck": "今日 8 篇精选与 8 条快讯：OpenSauce 与 Lento 1.0 领衔 HF 具身霸榜，双臂时序、视频数据池与人形齐发。",
  "route_focus": "显式Skill迁移免重训 / 极简ARI实时RUA / 双臂协作分块泄漏 / 视频世界模型数据平台 / 人形异构几何与激光自改进",
  "source_window": "arXiv 周二精选深挖 (12/10–12/11) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "authors_short": "Peiyan Li, Tianyi Xia, Yunfan Lou, Yutao Wang, Xiyu Zhu, Shanghang Zhang, Hanwu Liu, Yan Huang, Liang Wang, Tao Kong, Baoqiu Cui, Tieniu Tan 等",
      "affiliation": "中科院自动化所 (CASIA) · 清华 · 北大 · 小米 · Roban AI 等",
      "route": "Agentic · Harness",
      "verdict_title": "不训权重传Skill：跨8仿真2真机成本骤降百倍至$0.88",
      "pain": "换本体、相机或场景时，VLA与WAM动辄重采上千条示范加数百卡时微调，开发调试踩过的坑也全烂在日志里传不出去。",
      "bet": "OpenSauce将平台无关任务技能(策略/适用条件/排错/参考码)与绑定硬件的环境MCP解耦，让本地Coding Agent零示范编译落地。",
      "io_spec": "源端经验蒸馏Task Skill + 目标端环境MCP → 本地Coding Agent读技能编代码试跑修正 → 生成免高频调大模型的本地控制程序",
      "fig_path": "issues/media/2026-12-15/2612.17072.png",
      "fig_guide": "看图：(a)对比重训权重与零示范传Skill，(b)源端蒸馏→平台共享→接收端MCP绑定，(c)跨平台与降本实测。",
      "grounding": "HF +65 · 8仿真+2真机(AgileX NERO/ARX LIFT3)：Sim2Sim 41.1%→93.3%、Sim2Real 30%→89.4%、Real2Real 30%→94.4% · 跨平台100%胜π0.5(61.3%)/FastWAM(53.7%)，成本$0.88 vs $192",
      "code_status": "平台+项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.17072",
      "pdf_url": "https://arxiv.org/pdf/2612.17072",
      "project_url": "https://robot-opensauce.github.io/"
    },
    {
      "arxiv_id": "2612.18627",
      "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "authors_short": "Yixian Zhang, Yi Nie, Zuojun Li, Huanming Zhang, Jing Wei, Wenbo Ding, Yu Wang, Feng Gao, Chao Yu 等",
      "affiliation": "清华大学 · Striding AI · 无问芯穹 (Infinigence) · 中关村学院",
      "route": "Agentic · Harness",
      "verdict_title": "极简完备接口+纯仿真6.6k SFT：27B开源RUA真机0.89s",
      "pain": "靠闭源大模型写冗长CoT代码控机器人动辄十秒一顿，小开源VLM又操控拉胯，无约束编程接口更让有限数据方差爆炸。",
      "bet": "揭示Agent-Robot接口倒U规律并定格极简完备集Min ARI，仅用6.6k纯仿真闭环SFT训无CoT的Qwen3.8-27B，配RUAInfer云边协同加速。",
      "io_spec": "最新视角图+紧凑语义地图+执行回执 → 无CoT Qwen3.8-27B输出极简规范Python原语 → RUAInfer云边重叠0.89s闭环控制",
      "fig_path": "issues/media/2026-12-15/2612.18627.png",
      "fig_guide": "看图：(a)纯仿真训零样本上3真机与0.89s时延，(b)Min ARI五原语三能力，(c)前沿逼近GPT-6 Astra。",
      "grounding": "HF +51 · 零RL/零真机数据，8仿真(6未见切分)与3真机(Franka/双臂ARX X5/YAM)逼近GPT-6 Astra并解锁真机解数独 · 端到端时延0.89s(快Astra 10×+)",
      "code_status": "代码+推理框架开源",
      "abs_url": "https://arxiv.org/abs/2612.18627",
      "pdf_url": "https://arxiv.org/pdf/2612.18627",
      "code_url": "https://github.com/RLinf/RPent",
      "project_url": "https://lento-1.github.io"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.17541",
      "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
      "authors_short": "Hyeongmin Lee, Seonghu Jeon, Sunghwan Hong, Jaeyoon Jung, Suhwan Choi, Jin Hyeon Kim, Seungryong Kim, Yunsung Lee",
      "affiliation": "SeoulTech · KAIST · ETH Zurich · maum.ai · 首尔大学",
      "route": "端到端 VLA",
      "verdict_title": "揪出VLA分块动作泄漏：搭档停顿8秒真机成功率22%→50%",
      "pain": "双臂或人机协作一旦搭档停顿变速，π0.5竟提前抬锅崩盘(46%→10%)；连加时序扰动数据微调都救不回，只会死记示范节奏。",
      "bet": "查明根因是等待期动作块里提前混入了离开动作(Action Leakage)；提出Fermata三招：停顿位姿替换、损失掩码或学习等待门控。",
      "io_spec": "头腕相机+左臂本体 → 规则标等待段作Fermata-hold/mask训练或门控拦截 → 只要首段保持静止即重规划，等搭档就绪再动",
      "fig_path": "issues/media/2026-12-15/2612.17541.png",
      "fig_guide": "看图：(a)控左放右变速停顿评测，(b)右臂停顿致π0.5早抬锅，(c)Fermata将长停顿成功率拉涨近3倍。",
      "grounding": "HF +41 · 10任务基准上π0.5遇8–16s停顿46.4%→9.8%，Fermata三招均拉至27–34%(Oracle 46%) · 双臂YAM真机8s停顿均值22%→50%(递麦15%→75%)",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.17541",
      "pdf_url": "https://arxiv.org/pdf/2612.17541",
      "code_url": "https://github.com/worv-ai/collaparte",
      "project_url": "https://worv-ai.github.io/collaparte/"
    },
    {
      "arxiv_id": "2612.18985",
      "title": "Action-Conditioned Video World Model as a Generalist Robotic Data Platform",
      "authors_short": "Weiyang Jin, Haoyu Wu, Songchun Zhang, Jun-hao Zhuang, Yaowei Li, Zeyue Xue, Nan Duan, Xihui Liu 等",
      "affiliation": "香港大学 (HKU) · 京东 Joy Future Academy · 香港科技大学 · 中科大 等",
      "route": "World Model · WAM",
      "verdict_title": "双臂末端投影造视频数据池：982k窗口降损、Elo+52",
      "pain": "合成机器人视频看着逼真却不知对应啥控制指令、也没验证任务成败，直接拿去训策略极易混进幻觉噪声拖垮真机精度。",
      "bet": "改造MiniMax H3为Echo-RoboWorld：把双臂末端位置与夹爪开合投影进头视角条件生成，保留原指令与溯源打包为可审计H-pack。",
      "io_spec": "首帧头视角+场景文本+投影双臂EEF轨迹 → 动作条件视频世界模型生成并审计H-pack → 供给WAM持续预训或按比例替换微调",
      "fig_path": "issues/media/2026-12-15/2612.18985.png",
      "fig_guide": "看图：(1)实机动作生成，(2)跨智元/星海图/RoboCOIN三本体，(3)因果蒸馏，(4)生成-审计-训练飞轮。",
      "grounding": "HF +37 · ERWBench动作跟随75.32大幅超越DreamDojo(58.79) · Mixture-H由10k扩至982k动作损失0.02561→0.00781 · RoboTwin替换20%头视角洁净Elo+52",
      "code_status": "代码+项目页开源",
      "abs_url": "https://arxiv.org/abs/2612.18985",
      "pdf_url": "https://arxiv.org/pdf/2612.18985",
      "code_url": "https://github.com/WayneJin0918/Echo-RoboWorld",
      "project_url": "https://waynejin0918.github.io/echo-roboworld-page"
    },
    {
      "arxiv_id": "2612.18396",
      "title": "$Σ$-0: Learning Humanoid Dexterous Whole-Body Manipulation from Any Demonstration",
      "authors_short": "Sheng Yin, Rui Li, Jiabao Tang, Yingzhu Wang, Hanfang Liang, Qingyao Xu, Weixin Li, Yue Hu, Yunhong Wang, Siheng Chen",
      "affiliation": "上海交通大学 · 北京航空航天大学 · 中关村学院 · 密歇根大学",
      "route": "灵巧与跨本体",
      "verdict_title": "实测几何解耦控制器：G1吃公开+人手数据未见物涨53点",
      "pain": "UMI锁死同款夹爪相机，SONIC运动Token锁死源控制器；换个遥操栈或拿网上公开/人手穿戴数据就全作废，无法直接合池训练。",
      "bet": "Σ-0全用实测达成几何(头/根/双腕位姿+十指尖位置)作统一动作空间，加场景空间指尖重监督与进度自适应块混合，单固定控制器通吃。",
      "io_spec": "视觉+本体状态 → 几何策略预测头/根/腕位姿与十指尖轨迹 → 进度自适应块平滑送单一微调ScaleBFM全身控制+手部IK执行",
      "fig_path": "issues/media/2026-12-15/2612.18396.png",
      "fig_guide": "看图：上比UMI/SONIC强绑定与Σ-0统一几何，下示零本地遥操迁公开数据及跨控制器+人手混训真机。",
      "grounding": "HF +4 · Unitree G1真机(兼容Inspire/Dex3手)：合并人手+第二控制器数据令ID均值53.3%→83.3%、未见物8.3%→61.7% · 纯公开数据零本地遥操5任务65–100%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.18396",
      "pdf_url": "https://arxiv.org/pdf/2612.18396",
      "project_url": "https://shengyin1224.github.io/sigma0-humanoid/"
    },
    {
      "arxiv_id": "2612.18819",
      "title": "DexAnchor: Relation-Space Retargeting for Body-Referenced Geometry on Dexterous Humanoids",
      "authors_short": "Gilbert Tanner, Matthias Heyrman, Mayank Mittal, Shengzhi Wang, Marco Hutter",
      "affiliation": "苏黎世联邦理工学院 (ETH Zurich) · NVIDIA · 香港中文大学",
      "route": "灵巧与跨本体",
      "verdict_title": "关系空间保身体接触：单策略控G1灵巧手真机比5348手语",
      "pain": "传统人形重定向只独立对齐关节点，遇身体比例差异会把“手碰下巴”偏成“碰额头”，精细交互与手语语义瞬间错位。",
      "bet": "将人体语义表面锚点映射到机器人自身几何表面，按接触保零、远距按臂展缩放做全轨迹稀疏优化，训单一词标条件RL策略。",
      "io_spec": "单目视频 → SMPLest-X+WiLoR融合90s重建 → 表面锚点关系空间重定向(14臂DoF+逐指缩放) → 单词标RL策略控G1灵巧手",
      "fig_path": "issues/media/2026-12-15/2612.18819.png",
      "fig_guide": "看图：左从单目帧融合身体SMPLest-X与手部WiLoR网格，右经表面锚点关系空间重定向在人形躯干精准保住接触。",
      "grounding": "标注身体接触达成率77%胜最强基线50%，各类接触误差降41–60% · 单段视频重构仅~90s(对比旧法2小时) · Unitree G1灵巧手真机无参考轨迹直出5,348手语词",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.18819",
      "pdf_url": "https://arxiv.org/pdf/2612.18819",
      "project_url": "https://leggedrobotics.github.io/dexanchor/"
    },
    {
      "arxiv_id": "2612.18043",
      "title": "Practice to Recover, Learn to Practice: Recursive Self-Improvement of Assembly Recovery through Real-to-Sim Practice",
      "authors_short": "Zhiling Chen, Jingzhan Ge, Guanxiang Jing, Ruimin Chen, Mohsen Imani, Farhad Imani",
      "affiliation": "康涅狄格大学 (UConn) · 加州大学尔湾分校 (UC Irvine)",
      "route": "自改进 · RSI",
      "verdict_title": "激光抓装配假成功+自适应仿真刷题：一轮练习真机10/10",
      "pain": "精密装配歪斜半卡在RGB眼里常像已装好，VLM容易误放行；靠盲目域随机化练恢复技能又抓不住真机残留故障分布。",
      "bet": "RePract用激光轮廓仪量化真机装配偏差，反选能复现故障类的仿真参数优先刷未解状态，Coding Agent修恢复码并反向更新刷题器。",
      "io_spec": "冻结标称程序+激光扫描故障类 → 筛选匹配仿真器生成未解故障态 → Coding Agent迭代改恢复码 → 部署回流更新练习分布",
      "fig_path": "issues/media/2026-12-15/2612.18043.png",
      "fig_guide": "看图：左示RGB看似装好而激光查出倾角偏差，中为仿真未解故障刷题与Agent修码，右为部署质检反哺下一轮练习。",
      "grounding": "HF +3 · 6项精密装配Isaac→MuJoCo跨仿真71.7%胜最强基线52.3% · 双xArm6+Keyence LJ-X8200真机仅一轮练习即达齿轮啮合8/10、双轴端盖10/10",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.18043",
      "pdf_url": "https://arxiv.org/pdf/2612.18043",
      "project_url": "https://repract.github.io/"
    },
    {
      "arxiv_id": "2612.18505",
      "title": "SHADOW: Steering Generalist Humanoid Control through Terrain and Contact Gradients",
      "authors_short": "Haitong He, Hairuo Wei, Xinrong Yang, Zikang Zhu, Yangsheng Ye, Qun Wang, Kecheng Qin, Zike Yan, Zhongyu Li",
      "affiliation": "香港具身智能实验室 · 香港中文大学 · 仙工智能 (SEER Robotics) · 武汉大学",
      "route": "RL 后训练",
      "verdict_title": "44段平地动捕配地形接触梯度：G1深度视觉真机后空翻",
      "pain": "动捕参考全在平地录，无模型RL靠盲试在楼梯难踩稳脚掌，而传统可微世界模型在阶梯面缺水平梯度且断了触地反传链。",
      "bet": "在可微世界模型中加保值平面落脚梯度避台阶边、每步用FK重算地形几何打通连杆触地梯度、加接触概率头，再蒸馏深度视觉学生。",
      "io_spec": "平地参考窗+本体历史+机载深度图 → 经地形接地可微世界模型蒸馏的单控制器 → 直接输出G1全身关节目标跨障与翻滚起身",
      "fig_path": "issues/media/2026-12-15/2612.18505.png",
      "fig_guide": "看图：5行实拍Unitree G1仅凭机载深度相机单策略完成上阶跨台、下台后空翻、前滚翻、上下楼梯及同步遥操。",
      "grounding": "仅44段平地参考：7类地形LaFAN MPJPE较P-BFM降29%、下阶全脚掌着地55.2%→78.3%、抗推66.4%(+31.8点执行器随机化) · 9,016未见片段98.1% · G1真机部署",
      "code_status": "待公开",
      "abs_url": "https://arxiv.org/abs/2612.18505",
      "pdf_url": "https://arxiv.org/pdf/2612.18505"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "从“训权重”到“传Skill”：具身Agentic与三层架构重塑社区路线",
      "platform_source": "公开检索聚合（小红书 / 36kr / 搜狐科技）",
      "heat_label": "Skill vs 权重",
      "hot_take": "社区热议单一VLA在长程基准易盲动漂移，转向认知大脑+小脑+端侧本能三层解耦，并开始关注可复用Skill库与跨平台工作流闭环。",
      "sober_note": "内参冷思考：今日头版双雄正面拆招——OpenSauce用显式Skill+MCP把迁移成本压到$0.88，Lento 1.0靠极简ARI把27B实时RUA拉到0.89秒。",
      "source_url": "https://arxiv.org/abs/2612.17072"
    },
    {
      "topic_title": "纯VLA“只懂条件反射”：世界模型如何真变生产力而非炫技视频？",
      "platform_source": "公开检索聚合（小红书 / 36kr / 腾讯科技）",
      "heat_label": "世界模型落地",
      "hot_take": "一线研究员频频纠偏：会吐逼真视频不叫世界模型，业界追问视频生成如何带精准动作归因、反哺预训练并补齐动态协作时的因果时序。",
      "sober_note": "内参冷思考：Echo-RoboWorld投影双臂末端打包可审计H-pack，20%替换让RoboTwin涨+52 Elo；CollaParte则揪出VLA分块泄漏致停顿暴跌。",
      "source_url": "https://arxiv.org/abs/2612.18985"
    },
    {
      "topic_title": "人形进厂硬考：异构数据不互通、灵巧接触与质检盲区卡住ROI",
      "platform_source": "公开检索聚合（小红书 / CSDN / 36kr）",
      "heat_label": "人形真机硬考",
      "hot_take": "工程圈吐槽软硬割裂与数据荒：各家控制器和遥操数据互不兼容，毫米级接触偏差与装配假成功连RGB都难分辨，商业化量产ROI承压。",
      "sober_note": "内参冷思考：今日三篇硬解痛点——Σ-0用实测几何打通异构人形数据，DexAnchor保住77%身体接触，RePract拿激光质检闭环跑通装配真机自改进。",
      "source_url": "https://arxiv.org/abs/2612.18396"
    },
    {
      "topic_title": "HF日榜罕见“具身屠榜”：前六占五席，Skill/RUA/世界模型齐霸榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +65 / +51 / +41 / +37",
      "hot_take": "今日HF Daily Papers第2至6名全被具身智能包揽：OpenSauce(+65)、Lento 1.0(+51)、CollaParte(+41)、Echo-RoboWorld(+37)与SuperArt(+28)领跑。",
      "sober_note": "内参冷思考：加上CoWISE(+20)与RSI-Compass/Robota-RSI(+16)，社区焦点正从纯模型刷榜转向接口极简化、显式技能复用与自改进闭环。",
      "source_url": "https://huggingface.co/papers/2612.17072"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.19034",
      "route": "Agentic · Harness",
      "title": "PLAMI: Efficient Robot Agents for Long-Horizon Manipulation",
      "affiliation_or_authors": "Inria · CTU (Sara Pieri · Josef Sivic · Cordelia Schmid 等)",
      "one_liner": "规划-监控-干预冻结VLA，UR5真机12%→94%，RoboCasa365涨16.7点且降本3.6×",
      "abs_url": "https://arxiv.org/abs/2612.19034"
    },
    {
      "arxiv_id": "2612.18668",
      "route": "自改进 · RSI",
      "title": "Thinker-RSI: A Self-Improving Agentic Harness for Humanoid Robot",
      "affiliation_or_authors": "优必选 Thinker Team (Peng Gao · Xiongwei Zhao · Yu Zheng 等)",
      "one_liner": "S2推理+S1异构技能+S0控制配Harness/Policy双环自改进，落地UBTECH人形真机",
      "abs_url": "https://arxiv.org/abs/2612.18668"
    },
    {
      "arxiv_id": "2612.17745",
      "route": "灵巧与跨本体",
      "title": "LAXE: Learning a Unified Latent Action Space across Embodiments",
      "affiliation_or_authors": "Xinxuan Lu · Zhe Wang · Charless Fowlkes 等",
      "one_liner": "以WAM作通用解码器学跨本体统一潜动作，家庭随手拍人手可迁移，RoboLab-120创新高",
      "abs_url": "https://arxiv.org/abs/2612.17745"
    },
    {
      "arxiv_id": "2612.18062",
      "route": "RL 后训练",
      "title": "DexGS: Learning Dynamic Dexterous Grasping via Large-Scale Reverse Trajectory Pre-Training",
      "affiliation_or_authors": "Fuqiang Zhao · Wenjun Zhu · Qian Liu",
      "one_liner": "由静态抓握反向规划合成500万灵巧序列，25%真机微调胜全量从头训，已开源代码数据",
      "abs_url": "https://arxiv.org/abs/2612.18062"
    },
    {
      "arxiv_id": "2612.17870",
      "route": "端到端 VLA",
      "title": "Gesture-in-the-Loop: Continuous and Compositional Human-Robot Interaction with Vision-Language-Action Policies",
      "affiliation_or_authors": "Deng Liang · Jiayin Deng · Gongxin Yao · Baoping Cheng 等",
      "one_liner": "2608真机评测揭VLA静态同分但手势中途改向差28.3点，原子组合切换达81–95%",
      "abs_url": "https://arxiv.org/abs/2612.17870"
    },
    {
      "arxiv_id": "2612.18220",
      "route": "灵巧与跨本体",
      "title": "Kin-Π: Physics-Normalized Policies for Zero-Shot Humanoid Control",
      "affiliation_or_authors": "Mohamed Adjel",
      "one_liner": "四重物理归一化令3.25M策略单卡4070训6h零样本迁移8款未见人形，不倒率达93.4%",
      "abs_url": "https://arxiv.org/abs/2612.18220"
    },
    {
      "arxiv_id": "2612.17963",
      "route": "端到端 VLA",
      "title": "Man in the Middle of the Robot: Action-in-Transit Attacks on Chunked Remote Vision-Language-Action Inference",
      "affiliation_or_authors": "Yichiet Aun · Yu Liang Lai · Juan Meng · Jing Jie Tan 等",
      "one_liner": "揭露远程分块VLA传输中攻击：500ms延迟令π0骤降0.97→0.20，本地检测漏报率高",
      "abs_url": "https://arxiv.org/abs/2612.17963"
    },
    {
      "arxiv_id": "2612.10413",
      "route": "灵巧与跨本体",
      "title": "SuperArt: Articulated Object Decomposition with Consistent Superquadrics",
      "affiliation_or_authors": "首尔大学 (Daeun Lee · Jaesik Park · Francis Engelmann 等)",
      "one_liner": "跨状态交替注意联合恢复关节物体超二次曲面与螺旋轴，精准助力操作与再驱动，HF +28",
      "abs_url": "https://arxiv.org/abs/2612.10413"
    }
  ]
});
