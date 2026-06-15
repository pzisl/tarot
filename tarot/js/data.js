// 78 Tarot Cards Complete Data
// 22 Major Arcana + 56 Minor Arcana (4 suits × 14 cards)

const TAROT_CARDS = [
  // ==================== MAJOR ARCANA (22) ====================
  {
    id: 0, name: "The Fool", nameCN: "愚者", type: "major", number: 0,
    symbol: "☉", element: "风",
    keywords: ["开始", "冒险", "天真", "自由", " spontaneity"],
    upright: "新的开始、冒险精神、无限可能、纯真无邪。你正站在人生新阶段的起点，带着勇气和好奇心迈出第一步。不要过度思考，相信直觉。",
    reversed: "鲁莽冲动、犹豫不决、缺乏方向、风险过大。你可能在逃避现实或做出草率的决定，需要停下来重新审视自己的选择。"
  },
  {
    id: 1, name: "The Magician", nameCN: "魔术师", type: "major", number: 1,
    symbol: "☿", element: "风",
    keywords: ["创造", "技能", "意志力", "自信", "manifestation"],
    upright: "创造力、技能、自信与意志力的完美结合。你拥有实现目标所需的一切资源，只要集中精力、果断行动，就能将想法变为现实。",
    reversed: "技能不足、滥用权力、欺骗、缺乏方向。你可能在浪费天赋或被他人操控，需要重新审视自己的动机和能力。"
  },
  {
    id: 2, name: "The High Priestess", nameCN: "女祭司", type: "major", number: 2,
    symbol: "☽", element: "水",
    keywords: ["直觉", "潜意识", "神秘", "智慧", "inner knowledge"],
    upright: "直觉、潜意识的智慧、神秘的内在力量。答案就在你的内心深处，静下心来倾听内在的声音。相信你的第六感。",
    reversed: "忽视直觉、隐藏的秘密、情感封闭、失去内在连接。你可能在拒绝面对真相，或者过于依赖理性而忽略了内心的声音。"
  },
  {
    id: 3, name: "The Empress", nameCN: "皇后", type: "major", number: 3,
    symbol: "♀", element: "土",
    keywords: ["丰盛", "滋养", "母性", "创造力", "nature"],
    upright: "丰盛、滋养、母性光辉与创造力。这是一个孕育和成长的时期，享受生活中的美好，用爱和关怀滋养自己和他人。",
    reversed: "依赖过度、创造力枯竭、忽视自我、情感贫瘠。你可能在过度付出中耗尽了自己，需要重新关注自我滋养。"
  },
  {
    id: 4, name: "The Emperor", nameCN: "皇帝", type: "major", number: 4,
    symbol: "♈", element: "火",
    keywords: ["权威", "秩序", "领导力", "稳定", "control"],
    upright: "权威、秩序、领导力和稳定的力量。你需要以理性、纪律和结构化的方式来掌控局面。建立规则，坚持原则。",
    reversed: "暴政、失控、缺乏纪律、权威滥用。你可能过于专横或正在被权威压制，需要找到权力与弹性的平衡。"
  },
  {
    id: 5, name: "The Hierophant", nameCN: "教皇", type: "major", number: 5,
    symbol: "♉", element: "土",
    keywords: ["传统", "信仰", "教育", "指导", "conformity"],
    upright: "传统智慧、精神指引、教育学习。你可能会从导师或传统中获得宝贵的指导。遵循既定的规则和仪式会带来成长。",
    reversed: "挑战传统、盲目服从、教条主义、缺乏创新。你需要打破常规思维，寻找自己的信仰之路，而非盲从他人。"
  },
  {
    id: 6, name: "The Lovers", nameCN: "恋人", type: "major", number: 6,
    symbol: "♊", element: "风",
    keywords: ["爱情", "选择", "和谐", "关系", "partnership"],
    upright: "爱情、和谐关系、重要的选择。你正面临一个重大的决定，需要跟随内心的真实感受。真挚的情感连接即将到来。",
    reversed: "关系破裂、错误选择、价值观冲突、分离。你可能在逃避重要的决定，或者关系中存在不和谐的因素。"
  },
  {
    id: 7, name: "The Chariot", nameCN: "战车", type: "major", number: 7,
    symbol: "♋", element: "水",
    keywords: ["胜利", "意志力", "前进", "征服", "determination"],
    upright: "胜利、决心、克服障碍。通过意志力和专注，你将战胜当前的困难。保持前进的动力，胜利已经在望。",
    reversed: "失控、失败、攻击性、方向混乱。你可能会遇到挫折和阻碍，需要重新审视自己的方向和动机。"
  },
  {
    id: 8, name: "Strength", nameCN: "力量", type: "major", number: 8,
    symbol: "♌", element: "火",
    keywords: ["勇气", "内在力量", "耐心", " compassion", "resilience"],
    upright: "内在的力量、勇气和坚韧。真正的力量来自于温柔和耐心，而非蛮力。用爱和理解来驯服内心的野兽。",
    reversed: "软弱、自我怀疑、失控、缺乏勇气。你可能感到力不从心，需要找回内在的自信和力量。"
  },
  {
    id: 9, name: "The Hermit", nameCN: "隐士", type: "major", number: 9,
    symbol: "♍", element: "土",
    keywords: ["内省", "孤独", "智慧", "指引", "soul searching"],
    upright: "内省、孤独、寻求内在智慧。这是一个适合独处和反思的时期。暂时退隐，在宁静中寻找答案。",
    reversed: "孤立、逃避、拒绝反思、过度孤僻。你可能将自己封闭得太紧，或者害怕面对内心的真相。"
  },
  {
    id: 10, name: "Wheel of Fortune", nameCN: "命运之轮", type: "major", number: 10,
    symbol: "♃", element: "火",
    keywords: ["命运", "转折", "机遇", "周期", "change"],
    upright: "命运的转折、机遇和变化。生活在不断运转中，好运正在向你靠近。拥抱变化，把握当下的机会。",
    reversed: "厄运、抵抗变化、失控的循环。你可能正经历一段困难时期，但请记住，这也会过去，保持希望。"
  },
  {
    id: 11, name: "Justice", nameCN: "正义", type: "major", number: 11,
    symbol: "♎", element: "风",
    keywords: ["公平", "真理", "因果", "法律", "accountability"],
    upright: "公平正义、诚实和责任心。你的行动将带来相应的结果。做出公正的判断，为自己的选择承担责任。",
    reversed: "不公平、偏见、逃避责任、法律纠纷。你可能遭遇不公或自己的行为背离了正义。诚实面对自己和他人。"
  },
  {
    id: 12, name: "The Hanged Man", nameCN: "倒吊人", type: "major", number: 12,
    symbol: "♆", element: "水",
    keywords: ["牺牲", "放手", "新的视角", "等待", "surrender"],
    upright: "牺牲、换位思考、暂停和放手。有时候，最大的智慧是学会等待和放弃控制。换个角度，你会看到不一样的风景。",
    reversed: "徒劳的牺牲、固执、拒绝改变视角。你在抗拒必要的改变，或者做出了无谓的牺牲。"
  },
  {
    id: 13, name: "Death", nameCN: "死神", type: "major", number: 13,
    symbol: "♏", element: "水",
    keywords: ["结束", "转变", "重生", "新生", "transformation"],
    upright: "结束与新生、深刻的转变。某些事物正在走向终结，但这为新的开始腾出了空间。拥抱改变，接受蜕变。",
    reversed: "抗拒改变、停滞不前、恐惧结束。你在死死抓住过去不放，拒绝接受必要的结束和改变。"
  },
  {
    id: 14, name: "Temperance", nameCN: "节制", type: "major", number: 14,
    symbol: "♐", element: "火",
    keywords: ["平衡", "调和", "耐心", "中庸", "moderation"],
    upright: "平衡与调和、耐心和中庸之道。你需要寻找生活中的平衡点，避免极端。通过融合与适应来达到目标。",
    reversed: "失衡、过度、缺乏节制。你在某方面过于极端，需要重新找到平衡。冲突和矛盾需要调和。"
  },
  {
    id: 15, name: "The Devil", nameCN: "恶魔", type: "major", number: 15,
    symbol: "♑", element: "土",
    keywords: ["束缚", "欲望", "物质主义", " addiction", "shadow self"],
    upright: "束缚、欲望和物质主义。你可能被某种执着或关系所困住。审视自己的影子面，认清那些限制你的枷锁。",
    reversed: "解脱、打破束缚、觉醒、克服欲望。你正在摆脱不健康的依恋和习惯，重新获得自由和力量。"
  },
  {
    id: 16, name: "The Tower", nameCN: "高塔", type: "major", number: 16,
    symbol: "♂", element: "火",
    keywords: ["崩塌", "觉醒", "剧变", "解放", "revelation"],
    upright: "突如其来的巨变、旧结构的崩塌。虽然令人震惊，但这是必要的清理。旧的不去，新的不来。在废墟中重建。",
    reversed: "避免灾难、延迟崩塌、恐惧改变。你可能在极力阻止不可避免的变化，但这只会让问题更加严重。"
  },
  {
    id: 17, name: "The Star", nameCN: "星星", type: "major", number: 17,
    symbol: "♒", element: "风",
    keywords: ["希望", "治愈", "灵感", "平静", "renewal"],
    upright: "希望、治愈和灵感。经历风暴后，你找到了内心的平静。保持信念和希望，美好的未来正在展开。",
    reversed: "失去希望、绝望、迷失方向。你可能暂时感到黑暗和迷茫，但请记住，星星的光芒从未消失。"
  },
  {
    id: 18, name: "The Moon", nameCN: "月亮", type: "major", number: 18,
    symbol: "♓", element: "水",
    keywords: ["幻象", "恐惧", "潜意识", "梦", "uncertainty"],
    upright: "幻象、潜意识、恐惧与不安。前方的道路模糊不清，但你的直觉会指引你前行。注意梦境和潜意识的信号。",
    reversed: "真相浮现、恐惧消散、困惑解除。迷雾正在散去，你将看清事物的真相，找到前进的方向。"
  },
  {
    id: 19, name: "The Sun", nameCN: "太阳", type: "major", number: 19,
    symbol: "☉", element: "火",
    keywords: ["快乐", "成功", "活力", "光明", "vitality"],
    upright: "快乐、成功和丰盛。阳光照耀着你的生活，一切都在向好的方向发展。享受这一刻的幸福和成就。",
    reversed: "暂时的阴霾、快乐被遮蔽、自信不足。积极的结果仍然存在，只是暂时被乌云遮挡。不要失去信心。"
  },
  {
    id: 20, name: "Judgement", nameCN: "审判", type: "major", number: 20,
    symbol: "♇", element: "火",
    keywords: ["觉醒", "重生", "召唤", "清算", "reckoning"],
    upright: "觉醒与重生、回应内心的召唤。这是自我评估和做出重要决定的时刻。过去的努力即将获得回报。",
    reversed: "逃避召唤、自我怀疑、拒绝改变。你在逃避内心的真实呼唤，需要正视过去的错误并做出改变。"
  },
  {
    id: 21, name: "The World", nameCN: "世界", type: "major", number: 21,
    symbol: "♄", element: "土",
    keywords: ["完成", "圆满", "成就", "旅行", "fulfillment"],
    upright: "完成、圆满和成功。一个重要的生命循环已经完成，你获得了应有的成就感。庆祝你的成就，准备迎接新的冒险。",
    reversed: "未完成、延误、缺乏成就感。你离目标还很近，但还有最后一步需要完成。不要半途而废。"
  },

  // ==================== MINOR ARCANA - WANDS (权杖) 14 cards ====================
  { id: 22, name: "Ace of Wands", nameCN: "权杖王牌", type: "minor", suit: "wands", number: 1, symbol: "✦", element: "火", keywords: ["灵感", "开始", "能量", "创造力"], upright: "新的创意灵感和行动力的爆发。这是启动新项目的绝佳时机，充满激情和动力。", reversed: "创意受阻、拖延、缺乏动力。新的开始被延迟，需要重新点燃内在的激情。" },
  { id: 23, name: "Two of Wands", nameCN: "权杖二", type: "minor", suit: "wands", number: 2, symbol: "✦", element: "火", keywords: ["规划", "远见", "决策", "探索"], upright: "对未来进行规划，展望更广阔的天地。你需要做出一个关于方向的重要决定。", reversed: "犹豫不决、计划受阻、害怕未知。你可能在规划上遇到了困难或缺乏远见。" },
  { id: 24, name: "Three of Wands", nameCN: "权杖三", type: "minor", suit: "wands", number: 3, symbol: "✦", element: "火", keywords: ["扩展", "远航", "进步", "等待"], upright: "计划和努力的成果开始显现。你的视野正在扩大，准备好迎接更大的挑战。", reversed: "障碍、延误、失望、计划受挫。扩展的努力遇到了阻碍，需要重新评估策略。" },
  { id: 25, name: "Four of Wands", nameCN: "权杖四", type: "minor", suit: "wands", number: 4, symbol: "✦", element: "火", keywords: ["庆祝", "稳定", "家园", "和谐"], upright: "庆祝成就和里程碑时刻。家庭和谐，生活稳定，享受努力带来的成果和喜悦。", reversed: "不稳定、家庭矛盾、庆祝延迟。暂时的动荡扰乱了生活的平衡，需要重建稳定。" },
  { id: 26, name: "Five of Wands", nameCN: "权杖五", type: "minor", suit: "wands", number: 5, symbol: "✦", element: "火", keywords: ["竞争", "冲突", "挑战", "成长"], upright: "竞争和冲突带来了成长的契机。在挑战中证明自己，但记住这是良性竞争。", reversed: "逃避冲突、内部矛盾、破坏性竞争。冲突已经变得有害，需要寻求和解和共识。" },
  { id: 27, name: "Six of Wands", nameCN: "权杖六", type: "minor", suit: "wands", number: 6, symbol: "✦", element: "火", keywords: ["胜利", "认可", "成就", "自信"], upright: "胜利和公众的认可。你的努力得到了回报，享受成功的喜悦和众人的赞美。", reversed: "失败、傲慢、认可延迟。胜利可能被推迟，或者成功带来了骄傲自满。" },
  { id: 28, name: "Seven of Wands", nameCN: "权杖七", type: "minor", suit: "wands", number: 7, symbol: "✦", element: "火", keywords: ["坚持", "防御", "勇气", "立场"], upright: "坚守立场，勇敢面对挑战。虽然困难重重，但你有足够的力量捍卫自己的位置。", reversed: "妥协、放弃、被压倒。你可能感到力不从心，需要重新思考是否值得坚持。" },
  { id: 29, name: "Eight of Wands", nameCN: "权杖八", type: "minor", suit: "wands", number: 8, symbol: "✦", element: "火", keywords: ["速度", "进展", "行动", "消息"], upright: "事情快速发展，好消息即将到来。一切都在加速运转，抓住这个势头前进。", reversed: "延迟、混乱、停滞、方向错误。前进的道路遇到阻碍，沟通出现了问题。" },
  { id: 30, name: "Nine of Wands", nameCN: "权杖九", type: "minor", suit: "wands", number: 9, symbol: "✦", element: "火", keywords: ["坚持", "最后的努力", "韧性", "警惕"], upright: "最后的防线，你已经接近终点。虽然疲惫但要保持警惕，胜利就在眼前。", reversed: "放弃、耗尽、过度防卫。你可能快要坚持不住了，需要休息和重新评估。" },
  { id: 31, name: "Ten of Wands", nameCN: "权杖十", type: "minor", suit: "wands", number: 10, symbol: "✦", element: "火", keywords: ["负担", "责任", "压力", "完成"], upright: "沉重的负担和责任压在你肩上。虽然艰难，但终点已经可见。学会分担和放手。", reversed: "卸下重担、逃避责任、过度劳累。你需要释放压力，否则会被负担压垮。" },
  { id: 32, name: "Page of Wands", nameCN: "权杖侍从", type: "minor", suit: "wands", rank: "page", symbol: "✦", element: "火", keywords: ["热情", "探索", "新消息", "冒险"], upright: "充满热情的新开始和好消息。一个年轻的冒险即将展开，带着好奇心去探索。", reversed: "缺乏方向、坏消息、热情消退。你可能过于急躁或缺乏耐心，需要更踏实的计划。" },
  { id: 33, name: "Knight of Wands", nameCN: "权杖骑士", type: "minor", suit: "wands", rank: "knight", symbol: "✦", element: "火", keywords: ["行动", "冲动", "追求", "冒险"], upright: "行动力十足，充满激情地追求目标。勇敢地前进，但别忘记看看脚下。", reversed: "鲁莽、冲动、不可靠。过于激进的做法可能会带来麻烦，需要冷静下来。" },
  { id: 34, name: "Queen of Wands", nameCN: "权杖女王", type: "minor", suit: "wands", rank: "queen", symbol: "✦", element: "火", keywords: ["自信", "魅力", "温暖", "领导"], upright: "自信、温暖和魅力。以积极的态度领导他人，用自己的热情感染周围的人。", reversed: "控制欲强、嫉妒、缺乏自信。你的强势可能在伤害关系，需要学会信任和放手。" },
  { id: 35, name: "King of Wands", nameCN: "权杖国王", type: "minor", suit: "wands", rank: "king", symbol: "✦", element: "火", keywords: ["领导力", "远见", "企业家", "果断"], upright: "天生的领导者，远见卓识和果断决策。以诚信和勇气引导他人走向成功。", reversed: "专制、冲动、不切实际。领导能力被滥用，或者目标脱离了现实基础。" },

  // ==================== MINOR ARCANA - CUPS (圣杯) 14 cards ====================
  { id: 36, name: "Ace of Cups", nameCN: "圣杯王牌", type: "minor", suit: "cups", number: 1, symbol: "♡", element: "水", keywords: ["爱", "情感", "直觉", "新的感情"], upright: "新的情感开始，爱与直觉的涌动。敞开心扉，迎接爱与喜悦进入你的生命。", reversed: "情感封闭、空虚、爱的流失。你可能在压抑自己的情感，或者一段关系遇到了障碍。" },
  { id: 37, name: "Two of Cups", nameCN: "圣杯二", type: "minor", suit: "cups", number: 2, symbol: "♡", element: "水", keywords: ["结合", "伙伴关系", "平等", "吸引力"], upright: "美好的伙伴关系和相互吸引。两颗心的真诚连接，平等和谐的亲密关系正在形成。", reversed: "分手、不公平、信任破裂。关系中出现了裂痕，需要坦诚沟通才能修复。" },
  { id: 38, name: "Three of Cups", nameCN: "圣杯三", type: "minor", suit: "cups", number: 3, symbol: "♡", element: "水", keywords: ["庆祝", "友谊", "欢乐", "社交"], upright: "与朋友相聚的欢乐时光，庆祝和分享。社交生活丰富多彩，团队合作愉快。", reversed: "过度放纵、孤独、朋友疏离。社交生活出现了问题，可能需要重新审视你的朋友圈。" },
  { id: 39, name: "Four of Cups", nameCN: "圣杯四", type: "minor", suit: "cups", number: 4, symbol: "♡", element: "水", keywords: ["不满", "沉思", "厌倦", "错过"], upright: "对现状的不满和厌倦。你可能忽视了身边的机会，沉浸在自己的世界里。抬头看看。", reversed: "新的动力、接受机会、觉醒。你开始重新关注周围，新的机会正在出现。" },
  { id: 40, name: "Five of Cups", nameCN: "圣杯五", type: "minor", suit: "cups", number: 5, symbol: "♡", element: "水", keywords: ["失落", "悲伤", "遗憾", "恢复"], upright: "悲伤和失落笼罩着你。但请注意，仍有希望存在。接受失去，然后向前看。", reversed: "接受、走出阴影、希望回归。你正在从悲伤中恢复，开始看到生活中仍然美好的部分。" },
  { id: 41, name: "Six of Cups", nameCN: "圣杯六", type: "minor", suit: "cups", number: 6, symbol: "♡", element: "水", keywords: ["回忆", "怀旧", "纯真", "赠予"], upright: "怀旧和美好的回忆。过去的某人或某事正在影响着你。保持纯真和慷慨之心。", reversed: "沉溺过去、无法前进、失去纯真。过度怀念过去会阻碍你创造新的美好回忆。" },
  { id: 42, name: "Seven of Cups", nameCN: "圣杯七", type: "minor", suit: "cups", number: 7, symbol: "♡", element: "水", keywords: ["幻想", "选择", "迷惑", "想象"], upright: "面对众多选择和幻想。你的想象力丰富，但需要脚踏实地做出正确的选择。", reversed: "清晰、做出决定、现实。迷雾散去，你终于看清了真正重要的，能够做出明智的选择。" },
  { id: 43, name: "Eight of Cups", nameCN: "圣杯八", type: "minor", suit: "cups", number: 8, symbol: "♡", element: "水", keywords: ["离开", "寻找", "成长", "放弃"], upright: "离开不再满足你的事物，踏上寻找更高意义的旅程。虽然艰难，但这是成长。", reversed: "害怕改变、停留、不敢离开。你明知应该离开却犹豫不决，害怕未知的未来。" },
  { id: 44, name: "Nine of Cups", nameCN: "圣杯九", type: "minor", suit: "cups", number: 9, symbol: "♡", element: "水", keywords: ["愿望成真", "满足", "幸福", "享受"], upright: "愿望成真，内心的满足和幸福。你正在享受生活的美好，感恩拥有的一切。", reversed: "不满足、愿望落空、炫耀。外在成就无法填补内在的空虚，真正的幸福来自内心。" },
  { id: 45, name: "Ten of Cups", nameCN: "圣杯十", type: "minor", suit: "cups", number: 10, symbol: "♡", element: "水", keywords: ["幸福", "家庭", "圆满", "和谐"], upright: "完美的家庭幸福和情感圆满。你与所爱之人的关系达到了和谐的高峰。", reversed: "家庭冲突、幸福破裂、理想破灭。家庭或感情生活出现了裂痕，需要努力修复。" },
  { id: 46, name: "Page of Cups", nameCN: "圣杯侍从", type: "minor", suit: "cups", rank: "page", symbol: "♡", element: "水", keywords: ["创意", "直觉", "情感信息", "敏感"], upright: "创意灵感涌现，直觉敏锐。一个关于情感的好消息即将到来。保持开放和好奇。", reversed: "情感不成熟、创作受阻、忽视直觉。你可能在压抑自己的创造性或情感的真诚表达。" },
  { id: 47, name: "Knight of Cups", nameCN: "圣杯骑士", type: "minor", suit: "cups", rank: "knight", symbol: "♡", element: "水", keywords: ["浪漫", "追求", "理想主义", "邀请"], upright: "浪漫的追求和理想的向往。一个充满魅力的邀请即将到来，跟随内心的向往。", reversed: "幻灭、虚假承诺、情绪失控。浪漫的表象下可能隐藏着欺骗，谨慎对待过度的理想化。" },
  { id: 48, name: "Queen of Cups", nameCN: "圣杯女王", type: "minor", suit: "cups", rank: "queen", symbol: "♡", element: "水", keywords: ["同情", "直觉", "关怀", "情感深度"], upright: "深厚的情感智慧和同情心。用爱和理解去关怀他人，你的直觉异常敏锐。", reversed: "情感依赖、过度敏感、情绪不稳。情感的波动可能影响了判断力，需要找到情绪平衡。" },
  { id: 49, name: "King of Cups", nameCN: "圣杯国王", type: "minor", suit: "cups", rank: "king", symbol: "♡", element: "水", keywords: ["情感掌控", "外交", "仁慈", "成熟"], upright: "情感的成熟掌控和智慧。以平和的心态处理一切，用外交手段解决冲突。", reversed: "情绪失控、压抑、操纵。情感管理出现了问题，可能在用情绪操纵他人或自己。" },

  // ==================== MINOR ARCANA - SWORDS (宝剑) 14 cards ====================
  { id: 50, name: "Ace of Swords", nameCN: "宝剑王牌", type: "minor", suit: "swords", number: 1, symbol: "⚔", element: "风", keywords: ["真理", "清晰", "智力", "突破"], upright: "思维的突破和真理的洞见。清晰的判断力让你看到事物的本质，做出明智的决定。", reversed: "混乱、错误判断、暴力。思维混乱可能导致错误的决策，需要重新理清思路。" },
  { id: 51, name: "Two of Swords", nameCN: "宝剑二", type: "minor", suit: "swords", number: 2, symbol: "⚔", element: "风", keywords: ["僵局", "选择困难", "平衡", "逃避"], upright: "面对艰难的选择，你陷入僵局。暂时闭上眼睛回避现实，但决定总要做出。", reversed: "信息过载、做出决定、打破僵局。你终于准备面对现实，做出那个艰难的选择。" },
  { id: 52, name: "Three of Swords", nameCN: "宝剑三", type: "minor", suit: "swords", number: 3, symbol: "⚔", element: "风", keywords: ["心痛", "背叛", "悲伤", "释放"], upright: "心痛和悲伤的时期。某种背叛或失落正在刺痛你的心。面对悲伤是治愈的第一步。", reversed: "恢复、释放痛苦、原谅。悲伤正在减轻，你开始从伤痛中恢复和成长。" },
  { id: 53, name: "Four of Swords", nameCN: "宝剑四", type: "minor", suit: "swords", number: 4, symbol: "⚔", element: "风", keywords: ["休息", "恢复", "冥想", "暂退"], upright: "需要休息和恢复。暂时从纷乱中抽身，给自己时间和空间去疗愈和充电。", reversed: "重新投入、不安、无法休息。你可能急于返回战场，但身体还未完全恢复。" },
  { id: 54, name: "Five of Swords", nameCN: "宝剑五", type: "minor", suit: "swords", number: 5, symbol: "⚔", element: "风", keywords: ["冲突", "失败", "胜利", "代价"], upright: "冲突和胜负。即使赢了也可能付出了太大的代价。思考这场斗争是否值得。", reversed: "和解、放下、从失败中学习。冲突正在化解，你开始愿意放下执念和怨恨。" },
  { id: 55, name: "Six of Swords", nameCN: "宝剑六", type: "minor", suit: "swords", number: 6, symbol: "⚔", element: "风", keywords: ["过渡", "离开困境", "旅行", "治愈"], upright: "从困境中过渡到更平静的水域。虽然带着伤痛前行，但前方是更美好的彼岸。", reversed: "无法前进、回到困境、情绪包袱。你可能在抗拒必要的过渡，或者觉得被困住了。" },
  { id: 56, name: "Seven of Swords", nameCN: "宝剑七", type: "minor", suit: "swords", number: 7, symbol: "⚔", element: "风", keywords: ["策略", "欺骗", "隐秘", "机智"], upright: "机智和策略的运用。但小心不要过度狡诈，诚实面对自己和他人是最好的策略。", reversed: "暴露、归还、悔改。隐藏的真相被揭露，欺骗终将付出代价。" },
  { id: 57, name: "Eight of Swords", nameCN: "宝剑八", type: "minor", suit: "swords", number: 8, symbol: "⚔", element: "风", keywords: ["受限", "自我设限", "恐惧", "无助"], upright: "你感到被困住了，但许多限制实际上是你自己给自己设置的。改变视角即可获得自由。", reversed: "解放、打破限制、找到出路。你正在摆脱自我设限的困境，重新获得力量和自由。" },
  { id: 58, name: "Nine of Swords", nameCN: "宝剑九", type: "minor", suit: "swords", number: 9, symbol: "⚔", element: "风", keywords: ["焦虑", "噩梦", "恐惧", "失眠"], upright: "焦虑和恐惧占据了你。深夜的担忧让你无法安眠。请记住，最坏的情况往往只会发生在想象中。", reversed: "释放焦虑、恢复、寻求帮助。焦虑正在减轻，你开始恢复理性并寻求支持。" },
  { id: 59, name: "Ten of Swords", nameCN: "宝剑十", type: "minor", suit: "swords", number: 10, symbol: "⚔", element: "风", keywords: ["结束", "谷底", "背叛", "新生"], upright: "最低点已经到来，但也意味着只能向上走了。痛苦的结束为新的开始铺路。", reversed: "恢复、重振、从灰烬中重生。最糟糕的时期已经过去，你正在慢慢站起来。" },
  { id: 60, name: "Page of Swords", nameCN: "宝剑侍从", type: "minor", suit: "swords", rank: "page", symbol: "⚔", element: "风", keywords: ["好奇", "学习", "警觉", "沟通"], upright: "充满求知欲和好奇心。新的知识和信息即将到来。保持警觉和思辨的态度。", reversed: "流言、肤浅、不成熟的沟通。小心信息的真实性，避免传播未经证实的消息。" },
  { id: 61, name: "Knight of Swords", nameCN: "宝剑骑士", type: "minor", suit: "swords", rank: "knight", symbol: "⚔", element: "风", keywords: ["决断", "速度", "冲劲", "冲突"], upright: "快速的行动和果断的决策。以思维的速度前进，但小心不要过分冲动。", reversed: "鲁莽、攻击性、混乱。行动过快可能带来不必要的冲突，需要减速和思考。" },
  { id: 62, name: "Queen of Swords", nameCN: "宝剑女王", type: "minor", suit: "swords", rank: "queen", symbol: "⚔", element: "风", keywords: ["理性", "独立", "清晰", "判断"], upright: "清晰的思维和独立的判断。用理性和经验做出公正的决策，不被情感左右。", reversed: "冷酷、怨恨、过度理性。在追求理性时变得冷酷无情，忽略了情感的重要性。" },
  { id: 63, name: "King of Swords", nameCN: "宝剑国王", type: "minor", suit: "swords", rank: "king", symbol: "⚔", element: "风", keywords: ["权威", "智慧", "公正", "逻辑"], upright: "权威和智慧的化身，以逻辑和公正著称。用清晰的分析和坚定的判断来领导。", reversed: "专制、不公、滥用权力、冷酷。在处理事务时变得独断专横，失去了公正的判断力。" },

  // ==================== MINOR ARCANA - PENTACLES (星币) 14 cards ====================
  { id: 64, name: "Ace of Pentacles", nameCN: "星币王牌", type: "minor", suit: "pentacles", number: 1, symbol: "◎", element: "土", keywords: ["财富", "机会", "实际", "物质"], upright: "新的财务机会和物质基础。这是播种投资的时机，踏实努力必将收获丰盛的回报。", reversed: "错失机会、财务损失、不稳定。机会可能从手中溜走，需要更谨慎的财务管理。" },
  { id: 65, name: "Two of Pentacles", nameCN: "星币二", type: "minor", suit: "pentacles", number: 2, symbol: "◎", element: "土", keywords: ["平衡", "适应", "多任务", "灵活"], upright: "生活中需要灵活的平衡和适应。你可能同时在处理多件事情，保持灵活性是关键。", reversed: "失衡、混乱、无法兼顾。多重责任让你不堪重负，需要重新安排优先级。" },
  { id: 66, name: "Three of Pentacles", nameCN: "星币三", type: "minor", suit: "pentacles", number: 3, symbol: "◎", element: "土", keywords: ["合作", "技能", "工匠精神", "成长"], upright: "团队合作和技能的提升。你的专业能力正在获得认可，继续精益求精。", reversed: "合作失败、低质量、缺乏团队精神。工作或合作中存在问题，需要提高标准。" },
  { id: 67, name: "Four of Pentacles", nameCN: "星币四", type: "minor", suit: "pentacles", number: 4, symbol: "◎", element: "土", keywords: ["守财", "安全", "控制", "保守"], upright: "对财务安全的执着追求。保护自己的资源是好的，但过度守财会导致停滞。", reversed: "慷慨放手、财务开放。你正在学习释放对物质的过度执着，打开心扉接受流动。" },
  { id: 68, name: "Five of Pentacles", nameCN: "星币五", type: "minor", suit: "pentacles", number: 5, symbol: "◎", element: "土", keywords: ["贫困", "担忧", "孤立", "帮助"], upright: "财务或精神上的困境。你可能感到被排除在外或缺乏支持。记住，帮助就在身边。", reversed: "恢复、获得帮助、走出困境。经济状况正在好转，或者你开始接受他人的援助。" },
  { id: 69, name: "Six of Pentacles", nameCN: "星币六", type: "minor", suit: "pentacles", number: 6, symbol: "◎", element: "土", keywords: ["给予", "接受", "慷慨", "平衡"], upright: "慷慨地给予和感恩地接受。金钱和资源的流动保持平衡，善行将得到回报。", reversed: "不平等、贪婪、债务。给予与接受失去了平衡，可能涉及不平等的关系或财务问题。" },
  { id: 70, name: "Seven of Pentacles", nameCN: "星币七", type: "minor", suit: "pentacles", number: 7, symbol: "◎", element: "土", keywords: ["耐心", "等待", "评估", "收获"], upright: "耐心等待努力的果实。评估过去的投入是否值得，决定是否继续耕耘。", reversed: "不耐烦、收获延迟、投资失败。你可能对缓慢的进展感到沮丧，需要重新评估方向。" },
  { id: 71, name: "Eight of Pentacles", nameCN: "星币八", type: "minor", suit: "pentacles", number: 8, symbol: "◎", element: "土", keywords: ["勤奋", "专注", "技能", "细节"], upright: "勤奋工作和专注细节。通过反复练习和精进来提升自己的技能和价值。", reversed: "粗心、缺乏动力、工作狂。工作可能变得枯燥或质量下降，需要重新找到热情。" },
  { id: 72, name: "Nine of Pentacles", nameCN: "星币九", type: "minor", suit: "pentacles", number: 9, symbol: "◎", element: "土", keywords: ["丰盛", "独立", "精致", "享受"], upright: "富足和独立的生活。享受自己努力带来的成果，品味精致和优雅的生活。", reversed: "财务问题、依赖、炫耀。经济独立受到威胁，或者过度依赖物质来获得满足。" },
  { id: 73, name: "Ten of Pentacles", nameCN: "星币十", type: "minor", suit: "pentacles", number: 10, symbol: "◎", element: "土", keywords: ["财富", "传承", "家族", "稳定"], upright: "财富的积累和家族的繁荣。长期的努力带来了持久的稳定和传承。", reversed: "财务纠纷、家族冲突、失去遗产。家族或财务上的不稳定，需要处理根本问题。" },
  { id: 74, name: "Page of Pentacles", nameCN: "星币侍从", type: "minor", suit: "pentacles", rank: "page", symbol: "◎", element: "土", keywords: ["学习", "实践", "机会", "脚踏实地"], upright: "踏实学习和实践的态度。一个新的学习或赚钱机会即将到来，保持务实。", reversed: "懒惰、浪费、缺乏进步。学习或财务上出现了懈怠，需要重新找回动力。" },
  { id: 75, name: "Knight of Pentacles", nameCN: "星币骑士", type: "minor", suit: "pentacles", rank: "knight", symbol: "◎", element: "土", keywords: ["踏实", "可靠", "耐心", "坚持"], upright: "踏实可靠、坚韧不拔。以稳健的步伐走向目标，虽然慢但每一步都很扎实。", reversed: "停滞、固执、无趣。过于保守和固执可能阻碍了进步，需要一些灵活性。" },
  { id: 76, name: "Queen of Pentacles", nameCN: "星币女王", type: "minor", suit: "pentacles", rank: "queen", symbol: "◎", element: "土", keywords: ["务实", "滋养", "富裕", "持家"], upright: "务实和滋养的力量。懂得如何创造舒适的生活，同时慷慨地照顾身边的人。", reversed: "物欲膨胀、疏于照顾、过度工作。在追求物质时忽略了生活中的其他重要方面。" },
  { id: 77, name: "King of Pentacles", nameCN: "星币国王", type: "minor", suit: "pentacles", rank: "king", symbol: "◎", element: "土", keywords: ["财富", "成功", "稳重", "商业"], upright: "财务成功和稳重的领导力。长期的经营带来了巨大的物质成就和安全感。", reversed: "贪婪、物质主义、管理不善。财富可能带来了贪婪或管理的失误，需要警惕。" }
];
