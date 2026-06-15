// Tarot Spread Definitions
// Each spread defines: name, card count, description, and position meanings

const SPREADS = [
  {
    id: "single",
    name: "单张牌",
    nameEN: "Single Card",
    description: "一张牌，一个答案。适合需要快速指引的时刻，直指问题核心。",
    cardCount: 1,
    layout: "single",
    positions: [
      { index: 0, label: "核心答案", desc: "揭示问题的核心本质与最终答案" }
    ]
  },
  {
    id: "three",
    name: "三张牌",
    nameEN: "Three Cards",
    description: "经典的过去、现在、未来布局。帮助你理解问题的来龙去脉与发展趋势。",
    cardCount: 3,
    layout: "horizontal",
    positions: [
      { index: 0, label: "过去", desc: "导致当前状况的过去因素和根源" },
      { index: 1, label: "现在", desc: "当前面临的核心问题和状况" },
      { index: 2, label: "未来", desc: "问题的发展趋势和可能的结果" }
    ]
  },
  {
    id: "celtic-cross",
    name: "凯尔特十字",
    nameEN: "Celtic Cross",
    description: "最经典的深度占卜牌阵。从多维度全面剖析问题，适合重大决策时使用。",
    cardCount: 10,
    layout: "celtic",
    positions: [
      { index: 0, label: "现状", desc: "当前问题的核心状况" },
      { index: 1, label: "阻碍", desc: "横亘在你面前的障碍或挑战" },
      { index: 2, label: "根源", desc: "问题的深层根源和过去的影响" },
      { index: 3, label: "过去", desc: "正在逝去的过去影响" },
      { index: 4, label: "目标", desc: "你可以期待的最佳结果" },
      { index: 5, label: "近未来", desc: "不久的将来会发生的事" },
      { index: 6, label: "自我", desc: "你当前的态度和状态" },
      { index: 7, label: "环境", desc: "周围环境和他人对你的影响" },
      { index: 8, label: "希望", desc: "你内心的希望和恐惧" },
      { index: 9, label: "结果", desc: "最终的结局和整体结果" }
    ]
  },
  {
    id: "horseshoe",
    name: "七张马蹄",
    nameEN: "Horseshoe",
    description: "马蹄形布局的七张牌阵，为中期问题提供深入的趋势分析和行动建议。",
    cardCount: 7,
    layout: "horseshoe",
    positions: [
      { index: 0, label: "过去", desc: "问题在过去如何产生" },
      { index: 1, label: "现在", desc: "当前所处的状态" },
      { index: 2, label: "隐藏", desc: "未被发现的隐藏因素" },
      { index: 3, label: "障碍", desc: "需要克服的障碍" },
      { index: 4, label: "环境", desc: "周围的态度和影响" },
      { index: 5, label: "行动", desc: "建议采取的行动方向" },
      { index: 6, label: "结果", desc: "最可能的结果" }
    ]
  },
  {
    id: "relationship",
    name: "关系牌阵",
    nameEN: "Relationship",
    description: "专门探索感情和人际关系的牌阵。帮助理解双方的互动模式和关系走向。",
    cardCount: 5,
    layout: "relationship",
    positions: [
      { index: 0, label: "你", desc: "你在这段关系中的角色和状态" },
      { index: 1, label: "对方", desc: "对方在这段关系中的角色和状态" },
      { index: 2, label: "连接", desc: "你们之间的关系纽带和互动模式" },
      { index: 3, label: "挑战", desc: "关系中需要面对和解决的问题" },
      { index: 4, label: "未来", desc: "关系发展的可能方向和结果" }
    ]
  }
];
