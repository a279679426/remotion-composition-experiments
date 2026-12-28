export type LayoutMode = "full" | "split" | "graphic-pip";

export type GraphicSpec =
  | { kind: "hook"; badge: string; title: string; subtitle?: string; accent?: "accent" | "cobalt" }
  | { kind: "timeline"; fromLabel: string; toLabel: string; metric: string; unit: string; caption: string; ticks: string[] }
  | { kind: "checklist-strike"; title: string; subtitle: string; items: { label: string; tag: string; delaySec: number }[] }
  | { kind: "compare-two"; title: string; left: { tag: string; heading: string; points: string[]; tone: "bad" | "neutral" }; right: { tag: string; heading: string; points: string[]; tone: "good" | "accent" } }
  | { kind: "timer"; title: string; minutes: number; label: string; note: string }
  | { kind: "cta-stamp"; kicker: string; headline: string; subline: string }
  | { kind: "risk-meter"; title: string; leftTitle: string; leftVal: string; rightTitle: string; rightVal: string; verdict: string }
  | { kind: "role-collapse"; title: string; beforeTag: string; beforeRoles: string[]; afterTag: string; afterRole: string; footnote: string }
  | { kind: "org-overload"; title: string; leftCount: string; leftLabel: string; departments: string[]; rightCount: string; rightLabel: string; stamp: string }
  | { kind: "product-grid"; title: string; badge: string; products: { name: string; devTime: string; price: string }[]; footer: string }
  | { kind: "step-flow"; title: string; subtitle: string; steps: { num: string; label: string; desc: string }[] }
  | { kind: "formula"; title: string; parts: string[]; result: string; sub: string }
  | { kind: "price-ladder"; title: string; prices: string[]; verdict: string; note: string }
  | { kind: "audit-ledger"; title: string; rows: { source: string; category: string; flag: "fake" | "real" }[]; conclusion: string }
  | { kind: "failure-chain"; title: string; stages: { icon: string; label: string; detail: string }[] }
  | { kind: "stack-matrix"; title: string; personas: string[]; layers: string[]; takeaway: string };

export interface Beat {
  id: string;
  start: number;
  end: number;
  layout: LayoutMode;
  sfx?: "whoosh" | "pop" | "ding";
  graphic: GraphicSpec;
}

export interface VideoPlan {
  id: "first" | "sales" | "claims";
  title: string;
  mediaFile: string;
  durationSec: number;
  isLandscapeSource: boolean;
  /** Video crop/pan tuning so face stays centered and original burned-in subtitles stay out of sight */
  fullCrop: { scale: number; offsetX: number; offsetY: number };
  cardCrop: { scale: number; offsetX: number; offsetY: number };
  beats: Beat[];
}

export const VIDEO_PLANS: Record<"first" | "sales" | "claims", VideoPlan> = {
  first: {
    id: "first",
    title: "这条口播我拖了五年",
    mediaFile: "media/first.mp4",
    durationSec: 68.37,
    isLandscapeSource: true,
    // 1280x720 source: frame head cleanly and push burned-in bottom caption below frame
    fullCrop: { scale: 1.22, offsetX: -6, offsetY: 9 },
    cardCrop: { scale: 1.18, offsetX: -4, offsetY: 8 },
    beats: [
      {
        id: "f-hook",
        start: 0,
        end: 9.8,
        layout: "full",
        sfx: "pop",
        graphic: {
          kind: "hook",
          badge: "FIRST TAKE · 口播实录",
          title: "今天必须把这条视频发出去",
          subtitle: "你是不是也犹豫了很久？",
          accent: "accent",
        },
      },
      {
        id: "f-five-years",
        start: 9.8,
        end: 16.5,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "timeline",
          fromLabel: "大二",
          toLabel: "研二",
          metric: "5",
          unit: "年",
          caption: "整整五年的纠结时间",
          ticks: ["大二", "大三", "大四", "研一", "研二"],
        },
      },
      {
        id: "f-excuses",
        start: 16.5,
        end: 28.5,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "checklist-strike",
          title: "拖延五年的经典借口清单",
          subtitle: "每一条都精准戳中完美主义",
          items: [
            { label: "今天没洗头", tag: "形象借口", delaySec: 1.2 },
            { label: "没化妆 / 衣服不好看", tag: "状态借口", delaySec: 3.2 },
            { label: "今天天气不好", tag: "环境借口", delaySec: 5.5 },
            { label: "拍摄背景不好看", tag: "完美主义", delaySec: 7.8 },
          ],
        },
      },
      {
        id: "f-bet",
        start: 28.5,
        end: 44.5,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "compare-two",
          title: "为了逼自己发视频，立了两次 Flag",
          left: {
            tag: "昨天 · 失败",
            heading: "和室友发毒誓",
            points: ["发誓昨天必发短视频", "不然就得吃那啥", "结果：还是没发成"],
            tone: "bad",
          },
          right: {
            tag: "今天 · 执行",
            heading: "拿外卖立 Flag",
            points: ["趁早上拿外卖的功夫", "不发完就不吃外卖", "结果：当场开录！"],
            tone: "good",
          },
        },
      },
      {
        id: "f-timer",
        start: 44.5,
        end: 55.0,
        layout: "split",
        sfx: "ding",
        graphic: {
          kind: "timer",
          title: "学校操场 · 实录耗时",
          minutes: 30,
          label: "拎着外卖在操场磨叽了半小时",
          note: "迈出第一步永远是最难的",
        },
      },
      {
        id: "f-cta",
        start: 55.0,
        end: 68.37,
        layout: "full",
        sfx: "ding",
        graphic: {
          kind: "cta-stamp",
          kicker: "ACTION NOW",
          headline: "别犹豫 · 赶紧冲！",
          subline: "有想法就立刻开始，别像我一样纠结五年",
        },
      },
    ],
  },

  sales: {
    id: "sales",
    title: "AI 时代技术怎么卖出去",
    mediaFile: "media/sales.mp4",
    durationSec: 140.17,
    isLandscapeSource: false,
    // 544x960 source: scale & shift down slightly so face is centered and burned-in bottom subtitle is pushed out
    fullCrop: { scale: 1.26, offsetX: 0, offsetY: 8 },
    cardCrop: { scale: 1.18, offsetX: 0, offsetY: 6 },
    beats: [
      {
        id: "s-hook",
        start: 0,
        end: 7.7,
        layout: "full",
        sfx: "pop",
        graphic: {
          kind: "hook",
          badge: "AI 时代 · 程序员真相",
          title: "最危险的不是被 AI 替代",
          subtitle: "而是会得越多，收入却只有工资一条",
          accent: "accent",
        },
      },
      {
        id: "s-risk",
        start: 7.7,
        end: 23.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "risk-meter",
          title: "高强度打工的脆弱结构",
          leftTitle: "每天工位投入",
          leftVal: "10+ 小时",
          rightTitle: "业绩一差的结果",
          rightVal: "随时被优化",
          verdict: "大厂加班到半夜 12 点，依然没有安全感",
        },
      },
      {
        id: "s-myth",
        start: 23.0,
        end: 31.0,
        layout: "full",
        sfx: "pop",
        graphic: {
          kind: "hook",
          badge: "打破幻觉",
          title: "报个班进大厂就安全了？",
          subtitle: "答案：不可能",
          accent: "accent",
        },
      },
      {
        id: "s-collapse",
        start: 31.0,
        end: 43.2,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "role-collapse",
          title: "招聘格局正在剧烈压缩",
          beforeTag: "去年 · 3 个岗位分工",
          beforeRoles: ["前端开发", "后端开发", "AI 算法开发"],
          afterTag: "今年 · 合并成 1 人",
          afterRole: "AI 全栈工程师",
          footnote: "前端 + 后端 + 模型部署，最好由你一个人全包",
        },
      },
      {
        id: "s-org",
        start: 43.2,
        end: 58.2,
        layout: "graphic-pip",
        sfx: "whoosh",
        graphic: {
          kind: "org-overload",
          title: "真实招聘案例 · AI 架构师",
          leftCount: "8",
          leftLabel: "近百人团队 · 8 个业务部门",
          departments: ["市场", "销售", "客服", "运营", "研发", "财务", "人力", "供应链"],
          rightCount: "2",
          rightLabel: "AI 部门只配 2 个人",
          stamp: "我们是程序员，不是机器人！",
        },
      },
      {
        id: "s-paradox",
        start: 58.2,
        end: 65.0,
        layout: "full",
        sfx: "pop",
        graphic: {
          kind: "hook",
          badge: "效率陷阱",
          title: "一个人顶一个部门",
          subtitle: "但工资还是老样子",
          accent: "cobalt",
        },
      },
      {
        id: "s-products",
        start: 65.0,
        end: 84.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "product-grid",
          title: "最讽刺的对比：技术难度 vs 变现能力",
          badge: "程序员 1-2 天做出",
          products: [
            { name: "龙虾 U 盘", devTime: "极简工具", price: "几百 / 单" },
            { name: "数字人", devTime: "现成封装", price: "几千 / 套" },
            { name: "口播神器", devTime: "1-2 天开发", price: "持续订阅" },
            { name: "漫剧生成器", devTime: "工作流封装", price: "日出 1-2 单" },
          ],
          footer: "一天只卖一两单，月收入就已经超过打工",
        },
      },
      {
        id: "s-loop",
        start: 84.0,
        end: 101.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "step-flow",
          title: "程序员真正缺的 4 项能力",
          subtitle: "从来不是把产品做出来，而是卖出去",
          steps: [
            { num: "01", label: "找到真实需求", desc: "先看市场痛点，不闷头造轮子" },
            { num: "02", label: "讲清楚价值", desc: "用客户听得懂的语言说清收益" },
            { num: "03", label: "精准找到客户", desc: "明确第一批买家在哪里聚集" },
            { num: "04", label: "让客户愿付钱", desc: "完成从试用、信任到成交的闭环" },
          ],
        },
      },
      {
        id: "s-formula",
        start: 101.0,
        end: 112.0,
        layout: "split",
        sfx: "ding",
        graphic: {
          kind: "formula",
          title: "真正该补的不是第 10 门编程语言",
          parts: ["技术能力", "封装产品", "持续收入"],
          result: "完整商业闭环",
          sub: "别只用 AI 提高打工效率，去构建自己的产品",
        },
      },
      {
        id: "s-diag",
        start: 112.0,
        end: 132.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "step-flow",
          title: "3+1 商业变现诊断清单",
          subtitle: "把你的情况发给我，先帮你理清这四件事",
          steps: [
            { num: "Q1", label: "你能卖什么？", desc: "把技术能力包装成明确交付物" },
            { num: "Q2", label: "卖给谁？", desc: "锁定有预算、有痛点的精准人群" },
            { num: "Q3", label: "为什么有人买？", desc: "提炼不可替代的省钱 / 提效价值" },
            { num: "Q4", label: "第一批客户在哪？", desc: "找到最短路径的获客渠道" },
          ],
        },
      },
      {
        id: "s-close",
        start: 132.0,
        end: 140.17,
        layout: "full",
        sfx: "ding",
        graphic: {
          kind: "cta-stamp",
          kicker: "VALUE RECLAIM",
          headline: "不只是创造价值，更要找回价值",
          subline: "把技术变成产品，让收入掌握在自己手里",
        },
      },
    ],
  },

  claims: {
    id: "claims",
    title: "AI 暴富课到底卖什么",
    mediaFile: "media/claims.mp4",
    durationSec: 185.17,
    isLandscapeSource: false,
    fullCrop: { scale: 1.26, offsetX: 0, offsetY: 8 },
    cardCrop: { scale: 1.18, offsetX: 0, offsetY: 6 },
    beats: [
      {
        id: "c-hook",
        start: 0,
        end: 13.8,
        layout: "full",
        sfx: "pop",
        graphic: {
          kind: "hook",
          badge: "AI 科班硕士 · 大厂研发实话",
          title: "靠 AI 月入几十万？99% 得小心",
          subtitle: "今天说些可能得罪同行的大实话",
          accent: "accent",
        },
      },
      {
        id: "c-salon",
        start: 13.8,
        end: 38.2,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "compare-two",
          title: "杭州 AI 线下沙龙 · 亲历拆穿",
          left: {
            tag: "台上包装",
            heading: "月入十几万博主",
            points: ["宣称用 AI 做账号", "月营业额达十几万", "台下疯狂卖 ¥99 暴富课"],
            tone: "bad",
          },
          right: {
            tag: "私下实问",
            heading: "一问技术全露馅",
            points: ["问他模型怎么调的", "聊了半天答不上来", "连「微调」是什么都不知道"],
            tone: "accent",
          },
        },
      },
      {
        id: "c-prices",
        start: 38.2,
        end: 71.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "price-ladder",
          title: "暴富课真正的赚钱逻辑",
          prices: ["¥99", "¥199", "¥299", "¥399", "¥799", "¥899"],
          verdict: "他赚的不是 AI 的钱，而是你的学费",
          note: "真能稳定月入十几万，自己多开号闷声赚不香吗？",
        },
      },
      {
        id: "c-hype",
        start: 71.0,
        end: 90.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "compare-two",
          title: "AI 读书卡 / 一键生成：宣传 vs 现实",
          left: {
            tag: "宣传话术",
            heading: "听起来特别爽",
            points: ["复制同行链接一键生成", "一天轻松做几十条视频", "号称月入几万块"],
            tone: "bad",
          },
          right: {
            tag: "朋友实测",
            heading: "现实狠狠打脸",
            points: ["花钱买了教程和工具", "老老实实干了一个多月", "结果：一个号都没起来"],
            tone: "accent",
          },
        },
      },
      {
        id: "c-audit",
        start: 90.0,
        end: 108.5,
        layout: "graphic-pip",
        sfx: "whoosh",
        graphic: {
          kind: "audit-ledger",
          title: "「收益截图」真实账目核对",
          rows: [
            { source: "卖 ¥99-¥899 课程收入", category: "伪装成 AI 项目收益", flag: "fake" },
            { source: "社群 / 会员费收入", category: "混入 AI 变现截图", flag: "fake" },
            { source: "真实 AI 业务产出", category: "几乎不可验证", flag: "real" },
          ],
          conclusion: "把卖课的钱算成「AI 赚的钱」，再发图继续收割下一波",
        },
      },
      {
        id: "c-fail",
        start: 108.5,
        end: 135.0,
        layout: "split",
        sfx: "whoosh",
        graphic: {
          kind: "failure-chain",
          title: "照着暴富课做，为什么必然踩坑？",
          stages: [
            { icon: "01", label: "工具用不了 / 流程跑不通", detail: "教程过时、接口失效，落地第一步就卡死" },
            { icon: "02", label: "全员同款流水线模板", detail: "发出来的内容一模一样，平台凭什么给流量" },
            { icon: "03", label: "批量生产 → 批量违规", detail: "轻则限流零播放，重则直接封号清零" },
          ],
        },
      },
      {
        id: "c-stack",
        start: 135.0,
        end: 166.0,
        layout: "graphic-pip",
        sfx: "whoosh",
        graphic: {
          kind: "stack-matrix",
          title: "AI 真正值钱的落地方式：具体问题具体解决",
          personas: ["健身博主", "职场博主", "知识付费博主"],
          layers: ["专属 Prompt", "定制工作流", "Agent 智能体", "行业知识库", "私有素材库"],
          takeaway: "账号不同 · 产品不同 · 客户不同 → AI 系统完全是几套东西",
        },
      },
      {
        id: "c-close",
        start: 166.0,
        end: 185.17,
        layout: "split",
        sfx: "ding",
        graphic: {
          kind: "formula",
          title: "普通人用 AI 赚钱的唯一正道",
          parts: ["先有真实业务", "AI 流程提效", "更快 · 更好 · 更高效"],
          result: "拒绝「点两下躺赚」幻想",
          sub: "AI 是放大器，没有业务底盘，点再多下也赚不到钱",
        },
      },
    ],
  },
};
