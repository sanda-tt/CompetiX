import { create } from 'zustand';

interface Competitor {
  id: string;
  name: string;
  description: string;
  marketShare: number;
  userBase: string;
  strengths: string[];
  weaknesses: string[];
}

interface ComparisonData {
  productPositioning: Array<{
    dimension: string;
    [key: string]: string;
  }>;
  featureComparison: Array<{
    feature: string;
    [key: string]: number | string;
  }>;
  userExperience: Array<{
    aspect: string;
    [key: string]: number | string;
  }>;
  pricingStrategy: Array<{
    strategy: string;
    [key: string]: string;
  }>;
  marketPerformance: Array<{
    metric: string;
    [key: string]: number | string;
  }>;
  swotAnalysis: {
    [key: string]: {
      strengths: string[];
      weaknesses: string[];
      opportunities: string[];
      threats: string[];
    };
  };
}

interface OverallScore {
  category: string;
  [key: string]: number | string;
}

interface ReportData {
  title: string;
  date: string;
  summary: string;
  competitors: Competitor[];
  comparisonData: ComparisonData;
  overallScores: OverallScore[];
  conclusion: string;
}

interface DimensionWeight {
  category: string;
  weight: number;
}

interface StoreState {
  // 报告数据
  reportData: ReportData;
  // 分析维度权重
  dimensionWeights: DimensionWeight[];
  // 编辑状态
  editingSection: string | null;
  // 加载状态
  isLoading: boolean;
  // 更新报告数据
  updateReportData: (data: Partial<ReportData>) => void;
  // 更新竞品列表
  updateCompetitors: (competitors: Competitor[]) => void;
  // 添加竞品
  addCompetitor: () => void;
  // 删除竞品
  removeCompetitor: (id: string) => void;
  // 更新分析维度权重
  updateDimensionWeight: (category: string, weight: number) => void;
  // 重新生成模块
  regenerateModule: (module: string) => Promise<void>;
  // 开始编辑
  startEditing: (section: string) => void;
  // 结束编辑
  endEditing: () => void;
  // 重置状态
  resetState: () => void;
}

// 初始报告数据
const initialReportData: ReportData = {
  title: '电商平台竞品分析报告',
  date: new Date().toISOString().split('T')[0],
  summary: '本报告对市场上主要电商平台进行了全面分析，包括产品定位、功能对比、用户体验、定价策略、市场表现和SWOT分析。通过多维度对比，为企业制定竞争策略提供参考。',
  competitors: [
    {
      id: '1',
      name: '平台A',
      description: '国内领先的综合电商平台，覆盖全品类',
      marketShare: 35,
      userBase: '5亿+',
      strengths: ['品牌影响力强', '物流体系完善', '商品种类丰富'],
      weaknesses: ['价格相对较高', '服务态度一般']
    },
    {
      id: '2',
      name: '平台B',
      description: '专注于性价比的新兴电商平台',
      marketShare: 25,
      userBase: '3亿+',
      strengths: ['价格优势明显', '用户体验友好', '促销活动频繁'],
      weaknesses: ['商品种类较少', '物流速度较慢']
    },
    {
      id: '3',
      name: '平台C',
      description: '垂直领域电商平台，专注于特定品类',
      marketShare: 15,
      userBase: '1.5亿+',
      strengths: ['专业度高', '用户忠诚度强', '售后服务好'],
      weaknesses: ['品类单一', '市场份额较小']
    }
  ],
  comparisonData: {
    productPositioning: [
      { dimension: '目标用户', '平台A': '全年龄段用户', '平台B': '年轻用户', '平台C': '特定兴趣用户' },
      { dimension: '核心优势', '平台A': '全品类覆盖', '平台B': '高性价比', '平台C': '专业服务' },
      { dimension: '市场定位', '平台A': '综合电商', '平台B': '性价比电商', '平台C': '垂直电商' }
    ],
    featureComparison: [
      { feature: '商品种类', '平台A': 95, '平台B': 70, '平台C': 40 },
      { feature: '物流速度', '平台A': 90, '平台B': 60, '平台C': 75 },
      { feature: '支付方式', '平台A': 95, '平台B': 85, '平台C': 80 },
      { feature: '售后服务', '平台A': 80, '平台B': 75, '平台C': 90 },
      { feature: '促销活动', '平台A': 85, '平台B': 95, '平台C': 70 }
    ],
    userExperience: [
      { aspect: '界面设计', '平台A': 85, '平台B': 90, '平台C': 80 },
      { aspect: '操作便捷性', '平台A': 80, '平台B': 95, '平台C': 85 },
      { aspect: '响应速度', '平台A': 85, '平台B': 75, '平台C': 90 },
      { aspect: '个性化推荐', '平台A': 90, '平台B': 80, '平台C': 85 }
    ],
    pricingStrategy: [
      { strategy: '定价水平', '平台A': '中高', '平台B': '低', '平台C': '中' },
      { strategy: '促销频率', '平台A': '高', '平台B': '非常高', '平台C': '中' },
      { strategy: '会员体系', '平台A': '完善', '平台B': '基础', '平台C': '专业' },
      { strategy: '价格透明度', '平台A': '高', '平台B': '高', '平台C': '中' }
    ],
    marketPerformance: [
      { metric: '市场份额', '平台A': 35, '平台B': 25, '平台C': 15 },
      { metric: '用户增长率', '平台A': 10, '平台B': 30, '平台C': 20 },
      { metric: '客单价', '平台A': 200, '平台B': 120, '平台C': 180 },
      { metric: '复购率', '平台A': 60, '平台B': 70, '平台C': 85 }
    ],
    swotAnalysis: {
      '平台A': {
        strengths: ['品牌影响力强', '物流体系完善', '商品种类丰富', '技术实力雄厚'],
        weaknesses: ['价格相对较高', '服务态度一般', '创新速度较慢'],
        opportunities: ['海外市场拓展', '线下零售整合', '新技术应用'],
        threats: ['竞争加剧', '监管趋严', '消费者需求变化']
      },
      '平台B': {
        strengths: ['价格优势明显', '用户体验友好', '促销活动频繁', '创新能力强'],
        weaknesses: ['商品种类较少', '物流速度较慢', '品牌影响力弱'],
        opportunities: ['用户群体扩张', '品类拓展', '国际市场'],
        threats: ['价格战压力', '供应链挑战', '监管风险']
      },
      '平台C': {
        strengths: ['专业度高', '用户忠诚度强', '售后服务好', '细分市场领先'],
        weaknesses: ['品类单一', '市场份额较小', '扩张速度慢'],
        opportunities: ['品类延伸', '用户社区建设', '差异化服务'],
        threats: ['综合平台挤压', '新进入者挑战', '市场饱和']
      }
    }
  },
  overallScores: [
    { category: '产品定位', '平台A': 90, '平台B': 85, '平台C': 95 },
    { category: '功能对比', '平台A': 95, '平台B': 80, '平台C': 85 },
    { category: '用户体验', '平台A': 85, '平台B': 90, '平台C': 85 },
    { category: '定价策略', '平台A': 80, '平台B': 95, '平台C': 85 },
    { category: '市场表现', '平台A': 95, '平台B': 85, '平台C': 75 },
    { category: '综合评分', '平台A': 91, '平台B': 87, '平台C': 86 }
  ],
  conclusion: '通过对三个平台的多维度分析，平台A在综合实力上领先，尤其是在品牌影响力、物流体系和市场份额方面。平台B在价格优势和用户体验方面表现突出，增长潜力巨大。平台C在专业度和用户忠诚度方面具有独特优势，适合特定领域的用户。企业应根据自身定位和目标用户群体，选择合适的竞争策略。'
};

// 初始维度权重
const initialDimensionWeights: DimensionWeight[] = [
  { category: '产品定位', weight: 20 },
  { category: '功能对比', weight: 25 },
  { category: '用户体验', weight: 20 },
  { category: '定价策略', weight: 15 },
  { category: '市场表现', weight: 20 }
];

export const useStore = create<StoreState>((set) => ({
  // 初始状态
  reportData: initialReportData,
  dimensionWeights: initialDimensionWeights,
  editingSection: null,
  isLoading: false,

  // 更新报告数据
  updateReportData: (data) => set((state) => ({
    reportData: { ...state.reportData, ...data }
  })),

  // 更新竞品列表
  updateCompetitors: (competitors) => set((state) => ({
    reportData: { ...state.reportData, competitors }
  })),

  // 添加竞品
  addCompetitor: () => set((state) => {
    const newId = (state.reportData.competitors.length + 1).toString();
    const newCompetitor: Competitor = {
      id: newId,
      name: `平台${String.fromCharCode(64 + parseInt(newId))}`,
      description: '',
      marketShare: 0,
      userBase: '',
      strengths: [],
      weaknesses: []
    };
    return {
      reportData: {
        ...state.reportData,
        competitors: [...state.reportData.competitors, newCompetitor]
      }
    };
  }),

  // 删除竞品
  removeCompetitor: (id) => set((state) => {
    const filteredCompetitors = state.reportData.competitors.filter(comp => comp.id !== id);
    return {
      reportData: {
        ...state.reportData,
        competitors: filteredCompetitors
      }
    };
  }),

  // 更新分析维度权重
  updateDimensionWeight: (category, weight) => set((state) => ({
    dimensionWeights: state.dimensionWeights.map(item => 
      item.category === category ? { ...item, weight } : item
    )
  })),

  // 重新生成模块
  regenerateModule: async (_module) => {
    set({ isLoading: true });
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1500));
    set({ isLoading: false });
  },

  // 开始编辑
  startEditing: (section) => set({ editingSection: section }),

  // 结束编辑
  endEditing: () => set({ editingSection: null }),

  // 重置状态
  resetState: () => set({
    reportData: initialReportData,
    dimensionWeights: initialDimensionWeights,
    editingSection: null,
    isLoading: false
  })
}));
