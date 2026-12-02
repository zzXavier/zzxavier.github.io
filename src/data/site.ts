export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const languageTags = { en: 'en', zh: 'zh-CN' } as const;
export const siteName = { en: 'Xavier Zhang', zh: '张志雄' } as const;

export function localPath(locale: Locale, path: string) {
  return locale === 'zh' ? '/zh' + path : path;
}

export function localePaths() {
  return locales.map((locale) => ({
    params: { locale: locale === 'en' ? undefined : locale },
    props: { locale },
  }));
}

export const navigation = [
  { path: '/', en: 'Home', zh: '首页' },
  { path: '/publications/', en: 'Publications', zh: '论文' },
  { path: '/projects/', en: 'Projects', zh: '项目' },
  { path: '/awards/', en: 'Awards', zh: '奖项' },
  { path: '/cv/', en: 'CV', zh: '简历' },
] as const;

export const copy = {
  en: {
    siteDescription: 'I’m Xavier Zhang, a computer science undergraduate at BNBU. Here are my papers, projects, and recent updates.',
    navigation: 'Primary navigation',
    skip: 'Skip to content',
    publications: 'Publications',
    publication: 'Publication',
    viewPublication: 'Publication details',
    projects: 'Projects',
    selectedProjects: 'Selected projects',
    recentUpdates: 'Recent updates',
    awards: 'Awards',
    cv: 'CV',
    backToPublications: 'Back to publications',
    backToProjects: 'Back to projects',
    code: 'GitHub repository',
    missing: 'Page not found',
    goHome: 'Go to homepage',
    sitemap: 'Sitemap',
  },
  zh: {
    siteDescription: '我是张志雄，在北师香港浸会大学读计算机。这里放了我的论文、项目和近况。',
    navigation: '主导航',
    skip: '跳到正文',
    publications: '论文',
    publication: '论文',
    viewPublication: '论文详情',
    projects: '项目',
    selectedProjects: '精选项目',
    recentUpdates: '近况',
    awards: '奖项',
    cv: '简历',
    backToPublications: '返回论文列表',
    backToProjects: '返回项目列表',
    code: 'GitHub 仓库',
    missing: '页面不存在',
    goHome: '返回首页',
    sitemap: '站点地图',
  },
} satisfies Record<Locale, Record<string, string>>;

export const profile = {
  mbti: 'ISTP',
  github: 'https://github.com/zzXavier',
  zhihu: 'https://www.zhihu.com/people/zzXavier',
  csdn: 'https://blog.csdn.net/zzXavier',
  advisor: { en: 'Wentao Cheng', zh: '程文韬', url: 'https://wtchengcv.github.io/' },
  en: {
    avatarAlt: "Xavier Zhang's avatar",
    tagline: 'CST undergraduate',
    school: 'Beijing Normal-Hong Kong Baptist University',
  },
  zh: {
    avatarAlt: '张志雄的头像',
    tagline: '一个计算机本科生',
    school: '北师香港浸会大学',
  },
};

export const publication = {
  path: '/publication/mfilter-accv-2026/',
  arxiv: 'https://arxiv.org/abs/2611.37076',
  shortTitle: 'MFilter',
  venue: 'ACCV 2026',
  en: {
    subtitle: 'Pair-Conditioned Keypoint Matchability for Lightweight Sparse Matching',
    authors: 'Xinpeng Zhu†, Zhixiong Zhang†, and Wentao Cheng',
    role: 'Co-first author',
    status: 'Accepted',
    fullVenue: 'Asian Conference on Computer Vision (ACCV 2026)',
    contribution: '† Equal contribution.',
    summary: 'We use both images to decide which keypoint matches to keep.',
    body: 'A feature matcher gives us a set of candidate matches between two images. MFilter looks at both images, scores the points on each side, and uses those scores to rank the candidates.',
  },
  zh: {
    subtitle: '面向轻量级稀疏匹配的图像对条件关键点可匹配性预测',
    authors: 'Xinpeng Zhu†、Zhixiong Zhang†、Wentao Cheng',
    role: '共同一作',
    status: '已录用',
    fullVenue: '亚洲计算机视觉会议（ACCV 2026）',
    contribution: '† 表示同等贡献。',
    summary: '我们把两张图放在一起看，判断哪些匹配点值得保留。',
    body: '特征匹配算法会先找出两张图里可能对应的点。MFilter 结合两张图的信息，分别给两边的关键点打分，再从候选匹配中选出更可靠的点对。',
  },
};

type AwardEntry = Record<Locale, { name: string; result?: string }> & { amount?: string };

const scholarship: AwardEntry = {
  amount: '10,000\u00a0RMB',
  en: { name: 'Full Scholarship' },
  zh: { name: '全额奖学金' },
};

export const awardGroups: { year: number; entries: AwardEntry[] }[] = [
  { year: 2026, entries: [
    scholarship,
    {
      en: { name: '2nd AIGC Application Competition', result: 'Provincial Excellence Award' },
      zh: { name: '第二届 AIGC 应用大赛', result: '省优秀奖' },
    },
    {
      en: { name: '17th Lanqiao Cup, C++ Group', result: 'National Second Prize' },
      zh: { name: '第 17 届蓝桥杯 C++ 组', result: '国赛二等奖' },
    },
  ] },
  { year: 2025, entries: [
    scholarship,
    {
      en: { name: '16th Lanqiao Cup, C++ Group', result: 'Provincial Second Prize' },
      zh: { name: '第 16 届蓝桥杯 C++ 组', result: '省赛二等奖' },
    },
  ] },
  { year: 2024, entries: [
    scholarship,
    {
      en: { name: 'Guangdong Collegiate Programming Contest (GDCPC)', result: 'Third Prize' },
      zh: { name: '广东省大学生程序设计竞赛（GDCPC）', result: '三等奖' },
    },
    {
      en: { name: 'Mathematical Modeling Competition', result: 'Provincial Second Prize' },
      zh: { name: '数学建模大赛', result: '省赛二等奖' },
    },
  ] },
];

export const updates = [
  {
    date: '2026-11-27',
    path: publication.arxiv,
    en: 'MFilter, our paper accepted at ACCV 2026, is now on arXiv.',
    zh: '我们把 ACCV 2026 录用的论文 MFilter 放到了 arXiv 上。',
  },
  {
    date: '2026-11-03',
    path: '/projects/kontext-watercolor-studio/',
    en: 'I tried two watercolor styles on the same photo.',
    zh: '用同一张照片试了两种水彩画法，一张带墨线，一张不带。',
  },
  {
    date: '2026-11-03',
    path: '/projects/product-background-editing/',
    en: 'I tested red and blue backgrounds on four product photos.',
    zh: '给四件商品换了红、蓝两种背景，看看包装上的字还能不能看清。',
  },
  {
    date: '2026-09-27',
    path: publication.path,
    en: 'Added MFilter to the publications page following its acceptance at ACCV 2026.',
    zh: 'MFilter 获 ACCV 2026 录用，并收录到论文页面。',
  },
];
