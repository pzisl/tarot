// Tarot Interpretation Engine
// Generates AI-like readings based on card meanings, positions, and question context

const InterpretationEngine = {
  // Common question keywords for matching
  questionThemes: {
    love: ["爱", "恋", "感情", "对象", "恋人", "男友", "女友", "老公", "老婆", "结婚", "婚姻", "分手", "复合", "暗恋", "表白", "相亲", "喜欢", "关系", "暧昧"],
    career: ["工作", "事业", "职业", "跳槽", "面试", "辞职", "升职", "加薪", "同事", "老板", "公司", "行业", "转行", "创业", "就业", "求职"],
    money: ["财", "钱", "投资", "收入", "负债", "理财", "经济", "债务", "贷款", "股票", "基金", "消费", "生意", "赚钱"],
    health: ["健康", "身体", "病", "治疗", "恢复", "康复", "锻炼", "减肥", "睡眠", "焦虑", "抑郁", "压力"],
    study: ["学习", "考试", "学校", "大学", "专业", "成绩", "升学", "毕业", "留学", "考研", "论文", "研究"],
    family: ["家", "父母", "孩子", "亲戚", "兄弟姐妹", "长辈", "原生家庭"],
    self: ["自己", "自我", "人生", "方向", "目标", "意义", "成长", "改变", "决定", "选择", "迷茫", "困惑", "未来"],
    spirit: ["灵性", "灵魂", "使命", "意义", "觉醒", "内在", "宇宙", "命运", "宿命", "因果"]
  },

  // Overall reading templates
  overviewTemplates: {
    positive: [
      "综合来看，牌面传递了积极的能量信号。你当前的处境蕴含着巨大的成长机会，宇宙正在以它的方式支持着你。",
      "整体牌面能量和谐，显示出一种向上的趋势。你所关注的问题正朝着有利的方向发展，保持信心会看到更多的可能性。",
      "从这些牌的排列来看，命运的齿轮正在为你转动。一些隐藏的机遇即将显现，你需要做的就是保持觉知和勇气。",
      "牌阵透露出一种温和而坚定的力量。虽然路上可能有些曲折，但最终的结果值得你所有的付出和等待。"
    ],
    neutral: [
      "牌面呈现出一种平衡的状态，既有挑战也有机遇。关键在于你如何选择应对的态度和行动方式。",
      "这些牌组合在一起，传递了一个关于成长和学习的讯息。当前的处境是你灵魂成长道路上的重要一课。",
      "整体来看，牌阵揭示了问题背后更深层的意义。表面上的困扰实际上在引导你走向更真实的自己。",
      "牌面的信息是中性的——它不预言绝对的吉凶，而是反映了你内心不同力量的拉锯。选择权始终在你手中。"
    ],
    challenging: [
      "牌阵显示出一些需要你认真面对的挑战。但这些困难并非阻碍，而是让你变得更强大的契机。",
      "牌面上呈现出一些警示的信号。请以冷静的心态看待当前的困境，每一个低谷都是重生的前奏。",
      "眼前的牌阵暗示着一个重要的转折期。虽然过程可能不太舒适，但蜕变从来都需要勇气去拥抱。",
      "这些牌的能量提醒你需要放慢脚步、内省自观。外界的风暴终将过去，而你内在的成长才是真正的收获。"
    ]
  },

  // Advice templates
  adviceTemplates: [
    "给你的建议是：相信自己的直觉，它往往比理性分析更了解你真正需要什么。",
    "此刻最重要的是保持耐心。宇宙有自己的节奏，美好的事物往往值得等待。",
    "建议你放下对结果的执着控制。当你松开紧握的双手，反而能更好地拥抱生命给予的礼物。",
    "是时候采取行动了。你已经思考得足够多，现在需要的是迈出那实实在在的第一步。",
    "保持开放的心态，不要拒绝突如其来的想法或机会。有时候，最好的答案来自意想不到的方向。",
    "关注自己的内心感受。外界的声音可以参考，但最终的决定应当源自你的内在智慧。",
    "建议你寻找一个安静的时刻，与自己独处、对话。在宁静中，答案会自然而然地浮现。"
  ],

  // Analyze question to find themes
  analyzeQuestion(question) {
    if (!question || question.trim() === "") {
      return { themes: ["self"], isDetailed: false };
    }
    const q = question.toLowerCase();
    const matched = {};
    for (const [theme, keywords] of Object.entries(this.questionThemes)) {
      for (const kw of keywords) {
        if (q.includes(kw)) {
          matched[theme] = (matched[theme] || 0) + 1;
        }
      }
    }
    const themes = Object.entries(matched)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([t]) => t);
    return {
      themes: themes.length > 0 ? themes : ["self"],
      isDetailed: question.length > 10
    };
  },

  // Generate a seeded random from a set of options
  pickRandom(arr, seed) {
    return arr[seed % arr.length];
  },

  // Determine overall energy of the reading
  assessEnergy(cards) {
    let positive = 0, total = 0;
    const positiveKeywords = ["希望", "治愈", "成功", "快乐", "爱", "丰盛", "开始", "完成", "胜利", "和谐", "光明", "新生"];
    const challengingKeywords = ["崩塌", "结束", "束缚", "悲伤", "焦虑", "恐惧", "冲突", "贫困", "失败", "背叛", "死亡"];

    for (const card of cards) {
      total++;
      let score = 0;
      for (const kw of positiveKeywords) {
        if (card.upright.includes(kw) || card.keywords.some(k => positiveKeywords.includes(k))) score++;
      }
      for (const kw of challengingKeywords) {
        if (card.upright.includes(kw) || card.keywords.some(k => challengingKeywords.includes(k))) score--;
      }
      // Reversed cards tilt slightly negative
      if (card._reversed) score -= 0.5;
      if (score > 0) positive++;
    }

    const ratio = positive / total;
    if (ratio > 0.55) return "positive";
    if (ratio < 0.35) return "challenging";
    return "neutral";
  },

  // Generate card reading for a single position
  generateCardReading(card, position, questionAnalysis, seed) {
    const meaning = card._reversed ? card.reversed : card.upright;
    const direction = card._reversed ? "逆位" : "正位";
    const elementInfo = card.element ? `（${card.element}元素）` : "";

    // Build the reading
    const parts = [];

    // Card intro
    const intros = [
      `你抽到了${direction}的【${card.nameCN}】${card.name}${elementInfo}。`,
      `出现在"${position.label}"位置的是——${direction}【${card.nameCN}】。`,
      `${direction}【${card.nameCN}】来到了"${position.label}"的位置。`
    ];
    parts.push(this.pickRandom(intros, seed));

    // Card meaning in context
    let contextualMeaning;
    if (card.type === "major") {
      contextualMeaning = `这张大阿尔卡纳牌的出现，意味着${position.label}方面正在经历深层的心灵转变。${meaning}`;
    } else {
      const suitNames = { wands: "权杖", cups: "圣杯", swords: "宝剑", pentacles: "星币" };
      const suitName = suitNames[card.suit] || "";
      contextualMeaning = `作为${suitName}牌组的一员，这张牌在${position.label}方面带来了关于${card.keywords.slice(0, 2).join("和")}的讯息。${meaning}`;
    }
    parts.push(contextualMeaning);

    // Position-specific interpretation
    const positionInsights = {
      "过去": ["回顾过去，这个能量正在逐渐消退，但它留下的经验将伴随你前行。", "过去的经历已经为你铺就了今天的道路，感激那些让你成长的时刻。"],
      "现在": ["当下，这股能量正在你的生命中活跃。请注意你现在面临的处境和选择。", "此刻的你正处于这个能量的中心，觉察当下的每一个念头和感受。"],
      "未来": ["这预示着即将到来的能量。未来的走向取决于你当下的选择和行动。", "前方的道路正在展开，保持开放和准备，迎接即将到来的变化。"],
      "核心答案": ["这是宇宙对你问题的直接回应。请用心感受牌面传递的核心讯息。", "这便是问题的核心所在，牌面已经给出了明确的指引。"],
      "阻碍": ["这是你需要克服的障碍。意识到它的存在，就已经迈出了超越它的第一步。", "障碍本身承载着重要的成长课题，越过它将获得巨大的突破。"],
      "根源": ["问题的根源已经显现。了解根源，才能真正从根本上解决问题。", "深入探索这个根源性的能量，它包含了理解整个问题的关键。"],
      "目标": ["这是你值得期待的方向。将注意力放在这个目标上，它会引领你前行。", "最佳的结果正在向你招手，保持信念并为之努力。"],
      "近未来": ["不久的将来，这个能量将逐渐显化。做好准备迎接新的变化。", "近期你将感受到这股能量的影响，留意生活中的信号。"],
      "自我": ["这反映了你当前的真实状态。请诚实地面对镜中的自己。", "了解自己当前的状态是前进的第一步。接纳此刻的你。"],
      "环境": ["你周围的环境正在以这种方式影响着你。觉察外部的影响，但不要被其左右。", "环境中的这股能量是你需要纳入考量的重要因素。"],
      "希望": ["这揭示了你内心深处的期待或恐惧。正视它，它将在很大程度上影响最终的结果。", "你的希望和恐惧都在这里了。了解自己的内心，才能更好地驾驭命运。"],
      "结果": ["这是整个牌阵指向的最终方向。综合所有牌的力量，这是最可能显化的结果。", "最终的结果已经渐渐清晰。请认真面对这个即将到来的结局。"],
      "隐藏": ["这揭开了隐藏在表面之下的真相。往往看不见的才是最重要的。", "一个被忽视的因素正在浮出水面，它将改变你对整件事的认知。"],
      "行动": ["这是宇宙建议你采取的方向。行动是连接现在和未来的桥梁。", "知道了方向，下一步就是勇敢地走出去。行动本身就有力量。"],
      "你": ["这代表你在这段关系中的位置。了解自己，才能更好地经营关系。", "你在关系中的角色和状态已经显现。真实的自我是关系的基础。"],
      "对方": ["这反映了对方的心理状态和立场。理解对方是建立良好关系的关键。", "从对方的视角来看，情况是这样的。试着站在对方的立场上思考。"],
      "连接": ["这是维系你们之间的纽带。了解这个连接的本质，会更好地指引关系的方向。", "你们之间的互动模式已经显现，这是关系发展的核心动力。"],
      "挑战": ["这是关系中需要共同面对的问题。正视挑战，才能让关系更进一步。", "每一个关系都有其考验。这个挑战的出现是为了让你们变得更好。"]
    };

    if (positionInsights[position.label]) {
      parts.push(this.pickRandom(positionInsights[position.label], seed + 1));
    }

    return parts.join("\n\n");
  },

  // Generate combination reading for card interactions
  generateCombinations(cards, seed) {
    if (cards.length < 2) return "";

    const combos = [];
    const majorCards = cards.filter(c => c.type === "major");
    const sameSuit = {};
    cards.forEach(c => {
      if (c.suit) {
        sameSuit[c.suit] = (sameSuit[c.suit] || 0) + 1;
      }
    });

    // Major arcana concentration
    if (majorCards.length >= 3) {
      combos.push("牌阵中出现了多张大阿尔卡纳牌，这表明当前的问题并非偶然——它对你的人生旅程有着深远的意义。宇宙正在通过各种方式向你传递重要的讯息。");
    }

    // Same suit concentration
    for (const [suit, count] of Object.entries(sameSuit)) {
      const suitNames = { wands: "权杖牌象征着行动和激情，多个权杖牌的出现暗示这是一个需要积极主动的时期", cups: "圣杯牌与情感和人际关系密切相关，多个圣杯牌的出现说明感情和内在感受是当前最重要的主题", swords: "宝剑牌代表思想和挑战，多个宝剑牌的出现显示你需要更多的理性分析和清醒的认知", pentacles: "星币牌关联着物质和现实层面，多个星币牌的出现意味着现实生活的议题尤为突出" };
      if (count >= 3 && suitNames[suit]) {
        combos.push(suitNames[suit]);
      }
    }

    // Specific card pair combinations
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const combo = this.detectCombo(cards[i], cards[j]);
        if (combo) combos.push(combo);
      }
    }

    return combos.join("\n\n");
  },

  detectCombo(card1, card2) {
    const pairs = {
      "0-13": "愚者与死神同时出现，象征着一个大胆的新开始正从彻底的结束中诞生。旧的自我必须死去，新的旅程才能开始。",
      "6-15": "恋人与恶魔的结合出现，提醒你审视当前的关系或选择——是否真的出于爱，还是某种不健康的执念？",
      "10-16": "命运之轮与高塔的组合预示着一个不可避免的重大转变正在到来。抗拒只会让冲击更加剧烈，接受变化是唯一的选择。",
      "17-19": "星星与太阳同时出现是极好的征兆！希望和光明的能量正在汇聚，美好的事物正向你靠近。",
      "2-12": "女祭司与倒吊人的结合提示你，有时候答案不在行动中，而在静默与等待中。内在的智慧需要安静才能浮现。",
      "9-14": "隐士与节制同时出现，提醒你平衡独处与社交、内省与行动。找到属于自己的中庸之道。",
      "1-19": "魔术师与太阳的组合是创造力的巅峰！你拥有将梦想照进现实的所有能力，大胆行动吧。",
      "13-16": "死神与高塔的组合预示着双重变革的力量。这不是普通的改变，而是一场地覆天翻的蜕变。"
    };
    const key1 = `${Math.min(card1.id, card2.id)}-${Math.max(card1.id, card2.id)}`;
    return pairs[key1] || null;
  },

  // Main interpretation function
  generateReading(cards, spread, question, seed) {
    const questionAnalysis = this.analyzeQuestion(question);
    const energy = this.assessEnergy(cards);

    const result = {
      overview: "",
      cardReadings: [],
      combinations: "",
      advice: "",
      energy: energy,
      questionThemes: questionAnalysis.themes
    };

    // Generate overview
    let overviewPrefix;
    if (question && question.trim()) {
      overviewPrefix = `针对你提出的"${question}"，`;
    } else {
      overviewPrefix = "";
    }
    result.overview = overviewPrefix + this.pickRandom(this.overviewTemplates[energy], seed);

    // Generate each card reading
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const position = spread.positions[i];
      const reading = this.generateCardReading(card, position, questionAnalysis, seed + i * 13);
      result.cardReadings.push({
        card: card,
        position: position,
        reading: reading
      });
    }

    // Generate combinations
    result.combinations = this.generateCombinations(cards, seed + 7);

    // Generate advice
    let advicePool = [...this.adviceTemplates];

    // Add theme-specific advice
    if (questionAnalysis.themes.includes("love")) {
      advicePool.push("在感情中，真诚永远是最好的策略。无论是开始还是结束，请对自己的心保持诚实。");
    }
    if (questionAnalysis.themes.includes("career")) {
      advicePool.push("职业之路没有唯一的正确答案。选择那个让你早上起床有动力的方向，那就是对的。");
    }
    if (questionAnalysis.themes.includes("money")) {
      advicePool.push("财富不仅是数字的累积，更是能量的流动。保持慷慨和感恩的心态，财运自然会好起来。");
    }

    // Add energy-specific advice
    if (energy === "challenging") {
      advicePool.push("请记住，困难的牌面并不是对你的否定，而是对你的提醒。每一个挑战背后都藏着一份礼物。");
    }

    result.advice = this.pickRandom(advicePool, seed + 23);

    return result;
  }
};
