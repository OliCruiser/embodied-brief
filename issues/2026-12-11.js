window.__registerBriefIssue && window.__registerBriefIssue("2026-12-11", {
  "date": "2026-12-11",
  "issue_no": "NO.13 · 2026.12.11",
  "editor_headline": "纯CUDA仿真破百万FPS，腾讯分层常驻X-agent落地",
  "editor_deck": "今日 8 篇精选与 8 条快讯：SpatialRT、Apexio-1.0 领衔，ETH LoNG、触觉控噪、RDE十日考与按需WAM齐发。",
  "route_focus": "纯CUDA百万FPS仿真 / 常驻PerAction按需唤醒 / 人形运动导航凝视一体 / 触觉调噪与按需WAM",
  "source_window": "arXiv 周四上新批次 (12/07–12/09) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.14607",
      "title": "SpatialRT: Over 200× Acceleration for Photorealistic Embodied Simulation",
      "authors_short": "Xukun Qin, Pingrui Zhang, Haotian Wang, Xianqiang Gao, Zhongrui You, Dong Wang, Zhigang Wang, Bin Zhao 等",
      "affiliation": "上海人工智能实验室 (PJLab) · 西北工业大学",
      "route": "RL 后训练",
      "verdict_title": "物理渲染彻底解耦：纯CUDA单卡破百万FPS、提速200×",
      "pain": "现有仿真器把物理引擎与重型图形管线死绑，一开写实相机单卡并发就跌到千级，无头算力集群在线训练直接卡死。",
      "bet": "将静态场景与全局光照数秒烘焙成O(1)共享显存缓存，用纯CUDA寄存器按真实深度与任意物理引擎动态位姿实时合成，两行Python接入。",
      "io_spec": "UE5/Isaac/MuJoCo物理位姿张量+静态O(1)缓存 → 四核纯CUDA深度合成 → 65,535并发写实相机帧",
      "fig_path": "issues/media/2026-12-11/2612.14607.png",
      "fig_guide": "看图：上对比原生UE5.8.2与纯CUDA画质及跨城室内外任务，下示单RTX 4090达100.7万FPS遥遥领先。",
      "grounding": "单RTX 4090达1.01M FPS/65,535并发(208×–2,466×) · 397.7× VLA rollout · 无头80GB跑6B WAM零样本迁UE5.8.2 · HF +13",
      "code_status": "代码已开",
      "abs_url": "https://arxiv.org/abs/2612.14607",
      "pdf_url": "https://arxiv.org/pdf/2612.14607",
      "code_url": "https://github.com/xkqin/SpatialRT"
    },
    {
      "arxiv_id": "2612.13810",
      "title": "Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations",
      "authors_short": "Weijie Zhou, He Zhang, Yuyang Zhang, Zibo Zhang, Chengwei Zhu, Yufei Huang, Zhengyou Zhang 等",
      "affiliation": "腾讯 Robotics X · 福田实验室 · 腾讯混元团队",
      "route": "Agentic · Harness",
      "verdict_title": "3万小时分层常驻脑：预测偏差唤醒Sys2，省74% Token",
      "pain": "单环VLA每步重编码不变意图，延迟被大模型锁死；定时轮询则在空闲期狂烧Token，又容易漏掉突发异常与阶段边界。",
      "bet": "拆出按需认知层与≥15Hz常驻PerAction潜空间MoT：外环缓存目标Token，动作条件预测专家算物理偏差按事件唤醒Sys2。",
      "io_spec": "多模态观测+外环缓存目标Token → 感知/动作/目标隔离预测三专家MoT → 7.8–28.1ms动作与唤醒事件",
      "fig_path": "issues/media/2026-12-11/2612.13810.png",
      "fig_guide": "看图：三层解耦流——顶层Sys2/Sys1按需下发缓存目标，中层常驻三专家算偏差上抛事件，底层≥100Hz柔顺执行。",
      "grounding": "AgiBot G2真机连续运行95%成功率(省74% Sys2输入Token) · 操作83.3%超π0.5 16.6点 · RoboTwin 79.4% · 30.6k小时预训 · HF +1",
      "code_status": "项目页、代码与权重已开",
      "abs_url": "https://arxiv.org/abs/2612.13810",
      "pdf_url": "https://arxiv.org/pdf/2612.13810",
      "code_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0",
      "project_url": "https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.15247",
      "title": "LoNG: Learning Unified Humanoid Locomotion, Navigation, and Gaze",
      "authors_short": "Fan Yang, David Hoeller, Mitja Alge, Dylan Vogel, Julian Nubert, Nikita Rudin, Cesar Cadena, Marco Hutter",
      "affiliation": "苏黎世联邦理工 (ETH RSL) · Flexion Robotics",
      "route": "灵巧与跨本体",
      "verdict_title": "无教师单策略联学行走导航凝视：G1翻两段楼梯实走22米",
      "pain": "人形复杂地形导航常拆成建图-规划-运动固定接口或师生蒸馏，规划器不懂步态边界，教师策略盲走也教不会头部往哪看。",
      "bet": "单阶段从零练单一循环策略：拆稠密稳定与稀疏导航双Critic不同折现视野，颈部入动作靠“回头看走过处”事后先验自督视线。",
      "io_spec": "头载深度图几何重投影高程栅格+本体+目标 → SRU循环策略(双视野双Critic) → 23全身+2颈部关节目标",
      "fig_path": "issues/media/2026-12-11/2612.15247.png",
      "fig_guide": "看图：(a)仿真过梅花桩、楼梯与深坑绕墙，(b)带可动颈部真机G1凭深度图翻两段楼梯绕墙实走22米。",
      "grounding": "Unitree G1+2-DoF颈部真机翻两段楼梯绕墙实走22.0m/爬升2.9m(过窄缝收臂) · 障碍迷宫仿真80.9% vs 同视野基线≤20.2%",
      "code_status": "仅论文",
      "abs_url": "https://arxiv.org/abs/2612.15247",
      "pdf_url": "https://arxiv.org/pdf/2612.15247"
    },
    {
      "arxiv_id": "2612.14276",
      "title": "TACT: Tactile Adaptive Control by Tuning Generative Noise for Dexterous Hands",
      "authors_short": "Jingliang Li, Jindou Jia, Yuman Gao, Jiahua Dong, Yuxuan Hu, Tuo An, Jianfei Yang 等",
      "affiliation": "Sharpa Robotics · 南洋理工大学 (NTU)",
      "route": "力控与触觉",
      "verdict_title": "把握力分位写进流匹配初始噪声：触觉闭环稳抓未知重物",
      "pain": "物体重量、摩擦或脆度超出示范分布时，即便喂入触觉的流匹配灵巧手策略也难调握力；硬塞力条件还会乱切抓握姿态。",
      "bet": "不改网络，训练时将示范握力分位映射到初始噪声固定力轴；执行期据指尖六维触觉闭环调该坐标，并用块内插值即时响应。",
      "io_spec": "观测+沿力轴可调的初始噪声 → 冻结流匹配策略出多力位动作块 → 指尖触觉估算所需握力闭环插值出关节角",
      "fig_path": "issues/media/2026-12-11/2612.14276.png",
      "fig_guide": "看图：(a)力索引噪声排序映射，(b)指尖触觉算所需力并推噪声坐标，(c)多噪声动作块每步实时插值纠偏。",
      "grounding": "22-DoF六维指尖触觉真机灵巧手80次未知负载实测(倒钢珠/盲杯搬运)81.3% vs 最强基线51.3% · 仿真4任务85.7%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.14276",
      "pdf_url": "https://arxiv.org/pdf/2612.14276",
      "project_url": "https://jingliangli.com/TACT/"
    },
    {
      "arxiv_id": "2612.15352",
      "title": "Robot Daily Exam: Benchmarking Self-Improving Robot-Use Agents in Daily Work",
      "authors_short": "Jiaji Deng, Hao Chen, Yue Wu, Zhaoyang Liu, Bolin Ding",
      "affiliation": "阿里通义 Token Foundry · 腾讯 · 国科大 (UCAS)",
      "route": "自改进 · RSI",
      "verdict_title": "机器人上班十日考：跨天攒笔记代码，隐藏约束反超剧透",
      "pain": "现有具身基准只考单次重置孤立任务，测不出Robot-Use Agent在持久物理状态与人类日常反馈下能否跨天自进化。",
      "bet": "建6大真实职场10工作日连续基准RDE，同套Codex脚手架测前沿MLLM把交互反馈沉淀为持久NOTES.md与控制脚本，以物理真值判分。",
      "io_spec": "连续十日职场异步任务+状态化用户反馈 → Codex脚手架写控制脚本与持久工作区笔记 → 双臂移动机器人物理核验",
      "fig_path": "issues/media/2026-12-11/2612.15352.png",
      "fig_guide": "看图：上为Galaxea R1 Pro六大职场场景，下左示GPT-6.2 31.7%断层领先，下右示前五模型跨天稳步正向提分。",
      "grounding": "6职场×10天×60任务(Galaxea R1 Pro) · GPT-6.2 Astra 31.7%领跑 · 跨天记忆涨+13.2% · 隐藏约束6–10天反超剧透",
      "code_status": "项目页、代码与数据已开",
      "abs_url": "https://arxiv.org/abs/2612.15352",
      "pdf_url": "https://arxiv.org/pdf/2612.15352",
      "code_url": "https://github.com/tapeo-ai/robot-daily-exam",
      "project_url": "https://www.robot-daily-exam.com"
    },
    {
      "arxiv_id": "2612.14844",
      "title": "PAD-WAM: Predict As Needed in World Action Model",
      "authors_short": "Jun Sun, Hao Guo, Wanjun Cao, Jiaao Li, Yunfeng Wu, Ning Liu, Liang Dong, Shangke Lyu 等",
      "affiliation": "南京大学 · 港大 · 西澳 · CMU · 上交 · 西湖大学",
      "route": "World Model · WAM",
      "verdict_title": "给WAM装按需预测门控：只猜59%动作块，真机反超32.3点",
      "pain": "WAM每块都生成未来视频既拖慢闭环，在视觉偏移下还会拿幻觉画面误导动作；彻底关掉预测又会丢掉OOD泛化。",
      "bet": "在共享冻结WAM里加轻量状态门控：关键步走预测支路，常规步切入配视觉/动作LoRA的直通支路，靠混合回报与在线蒸馏共训。",
      "io_spec": "当前帧+任务+物理状态 → 轻量门控二选一(冻结预测DiT vs LoRA直通支路) → 自适应生成动作块",
      "fig_path": "issues/media/2026-12-11/2612.14844.png",
      "fig_guide": "看图：(a)对比全预测与全直通弊端，(b)PAD块前门控路由，(c)LIBERO-Plus提速1.35×且真机大幅领先。",
      "grounding": "Franka FR3两项长程精操(90次/法)均分46.7%超Fast-WAM-IDM 32.3点 · LIBERO-Plus 73.7%(仅58.9%预测·快1.35×)",
      "code_status": "仅论文",
      "abs_url": "https://arxiv.org/abs/2612.14844",
      "pdf_url": "https://arxiv.org/pdf/2612.14844"
    },
    {
      "arxiv_id": "2612.15199",
      "title": "DejaWorld: Scaling Action-Conditioned World Models through In-Context Dynamics Grounding",
      "authors_short": "Zheng Cao, Yuncong Yang, Jiaben Chen, Kushaan Naskar, Haoyu Zhen, Chuang Gan",
      "affiliation": "麻省大学阿默斯特分校 (UMass Amherst)",
      "route": "World Model · WAM",
      "verdict_title": "跨回合检索经验做动力学接地：冻结世界模型越用越准",
      "pain": "同一组数值动作换相机或机械臂后视觉结果截然不同，动作条件世界模型跨构型难扩量，固定近邻窗口又漏掉早先关键交互。",
      "bet": "用可学检索器从经验库跨回合挑最相关视频-动作片段当上下文，交替训练检索器与共享世界模型，部署期冻结权重随经验累积变准。",
      "io_spec": "当前锚帧+候选动作+跨回合经验库 → 检索器挑K段视频动作上下文 → 冻结视频世界模型预测后果供策略择优",
      "fig_path": "issues/media/2026-12-11/2612.15199.png",
      "fig_guide": "看图：(a)单模型跨异构本体训练，(b)部署期经验库0→64回合PSNR稳涨，(c)候选动作先经世界模型预演再执行。",
      "grounding": "Franka真机AnchorZ经验库0→64回合PSNR 24.98→26.64dB(超Recent-8 +2.6dB) · 双臂RoboDojo实测领先 · 助GPT策略LIBERO 43%→51%",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.15199",
      "pdf_url": "https://arxiv.org/pdf/2612.15199",
      "project_url": "https://dejaworld.github.io"
    },
    {
      "arxiv_id": "2612.14623",
      "title": "DexCoRe: Hand-Only Dexterous Retargeting from Offline Hand–Object Interactions",
      "authors_short": "Kai Miao, Jiayun Li, Bihui Yin, Yilin Mo",
      "affiliation": "灵宇机器人 (LingYu Robotics) · 清华大学自动化系",
      "route": "灵巧与跨本体",
      "verdict_title": "离线接触对齐+0.99ms纯手解码：真机遥操跃升88.3%",
      "pain": "纯手重定向部署快却丢接触几何，物体感知重定向要在线追物体点云又怕遮挡卡顿，精细灵巧手遥操作两头难。",
      "bet": "离线用带接触记忆的交互图把仿真手套抓取转成接触一致配对，在线只看手套姿态用五指独立仿射残差网+捏合网+约束QP实时解码。",
      "io_spec": "实时数据手套手指关键点(无需物体输入) → 五指仿射残差MLP+捏合网(0.56ms)+约束QP(0.43ms) → 灵巧手关节指令",
      "fig_path": "issues/media/2026-12-11/2612.14623.png",
      "fig_guide": "看图：上示0.99ms纯CPU重定向时延拆解，下示离线交互图接触记忆生成配对与在线无物体实时遥操作流程。",
      "grounding": "无极灵巧手三项真机精操(拧盖/分叠杯/指间转笔)均分88.3% vs DexPilot 50.0% / GeoRT 48.3% · 纯CPU 0.99ms/帧",
      "code_status": "仅论文",
      "abs_url": "https://arxiv.org/abs/2612.14623",
      "pdf_url": "https://arxiv.org/pdf/2612.14623"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "WAM“造世界 vs 用世界”大辩论：推理期到底要不要每步画视频？",
      "platform_source": "公开检索聚合（小红书 / 36kr / InfoQ）",
      "heat_label": "WAM 推理降本",
      "hot_take": "小红书与工程圈持续争论显式视频生成延迟太高，呼吁从“炫酷造世界”转向“低时延用世界”，质疑每块动作都跑扩散去噪是否真有必要。",
      "sober_note": "内参冷思考：今日 PAD-WAM 证明只猜 58.9% 关键块反而提速 1.35× 并防幻觉误导；DejaWorld 另辟蹊径靠跨回合上下文接地让冻结世界模型越用越准。",
      "source_url": "https://arxiv.org/abs/2612.14844"
    },
    {
      "topic_title": "仿真加速与 Sim-to-Real 反思：写实相机为何拖垮千卡集群？",
      "platform_source": "公开检索聚合（知乎 / 智东西 / 36kr）",
      "heat_label": "仿真并发破壁",
      "hot_take": "知乎与开源开发者普遍吐槽现有写实仿真器“一开相机并发腰斩”，在线 RL 与 WAM 后训练在无头集群上全卡在图形渲染管线，数据荒难靠纯遥操作填平。",
      "sober_note": "内参冷思考：今日 SpatialRT(HF +13) 用纯 CUDA O(1) 缓存把单卡推到 100.7 万 FPS 并兼容 UE5/Isaac/MuJoCo，正把写实视觉仿真拉到纯物理并发量级。",
      "source_url": "https://arxiv.org/abs/2612.14607"
    },
    {
      "topic_title": "触觉是不是伪需求？灵巧手盲操与未知负载逼出闭环解法",
      "platform_source": "公开检索聚合（知乎 / 财联社 / 36kr）",
      "heat_label": "灵巧触觉闭环",
      "hot_take": "硬件与算法工程师激辩“视觉万能论 vs 触觉不可或缺”：反对派嫌标定难噪声大，实操派直言倒重物、拧盖等精细接触没力控闭环就像戴麻药干活。",
      "sober_note": "内参冷思考：今日 TACT 不改网络直接拿指尖触觉闭环调流匹配初始噪声，未知负载真机飙到 81.3%；DexCoRe 则用离线接触对齐把纯手遥操作做到 0.99ms。",
      "source_url": "https://arxiv.org/abs/2612.14276"
    },
    {
      "topic_title": "HF 榜单风向：SpatialRT 领跑具身，世界模型安全与常驻代理登榜",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +13 / +8 / +7 / +1",
      "hot_take": "今日 HF 榜单上仿真基础设施 SpatialRT(+13) 拔得具身头筹，世界模型行为劫持(+8)、MiniMax Code 脚手架工程(+7) 与腾讯常驻体 Apexio-1.0(+1) 同步入榜。",
      "sober_note": "内参冷思考：算力仿真提速、分层常驻代理与世界模型鲁棒性/失败保真度（含今日 WorldTruth）正合流，社区从卷单点模型转向卷全链路可靠落地。",
      "source_url": "https://huggingface.co/papers/2612.14607"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.15177",
      "route": "World Model · WAM",
      "title": "Atom-0.5: Continual Pretraining of World Action Models from Human Egocentric and Robot Data",
      "affiliation_or_authors": "香港大学 · INFIFORCE · 华中科大 (Xiaoquan Sun · Jiayu Chen 等)",
      "one_liner": "6100小时人机两阶段持续预训WAM+记忆与进度头，LIBERO-Plus 82.6%、18真机OOD 53.1%",
      "abs_url": "https://arxiv.org/abs/2612.15177"
    },
    {
      "arxiv_id": "2612.14234",
      "route": "端到端 VLA",
      "title": "Steering Frozen Vision-Language-Action Policies via Training-Free Instruction Write-Back",
      "affiliation_or_authors": "SUNY Albany · 阳明交大 (Yu-Fan Lin · Ming-Ching Chang 等)",
      "one_liner": "免训练把指令差分写回冻结图像K/V，π0.5指代抓取50.8%→94.2%、LIBERO-CF翻倍",
      "abs_url": "https://arxiv.org/abs/2612.14234"
    },
    {
      "arxiv_id": "2612.14929",
      "route": "Agentic · Harness",
      "title": "SpecRUA: Speculative Robot-Use Agents",
      "affiliation_or_authors": "Yu-Yang Qian · Xinghao Xie · Yuanbo Yang · Hao Zhang · Peng Zhao 等",
      "one_liner": "本地草稿器在思考与执行间隙并行投机预跑，RUA端到端降延迟19%、省20.3%输出Token",
      "abs_url": "https://arxiv.org/abs/2612.14929"
    },
    {
      "arxiv_id": "2612.14879",
      "route": "World Model · WAM",
      "title": "DAGR-WAM: Delayed Action-Gradient Release for World Action Models",
      "affiliation_or_authors": "Enrique Sanchez · Brais Martinez · Isma Hadji · Georgios Tzimiropoulos",
      "one_liner": "前期阻断动作梯度护视频主干再全释放，FLUX.2-4B/9B于LIBERO-Plus升至87.8%/88.3%",
      "abs_url": "https://arxiv.org/abs/2612.14879"
    },
    {
      "arxiv_id": "2612.14355",
      "route": "端到端 VLA",
      "title": "Bind-and-Reconstruct Post-Training for VLA In-Context Learning",
      "affiliation_or_authors": "Taewook Kang · Minjae Lee · Jonghyun Choi",
      "one_liner": "BRIDGE后训练绑定示范动作与观测指令Token并重建示范动作，显著增强VLA免微调上下文适应",
      "abs_url": "https://arxiv.org/abs/2612.14355"
    },
    {
      "arxiv_id": "2612.12760",
      "route": "力控与触觉",
      "title": "ViTacDex: Visuo-Tactile Policy Learning for Dexterous In-hand Object Reorientation",
      "affiliation_or_authors": "Max Yang · Wenhao He · Chenghua Lu · Yijiong Lin · Nathan F. Lepora 等",
      "one_liner": "部分点云+遮挡感知位姿+密集触觉师生蒸馏，触觉Allegro灵巧手零样本泛化未见物体手内旋转",
      "abs_url": "https://arxiv.org/abs/2612.12760"
    },
    {
      "arxiv_id": "2612.12429",
      "route": "灵巧与跨本体",
      "title": "Contact as a Unified World-Model Interface for Humanoid Whole-Body Interaction",
      "affiliation_or_authors": "Yifei Yang · Yueyue Hou · Cheng Xu · Jiannan Li · Shengfeng He 等",
      "one_liner": "可微体-面接触Token统一建地形与物体交互世界模型，等步数OmniRetarget 80.3%胜PPO",
      "abs_url": "https://arxiv.org/abs/2612.12429"
    },
    {
      "arxiv_id": "2612.11851",
      "route": "World Model · WAM",
      "title": "WorldTruth: Benchmarking Failure Fidelity in Robotic World Models",
      "affiliation_or_authors": "WorldMind Team",
      "one_liner": "506个失败模板专测世界模型“成功幻觉”，五维核验动作失败是否如实模拟而非脑补成功",
      "abs_url": "https://arxiv.org/abs/2612.11851"
    }
  ]
});
