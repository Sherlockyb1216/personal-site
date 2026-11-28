export const projects = [
  {
    id: 'huatuo',
    index: '01',
    title: '华佗智诊 · 医疗问答平台',
    desc: 'Qwen2.5-7B 医疗问答：1.8 万条清洗数据上做 LoRA 微调，vLLM 部署，高风险召回 92%、常规咨询误伤 0。',
    tags: ['PyTorch', 'LoRA', 'vLLM'],
    year: '2026',
    details: [
      { k: '问题', v: '通用模型答医疗问题术语不专业、格式散；急重症咨询又缺安全边界。' },
      { k: '做法', v: 'Huatuo-26M 清洗成 18,000 条 Alpaca 语料，取前 10,000 条按 9:1 划分；LoRA（r=8、α=16）训 3 epoch / 3,375 步；合并权重后 vLLM 部署，Flask 流式 /chat；关键词 + 置信度双层拒答。' },
      { k: '结果', v: '训练损失 2.53 → 1.56；52 条高风险召回 48（92%），30 条常规咨询误伤 0；拒答评测一条命令可复跑。' },
    ],
  },
  {
    id: 'myagent',
    index: '02',
    title: 'MyAgent · 从零手写的 AI Agent',
    desc: '工具循环、长期记忆、自我审查、多角色协作；55 条回归测试、7 条评测，网页版只用标准库。',
    tags: ['Python', 'DeepSeek', 'Ollama'],
    year: '2026',
    details: [
      { k: '问题', v: '想弄清 Agent 的循环、工具协议、记忆与审查到底怎么搭，而不是停在调框架。' },
      { k: '做法', v: '从零写主循环与 @tool 工具协议（自动 schema、参数校验、重试、超时）；会话与长期记忆、计划状态、审查员复核、三角色 crew；网页版只用标准库 http.server；trace 落盘，支持断点续跑。' },
      { k: '结果', v: '55 条回归测试用假模型 1.7 秒跑完、零成本；7 条评测（6 条离线）自动判分，并与上一次对比。' },
    ],
  },
  {
    id: 'xiaozhi',
    index: '03',
    title: '小智 · 多模态语音中台',
    desc: '语音问答 API：规则分流 + DeepSeek 兜底，TTS 输出，TTS 失败自动降级为纯文本。',
    tags: ['FastAPI', 'DeepSeek', 'RAG'],
    year: '2026',
    details: [
      { k: '问题', v: '客服只能打字，中老年用户和移动场景更习惯语音。' },
      { k: '做法', v: '把 xiaozhi-esp32-server 的 ASR / LLM / TTS provider 抽出，FastAPI 封一个 POST /ask：一次返回文本 + base64 MP3；规则意图分流 + DeepSeek 兜底；SQLite 按手机号存多轮；TTS 失败降级纯文本。' },
      { k: '结果', v: '7 条接口测试覆盖空文本 400、知识库检索、跨轮记忆；自带 Swagger；对接 AI CRM 流式接口。' },
    ],
    note: '边界：语音链路 provider 来自开源项目，我写的是服务化封装、异常降级与集成。',
  },
];
