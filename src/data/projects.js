export const projects = [
  {
    id: 'huatuo',
    featured: true,
    index: '01',
    title: '华佗智诊 · 医疗问答平台',
    details: [
      { k: '问题', v: '通用模型答医疗问题术语不专业、格式散，急重症又缺安全边界。' },
      { k: '做法', v: 'Qwen2.5-7B 用 LoRA 在 1.8 万条清洗数据上微调，vLLM 部署，Flask 流式接口，关键词与置信度双重拒答。' },
      { k: '结果', v: '高风险召回 48/52（92%），常规咨询误伤 0，评测一条命令复跑。' },
    ],
    tags: ['PyTorch', 'LoRA', 'vLLM', 'Flask'],
    year: '2026',
  },
  {
    id: 'xiaozhi',
    title: '小智 · 多模态语音中台',
    desc: '语音问答 API：规则分流 + DeepSeek 兜底，TTS 输出，TTS 失败自动降级为纯文本。',
    tags: ['FastAPI', 'DeepSeek', 'RAG'],
    year: '2026',
  },
  {
    id: 'myagent',
    title: 'MyAgent · 从零手写的 AI Agent',
    desc: '工具循环、长期记忆、自我审查、多角色协作；55 条回归测试、7 条评测，网页版只用标准库。',
    tags: ['Python', 'DeepSeek', 'Ollama'],
    year: '2026',
  },
];
