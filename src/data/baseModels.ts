export interface BaseModel {
  id: string;
  name: string;
  maker: string;
  usedFor: string;
  license?: string;
  licenseUrl?: string;
  verifiedOn?: string;
  approvedBy?: string;
  public: boolean;
}

export const baseModels: BaseModel[] = [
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
