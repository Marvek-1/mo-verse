export interface BaseModel {
  id: string;
  internalCode?: string;
  name: string;
  maker: string;
  usedFor: string;
  guardianId?: string;
  guardianName?: string;
  license?: string;
  licenseUrl?: string;
  verifiedOn?: string;
  approvedBy?: string;
  public: boolean;
}

export const baseModels: BaseModel[] = [
  {
    id: 'dcx0',
    internalCode: 'DCX0',
    name: 'phi-4',
    maker: 'Microsoft',
    usedFor: 'Analysis & pattern anomaly reading with uncertainty bounds',
    guardianId: 'tsatse',
    guardianName: 'TsaTse Fly',
    license: 'MIT',
    licenseUrl: 'https://huggingface.co/microsoft/phi-4',
    verifiedOn: '2026-09-20',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'dcx1',
    internalCode: 'DCX1',
    name: 'qwen2.5',
    maker: 'Alibaba Cloud (Qwen)',
    usedFor: 'Judgement support & covenant evaluation',
    guardianId: 'woo',
    guardianName: 'Woo',
    license: 'Apache 2.0',
    licenseUrl: 'https://github.com/QwenLM/Qwen2.5',
    verifiedOn: '2026-09-20',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'dcx2',
    internalCode: 'DCX2',
    name: 'mistral',
    maker: 'Mistral AI',
    usedFor: 'Execution support & coordinated task sequencing',
    guardianId: 'mo',
    guardianName: 'Mo',
    license: 'Apache 2.0',
    licenseUrl: 'https://github.com/mistralai/mistral-src',
    verifiedOn: '2026-09-20',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1',
    maker: 'DeepSeek',
    usedFor: 'Reasoning and symbolic pattern decomposition',
    license: 'MIT',
    licenseUrl: 'https://github.com/deepseek-ai/DeepSeek-R1/blob/main/LICENSE',
    verifiedOn: '2026-02-15',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'llama-3-3-70b',
    name: 'Llama 3.3 70B Instruct',
    maker: 'Meta AI',
    usedFor: 'Covenant parsing and multi-criteria summarization',
    license: 'Llama 3.3 Community License',
    licenseUrl: 'https://github.com/meta-llama/llama-models',
    verifiedOn: '2026-02-20',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'mistral-large-2',
    name: 'Mistral Large 2',
    maker: 'Mistral AI',
    usedFor: 'Multilingual and dialectal health signal translation',
    license: 'Mistral Research / Commercial License',
    licenseUrl: 'https://mistral.ai/news/mistral-large-2407/',
    verifiedOn: '2026-02-28',
    approvedBy: 'Founder',
    public: true,
  }
];
