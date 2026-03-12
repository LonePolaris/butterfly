const STORAGE_KEY = "butterfly-hybrid-save-v2";
const LEGACY_STORAGE_KEY = "butterfly-hybrid-save-v1";
const LOG_LIMIT = 14;

const RARITIES = [
  { id: "n", name: "N", label: "普通", points: 10, discoverBonus: 15 },
  { id: "r", name: "R", label: "优秀", points: 25, discoverBonus: 30 },
  { id: "sr", name: "SR", label: "稀有", points: 60, discoverBonus: 75 },
  { id: "ssr", name: "SSR", label: "史诗", points: 140, discoverBonus: 180 },
  { id: "ur", name: "UR", label: "传说", points: 320, discoverBonus: 420 },
];

const RARITY_INDEX = Object.fromEntries(RARITIES.map((rarity, index) => [rarity.id, index]));
const RARITY_MAP = Object.fromEntries(RARITIES.map((rarity) => [rarity.id, rarity]));

const CHEST_RATES = {
  1: { n: 0.6, r: 0.4 },
  5: { n: 0.25, r: 0.35, sr: 0.3, ssr: 0.1 },
  10: { n: 0.15, r: 0.2, sr: 0.3, ssr: 0.2, ur: 0.15 },
};

const CROSS_RARITY_LOW_CHANCE = {
  1: 0.7,
  2: 0.8,
  3: 0.9,
  4: 0.95,
};

const REWARDS = [
  { id: "milestone-1", threshold: 200, label: "体力药剂 x1", energy: 10 },
  { id: "milestone-2", threshold: 700, label: "强化体力药剂", energy: 20 },
  { id: "milestone-3", threshold: 1500, label: "蝶翼礼包", energy: 30 },
  { id: "milestone-4", threshold: 2800, label: "高级育种补给", energy: 40 },
  { id: "milestone-5", threshold: 4500, label: "梦幻花园钥匙", energy: 60 },
  { id: "milestone-6", threshold: 7000, label: "终极收藏嘉奖", energy: 100 },
];

const UPGRADE_COSTS = {
  chest: { 1: 100, 2: 280, 3: 760, 4: 1800 },
  hybrid: { 1: 80, 2: 220, 3: 600, 4: 1450 },
};

const BUTTERFLIES = [
  { id: "n-snow", name: "雪纹蝶", rarity: "n", chest: true },
  { id: "n-leaf", name: "叶影蝶", rarity: "n", chest: true },
  { id: "n-dusk", name: "暮色蝶", rarity: "n", chest: true },
  { id: "n-ripple", name: "涟光蝶", rarity: "n", chest: true },
  { id: "n-moss", name: "苔庭蝶", rarity: "n", chest: true },
  { id: "n-feather", name: "羽尘蝶", rarity: "n", chest: true },
  { id: "n-pearl", name: "珍珠蝶", rarity: "n", chest: true },
  { id: "n-flower", name: "花露蝶", rarity: "n", chest: true },
  { id: "n-breeze", name: "微风蝶", rarity: "n", chest: false },
  { id: "n-amber", name: "琥珀蝶", rarity: "n", chest: false },
  { id: "n-lotus", name: "莲影蝶", rarity: "n", chest: false },
  { id: "n-coral", name: "珊瑚蝶", rarity: "n", chest: false },

  { id: "r-tide", name: "潮汐蝶", rarity: "r", chest: true },
  { id: "r-bloom", name: "花冠蝶", rarity: "r", chest: true },
  { id: "r-sky", name: "晴空蝶", rarity: "r", chest: true },
  { id: "r-honey", name: "蜜辉蝶", rarity: "r", chest: true },
  { id: "r-fog", name: "雾铃蝶", rarity: "r", chest: true },
  { id: "r-cascade", name: "飞瀑蝶", rarity: "r", chest: true },
  { id: "r-maple", name: "枫光蝶", rarity: "r", chest: true },
  { id: "r-cinder", name: "炽屑蝶", rarity: "r", chest: true },
  { id: "r-star", name: "星砂蝶", rarity: "r", chest: false },
  { id: "r-crystal", name: "晶棱蝶", rarity: "r", chest: false },
  { id: "r-dawn", name: "曦羽蝶", rarity: "r", chest: false },
  { id: "r-forest", name: "森语蝶", rarity: "r", chest: false },

  { id: "sr-orchid", name: "兰影蝶", rarity: "sr", chest: true },
  { id: "sr-lunar", name: "月霜蝶", rarity: "sr", chest: true },
  { id: "sr-flare", name: "焰尾蝶", rarity: "sr", chest: true },
  { id: "sr-wave", name: "澄波蝶", rarity: "sr", chest: true },
  { id: "sr-mist", name: "岚雾蝶", rarity: "sr", chest: true },
  { id: "sr-willow", name: "风柳蝶", rarity: "sr", chest: true },
  { id: "sr-glow", name: "辉夜蝶", rarity: "sr", chest: true },
  { id: "sr-violet", name: "紫岚蝶", rarity: "sr", chest: false },
  { id: "sr-aurora", name: "极光蝶", rarity: "sr", chest: false },
  { id: "sr-drift", name: "流岚蝶", rarity: "sr", chest: false },
  { id: "sr-bell", name: "铃音蝶", rarity: "sr", chest: false },

  { id: "ssr-rose", name: "蔷薇蝶", rarity: "ssr", chest: true },
  { id: "ssr-echo", name: "回音蝶", rarity: "ssr", chest: true },
  { id: "ssr-frost", name: "霜镜蝶", rarity: "ssr", chest: true },
  { id: "ssr-tide", name: "海皇蝶", rarity: "ssr", chest: true },
  { id: "ssr-glass", name: "琉璃蝶", rarity: "ssr", chest: true },
  { id: "ssr-night", name: "夜誓蝶", rarity: "ssr", chest: true },
  { id: "ssr-dream", name: "幻梦蝶", rarity: "ssr", chest: false },
  { id: "ssr-solar", name: "曜阳蝶", rarity: "ssr", chest: false },
  { id: "ssr-bloom", name: "绽星蝶", rarity: "ssr", chest: false },
  { id: "ssr-thunder", name: "雷歌蝶", rarity: "ssr", chest: false },

  { id: "ur-crown", name: "王冠蝶", rarity: "ur", chest: true },
  { id: "ur-sunset", name: "落日蝶", rarity: "ur", chest: true },
  { id: "ur-ocean", name: "深海蝶", rarity: "ur", chest: true },
  { id: "ur-ember", name: "赤耀蝶", rarity: "ur", chest: true },
  { id: "ur-astral", name: "星穹蝶", rarity: "ur", chest: true },
  { id: "ur-comet", name: "彗羽蝶", rarity: "ur", chest: false },
  { id: "ur-eternal", name: "永昼蝶", rarity: "ur", chest: false },
  { id: "ur-mirage", name: "蜃景蝶", rarity: "ur", chest: false },
];

const BUTTERFLY_MAP = Object.fromEntries(BUTTERFLIES.map((butterfly) => [butterfly.id, butterfly]));

const state = loadState();
const selection = { a: null, b: null };

const elements = {
  energyValue: document.querySelector("#energy-value"),
  pointsValue: document.querySelector("#points-value"),
  totalPointsValue: document.querySelector("#total-points-value"),
  discoveryValue: document.querySelector("#discovery-value"),
  ownedValue: document.querySelector("#owned-value"),
  nextRewardText: document.querySelector("#next-reward-text"),
  rewardProgressBar: document.querySelector("#reward-progress-bar"),
  rewardsList: document.querySelector("#rewards-list"),
  chestUpgradePanel: document.querySelector("#chest-upgrade-panel"),
  hybridUpgradePanel: document.querySelector("#hybrid-upgrade-panel"),
  pityDisplay: document.querySelector("#pity-display"),
  chestOptions: document.querySelector("#chest-options"),
  parentA: document.querySelector("#parent-a"),
  parentB: document.querySelector("#parent-b"),
  hybridPreview: document.querySelector("#hybrid-preview"),
  raritySummary: document.querySelector("#rarity-summary"),
  collectionTabs: document.querySelector("#collection-tabs"),
  collectionGrid: document.querySelector("#collection-grid"),
  inventoryGrid: document.querySelector("#inventory-grid"),
  logList: document.querySelector("#log-list"),
  hybridButton: document.querySelector("#hybrid-btn"),
  clearSelectionButton: document.querySelector("#clear-selection-btn"),
  addEnergyButton: document.querySelector("#add-energy-btn"),
  resetButton: document.querySelector("#reset-btn"),
};

function createInitialState() {
  return {
    energy: 50,
    points: 0,
    totalPoints: 0,
    inventory: {},
    discovered: {},
    chestLevel: 1,
    hybridLevel: 1,
    activeCollectionTab: "n",
    pity: {
      srEnergy: 0,
      ssrEnergy: 0,
    },
    rewardClaims: {},
    logs: [
      "欢迎来到蝴蝶杂交。先开宝箱收集蝴蝶，再用高稀有组合冲更高积分。",
    ],
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      totalPoints: typeof parsed.totalPoints === "number" ? parsed.totalPoints : (parsed.points || 0),
      chestLevel: clampLevel(parsed.chestLevel || 1),
      hybridLevel: clampLevel(parsed.hybridLevel || 1),
      activeCollectionTab: RARITY_MAP[parsed.activeCollectionTab] ? parsed.activeCollectionTab : "n",
      pity: {
        ...createInitialState().pity,
        ...(parsed.pity || {}),
      },
      rewardClaims: parsed.rewardClaims || {},
      inventory: parsed.inventory || {},
      discovered: parsed.discovered || {},
      logs: Array.isArray(parsed.logs) && parsed.logs.length > 0
        ? parsed.logs.slice(0, LOG_LIMIT)
        : createInitialState().logs,
    };
  } catch (error) {
    return createInitialState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function weightedPick(weightedItems) {
  const totalWeight = weightedItems.reduce((sum, entry) => sum + Math.max(entry.weight, 0), 0);
  let roll = Math.random() * totalWeight;

  for (const entry of weightedItems) {
    roll -= Math.max(entry.weight, 0);
    if (roll <= 0) {
      return entry.item;
    }
  }

  return weightedItems[weightedItems.length - 1].item;
}

function addLog(message) {
  state.logs.unshift(message);
  state.logs = state.logs.slice(0, LOG_LIMIT);
}

function clampLevel(level) {
  return Math.min(RARITIES.length, Math.max(1, Number(level) || 1));
}

function getLevelMaxRarity(level) {
  return RARITIES[clampLevel(level) - 1].id;
}

function getUnlockedRarities(level) {
  return RARITIES.slice(0, clampLevel(level)).map((rarity) => rarity.id);
}

function getUpgradeCost(type, currentLevel) {
  return UPGRADE_COSTS[type][currentLevel] || null;
}

function canUseInHybrid(rarityId) {
  return RARITY_INDEX[rarityId] <= RARITY_INDEX[getLevelMaxRarity(state.hybridLevel)];
}

function getOwnedCount(id) {
  return state.inventory[id] || 0;
}

function getOwnedButterflies() {
  return BUTTERFLIES
    .filter((butterfly) => getOwnedCount(butterfly.id) > 0)
    .sort((left, right) => {
      const rarityDiff = RARITY_INDEX[right.rarity] - RARITY_INDEX[left.rarity];
      if (rarityDiff !== 0) {
        return rarityDiff;
      }
      return left.name.localeCompare(right.name, "zh-CN");
    });
}

function getDiscoveredCount() {
  return Object.values(state.discovered).filter(Boolean).length;
}

function getOwnedSpeciesCount() {
  return Object.values(state.inventory).filter((count) => count > 0).length;
}

function getTotalOwnedCount() {
  return Object.values(state.inventory).reduce((sum, count) => sum + count, 0);
}

function getButterfliesByRarity(rarityId) {
  return BUTTERFLIES.filter((butterfly) => butterfly.rarity === rarityId);
}

function formatRarity(rarityId) {
  const rarity = RARITY_MAP[rarityId];
  return `${rarity.name} ${rarity.label}`;
}

function getRarityTag(rarityId) {
  const rarity = RARITY_MAP[rarityId];
  return `<span class="rarity-tag rarity-${rarity.id}">${rarity.name} ${rarity.label}</span>`;
}

function getSourceTag(isChest) {
  return isChest
    ? `<span class="source-tag source-chest">宝箱</span>`
    : `<span class="source-tag source-hybrid">杂交</span>`;
}

function getFirstDiscoveryBonus(butterfly) {
  const rarity = RARITY_MAP[butterfly.rarity];
  const hybridExtra = butterfly.chest ? 0 : Math.round(rarity.discoverBonus * 0.65);
  return rarity.discoverBonus + hybridExtra;
}

function addButterfly(butterflyId, source) {
  const butterfly = BUTTERFLY_MAP[butterflyId];
  const rarity = RARITY_MAP[butterfly.rarity];
  const wasDiscovered = Boolean(state.discovered[butterfly.id]);

  state.inventory[butterfly.id] = getOwnedCount(butterfly.id) + 1;
  state.discovered[butterfly.id] = true;
  state.points += rarity.points;
  state.totalPoints += rarity.points;

  let message = `${source}获得 ${butterfly.name}（${rarity.name}），获得 ${rarity.points} 积分。`;

  if (!wasDiscovered) {
    const bonus = getFirstDiscoveryBonus(butterfly);
    state.points += bonus;
    state.totalPoints += bonus;
    message += ` 首次发现额外获得 ${bonus} 图鉴积分。`;
  }

  addLog(message);
}

function getPoolByRarity(rarityId, chestOnly = false) {
  return BUTTERFLIES.filter((butterfly) => {
    if (butterfly.rarity !== rarityId) {
      return false;
    }
    return chestOnly ? butterfly.chest : true;
  });
}

function rollRarityFromTable(table) {
  return weightedPick(
    Object.entries(table).map(([rarityId, chance]) => ({
      item: rarityId,
      weight: chance,
    }))
  );
}

function filterRarityWeights(entries, maxRarityId) {
  const maxIndex = RARITY_INDEX[maxRarityId];
  const filtered = entries.filter((entry) => RARITY_INDEX[entry.item] <= maxIndex);
  return filtered.length > 0 ? filtered : [{ item: maxRarityId, weight: 1 }];
}

function rollGuaranteedRarity(type, maxRarityId) {
  if (type === "ssr") {
    return weightedPick(filterRarityWeights([
      { item: "ssr", weight: 0.82 },
      { item: "ur", weight: 0.18 },
    ], maxRarityId));
  }

  return weightedPick(filterRarityWeights([
    { item: "sr", weight: 0.74 },
    { item: "ssr", weight: 0.21 },
    { item: "ur", weight: 0.05 },
  ], maxRarityId));
}

function getFilteredChestTable(cost) {
  const unlockedRarities = new Set(getUnlockedRarities(state.chestLevel));
  const filteredEntries = Object.entries(CHEST_RATES[cost]).filter(([rarityId]) => unlockedRarities.has(rarityId));
  const totalWeight = filteredEntries.reduce((sum, [, weight]) => sum + weight, 0);

  return Object.fromEntries(
    filteredEntries.map(([rarityId, weight]) => [rarityId, weight / totalWeight])
  );
}

function chooseChestButterfly(rarityId) {
  const pool = getPoolByRarity(rarityId, true);
  return weightedPick(pool.map((butterfly) => ({ item: butterfly, weight: 1 })));
}

function drawChest(cost) {
  if (state.energy < cost) {
    addLog(`体力不足，无法开启 ${cost} 体力宝箱。`);
    render();
    return;
  }

  state.energy -= cost;

  const chestMaxRarity = getLevelMaxRarity(state.chestLevel);
  let guaranteed = null;
  if (state.chestLevel >= 4 && state.pity.ssrEnergy >= 100) {
    guaranteed = "ssr";
  } else if (state.chestLevel >= 3 && state.pity.srEnergy >= 30) {
    guaranteed = "sr";
  }

  const rarityId = guaranteed
    ? rollGuaranteedRarity(guaranteed, chestMaxRarity)
    : rollRarityFromTable(getFilteredChestTable(cost));

  const butterfly = chooseChestButterfly(rarityId);

  if (guaranteed === "ssr") {
    addLog(`SSR 保底触发，本次开启至少获得 SSR。`);
  } else if (guaranteed === "sr") {
    addLog(`SR 保底触发，本次开启至少获得 SR。`);
  }

  addButterfly(butterfly.id, `开启 ${cost} 体力宝箱，`);
  updatePityAfterChest(cost, rarityId);
  syncSelectionWithInventory();
  persistAndRender();
}

function updatePityAfterChest(cost, rarityId) {
  if (state.chestLevel < 3) {
    state.pity.srEnergy = 0;
    state.pity.ssrEnergy = 0;
    return;
  }

  const rarityRank = RARITY_INDEX[rarityId];
  const srRank = RARITY_INDEX.sr;
  const ssrRank = RARITY_INDEX.ssr;

  if (state.chestLevel >= 4 && rarityRank >= ssrRank) {
    state.pity.srEnergy = 0;
    state.pity.ssrEnergy = 0;
    return;
  }

  if (rarityRank >= srRank) {
    state.pity.srEnergy = 0;
    state.pity.ssrEnergy = state.chestLevel >= 4 ? state.pity.ssrEnergy + cost : 0;
    return;
  }

  state.pity.srEnergy += cost;
  state.pity.ssrEnergy = state.chestLevel >= 4 ? state.pity.ssrEnergy + cost : 0;
}

function getCrossRarityPreview(a, b) {
  const aIndex = RARITY_INDEX[a.rarity];
  const bIndex = RARITY_INDEX[b.rarity];
  if (aIndex === bIndex) {
    return `两只都是 ${formatRarity(a.rarity)}，产物必定还是这个稀有度。`;
  }

  const lower = aIndex < bIndex ? a : b;
  const higher = aIndex < bIndex ? b : a;
  const diff = Math.abs(aIndex - bIndex);
  const lowerChance = Math.round(CROSS_RARITY_LOW_CHANCE[diff] * 100);
  const higherChance = 100 - lowerChance;
  return `${lower.name} 的稀有度更低，产出 ${formatRarity(lower.rarity)} 的概率约 ${lowerChance}% ，产出 ${formatRarity(higher.rarity)} 的概率约 ${higherChance}%。`;
}

function mergeWeights(entries) {
  const bucket = new Map();
  for (const entry of entries) {
    bucket.set(entry.item.id, (bucket.get(entry.item.id) || 0) + entry.weight);
  }
  return Array.from(bucket.entries()).map(([id, weight]) => ({
    item: BUTTERFLY_MAP[id],
    weight,
  }));
}

function distributeWeight(pool, totalWeight, excludedIds = []) {
  const filtered = pool.filter((butterfly) => !excludedIds.includes(butterfly.id));
  if (filtered.length === 0 || totalWeight <= 0) {
    return [];
  }

  const singleWeight = totalWeight / filtered.length;
  return filtered.map((butterfly) => ({ item: butterfly, weight: singleWeight }));
}

function buildSameRarityPool(parentA, parentB) {
  const all = getPoolByRarity(parentA.rarity, false);
  const hybridOnly = all.filter((butterfly) => !butterfly.chest);
  const chestPool = all.filter((butterfly) => butterfly.chest);
  const isHighRarity = RARITY_INDEX[parentA.rarity] >= RARITY_INDEX.ssr;
  const hybridWeight = isHighRarity ? 15 : 10;
  const otherWeight = isHighRarity ? 15 : 20;

  return mergeWeights([
    { item: parentA, weight: 35 },
    { item: parentB, weight: 35 },
    ...distributeWeight(chestPool, otherWeight, [parentA.id, parentB.id]),
    ...distributeWeight(hybridOnly, hybridWeight, [parentA.id, parentB.id]),
  ]);
}

function buildMixedRarityPool(parentA, parentB, targetRarity) {
  const lower = RARITY_INDEX[parentA.rarity] < RARITY_INDEX[parentB.rarity] ? parentA : parentB;
  const higher = lower.id === parentA.id ? parentB : parentA;
  const all = getPoolByRarity(targetRarity, false);
  const hybridOnly = all.filter((butterfly) => !butterfly.chest);
  const chestPool = all.filter((butterfly) => butterfly.chest);

  if (targetRarity === lower.rarity) {
    return mergeWeights([
      { item: lower, weight: 45 },
      ...distributeWeight(chestPool, 35, [lower.id, higher.id]),
      ...distributeWeight(hybridOnly, 20, [lower.id, higher.id]),
    ]);
  }

  return mergeWeights([
    { item: higher, weight: 50 },
    ...distributeWeight(chestPool, 20, [lower.id, higher.id]),
    ...distributeWeight(hybridOnly, 30, [lower.id, higher.id]),
  ]);
}

function determineHybridRarity(parentA, parentB) {
  const aIndex = RARITY_INDEX[parentA.rarity];
  const bIndex = RARITY_INDEX[parentB.rarity];
  if (aIndex === bIndex) {
    return parentA.rarity;
  }

  const lower = aIndex < bIndex ? parentA : parentB;
  const higher = aIndex < bIndex ? parentB : parentA;
  const diff = Math.abs(aIndex - bIndex);
  const lowerChance = CROSS_RARITY_LOW_CHANCE[diff];

  return Math.random() < lowerChance ? lower.rarity : higher.rarity;
}

function consumeSelectedParents() {
  const parentA = BUTTERFLY_MAP[selection.a];
  const parentB = BUTTERFLY_MAP[selection.b];
  if (!parentA || !parentB) {
    return false;
  }

  if (!canUseInHybrid(parentA.rarity) || !canUseInHybrid(parentB.rarity)) {
    addLog(`杂交器等级不足，当前只能放入 ${formatRarity(getLevelMaxRarity(state.hybridLevel))} 及以下蝴蝶。`);
    return false;
  }

  if (selection.a === selection.b && getOwnedCount(selection.a) < 2) {
    addLog(`同一只蝴蝶做双亲时，需要至少拥有 2 只 ${parentA.name}。`);
    return false;
  }

  if (getOwnedCount(selection.a) <= 0 || getOwnedCount(selection.b) <= 0) {
    addLog(`所选蝴蝶库存不足，无法继续杂交。`);
    return false;
  }

  state.inventory[selection.a] -= 1;
  state.inventory[selection.b] -= 1;
  return true;
}

function performHybrid() {
  const parentA = BUTTERFLY_MAP[selection.a];
  const parentB = BUTTERFLY_MAP[selection.b];

  if (!parentA || !parentB) {
    addLog("请先选择两只蝴蝶再开始杂交。");
    render();
    return;
  }

  if (!consumeSelectedParents()) {
    persistAndRender();
    return;
  }

  const resultRarity = determineHybridRarity(parentA, parentB);
  const resultPool = parentA.rarity === parentB.rarity
    ? buildSameRarityPool(parentA, parentB)
    : buildMixedRarityPool(parentA, parentB, resultRarity);
  const result = weightedPick(resultPool);

  addLog(`杂交消耗了 ${parentA.name} 与 ${parentB.name}。`);
  addButterfly(result.id, "杂交成功，");
  syncSelectionWithInventory();
  persistAndRender();
}

function syncSelectionWithInventory() {
  for (const key of ["a", "b"]) {
    const selectedId = selection[key];
    if (selectedId && (getOwnedCount(selectedId) <= 0 || !canUseInHybrid(BUTTERFLY_MAP[selectedId].rarity))) {
      selection[key] = null;
    }
  }

  if (selection.a && selection.b && selection.a === selection.b && getOwnedCount(selection.a) < 2) {
    selection.b = null;
  }
}

function setSelection(slot, butterflyId) {
  const butterfly = BUTTERFLY_MAP[butterflyId];
  const ownedCount = getOwnedCount(butterflyId);
  if (ownedCount <= 0) {
    return;
  }

  if (!canUseInHybrid(butterfly.rarity)) {
    addLog(`杂交器等级不足，当前只能选择 ${formatRarity(getLevelMaxRarity(state.hybridLevel))} 及以下蝴蝶。`);
    render();
    return;
  }

  if (slot === "b" && selection.a === butterflyId && ownedCount < 2) {
    addLog("这只蝴蝶只有 1 只，不能同时作为 A 和 B。");
    render();
    return;
  }

  if (slot === "a" && selection.b === butterflyId && ownedCount < 2) {
    addLog("这只蝴蝶只有 1 只，不能同时作为 A 和 B。");
    render();
    return;
  }

  selection[slot] = butterflyId;
  render();
}

function clearSelection() {
  selection.a = null;
  selection.b = null;
  render();
}

function spendPoints(amount) {
  if (state.points < amount) {
    return false;
  }

  state.points -= amount;
  return true;
}

function upgradeSystem(type) {
  const levelKey = type === "chest" ? "chestLevel" : "hybridLevel";
  const label = type === "chest" ? "宝箱" : "杂交器";
  const currentLevel = state[levelKey];
  const cost = getUpgradeCost(type, currentLevel);

  if (!cost) {
    addLog(`${label}已经升到满级。`);
    render();
    return;
  }

  if (!spendPoints(cost)) {
    addLog(`当前积分不足，无法升级${label}。`);
    render();
    return;
  }

  state[levelKey] += 1;

  if (type === "chest" && state.chestLevel < 3) {
    state.pity.srEnergy = 0;
    state.pity.ssrEnergy = 0;
  }

  if (type === "hybrid") {
    syncSelectionWithInventory();
  }

  addLog(`${label}升到 ${state[levelKey]} 级，现已解锁 ${formatRarity(getLevelMaxRarity(state[levelKey]))} 及以下。`);
  persistAndRender();
}

function claimReward(rewardId) {
  const reward = REWARDS.find((entry) => entry.id === rewardId);
  if (!reward || state.rewardClaims[reward.id]) {
    return;
  }

  if (state.totalPoints < reward.threshold) {
    addLog(`积分不足，尚未解锁 ${reward.label}。`);
    render();
    return;
  }

  state.rewardClaims[reward.id] = true;
  state.energy += reward.energy;
  addLog(`领取奖励 ${reward.label}，恢复 ${reward.energy} 体力。`);
  persistAndRender();
}

function resetSave() {
  const confirmed = window.confirm("确定要重置存档吗？当前进度会被清空。");
  if (!confirmed) {
    return;
  }

  const fresh = createInitialState();
  Object.assign(state, fresh);
  clearSelection();
  saveState();
  render();
}

function persistAndRender() {
  saveState();
  render();
}

function getRewardProgress() {
  const nextReward = REWARDS.find((reward) => !state.rewardClaims[reward.id] && state.totalPoints < reward.threshold)
    || REWARDS.find((reward) => !state.rewardClaims[reward.id])
    || null;

  if (!nextReward) {
    return {
      current: 100,
      text: "全部奖励已完成",
    };
  }

  const previousThreshold = [...REWARDS]
    .reverse()
    .find((reward) => reward.threshold < nextReward.threshold && state.totalPoints >= reward.threshold);
  const start = previousThreshold ? previousThreshold.threshold : 0;
  const progress = Math.min(
    100,
    Math.max(0, ((state.totalPoints - start) / (nextReward.threshold - start)) * 100)
  );

  return {
    current: progress,
    text: `下一档：${nextReward.threshold} 分 ${nextReward.label}`,
  };
}

function renderDashboard() {
  elements.energyValue.textContent = state.energy;
  elements.pointsValue.textContent = state.points;
  elements.totalPointsValue.textContent = state.totalPoints;
  elements.discoveryValue.textContent = `${getDiscoveredCount()} / ${BUTTERFLIES.length}`;
  elements.ownedValue.textContent = `${getTotalOwnedCount()} 只（${getOwnedSpeciesCount()} 种）`;
}

function renderRewards() {
  const progress = getRewardProgress();
  elements.nextRewardText.textContent = progress.text;
  elements.rewardProgressBar.style.width = `${progress.current}%`;

  elements.rewardsList.innerHTML = REWARDS.map((reward) => {
    const unlocked = state.totalPoints >= reward.threshold;
    const claimed = Boolean(state.rewardClaims[reward.id]);
    let buttonClass = "reward-claim-btn";
    let buttonText = "未解锁";

    if (claimed) {
      buttonClass += " claimed";
      buttonText = "已领取";
    } else if (unlocked) {
      buttonClass += " ready";
      buttonText = "领取奖励";
    }

    return `
      <div class="reward-item">
        <div>
          <h3>${reward.threshold} 分</h3>
          <p class="reward-note">${reward.label}，恢复 ${reward.energy} 体力</p>
        </div>
        <button
          class="${buttonClass}"
          data-reward-id="${reward.id}"
          ${!unlocked || claimed ? "disabled" : ""}
        >
          ${buttonText}
        </button>
      </div>
    `;
  }).join("");

  elements.rewardsList.querySelectorAll("[data-reward-id]").forEach((button) => {
    button.addEventListener("click", () => claimReward(button.dataset.rewardId));
  });
}

function renderUpgradePanel(type) {
  const panel = type === "chest" ? elements.chestUpgradePanel : elements.hybridUpgradePanel;
  const currentLevel = type === "chest" ? state.chestLevel : state.hybridLevel;
  const cost = getUpgradeCost(type, currentLevel);
  const currentMax = getLevelMaxRarity(currentLevel);
  const nextLevel = clampLevel(currentLevel + 1);
  const nextMax = getLevelMaxRarity(nextLevel);

  panel.innerHTML = `
    <div class="upgrade-main">
      <div>
        <strong>${type === "chest" ? "宝箱" : "杂交器"} Lv.${currentLevel}</strong>
        <p class="muted">当前上限：${formatRarity(currentMax)}</p>
        <p class="muted">${cost ? `升级后解锁至 ${formatRarity(nextMax)}` : "已达到满级"}</p>
      </div>
      <button
        class="primary-btn"
        data-upgrade-type="${type}"
        ${cost ? "" : "disabled"}
      >
        ${cost ? `消耗 ${cost} 积分升级` : "已满级"}
      </button>
    </div>
  `;

  const button = panel.querySelector("[data-upgrade-type]");
  if (button) {
    button.addEventListener("click", () => upgradeSystem(type));
  }
}

function renderPity() {
  if (state.chestLevel < 3) {
    elements.pityDisplay.innerHTML = `
      <div><strong>SR 保底：</strong>宝箱升到 3 级后解锁</div>
      <div><strong>SSR 保底：</strong>宝箱升到 4 级后解锁</div>
    `;
    return;
  }

  const srLeft = Math.max(0, 30 - state.pity.srEnergy);
  const ssrLeft = Math.max(0, 100 - state.pity.ssrEnergy);
  const srReady = state.pity.srEnergy >= 30;
  const ssrReady = state.chestLevel >= 4 && state.pity.ssrEnergy >= 100;

  elements.pityDisplay.innerHTML = `
    <div>
      <strong>SR 保底：</strong>
      ${srReady ? "下次开箱必出 SR 及以上" : `再累计消耗 ${srLeft} 体力触发`}
    </div>
    <div>
      <strong>SSR 保底：</strong>
      ${state.chestLevel < 4 ? "宝箱升到 4 级后解锁" : (ssrReady ? "下次开箱必出 SSR 及以上" : `再累计消耗 ${ssrLeft} 体力触发`)}
    </div>
  `;
}

function renderChestOptions() {
  const unlockedText = getUnlockedRarities(state.chestLevel)
    .map((rarityId) => RARITY_MAP[rarityId].name)
    .join(" / ");

  elements.chestOptions.innerHTML = Object.keys(CHEST_RATES).map((cost) => `
    <button class="primary-btn" data-cost="${cost}">
      消耗 ${cost} 体力开箱
    </button>
  `).join("") + `<div class="helper-text">当前宝箱可开出：${unlockedText}</div>`;

  elements.chestOptions.querySelectorAll("[data-cost]").forEach((button) => {
    button.addEventListener("click", () => drawChest(Number(button.dataset.cost)));
  });
}

function renderHybridSection() {
  const parentA = selection.a ? BUTTERFLY_MAP[selection.a] : null;
  const parentB = selection.b ? BUTTERFLY_MAP[selection.b] : null;

  elements.parentA.innerHTML = parentA
    ? `${parentA.name} ${getRarityTag(parentA.rarity)}`
    : "未选择";
  elements.parentB.innerHTML = parentB
    ? `${parentB.name} ${getRarityTag(parentB.rarity)}`
    : "未选择";

  if (parentA && parentB) {
    elements.hybridPreview.textContent = getCrossRarityPreview(parentA, parentB);
  } else {
    elements.hybridPreview.textContent = `当前杂交器最多可放入 ${formatRarity(getLevelMaxRarity(state.hybridLevel))}。同稀有度杂交只会产出该稀有度蝴蝶；跨稀有度杂交时，低稀有度产出概率更高。`;
  }
}

function renderRaritySummary() {
  elements.raritySummary.innerHTML = RARITIES.map((rarity) => {
    const pool = getButterfliesByRarity(rarity.id);
    const discovered = pool.filter((butterfly) => state.discovered[butterfly.id]).length;
    const hybridOnlyTotal = pool.filter((butterfly) => !butterfly.chest).length;
    const hybridOnlyFound = pool.filter((butterfly) => !butterfly.chest && state.discovered[butterfly.id]).length;

    return `
      <div class="summary-item">
        <div class="card-header">
          ${getRarityTag(rarity.id)}
          <strong>${discovered} / ${pool.length}</strong>
        </div>
        <p class="muted">基础积分 ${rarity.points}，首次发现额外积分 ${rarity.discoverBonus}</p>
        <p class="muted">杂交限定：${hybridOnlyFound} / ${hybridOnlyTotal}</p>
      </div>
    `;
  }).join("");
}

function renderCollection() {
  const activeRarity = state.activeCollectionTab;
  const filtered = BUTTERFLIES
    .slice()
    .filter((butterfly) => butterfly.rarity === activeRarity)
    .sort((left, right) => {
      return left.name.localeCompare(right.name, "zh-CN");
    })
    .map((butterfly) => {
      const discovered = Boolean(state.discovered[butterfly.id]);
      const owned = getOwnedCount(butterfly.id);
      const sourceText = butterfly.chest ? "宝箱可出" : "杂交限定";

      return `
        <div class="collection-card ${discovered ? "" : "locked"} ${butterfly.chest ? "" : "hybrid-only"}">
          <div class="card-header">
            ${getRarityTag(butterfly.rarity)}
            <strong>${discovered ? butterfly.name : "????"}</strong>
          </div>
          <div class="collection-meta">
            <span class="collection-source">${sourceText}</span>
            <span class="muted">拥有 ${owned}</span>
          </div>
        </div>
      `;
    }).join("");

  elements.collectionGrid.innerHTML = filtered || `<div class="empty-state">当前页签没有蝴蝶数据。</div>`;
}

function renderCollectionTabs() {
  elements.collectionTabs.innerHTML = RARITIES.map((rarity) => {
    const pool = getButterfliesByRarity(rarity.id);
    const discoveredCount = pool.filter((butterfly) => state.discovered[butterfly.id]).length;
    return `
      <button
        class="tab-btn ${state.activeCollectionTab === rarity.id ? "active" : ""}"
        data-tab-id="${rarity.id}"
      >
        ${rarity.name} ${rarity.label} ${discoveredCount}/${pool.length}
      </button>
    `;
  }).join("");

  elements.collectionTabs.querySelectorAll("[data-tab-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeCollectionTab = button.dataset.tabId;
      saveState();
      renderCollectionTabs();
      renderCollection();
    });
  });
}

function renderInventory() {
  const owned = getOwnedButterflies();

  if (owned.length === 0) {
    elements.inventoryGrid.innerHTML = `<div class="empty-state">还没有蝴蝶，先去开几个宝箱吧。</div>`;
    return;
  }

  elements.inventoryGrid.innerHTML = owned.map((butterfly) => {
    const count = getOwnedCount(butterfly.id);
    const selected = selection.a === butterfly.id || selection.b === butterfly.id;
    const discoverBonus = !state.discovered[butterfly.id] ? 0 : getFirstDiscoveryBonus(butterfly);
    const lockedForHybrid = !canUseInHybrid(butterfly.rarity);

    return `
      <div class="inventory-card ${selected ? "selected" : ""}">
        <div class="card-header">
          <strong>${butterfly.name}</strong>
          <div class="tag-group">
            ${getSourceTag(butterfly.chest)}
            ${getRarityTag(butterfly.rarity)}
          </div>
        </div>
        <p class="muted">库存：${count} 只</p>
        <p class="muted">单只积分：${RARITY_MAP[butterfly.rarity].points}，首次发现奖励：${discoverBonus}</p>
        <p class="muted">${butterfly.chest ? "宝箱可得" : "只能通过杂交获得"}${lockedForHybrid ? `，当前杂交器未解锁该稀有度` : ""}</p>
        <div class="inventory-actions">
          <button class="secondary-btn" data-slot="a" data-id="${butterfly.id}" ${lockedForHybrid ? "disabled" : ""}>设为 A</button>
          <button class="secondary-btn" data-slot="b" data-id="${butterfly.id}" ${lockedForHybrid ? "disabled" : ""}>设为 B</button>
        </div>
      </div>
    `;
  }).join("");

  elements.inventoryGrid.querySelectorAll("[data-slot]").forEach((button) => {
    button.addEventListener("click", () => setSelection(button.dataset.slot, button.dataset.id));
  });
}

function renderLogs() {
  elements.logList.innerHTML = state.logs.map((entry) => `
    <div class="log-entry">${entry}</div>
  `).join("");
}

function render() {
  syncSelectionWithInventory();
  renderDashboard();
  renderRewards();
  renderUpgradePanel("chest");
  renderUpgradePanel("hybrid");
  renderPity();
  renderChestOptions();
  renderHybridSection();
  renderRaritySummary();
  renderCollectionTabs();
  renderCollection();
  renderInventory();
  renderLogs();
}

elements.hybridButton.addEventListener("click", performHybrid);
elements.clearSelectionButton.addEventListener("click", clearSelection);
elements.addEnergyButton.addEventListener("click", () => {
  state.energy += 10;
  addLog("恢复了 10 点体力。");
  persistAndRender();
});
elements.resetButton.addEventListener("click", resetSave);

render();
