// Main Application Controller
// Manages the complete tarot reading flow

const TarotApp = {
  state: {
    step: "spread",
    selectedSpread: null,
    drawnCards: [],
    reading: null,
    seed: Date.now()
  },

  init() {
    AnimationSystem.initStarfield("starfield-canvas");
    this._bindEvents();
    this._renderSpreadOptions();
    this._showStep("spread");
  },

  _bindEvents() {
    document.getElementById("btn-back-draw").addEventListener("click", () => this._showStep("spread"));
    document.getElementById("btn-new-reading").addEventListener("click", () => this._resetAll());
    document.getElementById("btn-draw-cards").addEventListener("click", () => this._handleDrawCards());
    var self = this;
    document.getElementById("btn-interpret").addEventListener("click", function() { self._generateReading(); });
  },

  _renderSpreadOptions() {
    const container = document.getElementById("spread-options");
    container.innerHTML = "";

    SPREADS.forEach((spread, index) => {
      const card = document.createElement("div");
      card.className = "spread-card";
      if (index === 1) card.classList.add("default"); // Three cards is default
      card.dataset.spreadId = spread.id;

      // Mini layout preview
      const preview = this._renderSpreadPreview(spread);

      card.innerHTML = `
        <div class="spread-preview">${preview}</div>
        <div class="spread-info">
          <div class="spread-name">${spread.name} <span class="spread-name-en">${spread.nameEN}</span></div>
          <div class="spread-count">${spread.cardCount} 张牌</div>
          <div class="spread-desc">${spread.description}</div>
        </div>
        ${index === 1 ? '<div class="spread-badge">推荐</div>' : ""}
      `;

      card.addEventListener("click", () => this._selectSpread(spread, card));
      container.appendChild(card);
    });

    // Default select three cards
    this._selectSpread(SPREADS[1], container.querySelector(".spread-card.default"));
  },

  _renderSpreadPreview(spread) {
    const dots = [];
    const layout = spread.layout;
    for (let i = 0; i < spread.cardCount; i++) {
      const pos = this._getDotPosition(layout, i, spread.cardCount);
      dots.push(`<div class="preview-dot" style="left:${pos.x}%;top:${pos.y}%"></div>`);
    }
    return dots.join("");
  },

  _getDotPosition(layout, index, total) {
    switch (layout) {
      case "single": return { x: 50, y: 50 };
      case "horizontal": return { x: 15 + index * 35, y: 50 };
      case "relationship": {
        const positions = [{ x: 20, y: 30 }, { x: 80, y: 30 }, { x: 50, y: 50 }, { x: 30, y: 75 }, { x: 70, y: 75 }];
        return positions[index] || { x: 50, y: 50 };
      }
      case "horseshoe": {
        const angle = -45 + (90 * index) / (total - 1);
        const rad = (angle * Math.PI) / 180;
        return { x: 50 + 35 * Math.cos(rad), y: 80 - 55 * Math.sin(rad) };
      }
      case "celtic": {
        const pos = [
          { x: 50, y: 40 }, { x: 60, y: 40 }, { x: 30, y: 55 }, { x: 45, y: 55 },
          { x: 70, y: 55 }, { x: 50, y: 75 }, { x: 15, y: 25 }, { x: 85, y: 25 },
          { x: 15, y: 75 }, { x: 85, y: 75 }
        ];
        return pos[index] || { x: 50, y: 50 };
      }
      default: return { x: 50, y: 50 };
    }
  },

  _selectSpread(spread, element) {
    this.state.selectedSpread = spread;

    // Update UI
    document.querySelectorAll(".spread-card").forEach(c => c.classList.remove("selected"));
    if (element) element.classList.add("selected");

    document.getElementById("selected-spread-name").textContent = spread.name;
    document.getElementById("selected-card-count").textContent = spread.cardCount;
  },

  _handleDrawCards() {
    if (!this.state.selectedSpread) return;

    this.state.seed = Date.now();
    this.state.drawnCards = [];
    this._showStep("draw");
    this._renderDeckGrid();
  },

  // --- Flat card grid selection ---

  _renderDeckGrid() {
    var self = this;
    var deckEl = document.getElementById("deck-scroll");
    var dockEl = document.getElementById("card-dock");
    if (!deckEl) return;
    deckEl.innerHTML = "";
    if (dockEl) dockEl.innerHTML = "";

    // Seeded PRNG
    var seed = this.state.seed;
    var rand = function() {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    var shuffled = this._shuffleDeck(this.state.seed);
    // Store reversed flags in a separate lookup (don't mutate card objects)
    var reversedMap = {};
    for (var i = 0; i < shuffled.length; i++) {
      reversedMap[shuffled[i].id] = rand() > 0.5;
    }

    var needed = this.state.selectedSpread.cardCount;

    for (var i = 0; i < shuffled.length; i++) {
      var card = shuffled[i];
      card._reversed = reversedMap[card.id];
      var el = document.createElement("div");
      el.className = "deck-card";
      // Subtle staggered rotation + Y offset for organic spread look
      var rot = (Math.sin(i * 0.37) * 1.8).toFixed(1);
      var yOff = (Math.abs(Math.sin(i * 0.53)) * 8).toFixed(0);
      el.style.transform = "rotate(" + rot + "deg) translateY(" + yOff + "px)";
      el.dataset.baseTransform = "rotate(" + rot + "deg) translateY(" + yOff + "px)";
      var s = function(v, fallback) { return (v != null) ? v : (fallback || ""); };
      var numStr = "";
      if (card.type === "major") {
        numStr = card.number === 0 ? "0" : romanize(card.number);
      } else if (card.number != null) {
        numStr = card.number;
      } else if (card.rank) {
        numStr = {page:"Page", knight:"Knight", queen:"Queen", king:"King"}[card.rank] || card.rank;
      }
      el.innerHTML =
        '<div class="tarot-card-inner">' +
          '<div class="card-back-face">' +
            '<div class="card-back-pattern">' +
              '<div class="back-outer-ring"><div class="back-inner-star"></div></div>' +
              '<div class="back-decor-line"></div>' +
            '</div>' +
          '</div>' +
          '<div class="card-front-face' + (card._reversed ? ' reversed-text' : '') + '">' +
            '<div class="card-number">' + s(numStr) + '</div>' +
            '<div class="card-symbol">' + s(card.symbol) + '</div>' +
            '<div class="card-name">' + s(card.nameCN) + '</div>' +
            '<div class="card-name-en">' + s(card.name) + '</div>' +
            '<div class="card-keywords">' + s(card.keywords ? card.keywords.slice(0, 3).join(" · ") : "") + '</div>' +
            '<div class="card-element">' + s(card.element) + '</div>' +
            (card._reversed ? '<div class="card-reversed-badge">逆位</div>' : '<div class="card-upright-badge">正位</div>') +
          '</div>' +
        '</div>';

      (function(cardData, cardEl, idx) {
        var baseT = cardEl.dataset.baseTransform;
        cardEl.addEventListener("mouseenter", function() {
          if (cardEl.classList.contains("picked")) return;
          cardEl.style.transform = baseT + " translateY(-14px)";
          cardEl.style.zIndex = "100";
          cardEl.style.marginRight = "30px";
        });
        cardEl.addEventListener("mouseleave", function() {
          if (cardEl.classList.contains("picked")) return;
          cardEl.style.transform = baseT;
          cardEl.style.zIndex = "";
          cardEl.style.marginRight = "";
        });
        cardEl.addEventListener("click", function() {
          if (cardEl.classList.contains("picked")) return;
          if (self.state.drawnCards.length >= needed) return;
          cardEl.classList.add("picked");
          // Dim original in deck
          cardEl.style.opacity = "0.25";
          cardEl.style.pointerEvents = "none";
          // Clone and move to dock
          var clone = cardEl.cloneNode(true);
          clone.classList.remove("picked");
          clone.style.opacity = "";
          clone.style.pointerEvents = "";
          clone.style.transform = "";
          clone.style.zIndex = "";
          clone.style.marginRight = "";
          clone.style.marginLeft = "0";
          clone.classList.add("in-dock");
          var dock = document.getElementById("card-dock");
          if (dock) dock.appendChild(clone);
          // Flip in dock
          var inner = clone.querySelector(".tarot-card-inner");
          if (inner) {
            if (cardData._reversed) clone.classList.add("reversed");
            setTimeout(function() { inner.classList.add("flipped"); }, 100);
          }
          self.state.drawnCards.push(cardData);
          // Update counter
          var hint = document.getElementById("draw-hint-text");
          var rem = needed - self.state.drawnCards.length;
          if (hint) {
            hint.textContent = rem > 0 ? "再选 " + rem + " 张" : "解读中…";
          }
          if (self.state.drawnCards.length >= needed) {
            var hint = document.getElementById("draw-hint-text");
            if (hint) hint.textContent = "已选够，点击下方按钮解读";
            var actions = document.getElementById("draw-actions");
            if (actions) actions.style.display = "";
          }
        });
      })(card, el, i);

      deckEl.appendChild(el);
    }

    setTimeout(function() {
      AnimationSystem.scrollToElement(document.getElementById("step-draw"));
    }, 150);
  },

  _shuffleDeck(seed) {
    var cards = TAROT_CARDS.slice();
    var s = seed;
    for (var i = cards.length - 1; i > 0; i--) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      var j = Math.floor((s / 0x7fffffff) * (i + 1));
      var tmp = cards[i]; cards[i] = cards[j]; cards[j] = tmp;
    }
    return cards;
  },

  _generateReading() {
    const reading = InterpretationEngine.generateReading(
      this.state.drawnCards,
      this.state.selectedSpread,
      "",
      this.state.seed
    );

    this.state.reading = reading;
    this._showStep("reading");
    this._renderReading();
  },

  _renderReading() {
    const reading = this.state.reading;
    const container = document.getElementById("reading-content");
    container.innerHTML = "";

    // Overview
    const overviewSection = document.createElement("div");
    overviewSection.className = "reading-overview";
    const energyLabels = { positive: "正向能量", neutral: "平衡能量", challenging: "警示能量" };
    overviewSection.innerHTML =
      '<div class="reading-section-title">整体解读</div>' +
      '<div class="energy-badge energy-' + reading.energy + '">' + (energyLabels[reading.energy] || '') + '</div>' +
      '<div class="overview-text">' + (reading.overview || '') + '</div>';
    container.appendChild(overviewSection);

    // Individual card readings
    const cardsSection = document.createElement("div");
    cardsSection.className = "reading-cards";
    cardsSection.innerHTML = '<div class="reading-section-title">逐牌详解</div>';

    reading.cardReadings.forEach((cr, i) => {
      const cardEl = document.createElement("div");
      cardEl.className = "reading-card-detail";
      var c = cr.card;
      cardEl.innerHTML =
        '<div class="reading-card-header">' +
          '<span class="reading-card-symbol">' + (c.symbol || '') + '</span>' +
          '<span class="reading-card-name">' + (c.nameCN || '') + '</span>' +
          '<span class="reading-card-name-en">' + (c.name || '') + '</span>' +
          '<span class="reading-card-direction ' + (c._reversed ? 'reversed' : 'upright') + '">' + (c._reversed ? '逆位' : '正位') + '</span>' +
          '<span class="reading-card-position">「' + (cr.position.label || '') + '」</span>' +
        '</div>' +
        '<div class="reading-card-text">' + cr.reading.replace(/\n\n/g, '</p><p class="reading-card-text">') + '</div>';
      cardsSection.appendChild(cardEl);
    });
    container.appendChild(cardsSection);

    // Combinations (if any)
    if (reading.combinations) {
      const combosSection = document.createElement("div");
      combosSection.className = "reading-combinations";
      combosSection.innerHTML =
        '<div class="reading-section-title">牌面联动</div>' +
        '<div class="combinations-text">' + (reading.combinations || '').replace(/\n\n/g, '<br><br>') + '</div>';
      container.appendChild(combosSection);
    }

    // Advice
    const adviceSection = document.createElement("div");
    adviceSection.className = "reading-advice";
    adviceSection.innerHTML =
      '<div class="reading-section-title">给你的建议</div>' +
      '<div class="advice-text">' + (reading.advice || '') + '</div>';
    container.appendChild(adviceSection);

    // All cards grid summary
    const summarySection = document.createElement("div");
    summarySection.className = "reading-summary-cards";
    summarySection.innerHTML = '<div class="reading-section-title">本次抽牌总览</div>';
    const summaryGrid = document.createElement("div");
    summaryGrid.className = "summary-card-grid";
    reading.cardReadings.forEach(function(cr) {
      var c = cr.card;
      summaryGrid.innerHTML +=
        '<div class="summary-mini-card">' +
          '<div class="mini-symbol">' + (c.symbol || '') + '</div>' +
          '<div class="mini-name">' + (c.nameCN || '') + '</div>' +
          '<div class="mini-direction ' + (c._reversed ? 'reversed' : 'upright') + '">' + (c._reversed ? '逆位' : '正位') + '</div>' +
          '<div class="mini-position">' + (cr.position.label || '') + '</div>' +
        '</div>';
    });
    summarySection.appendChild(summaryGrid);
    container.appendChild(summarySection);

    // DeepSeek link
    var dsSection = document.createElement("div");
    dsSection.className = "reading-deepseek";
    var promptText = "我的问题是：______（请在此描述你的问题）\n\n请为我解读以下塔罗牌占卜结果：\n\n";
    reading.cardReadings.forEach(function(cr) {
      promptText += "【" + cr.position.label + "】" + cr.card.nameCN + " " + cr.card.name + "（" + (cr.card._reversed ? "逆位" : "正位") + "）\n";
    });
    promptText += "\n请结合牌阵位置和正逆位，详细解读每张牌的含义以及整体的启示。";
    dsSection.innerHTML =
      '<div class="reading-section-title">AI 深度解读</div>' +
      '<p class="deepseek-hint">已将牌面信息复制到剪贴板，点击下方按钮跳转 DeepSeek，粘贴即可获得深度解读</p>' +
      '<div class="deepseek-actions">' +
        '<button id="btn-deepseek" class="btn btn-gold"><span class="btn-text">前往 DeepSeek 深度解读</span><span class="btn-arrow">↗</span></button>' +
      '</div>';
    container.appendChild(dsSection);

    document.getElementById("btn-deepseek").addEventListener("click", function() {
      navigator.clipboard.writeText(promptText).then(function() {
        window.open("https://chat.deepseek.com/", "_blank");
      }).catch(function() {
        window.open("https://chat.deepseek.com/", "_blank");
      });
    });

    // Scroll to reading
    setTimeout(() => {
      AnimationSystem.scrollToElement(document.getElementById("step-reading"), 30);
    }, 200);
  },

  _showStep(step) {
    // Hide interpret button when leaving draw
    if (this.state.step === "draw" && step !== "draw") {
      var actions = document.getElementById("draw-actions");
      if (actions) actions.style.display = "none";
    }
    this.state.step = step;
    const steps = ["spread", "draw", "reading"];
    steps.forEach(s => {
      const el = document.getElementById(`step-${s}`);
      if (el) {
        el.style.display = s === step ? "" : "none";
      }
    });
  },

  _resetAll() {
    this.state = {
      step: "spread",
      selectedSpread: null,
      drawnCards: [],
      reading: null,
      seed: Date.now()
    };

    document.getElementById("reading-content").innerHTML = "";
    var deck = document.getElementById("deck-scroll");
    var dock = document.getElementById("card-dock");
    if (deck) deck.innerHTML = "";
    if (dock) dock.innerHTML = "";
    var actions = document.getElementById("draw-actions");
    if (actions) actions.style.display = "none";

    this._renderSpreadOptions();
    this._showStep("spread");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

// Helper: convert number to roman numeral (for Major Arcana)
function romanize(num) {
  if (num === 0) return "0";
  const lookup = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
  let roman = "";
  for (const i in lookup) {
    while (num >= lookup[i]) {
      roman += i;
      num -= lookup[i];
    }
  }
  return roman;
}

// Boot the app when DOM is ready
document.addEventListener("DOMContentLoaded", () => TarotApp.init());
