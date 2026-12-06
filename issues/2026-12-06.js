window.__registerBriefIssue && window.__registerBriefIssue("2026-12-06", {
  "date": "2026-12-06",
  "issue_no": "NO.08 · 2026.12.06",
  "editor_headline": "本地秒级RUA开源，夹爪贴LED让视觉直接“看见”触觉",
  "editor_deck": "今日 8 篇精选与 8 条快讯：Fast-RUA 与 SeeingTouch 领衔，Next-WAM、TACMI、ADLIB 与 Toccata 齐发。",
  "route_focus": "秒级开源 RUA / 触觉转像素与验证器 / Any-to-any WAM / 按需思考人形与物理梯度灵巧手",
  "source_window": "arXiv 近期精选 (12/03 批次) · Hugging Face Daily Papers · 社区公开检索",
  "lead_papers": [
    {
      "arxiv_id": "2612.06021",
      "title": "Fast-RUA: Post-Training a Real-Time Robot-Use Agent",
      "authors_short": "Yanjiang Guo, Haodong Yan, Zhide Zhong, Jianyu Chen 等",
      "affiliation": "星动纪元 (RobotEra RUA Team) · 清华大学",
      "route": "Agentic · Harness",
      "verdict_title": "开源Qwen配3D工具壳：单步压进1秒，Franka零样本70%",
      "pain": "现有机器人使用智能体高度依赖闭源云端大模型，且每步要手算相机内外参与冗长思维链，单任务动辄耗几十分钟。",
      "bet": "给开源 Qwen3.8-27B 配专用 3D 感知工具壳卸掉几何心算，先用精炼专家轨迹 SFT 再进仿真 RL，把工具调用压进 1 秒内。",
      "io_spec": "RGB-D观测+自然语言指令 → 精简推理调用3D感知与控制工具 → 实时多步真机执行",
      "fig_path": "issues/media/2026-12-06/2612.06021.png",
      "fig_guide": "看图：上排仿真SFT+RL迁至Franka解方程/汉诺塔，下排RL省30倍算力、响应<1s与RoboLab登顶50.8%。",
      "grounding": "真机+仿真 (Franka FR3 零样本 70%/+52pp · LIBERO 88.76% · RoboLab 50.8% · <1s)",
      "code_status": "代码与项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.06021",
      "pdf_url": "https://arxiv.org/pdf/2612.06021",
      "code_url": "https://github.com/roboterax/Fast-RUA",
      "project_url": "https://roboterax.github.io/Fast-RUA"
    },
    {
      "arxiv_id": "2612.06044",
      "title": "SeeingTouch: Grounding Touch in Vision for Contact-Rich Manipulation",
      "authors_short": "Zhiyuan Zhang, Md Rakibul Islam Prince, Minghui Zheng, Yu She 等",
      "affiliation": "普渡大学 (Purdue) · 德州农工 (TAMU) · 佐治亚大学",
      "route": "力控与触觉",
      "verdict_title": "夹爪贴块RGB灯阵：零触觉编码器跨两款未见传感器65%",
      "pain": "传统视触觉策略强绑定专用触觉编码器与融合头，不仅参数臃肿，换一款不同成像体制的触觉传感器就近乎失效。",
      "bet": "把异构触觉信号映射为统一接触图，直接点亮在夹爪 13×9 RGB LED 阵上让相机看，配训练期动作条件预测，零推理增负。",
      "io_spec": "前视+腕部相机直拍夹爪LED触觉灯阵 → 14.9M纯视觉策略(无触觉编码器) → 接触精操动作",
      "fig_path": "issues/media/2026-12-06/2612.06044.png",
      "fig_guide": "看图：上排腕部相机直拍夹爪LED映射三款触觉，中排六任务冲68.3%，下排零样本跨传感器稳达65%。",
      "grounding": "1,400次真机实测 (reBot B601 六任务 68.3%/14.9M · 未见两触觉零样本 65% vs ≤21.3%)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.06044",
      "pdf_url": "https://arxiv.org/pdf/2612.06044",
      "project_url": "https://seeingtouch.github.io/"
    }
  ],
  "radar_papers": [
    {
      "arxiv_id": "2612.05971",
      "title": "Next-WAM: Any-to-any World Action Model for Robotic Manipulation",
      "authors_short": "Dongming Wu, Xilin He, Yijia Fan, Xiangyu Yue 等",
      "affiliation": "香港中文大学 MMLab · CPII · 复旦 · NovaXBot · 港科大(广州)",
      "route": "World Model · WAM",
      "verdict_title": "三专家MoT任意到任意WAM：推理免出图仍狂涨21点",
      "pain": "VLA 缺未来物理预演、WAM 又常丢掉显式语言规划；把理解、生图、控机硬塞进共享权重还会彼此打架拖慢推理。",
      "bet": "用三组独立权重的理解/生成/动作 MoT 专家做联合注意，动作流遮蔽未来图潜变量，训练靠视觉预测监督、推理免生图。",
      "io_spec": "视觉历史+指令+本体状态 → 三专家MoT输出子任务文本与连续动作(推理免生成图) → 动作块",
      "fig_path": "issues/media/2026-12-06/2612.05971.png",
      "fig_guide": "看图：并排对比 (a) VLA、(b) WAM 与 (c) Next-WAM，展示图文动作任意互生的统一架构。",
      "grounding": "真机+仿真 (LIBERO 98.4% · LIBERO-Plus 72.5%/+21pp · 真机条件抓取 70% / 补可乐 63%)",
      "code_status": "论文已发 (承诺开源代码与权重)",
      "abs_url": "https://arxiv.org/abs/2612.05971",
      "pdf_url": "https://arxiv.org/pdf/2612.05971"
    },
    {
      "arxiv_id": "2612.05625",
      "title": "Act with Sight, Verify by Touch: Adapting VLAs to Object Insertion via Tactile Memory Retrieval",
      "authors_short": "Takuma Tsukakoshi, Yang-Sen Lin, Masashi Hamaya, Mai Nishimura 等",
      "affiliation": "早稻田大学 · 阳明交大 · OMRON SINIC X",
      "route": "力控与触觉",
      "verdict_title": "策略不看触觉改外挂记忆检票：未见插销真机18.8%飙75%",
      "pain": "几十条真机触觉演示量级太小，根本撬不动网规模预训练 VLA 的视觉动作分布，直接微调插拔仍频频卡死。",
      "bet": "让 VLA 只管看图采样候选动作块，外挂非参数触觉记忆库 TACMI 按当前力触觉状态近邻打分重排，选最靠谱的动作执行。",
      "io_spec": "VLA视觉采样多候选动作+实时力/触觉 → 非参数触觉原语记忆检索重排 → 最优插拔动作",
      "fig_path": "issues/media/2026-12-06/2612.05625.png",
      "fig_guide": "看图：上方VLA采多组动作，中层TACMI用当前力触觉查记忆重排，下排呈现接触对齐与微晃入孔。",
      "grounding": "真机实测 (UR5e+Hand-e 15Hz重排/500Hz顺控 · 已见插销 65.6%→84.4% · 未见 18.8%→75.0%)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.05625",
      "pdf_url": "https://arxiv.org/pdf/2612.05625"
    },
    {
      "arxiv_id": "2612.05833",
      "title": "ADLIB: Agentic Motion Adaptation on Demand for Humanoid Loco-Manipulation with Improvised Behaviors",
      "authors_short": "Wontaek Kim, Daesol Cho, Jennifer G. Kim, Sehoon Ha 等",
      "affiliation": "佐治亚理工 (Georgia Tech) · Neuromeka",
      "route": "灵巧与跨本体",
      "verdict_title": "人形按需唤慢思考：静默改轨迹不调LLM，动态任务80.7%",
      "pain": "人形在人群与动目标中干活，若每步问慢速 LLM 目标早跑了，若提前写死程序一遇新障碍又当场僵住。",
      "bet": "慢语言代理选动作模板，快非生成式决策 VLM 边走边静默微调动作，仅当怎么改都够不着时才唤醒语言代理重规划。",
      "io_spec": "机载RGB-D+动作库 → 快决策VLM静默微调或触发慢LLM重选 → 50Hz人形全身关节目标",
      "fig_path": "issues/media/2026-12-06/2612.05833.png",
      "fig_guide": "看图：Sprout真机仅靠机载RGB-D完成(a)夺摆荡香蕉 (b)递瓶上盘 (c)双手游走迷宫 (d)钻桌取物。",
      "grounding": "真机+仿真 (15动态任务 80.7% vs ≤36.7% · Sprout真机零任务训练完成4类即兴操作)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.05833",
      "pdf_url": "https://arxiv.org/pdf/2612.05833",
      "project_url": "https://dnjsxor999.github.io/Agentic-Motion-Adaptation/"
    },
    {
      "arxiv_id": "2612.06199",
      "title": "Toccata: Scaling Dexterous Hand-Object Tracking with Physics Simulation Gradients",
      "authors_short": "Tianhao Zang, Pengfei Zhou, Hanyu Zhou, Wei Zhang 等",
      "affiliation": "马里兰大学 (UMD) · 新加坡国立 (NUS) · InfRec · 宁波东方理工",
      "route": "World Model · WAM",
      "verdict_title": "力旋量世界模型平滑接触梯度：四手灵巧微调省72倍算力",
      "pain": "双手 52 自由度灵巧抓物用无模型 RL 算力随数据暴涨，直接用精确物理仿真梯度却在未触前为零、碰瞬间爆炸。",
      "bet": "构建仅经预测接触力旋量推动物体的世界模型并加触前 SDF 导引，靠平滑一阶物理梯度直训通用灵巧手跟踪策略。",
      "io_spec": "人手物体参考轨迹+手物状态 → 接触力旋量世界模型反传一阶梯度 → 四款灵巧手跟踪策略",
      "fig_path": "issues/media/2026-12-06/2612.06199.png",
      "fig_guide": "看图：左从人手视频学跟踪，中微调仅0.2 GPUh(PPO需14.4h)，右跨Wuji/Allegro/Shadow/Inspire四手。",
      "grounding": "1,944随机动力学轨迹 (胜PPO且省28×训练算力 · 微调快72× · 换回PPO直降19pp)",
      "code_status": "论文已发 (暂未见开源)",
      "abs_url": "https://arxiv.org/abs/2612.06199",
      "pdf_url": "https://arxiv.org/pdf/2612.06199"
    },
    {
      "arxiv_id": "2612.04896",
      "title": "PAT: A Local Physical Agent That Teaches Its Own VLA",
      "authors_short": "Juyi Lin, Siyuan Ma, Yu Qi, Geng Yuan, Yanzhi Wang 等",
      "affiliation": "东北大学 (Northeastern) · 香港中文大学 · UGA · Rutgers",
      "route": "自改进 · RSI",
      "verdict_title": "本地编排器教自家VLA自举：断云免新演示稳涨13.1点",
      "pain": "给 VLA 上层挂编排器拆子目标能应付模糊指令，但底层 VLA 训练时没见过这种拆法，粗暴微调反而拖垮整体成功率。",
      "bet": "先把云端编排器蒸馏成本地 VLM，再让系统自跑生成任务，筛选成功轨迹并用编排子目标当指令自举微调 VLA。",
      "io_spec": "模糊/知识型长指令 → 蒸馏本地编排器拆子目标+成功过滤自举 → 适配层级的本地VLA",
      "fig_path": "issues/media/2026-12-06/2612.04896.png",
      "fig_guide": "看图：上排采集-自举训练-部署闭环，下排跨3仿真器8基准雷达图及无仿真器信号自举涨至59.7%。",
      "grounding": "3仿真器8基准 (超单VLA最高+21.5pp · 新任务51.9%→65.0% · 仅本地VLM判别仍涨+7.8pp)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.04896",
      "pdf_url": "https://arxiv.org/pdf/2612.04896",
      "project_url": "https://lukelin-web.github.io/pat-website/"
    },
    {
      "arxiv_id": "2612.06297",
      "title": "RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos",
      "authors_short": "Mingfei Chen, Amrita Mazumdar, Yashraj Narang, Koki Nagano 等",
      "affiliation": "华盛顿大学 (UW) · NVIDIA",
      "route": "灵巧与跨本体",
      "verdict_title": "从第一视角人话视频学社交导航：边走边0.5秒内精准扭头",
      "pain": "人形在办公室人群里赶路还要随时回应旁人搭话，但多人声画交互极难仿真，人类视频里走路转向与扭头看人又混在一起。",
      "bet": "融合 3D 实体视觉轨迹与空间音频从第一视角人类视频预测定时 Look 控制，解耦看人与赶路再经 Real2Sim RL 迁给人形。",
      "io_spec": "第一视角RGB视频+空间双耳音频 → 实体轨迹与语音对齐预测定时Look+路径 → 人形导航动作",
      "fig_path": "issues/media/2026-12-06/2612.06297.png",
      "fig_guide": "看图：左用第一视角交互与对话视频训练，右展示边避障赴目标边在0.5秒内精准转向发声者H1。",
      "grounding": "零样本场景+人形重定向 (10FPS流式感知 · 凝视预测<100ms · 0.45s/2s动作块 · 适配G1)",
      "code_status": "项目页已开",
      "abs_url": "https://arxiv.org/abs/2612.06297",
      "pdf_url": "https://arxiv.org/pdf/2612.06297",
      "project_url": "https://research.nvidia.com/labs/amri/projects/RoboLINE/"
    }
  ],
  "community_pulse": [
    {
      "topic_title": "触觉进 VLA 怎么破“换传感器就废”？社区热议两条极简新路",
      "platform_source": "公开检索聚合（小红书 / 知乎 / 36kr）",
      "heat_label": "触觉新范式",
      "hot_take": "一线算法工程师普遍吐槽：视触觉编码器太重、真机触觉数据又贵，每换一款硬件就得重训整套 VTLA，很难规模复用到通用机械臂。",
      "sober_note": "内参冷思考：今天两篇反常识解法正好对照——SeeingTouch 贴灯阵让相机直接“看见”触觉，TACMI 把触觉挪到策略外当记忆检票员，都不改大主干。",
      "source_url": "https://arxiv.org/abs/2612.06044"
    },
    {
      "topic_title": "Robot-Use Agent 走出“云端慢吞吞”：端侧实时外壳成新焦点",
      "platform_source": "公开检索聚合（36kr / 知乎 / 开发者社区）",
      "heat_label": "Agentic 提速",
      "hot_take": "社区对 Code-as-Policies 和 RUA 的最大质疑一直卡在速度与成本：调闭源大模型做一次长程操作动辄十几分钟，根本没法进动态环境。",
      "sober_note": "内参冷思考：Fast-RUA 把开源 27B 压到单步 <1s 且真机零样本 70%，ADLIB 靠快决策 VLM 静默改轨迹按需唤 LLM，慢大脑终于开始讲实时账。",
      "source_url": "https://arxiv.org/abs/2612.06021"
    },
    {
      "topic_title": "WAM 与 VLA 混搭落地：社区不再纠结站队，改盯推理开销与自举",
      "platform_source": "公开检索聚合（小红书 / 36kr）",
      "heat_label": "路线务实化",
      "hot_take": "经历上半年“VLA 已死”口水战后，社群讨论已全面转向 ROI：世界模型生视频太慢、纯 VLA 缺物理规划，谁能不加推理负担就把二者焊牢才是真本事。",
      "sober_note": "内参冷思考：Next-WAM 用三专家 MoT 在推理期免出图却靠未来图监督涨 21 点，PAT 让本地编排器带自家 VLA 自举，路线竞争正式卷到效率层。",
      "source_url": "https://arxiv.org/abs/2612.05971"
    },
    {
      "topic_title": "周末 HF 社区风向：扩散缓存提速与跨视角几何一致性受关注",
      "platform_source": "HF 社区高票",
      "heat_label": "HF +12 / +7 / +4",
      "hot_take": "周末 HF Daily Papers 榜单偏轻但信号明确：LiteCa(+12) 压低扩散特征缓存显存，Lost on Campus(+4) 拷问野外空间推理，VGGT-Ω(+2) 测跨视角机器人几何状态。",
      "sober_note": "内参冷思考：无论生成加速还是野外空间与几何状态对齐，底层都在给 WAM 和具身 Agent 补齐“算得快、看得准”的公共底座。",
      "source_url": "https://huggingface.co/papers/2612.06318"
    }
  ],
  "wire_papers": [
    {
      "arxiv_id": "2612.06185",
      "route": "灵巧与跨本体",
      "title": "WAX: Grounding World-Action Representation for Cross-Embodiment Robot Learning",
      "affiliation_or_authors": "复旦大学 · 地平线 (Zhihao Sun · Xinjiang Wang · Zuxuan Wu 等)",
      "one_liner": "万小时人类视频加 250 小时机器人数据共训任务空间 WAM，通吃夹爪与灵巧手",
      "abs_url": "https://arxiv.org/abs/2612.06185"
    },
    {
      "arxiv_id": "2612.05699",
      "route": "端到端 VLA",
      "title": "What Transfers to Action: Linking VLM Capabilities to VLA Performance",
      "affiliation_or_authors": "Pengyu Yan · Yichen Zhu · Ping Luo · Yu Zhang 等",
      "one_liner": "建 VLM-VLA 归因框架并用激活修补证实，VLM 操作能力跨微调持续塑形动作",
      "abs_url": "https://arxiv.org/abs/2612.05699"
    },
    {
      "arxiv_id": "2612.05648",
      "route": "自改进 · RSI",
      "title": "Evidence-Grounded Trajectory Diagnosis for Robot Harness Improvement",
      "affiliation_or_authors": "Sida He · Lingxi Xie · Qi Tian 等",
      "one_liner": "四阶段循证轨迹诊断主流程覆盖 94.52%，为机器人 Harness 自进化定位失败真因",
      "abs_url": "https://arxiv.org/abs/2612.05648"
    },
    {
      "arxiv_id": "2612.05803",
      "route": "World Model · WAM",
      "title": "Cosmos as a Few-Shot Robot Learner",
      "affiliation_or_authors": "Zhuoyang Chen · Ping Luo · Andrew F. Luo 等",
      "one_liner": "冻结 Cosmos3-Nano-16B 仅训轻量 BC 头，揭示中层与早步去噪特征最利少样本控机",
      "abs_url": "https://arxiv.org/abs/2612.05803"
    },
    {
      "arxiv_id": "2612.05191",
      "route": "灵巧与跨本体",
      "title": "MotionRelay: Real-Time Generation and Continuous Execution of Long-Horizon Humanoid Motions",
      "affiliation_or_authors": "Yuwei Gui · Shuai Yuan · Ruibing Hou · Shiguang Shan 等",
      "one_liner": "四步流蒸馏配执行对齐接力，Unitree G1 实机秒切文本指令并连跳分钟级乐舞",
      "abs_url": "https://arxiv.org/abs/2612.05191"
    },
    {
      "arxiv_id": "2612.05230",
      "route": "端到端 VLA",
      "title": "CLOSURE-VLA: Narrow Visual States for Efficient Robot Policies",
      "affiliation_or_authors": "Youwen Xu · Yunjie Tan · Yixian Li 等",
      "one_liner": "仅 64 视觉位全宽、余 448 位走 128 维窄态，OpenVLA-OFT 与 π0 整机提速约 1.3×",
      "abs_url": "https://arxiv.org/abs/2612.05230"
    },
    {
      "arxiv_id": "2612.05789",
      "route": "端到端 VLA",
      "title": "Learning Task Completion: Unified Training for VLA and Egocentric Video",
      "affiliation_or_authors": "Binjie Zhang · Mike Zheng Shou",
      "one_liner": "完工对齐动作与训练期事件探针零推理开销，专治 VLA 重复抓空或提前早停",
      "abs_url": "https://arxiv.org/abs/2612.05789"
    },
    {
      "arxiv_id": "2612.05650",
      "route": "端到端 VLA",
      "title": "When Does a Small VLA Pay Off? A Controlled Study of SmolVLA and Diffusion Policy on PushT",
      "affiliation_or_authors": "Aniello Raffaele Patrone",
      "one_liner": "消费级单卡严格对照：解冻视觉编码器 SmolVLA 冲 68% 稳抗扰，十步 DDIM 抹平 DP 延迟",
      "abs_url": "https://arxiv.org/abs/2612.05650"
    }
  ]
});
