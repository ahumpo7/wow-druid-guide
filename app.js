/**
 * WoW Forever - Horde Leveling Codex Engine
 * Dual Profile Architecture: 🔮 Warlock (Default) & 🗡️ Rogue (Phana)
 * Full Reactive State, Live WTF Sync, Interactive Paperdoll, Talent Calculator & Upgrade Advisor
 */

// Safe localStorage access
function safeGetJSON(key, defaultVal) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : defaultVal;
  } catch (_) {
    return defaultVal;
  }
}

function safeSetJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_) {}
}

// Global Application State
let activeClass = "warlock"; // Defaults to Warlock as requested!
let currentLevel = 14;
let userChecklistState = {};
let userTalentsState = {};
let currentPresetKey = "live_gear";
let currentAdvisorFilter = "all";

// Active Data References
let ACTIVE_LEVEL_DATA = {};
let ACTIVE_TALENTS_CONFIG = [];
let ACTIVE_TALENT_ORDER = [];

// GitHub Cloud Gist Info
const GITHUB_GIST_ID = "584b8b9450a8b85003934d27acfa7c7c";
const GITHUB_GIST_API_URL = `https://api.github.com/gists/${GITHUB_GIST_ID}`;
const GITHUB_GIST_RAW_URL = `https://gist.githubusercontent.com/ahumpo7/${GITHUB_GIST_ID}/raw/synced_character.json`;

// Checklists for both classes
const WARLOCK_CHECKLIST = [
  { id: "w1", text: "Level 1-4: Complete 'The Mind's Eye' in Northshire Valley and summon your Imp" },
  { id: "w2", text: "Level 5: Craft or purchase Lesser Magic Wand (11.3 DPS) for zero-mana killing" },
  { id: "w3", text: "Level 10: Complete 'The Binding' class quest in Stormwind (The Slaughtered Lamb) to summon Voidwalker" },
  { id: "w4", text: "Level 13: Acquire Greater Magic Wand (17.5 DPS) for massive DPS leap" },
  { id: "w5", text: "Level 14: Max 5/5 Improved Corruption (100% INSTANT CAST Corruption + 10% damage!)" },
  { id: "w6", text: "Level 16: Max 2/2 Improved Life Tap (+20% mana awarded)" },
  { id: "w7", text: "Level 20: Complete Succubus quest from Gakin the Darkbinder in Stormwind" },
  { id: "w8", text: "Level 24: Max 3/3 Fel Concentration (70% pushback immunity on Drain Life & Wrack)" },
  { id: "w9", text: "Level 27: Max 2/2 Nightfall (Instant Shadow Bolt procs on Corruption/Drain ticks)" },
  { id: "w10", text: "Level 27: Complete Blackfathom Deeps quest for the legendary Gravestone Scepter" },
  { id: "w11", text: "Level 30: Train Siphon Life & complete 'Tome of the Cabal' to summon Felhunter" },
  { id: "w12", text: "Level 39: Max 5/5 Shadow Mastery (+10% Shadow damage across all spells)" },
  { id: "w13", text: "Level 40: Unlock DARK PACT (infinite mana from pet) & learn FREE Summon Felsteed mount!" },
  { id: "w14", text: "Level 50: Max 5/5 Fel Intellect and speedrun Un'Goro Crater dinosaurs" },
  { id: "w15", text: "Level 60: Begin Epic Dreadsteed of Xoroth quest chain & collect Pre-Raid BiS!" }
];

const ROGUE_CHECKLIST = [
  { id: "r1", text: "Level 4: Train Stealth and Gouge in Kharanos / Stormwind for crowd control and bandage resets" },
  { id: "r2", text: "Level 10–11: Train Dual Wield in Ironforge / Stormwind and max 2/2 Remorseless Attacks (+40% crit after kill!)" },
  { id: "r3", text: "Level 12–16: Max 2/2 Efficient Strikes (40-energy Sinister Strike) & 3/3 Coup de Grace (+15% Eviscerate!)" },
  { id: "r4", text: "Level 17–19: Duo Deadmines for Thief's Blade (1.70 OH, +4 Agi) & Cruel Barb (2.80 MH, +12 AP) + Feet of the Lynx!" },
  { id: "r5", text: "Level 20–23: Complete Klaven's Tower Poisons, unlock RIPOSTE (Lvl 22) & max 3/3 Precision (Lvl 23)!" },
  { id: "r6", text: "Level 24–25: Learn SHANK (Lvl 24), max 2/2 Endurance & grab Triprunner Dungarees (+18 Agi)" },
  { id: "r7", text: "Level 27–31: Max 2/2 Weapon Expertise (+5 Weapon Skill) & 3/3 Aggression (+6% SS & Eviscerate dmg)" },
  { id: "r8", text: "Level 32: Unlock BLADE FLURRY (+20% attack speed & 2-target cleave — #1 Duo pulling cooldown!)" },
  { id: "r9", text: "Level 34: Complete Alliance SM quest 'In the Name of the Light' for Sword of Serenity (30.0 DPS)" },
  { id: "r10", text: "Level 36: Complete Alliance RFD quest 'Bring the End' for Vanquisher's Sword (30.0 DPS, +28 AP)" },
  { id: "r11", text: "Level 37–41: Max 5/5 FLASH OF STEEL (WoW Forever Shank energy & melee speed scaling!)" },
  { id: "r12", text: "Level 42: Unlock ADRENALINE RUSH (100% increased energy regen) for elites & duo packs!" },
  { id: "r13", text: "Level 45: Complete 'Corruption of Earth and Seed' in Maraudon for THRASH BLADE & max 5/5 Hack and Slash!" },
  { id: "r14", text: "Level 50–55: Watch AH for Hanzo Sword (1.50 OH) / Krol Blade (40.9 DPS MH) & max 2/2 Vigor (120 Energy!)" },
  { id: "r15", text: "Level 58: Unlock COLD BLOOD (1/1), Scholo MIRAH'S SONG (OH) & UBRS Dal'Rend's Sacred Charge (MH)!" },
  { id: "r16", text: "Level 60: Craft Devilsaur 2-piece (+2% Hit, +74 AP) & step into Molten Core!" }
];

// Gear Presets for Armor Mockup (Warlock & Rogue)
const WARLOCK_GEAR_PRESETS = {
  live_gear: {
    label: "⭐ Currently Equipped (Live Sync)",
    desc: "Live gear extracted directly from game client WTF SavedVariables for Warlock.",
    items: {}
  },
  lvl20: {
    label: "Level 20 Milestone (Early Affliction)",
    desc: "Recommended gear setup for Level 20: High Intellect and Stamina with Greater Magic Wand.",
    items: {
      chest: { slot: "Chest", name: "Robes of Arugal", quality: "rare", stats: ["55 Armor", "+10 Intellect", "+5 Spirit", "+3 Agility"], tip: "Shadowfang Keep drop." },
      waist: { slot: "Waist", name: "Frayed Belt of the Eagle", quality: "uncommon", stats: ["34 Armor", "+2 Intellect", "+2 Stamina"], tip: "BoE green cloth." },
      legs: { slot: "Legs", name: "Burlap Pants of the Eagle", quality: "uncommon", stats: ["45 Armor", "+3 Intellect", "+3 Stamina"], tip: "BoE green cloth." },
      feet: { slot: "Feet", name: "Frayed Shoes of the Eagle", quality: "uncommon", stats: ["30 Armor", "+2 Intellect", "+2 Stamina"], tip: "BoE green cloth." },
      wrists: { slot: "Wrists", name: "Mindthrust Bracers", quality: "rare", stats: ["24 Armor", "+5 Intellect", "+2 Spirit"], tip: "World drop." },
      hands: { slot: "Hands", name: "Gold-flecked Gloves", quality: "uncommon", stats: ["31 Armor", "+4 Intellect", "+3 Stamina"], tip: "Deadmines / SFK." },
      mainHand: { slot: "Main Hand", name: "Staff of the Blessed", quality: "uncommon", stats: ["+4 Intellect", "+2 Spirit"], tip: "Quest staff." },
      ranged: { slot: "Ranged / Wand", name: "Greater Magic Wand", quality: "uncommon", stats: ["17.5 DPS", "Arcane Damage", "Speed 1.30"], tip: "Enchanting 75 / AH." }
    }
  },
  lvl30: {
    label: "Level 30 Milestone (Wand & Siphon Life Master)",
    desc: "Level 30 gear with Gravestone Scepter and Shadow Damage pieces.",
    items: {
      chest: { slot: "Chest", name: "Robes of Arugal", quality: "rare", stats: ["55 Armor", "+10 Intellect", "+5 Spirit", "+3 Agility"], tip: "Baron Silverlaine (SFK)." },
      shoulders: { slot: "Shoulders", name: "Boreal Mantle", quality: "rare", stats: ["45 Armor", "+8 Intellect", "+7 Spirit"], tip: "World drop." },
      waist: { slot: "Waist", name: "Keller's Girdle", quality: "rare", stats: ["37 Armor", "+8 Intellect", "+7 Stamina"], tip: "World drop." },
      legs: { slot: "Legs", name: "Spellshock Leggings", quality: "rare", stats: ["54 Armor", "+10 Intellect", "+8 Stamina"], tip: "World drop." },
      mainHand: { slot: "Main Hand", name: "Hypnotic Blade", quality: "rare", stats: ["+8 Intellect", "+3 Spirit", "+9 Spell Damage"], tip: "Scarlet Monastery (Library)." },
      offHand: { slot: "Off-Hand", name: "Orb of the Forgotten", quality: "uncommon", stats: ["+6 Intellect", "+4 Stamina"], tip: "Caster off-hand." },
      ranged: { slot: "Ranged / Wand", name: "Gravestone Scepter", quality: "rare", stats: ["29.0 DPS", "Shadow Damage", "Speed 1.50", "+5 Shadow Res"], tip: "Blackfathom Villainy quest!" }
    }
  },
  lvl40: {
    label: "Level 40 Milestone (Dark Pact & Shadow Power)",
    desc: "Peak leveling gear with Robe of the Lich and Spellshock Wand.",
    items: {
      head: { slot: "Head", name: "Whitemane's Chapeau", quality: "rare", stats: ["+14 Intellect", "+14 Spirit", "+7 Spell Damage"], tip: "High Inquisitor Whitemane (SM)." },
      shoulders: { slot: "Shoulders", name: "Inquisitor's Shawl", quality: "rare", stats: ["+9 Intellect", "+8 Stamina", "+6 Shadow Damage"], tip: "Scarlet Monastery." },
      chest: { slot: "Chest", name: "Robe of the Lich", quality: "rare", stats: ["76 Armor", "+20 Stamina", "+14 Shadow Spell Damage"], tip: "Amnennar in RFD." },
      mainHand: { slot: "Main Hand", name: "Zum'rah's Vexing Cane", quality: "rare", stats: ["+10 Stamina", "+21 Shadow Spell Damage"], tip: "Witch Doctor Zum'rah (ZF)." },
      ranged: { slot: "Ranged / Wand", name: "Nether Force Wand", quality: "rare", stats: ["40.5 DPS", "Shadow Damage"], tip: "Tanaris quest." }
    }
  },
  lvl60: {
    label: "Level 60 Pre-Raid BiS (Raid Ready)",
    desc: "Top-tier pre-raid BiS gear for Molten Core and Onyxia.",
    items: {
      head: { slot: "Head", name: "Felcloth Hood", quality: "rare", stats: ["+10 Stamina", "+30 Shadow Spell Damage"], tip: "Crafted Tailoring 300." },
      neck: { slot: "Neck", name: "Diana's Pearl Necklace", quality: "rare", stats: ["+8 Intellect", "+18 Spell Damage"], tip: "Cannon Master Willey (Strat)." },
      shoulders: { slot: "Shoulders", name: "Felcloth Shoulders", quality: "rare", stats: ["+5 Stamina", "+26 Shadow Spell Damage"], tip: "Crafted Tailoring 300." },
      back: { slot: "Back", name: "Spritecaster Cape", quality: "rare", stats: ["+5 Stamina", "+14 Spell Damage"], tip: "BRD." },
      chest: { slot: "Chest", name: "Robe of the Void", quality: "epic", stats: ["+14 Stamina", "+46 Shadow Spell Damage", "Use: Heal 1200"], tip: "Crafted Tailoring 300." },
      wrists: { slot: "Wrists", name: "Sublime Wristguards", quality: "rare", stats: ["+10 Intellect", "+6 Stamina", "+12 Spell Damage"], tip: "Dire Maul." },
      hands: { slot: "Hands", name: "Felcloth Gloves", quality: "rare", stats: ["+9 Stamina", "+33 Shadow Spell Damage"], tip: "Crafted Tailoring 300." },
      waist: { slot: "Waist", name: "Ban'thok Sash", quality: "rare", stats: ["+11 Stamina", "+12 Spell Damage", "+1% Hit"], tip: "Okorok (BRD)." },
      legs: { slot: "Legs", name: "Felcloth Pants", quality: "rare", stats: ["+12 Stamina", "+26 Shadow Spell Damage"], tip: "Crafted Tailoring 300." },
      feet: { slot: "Feet", name: "Maleki's Footwraps", quality: "rare", stats: ["+9 Stamina", "+27 Shadow Spell Damage"], tip: "Maleki the Pallid (Strat)." },
      ring1: { slot: "Finger", name: "Band of Rumination", quality: "rare", stats: ["+5 Intellect", "+14 Spell Damage"], tip: "UBRS." },
      ring2: { slot: "Finger", name: "Maiden's Circle", quality: "rare", stats: ["+7 Intellect", "+18 Spell Damage"], tip: "World drop." },
      trinket1: { slot: "Trinket", name: "Briarwood Reed", quality: "rare", stats: ["Equip: +29 Spell Damage"], tip: "Jed Runewatcher (UBRS)." },
      trinket2: { slot: "Trinket", name: "Eye of the Beast", quality: "rare", stats: ["Equip: +2% Spell Crit"], tip: "UBRS quest." },
      mainHand: { slot: "Main Hand", name: "Rod of the Ogre Magi", quality: "rare", stats: ["+11 Stamina", "+14 Intellect", "+23 Spell Damage", "+1% Spell Crit"], tip: "Dire Maul Tribute." },
      ranged: { slot: "Ranged / Wand", name: "Skul's Ghastly Touch", quality: "rare", stats: ["+14 Shadow Spell Damage"], tip: "Skul (Strat)." }
    }
  }
};

const ROGUE_GEAR_PRESETS = {
  live_gear: {
    label: "⭐ Currently Equipped (Live Sync: Peppeppettie)",
    desc: "Live gear extracted directly from game client WTF SavedVariables for Peppeppettie.",
    items: {}
  },
  lvl20: {
    label: "Level 20 Milestone (Cruel Barb & Thief's Blade)",
    desc: "Deadmines Dual-Sword setup with Riposte and Instant Poison.",
    items: {
      chest: { slot: "Chest", name: "Blackened Defias Armor", quality: "rare", stats: ["92 Armor", "+11 Stamina", "+4 Strength", "+3 Agility"], tip: "Edwin VanCleef (Deadmines)." },
      waist: { slot: "Waist", name: "Deviate Scale Belt", quality: "uncommon", stats: ["43 Armor", "+5 Stamina", "+4 Agility"], tip: "Crafted LW 115 / AH." },
      legs: { slot: "Legs", name: "Leggings of the Fang", quality: "rare", stats: ["74 Armor", "+5 Agility", "+4 Stamina", "+9 Spirit"], tip: "Lord Cobrahn (WC)." },
      feet: { slot: "Feet", name: "Feet of the Lynx", quality: "rare", stats: ["63 Armor", "+8 Agility", "+3 Strength"], tip: "Best early physical DPS boots!" },
      wrists: { slot: "Wrists", name: "Black Wolf Bracers", quality: "uncommon", stats: ["31 Armor", "+2 Agility", "+1 Stamina"], tip: "Early agility wrists." },
      back: { slot: "Back", name: "Sentry Cloak", quality: "uncommon", stats: ["22 Armor", "+4 Agility", "+2 Stamina"], tip: "BoE Agility cloak." },
      mainHand: { slot: "Main Hand", name: "Cruel Barb", quality: "rare", stats: ["30-57 Dmg (15.5 DPS)", "Speed 2.80", "+12 Attack Power"], tip: "Edwin VanCleef (Deadmines) — slow 2.80 speed MH!" },
      offHand: { slot: "Off-Hand", name: "Thief's Blade", quality: "rare", stats: ["17-32 Dmg (14.4 DPS)", "Speed 1.70", "+4 Agility"], tip: "Mr. Smite (Deadmines) — fast 1.70 speed OH!" },
      ranged: { slot: "Ranged / Bow", name: "Venomstrike", quality: "rare", stats: ["15.1 DPS", "Speed 2.40", "Chance: Poison"], tip: "Lord Serpentis (WC)." }
    }
  },
  lvl30: {
    label: "Level 30–36 Milestone (Blade Flurry Duo Cleave)",
    desc: "Alliance Scarlet Monastery & RFD quest swords with Triprunner Dungarees.",
    items: {
      head: { slot: "Head", name: "Humbert's Helm", quality: "uncommon", stats: ["76 Armor", "+7 Agility", "+8 Stamina"], tip: "Dun Garok Riflemen drop." },
      chest: { slot: "Chest", name: "Tunic of Westfall", quality: "rare", stats: ["92 Armor", "+11 Agility", "+5 Stamina"], tip: "Deadmines quest reward." },
      legs: { slot: "Legs", name: "Triprunner Dungarees", quality: "rare", stats: ["101 Armor", "+18 Agility", "+6 Stamina", "+3 Strength"], tip: "Rig Wars (Gnomeregan) quest reward." },
      feet: { slot: "Feet", name: "Feet of the Lynx", quality: "rare", stats: ["63 Armor", "+8 Agility", "+3 Strength"], tip: "Still strong through 30s!" },
      mainHand: { slot: "Main Hand", name: "Sword of Serenity", quality: "rare", stats: ["46-86 Dmg (30.0 DPS)", "Speed 2.20", "+9 Stamina", "+4 Spirit"], tip: "In the Name of the Light (Alliance SM quest)." },
      offHand: { slot: "Off-Hand", name: "Vanquisher's Sword", quality: "rare", stats: ["46-86 Dmg (30.0 DPS)", "Speed 2.20", "+28 Attack Power"], tip: "Bring the End (Alliance RFD quest)." }
    }
  },
  lvl40: {
    label: "Level 40–45 Milestone (Adrenaline Rush & Thrash Blade)",
    desc: "Thrash Blade + Vanquisher's Sword with Nightscape Agility leather.",
    items: {
      head: { slot: "Head", name: "Nightscape Headband", quality: "uncommon", stats: ["85 Armor", "+12 Agility", "+11 Stamina"], tip: "Crafted LW 205." },
      chest: { slot: "Chest", name: "Nightscape Tunic", quality: "uncommon", stats: ["113 Armor", "+15 Agility", "+6 Stamina"], tip: "Crafted LW 205." },
      legs: { slot: "Legs", name: "Nightscape Pants", quality: "uncommon", stats: ["106 Armor", "+14 Agility", "+7 Stamina"], tip: "Crafted LW 210." },
      mainHand: { slot: "Main Hand", name: "Thrash Blade", quality: "rare", stats: ["66-124 Dmg (35.2 DPS)", "Speed 2.70", "Chance: 1 Extra Attack"], tip: "Corruption of Earth and Seed (Maraudon quest)." },
      offHand: { slot: "Off-Hand", name: "Vanquisher's Sword", quality: "rare", stats: ["46-86 Dmg (30.0 DPS)", "Speed 2.20", "+28 Attack Power"], tip: "Bring the End (RFD quest)." }
    }
  },
  lvl60: {
    label: "Level 60 Pre-Raid BiS (Dal'Rend's / Thrash Blade & Mirah's Song)",
    desc: "Iconic Combat Swords pre-raid BiS setup with 2-piece Devilsaur set.",
    items: {
      head: { slot: "Head", name: "Mask of the Unforgiven", quality: "rare", stats: ["123 Armor", "+12 Stamina", "+2% Hit", "+1% Crit"], tip: "The Unforgiven (Strat)." },
      neck: { slot: "Neck", name: "Mark of Fordring", quality: "rare", stats: ["+26 Attack Power", "+1% Crit"], tip: "In Dreams quest." },
      shoulders: { slot: "Shoulders", name: "Truestrike Shoulders", quality: "rare", stats: ["129 Armor", "+24 Attack Power", "+2% Hit"], tip: "Pyroguard Emberseer (UBRS)." },
      back: { slot: "Back", name: "Cape of the Black Baron", quality: "rare", stats: ["45 Armor", "+15 Agility", "+20 Attack Power"], tip: "Baron Rivendare (Strat)." },
      chest: { slot: "Chest", name: "Cadaverous Armor", quality: "rare", stats: ["172 Armor", "+8 Agility", "+8 Strength", "+60 Attack Power"], tip: "Scholomance bosses." },
      wrists: { slot: "Wrists", name: "Bracers of the Eclipse", quality: "rare", stats: ["76 Armor", "+10 Agility", "+9 Stamina", "+24 Attack Power"], tip: "Prince Tortheldrin (DM West)." },
      hands: { slot: "Hands", name: "Devilsaur Gauntlets", quality: "rare", stats: ["103 Armor", "+9 Stamina", "+28 Attack Power", "+1% Crit", "2pc: +2% Hit"], tip: "Crafted LW 290." },
      waist: { slot: "Waist", name: "Cloudrunner Girdle", quality: "rare", stats: ["85 Armor", "+15 Agility", "+14 Strength"], tip: "Quartermaster Zigris (LBRS)." },
      legs: { slot: "Legs", name: "Devilsaur Leggings", quality: "rare", stats: ["148 Armor", "+12 Stamina", "+46 Attack Power", "+1% Crit", "2pc: +2% Hit"], tip: "Crafted LW 300." },
      feet: { slot: "Feet", name: "Swiftwalker Boots", quality: "rare", stats: ["115 Armor", "+21 Agility", "+7 Stamina", "+4 Strength"], tip: "Princess Moira (BRD)." },
      ring1: { slot: "Finger", name: "Blackstone Ring", quality: "rare", stats: ["+6 Stamina", "+20 Attack Power", "+1% Hit"], tip: "Princess Theradras (Maraudon)." },
      ring2: { slot: "Finger", name: "Tarnished Elven Ring", quality: "rare", stats: ["+15 Agility", "+1% Hit"], tip: "Dire Maul Tribute." },
      trinket1: { slot: "Trinket", name: "Hand of Justice", quality: "rare", stats: ["+20 Attack Power", "2% Chance on hit for 1 extra attack"], tip: "Emperor Dagran Thaurissan (BRD)." },
      trinket2: { slot: "Trinket", name: "Blackhand's Breadth", quality: "rare", stats: ["+2% Critical Strike"], tip: "General Drakkisath's Demise quest." },
      mainHand: { slot: "Main Hand", name: "Dal'Rend's Sacred Charge", quality: "rare", stats: ["81-151 Dmg (41.4 DPS)", "Speed 2.80", "+4 Str", "+1% Crit", "2pc: +50 AP"], tip: "Warchief Rend Blackhand (UBRS) — or Thrash Blade!" },
      offHand: { slot: "Off-Hand", name: "Mirah's Song", quality: "rare", stats: ["57-87 Dmg (40.0 DPS)", "Speed 1.80", "+9 Strength", "+9 Agility"], tip: "Kirtonos the Herald (Scholo) — or Dal'Rend's Tribal Guardian!" },
      ranged: { slot: "Ranged / Bow", name: "Blackcrow", quality: "rare", stats: ["40.8 DPS", "Speed 3.20", "+3 Agility", "+1% Hit"], tip: "Shadow Hunter Vosh'gajin (LBRS)." }
    }
  }
};

// Character Switcher Controller
function switchActiveCharacter(targetClass) {
  if (targetClass !== "warlock" && targetClass !== "rogue" && targetClass !== "druid") {
    targetClass = "warlock";
  }
  activeClass = targetClass;
  try {
    localStorage.setItem("wow_active_character", targetClass);
  } catch (_) {}

  // Update switcher button active state
  const btnW = document.getElementById("btnSwitchWarlock");
  const btnR = document.getElementById("btnSwitchRogue");
  const btnD = document.getElementById("btnSwitchDruid");
  if (btnW) btnW.classList.toggle("active", activeClass === "warlock");
  if (btnR) btnR.classList.toggle("active", activeClass === "rogue");
  if (btnD) btnD.classList.toggle("active", activeClass === "druid");

  // Apply theme class to body
  document.body.classList.remove("theme-warlock", "theme-rogue", "theme-druid");
  document.body.classList.add(`theme-${activeClass}`);

  // Point active references
  if (activeClass === "warlock") {
    ACTIVE_LEVEL_DATA = (typeof WARLOCK_LEVEL_DATA !== "undefined") ? WARLOCK_LEVEL_DATA : {};
    ACTIVE_TALENTS_CONFIG = (typeof WARLOCK_TALENTS_CONFIG !== "undefined") ? WARLOCK_TALENTS_CONFIG : [];
    ACTIVE_TALENT_ORDER = (typeof WARLOCK_TALENT_ORDER !== "undefined") ? WARLOCK_TALENT_ORDER : [];
  } else if (activeClass === "rogue") {
    ACTIVE_LEVEL_DATA = (typeof ROGUE_LEVEL_DATA !== "undefined") ? ROGUE_LEVEL_DATA : {};
    ACTIVE_TALENTS_CONFIG = (typeof ROGUE_TALENTS_CONFIG !== "undefined") ? ROGUE_TALENTS_CONFIG : [];
    ACTIVE_TALENT_ORDER = (typeof ROGUE_TALENT_ORDER !== "undefined") ? ROGUE_TALENT_ORDER : [];
  } else if (activeClass === "druid") {
    ACTIVE_LEVEL_DATA = (typeof DRUID_LEVEL_DATA !== "undefined") ? DRUID_LEVEL_DATA : {};
    ACTIVE_TALENTS_CONFIG = (typeof DRUID_TALENTS_CONFIG !== "undefined") ? DRUID_TALENTS_CONFIG : [];
    ACTIVE_TALENT_ORDER = (typeof DRUID_TALENT_ORDER !== "undefined") ? DRUID_TALENT_ORDER : [];
  }

  // Retrieve synced data for target class
  const syncedData = (typeof window !== "undefined" && window.WOW_SYNCED_DATA) ? window.WOW_SYNCED_DATA : null;
  let charProfile = null;
  if (syncedData && syncedData.characters && syncedData.characters[activeClass]) {
    charProfile = syncedData.characters[activeClass];
  } else if (syncedData && (!syncedData.characters || (syncedData.class && syncedData.class.toLowerCase() === activeClass))) {
    charProfile = syncedData;
  }

  if (charProfile) {
    currentLevel = charProfile.level || (activeClass === "warlock" ? 8 : (activeClass === "rogue" ? 6 : 1));
    // Align paperdoll live_gear
    if (charProfile.liveGear) {
      if (activeClass === "warlock") {
        WARLOCK_GEAR_PRESETS.live_gear.items = charProfile.liveGear;
      } else if (activeClass === "rogue") {
        ROGUE_GEAR_PRESETS.live_gear.items = charProfile.liveGear;
      } else if (activeClass === "druid" && typeof DRUID_GEAR_PRESETS !== "undefined") {
        DRUID_GEAR_PRESETS.live_gear.items = charProfile.liveGear;
      }
    }
  } else {
    currentLevel = (activeClass === "warlock") ? 8 : (activeClass === "rogue" ? 6 : 1);
  }

  // Update branding titles
  updateHeaderBranding(charProfile);

  // Align Talents State (auto-migrate stale talent IDs or outdated builds)
  const talentVerKey = `wow_${activeClass}_talents_ver`;
  const targetTalentVer = activeClass === "rogue" ? "wf_duo_combat_v2" : "wf_v1";
  userTalentsState = safeGetJSON(`wow_${activeClass}_talents`, {});
  const validIds = new Set(ACTIVE_TALENTS_CONFIG.map(t => t.id));
  const hasStaleId = Object.keys(userTalentsState).some(id => !validIds.has(id));
  if (localStorage.getItem(talentVerKey) !== targetTalentVer || hasStaleId) {
    userTalentsState = {};
    try { localStorage.setItem(talentVerKey, targetTalentVer); } catch (_) {}
  }
  if (Object.keys(userTalentsState).length === 0 && currentLevel >= 10) {
    autoLearnTalentsToCurrentLevel(false);
  }

  // Update level slider
  const slider = document.getElementById("levelSlider");
  if (slider) {
    slider.value = currentLevel;
  }

  // Re-render all views
  renderLevel(currentLevel);
  renderTalentTreeSummary();
  renderTreeNodes();
  renderPaperdoll(currentPresetKey || "live_gear");
  renderUpgradeAdvisor(currentLevel);
  renderClassQuests();
  renderRotations();
  renderChecklist();
  renderProfessions();
  renderHordeMacros();
  updateSyncedProfessionsUI(charProfile ? charProfile.professions : null);
}
window.switchActiveCharacter = switchActiveCharacter;

function updateHeaderBranding(charProfile) {
  let defaultName = "Warlock";
  let defaultLvl = 1;
  let classTitle = "Affliction Warlock";
  let classCss = "class-text warlock-text";
  let raceText = (charProfile && charProfile.race) ? charProfile.race : "Alliance Human / Gnome";

  if (activeClass === "rogue") {
    defaultName = "Peppeppettie";
    defaultLvl = 2;
    classTitle = "Combat Rogue (Duo)";
    classCss = "class-text rogue-text";
    raceText = (charProfile && charProfile.race) ? charProfile.race : "Alliance Gnome (Dun Morogh)";
  } else if (activeClass === "druid") {
    defaultName = "Chongo";
    defaultLvl = 26;
    classTitle = "Feral Druid";
    classCss = "class-text druid-text";
    raceText = (charProfile && charProfile.race) ? charProfile.race : "Alliance Skyborne (Zephras Isle)";
  }

  const name = charProfile ? charProfile.name : defaultName;
  const lvl = charProfile ? charProfile.level : defaultLvl;

  // Main Heading
  const classSpan = document.getElementById("codexClassSpan");
  if (classSpan) {
    classSpan.textContent = classTitle;
    classSpan.className = classCss;
  }

  const raceSpan = document.getElementById("codexRaceSpan");
  if (raceSpan) {
    raceSpan.textContent = raceText;
  }

  const raceBadge = document.getElementById("paperdollRaceBadge");
  if (raceBadge) raceBadge.textContent = raceText;

  // Header Pill
  const headerName = document.getElementById("headerCharName");
  if (headerName) headerName.textContent = name;

  const headerLvl = document.getElementById("headerCharLvl");
  if (headerLvl) headerLvl.textContent = lvl;

  // Switcher Pills Titles & Subtitles
  const wTitle = document.getElementById("warlockSwitchTitle");
  const wSub = document.getElementById("warlockSwitchSub");
  if (typeof window !== "undefined" && window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters.warlock) {
    const wChar = window.WOW_SYNCED_DATA.characters.warlock;
    if (wTitle) wTitle.textContent = `${wChar.name} (Warlock)`;
    if (wSub) wSub.textContent = `Lvl ${wChar.level} • Affliction`;
  }
  const rTitle = document.getElementById("rogueSwitchTitle");
  const rSub = document.getElementById("rogueSwitchSub");
  if (typeof window !== "undefined" && window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters.rogue) {
    const rChar = window.WOW_SYNCED_DATA.characters.rogue;
    if (rTitle) rTitle.textContent = `${rChar.name} (Rogue)`;
    if (rSub) rSub.textContent = `Lvl ${rChar.level} • Combat`;
  }
  const dTitle = document.getElementById("druidSwitchTitle");
  const dSub = document.getElementById("druidSwitchSub");
  if (typeof window !== "undefined" && window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters.druid) {
    const dChar = window.WOW_SYNCED_DATA.characters.druid;
    if (dTitle) dTitle.textContent = `${dChar.name} (Druid)`;
    if (dSub) dSub.textContent = `Lvl ${dChar.level} • Feral`;
  }
}

// Level Controller
function setLevel(lvl) {
  currentLevel = Math.max(1, Math.min(60, parseInt(lvl, 10)));
  const slider = document.getElementById("levelSlider");
  if (slider) slider.value = currentLevel;

  try {
    localStorage.setItem(`wow_${activeClass}_current_level`, currentLevel);
  } catch (_) {}

  renderLevel(currentLevel);
  renderTalentTreeSummary();
  renderUpgradeAdvisor(currentLevel);
}
window.setLevel = setLevel;

function quickStepLevel(delta) {
  setLevel(currentLevel + delta);
}
window.quickStepLevel = quickStepLevel;

// Render Level Codex View
function renderLevel(lvl) {
  const data = ACTIVE_LEVEL_DATA[lvl] || {
    title: `Level ${lvl} Progression`,
    zone: "Contested Territories",
    zoneRange: `${Math.max(1, lvl - 2)}-${lvl + 2}`,
    hubs: "Alliance Outposts",
    zoneInstructions: `Continue questing through your level ${lvl} bracket. Keep your gear, trainer spells, and First Aid updated.`,
    talent: null,
    talentNote: lvl < 10 ? "Talents unlock at Level 10." : "Allocate your talent point in the Talent Build tab.",
    trainerTrain: [],
    trainerSkip: [],
    rotation: ["Execute standard combat rotation."],
    gearTip: "Check vendors and dungeon bosses for weapon and stat upgrades.",
    dungeonGear: []
  };

  // Header badges
  const lvlBadge = document.querySelector(".level-badge-huge .lvl-val");
  if (lvlBadge) lvlBadge.textContent = lvl;

  const mainTitle = document.getElementById("levelMainTitle");
  if (mainTitle) mainTitle.textContent = data.title;

  const mainSub = document.getElementById("levelMainSub");
  if (mainSub) mainSub.textContent = `${data.zone} • ${data.hubs}`;

  // Next/Prev Buttons
  const prevBtn = document.getElementById("prevLevelBtn");
  if (prevBtn) {
    prevBtn.disabled = (lvl <= 1);
    prevBtn.textContent = lvl > 1 ? `◀ Previous Level (${lvl - 1})` : "◀ Level 1";
  }

  const nextBtn = document.getElementById("nextLevelBtn");
  if (nextBtn) {
    nextBtn.disabled = (lvl >= 60);
    nextBtn.textContent = lvl < 60 ? `Next Level (${lvl + 1}) ▶` : "Level 60 Maxed ▶";
  }

  // Zone Card
  const zoneName = document.getElementById("zoneName");
  if (zoneName) zoneName.textContent = data.zone;

  const zoneRange = document.getElementById("zoneRange");
  if (zoneRange) zoneRange.textContent = `Bracket: ${data.zoneRange}`;

  const zoneHubs = document.getElementById("zoneHubs");
  if (zoneHubs) zoneHubs.textContent = `Flight Paths / Hubs: ${data.hubs}`;

  const zoneInstructions = document.getElementById("zoneInstructions");
  if (zoneInstructions) zoneInstructions.textContent = data.zoneInstructions;

  // Class Quest Callout (Dynamic per class & level - Alliance)
  const calloutEl = document.getElementById("classQuestCallout");
  if (calloutEl) {
    let calloutHtml = "";
    if (activeClass === "warlock") {
      if (lvl <= 10) {
        calloutHtml = `<strong>Level 10 Class Quest:</strong> Speak to <strong>Gakin the Darkbinder</strong> in Stormwind (The Slaughtered Lamb) for <em>"The Binding"</em> to summon your <strong>Voidwalker</strong> tank!`;
      } else if (lvl <= 20) {
        calloutHtml = `<strong>Upcoming Level 20 Class Quest:</strong> Visit <strong>Gakin the Darkbinder</strong> in Stormwind to bind your <strong>Succubus</strong> (massive solo DPS!).`;
      } else if (lvl <= 30) {
        calloutHtml = `<strong>Upcoming Level 30 Class Quest:</strong> Visit <strong>Strahad Farsan / Gakin</strong> for <em>"Tome of the Cabal"</em> to unlock your <strong>Felhunter</strong>.`;
      } else if (lvl <= 40) {
        calloutHtml = `<strong>Level 40 Free Mount:</strong> Visit any Warlock Trainer in Stormwind/Ironforge at Level 40 to receive <strong>Summon Felsteed</strong> completely free!`;
      }
    } else if (activeClass === "rogue") {
      if (lvl <= 10) {
        calloutHtml = `<strong>Level 10 Milestone:</strong> Train <strong>Dual Wielding</strong> at your Rogue Trainer (Hogral Bakkan in Kharanos / Osborne in Stormwind) to equip an off-hand weapon!`;
      } else if (lvl <= 20) {
        calloutHtml = `<strong>Level 20 Crucial Quest:</strong> Visit <strong>Master Mathias Shaw</strong> at Stormwind SI:7 for <em>"Klaven's Tower"</em> in Westfall to unlock <strong>Poisons</strong> and <strong>Thistle Tea</strong>!`;
      }
    } else {
      if (lvl <= 10) {
        calloutHtml = `<strong>Level 10 Bear Form:</strong> Speak to <strong>Mathrengyl Bearwalker / Lotheluum Starbreeze</strong> for <em>"The Great Bear Spirit"</em> (Moonglade) to unlock <strong>Bear Form & Enrage</strong>!`;
      } else if (lvl <= 16) {
        calloutHtml = `<strong>Level 16 Aquatic Form:</strong> Visit <strong>Dendrite Starblaze</strong> in Moonglade for <em>"Trial of the Sea Lion"</em> (Darkshore & Westfall)!`;
      } else if (lvl <= 20) {
        calloutHtml = `<strong>Level 20 Cat Form:</strong> Visit your Druid Trainer in Darnassus / Moonglade at Level 20 to train <strong>Cat Form, Prowl, Claw, and Rake</strong>!`;
      }
    }
    if (calloutHtml) {
      calloutEl.style.display = "flex";
      const txtEl = calloutEl.querySelector(".quest-callout-text");
      if (txtEl) txtEl.innerHTML = calloutHtml;
    } else {
      calloutEl.style.display = "none";
    }
  }

  // Talent Card (Targets #talentSpotlightContent in index.html)
  const talentContainer = document.getElementById("talentSpotlightContent") || document.getElementById("talentRecommendationBox");
  if (talentContainer) {
    if (lvl < 10) {
      const nextTalent = activeClass === "warlock" ? "Improved Corruption (1/5)" : (activeClass === "rogue" ? "Improved Gouge / Remorseless Attacks" : "Ferocity (1/5)");
      talentContainer.innerHTML = `
        <div class="talent-desc" style="border-left-color: #64748b;">
          <strong>🔒 Talent Points Locked:</strong> Talents unlock at <strong>Level 10</strong>. Prepare your build for <strong>${nextTalent}</strong>!
        </div>
      `;
    } else if (data.talent) {
      talentContainer.innerHTML = `
        <div class="talent-header-row">
          <div class="talent-name-group">
            <div class="talent-icon-frame">${data.talent.icon || '⭐'}</div>
            <div>
              <div class="talent-title-text">${data.talent.name}</div>
              <div class="talent-tree-name">${data.talent.tree.toUpperCase()} Tree</div>
            </div>
          </div>
          <span class="talent-rank-pill">Rank ${data.talent.rank}</span>
        </div>
        <div class="talent-desc">
          <div class="talent-why"><strong>Why:</strong> ${data.talent.why}</div>
        </div>
      `;
    } else {
      talentContainer.innerHTML = `
        <div class="talent-header-row">
          <div class="talent-name-group">
            <div class="talent-icon-frame">🌲</div>
            <div>
              <div class="talent-title-text">Level ${lvl} Talent Point</div>
              <div class="talent-tree-name">Recommended Build</div>
            </div>
          </div>
        </div>
        <div class="talent-desc">
          <div class="talent-why">${data.talentNote || 'Allocate your talent point according to the recommended leveling build in the Talent Build tab.'}</div>
        </div>
      `;
    }
  }

  // Trainer Spells Card
  const trainList = document.getElementById("spellsTrainList");
  if (trainList) {
    if (data.trainerTrain && data.trainerTrain.length > 0) {
      trainList.innerHTML = data.trainerTrain.map(s => `<div class="spell-item"><span class="spell-name">${s}</span><span class="spell-role">BUY</span></div>`).join("");
    } else {
      trainList.innerHTML = `<div class="spell-item"><span class="spell-name" style="color: var(--text-muted);">No critical trainer spells at Level ${lvl}. Save silver!</span></div>`;
    }
  }

  const skipList = document.getElementById("spellsSkipList");
  if (skipList) {
    if (data.trainerSkip && data.trainerSkip.length > 0) {
      skipList.innerHTML = data.trainerSkip.map(s => `<div class="spell-item"><span class="spell-name" style="color:#f87171;">${s}</span><span class="spell-role">SKIP</span></div>`).join("");
    } else {
      skipList.innerHTML = `<div class="spell-item"><span class="spell-name" style="color: var(--text-muted);">Nothing to skip at this level.</span></div>`;
    }
  }

  // Rotation Card (Targets #rotationStepsList in index.html)
  const rotList = document.getElementById("rotationStepsList") || document.getElementById("combatRotationList");
  if (rotList) {
    if (data.rotation && data.rotation.length > 0) {
      rotList.innerHTML = data.rotation.map((r, i) => `
        <div class="rot-step">
          <div class="rot-num">${i + 1}</div>
          <div class="rot-desc">${r}</div>
        </div>
      `).join("");
    }
  }

  // Stat Priority Sidebar (Dynamic per class)
  const statPrioEl = document.getElementById("statPriorityContainer");
  if (statPrioEl) {
    let prios = [];
    if (activeClass === "warlock") {
      prios = [
        { name: "1. Wand DPS & Shadow Power", badge: "Top Priority", cls: "prio-1" },
        { name: "2. Stamina (Health / Life Tap)", badge: "High", cls: "prio-2" },
        { name: "3. Intellect (Mana & Crit)", badge: "Medium", cls: "prio-3" },
        { name: "4. Spirit (Out-of-Combat Regen)", badge: "Bonus", cls: "prio-4" }
      ];
    } else if (activeClass === "rogue") {
      prios = [
        { name: "1. Main-Hand Weapon DPS", badge: "Top Priority", cls: "prio-1" },
        { name: "2. Agility (AP, Crit & Dodge)", badge: "High", cls: "prio-2" },
        { name: "3. Strength (Attack Power)", badge: "Medium", cls: "prio-3" },
        { name: "4. Stamina (Survivability)", badge: "Helpful", cls: "prio-4" }
      ];
    } else {
      prios = [
        { name: "1. Agility (Cat AP & Crit)", badge: "Top Priority", cls: "prio-1" },
        { name: "2. Strength (2 AP per point)", badge: "High", cls: "prio-2" },
        { name: "3. Stamina (Bear & Cat HP)", badge: "Medium", cls: "prio-3" },
        { name: "4. Spirit / Intellect (Shifting)", badge: "Helpful", cls: "prio-4" }
      ];
    }
    statPrioEl.innerHTML = prios.map(p => `
      <div class="stat-prio-item">
        <span class="stat-prio-name">${p.name}</span>
        <span class="stat-prio-badge ${p.cls}">${p.badge}</span>
      </div>
    `).join("");
  }

  // Dungeon Drops & Gear Tips
  const gearListEl = document.getElementById("gearItemList");
  if (gearListEl) {
    if (data.dungeonGear && data.dungeonGear.length > 0) {
      gearListEl.innerHTML = data.dungeonGear.map(dg => `
        <div class="gear-item-card">
          <div class="gear-item-top">
            <span class="gear-name ${dg.quality || 'uncommon'}">${dg.name}</span>
            <span class="gear-source">${dg.source}</span>
          </div>
          <div class="gear-stats">${dg.stats}</div>
          ${dg.tip ? `<div class="gear-tip">${dg.tip}</div>` : ''}
        </div>
      `).join("");
    } else {
      gearListEl.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted);">No mandatory dungeon drops at Level ${lvl}. Focus on quest rewards and solo gear!</div>`;
    }
  }

  const gearTip = document.getElementById("generalGearTip") || document.getElementById("levelGearTipText");
  if (gearTip) {
    gearTip.textContent = data.gearTip || (activeClass === "warlock"
      ? "Prioritize Stamina, Intellect, Shadow Spell Power, and keep your Wand upgraded."
      : (activeClass === "rogue" ? "Prioritize slow high-damage MH Sword (2.6–2.8 spd) + fast OH Sword (1.5–1.8 spd) + Agility/Stamina leather." : "Prioritize Agility/Strength leather and high-stat Feral staves/maces."));
  }

  // Milestone Strip (Dynamic per class)
  const milestonesEl = document.querySelector(".milestones-strip");
  if (milestonesEl) {
    const classMilestones = activeClass === "warlock" ? [
      { lvl: 10, label: "Lvl 10 (Voidwalker)" },
      { lvl: 13, label: "Lvl 13 (Greater Wand)" },
      { lvl: 20, label: "Lvl 20 (Succubus)" },
      { lvl: 30, label: "Lvl 30 (Siphon Life)" },
      { lvl: 40, label: "Lvl 40 (Free Felsteed!)" },
      { lvl: 50, label: "Lvl 50 (Un'Goro)" },
      { lvl: 60, label: "Lvl 60 (Raid Ready)" }
    ] : (activeClass === "rogue" ? [
      { lvl: 10, label: "Lvl 10 (Dual Wield)" },
      { lvl: 20, label: "Lvl 20 (Poisons & Tea)" },
      { lvl: 30, label: "Lvl 30 (Blade Flurry)" },
      { lvl: 40, label: "Lvl 40 (Adrenaline Rush)" },
      { lvl: 45, label: "Lvl 45 (Thrash Blade)" },
      { lvl: 60, label: "Lvl 60 (Pre-Raid BiS)" }
    ] : [
      { lvl: 10, label: "Lvl 10 (Bear Form)" },
      { lvl: 16, label: "Lvl 16 (Aquatic Form)" },
      { lvl: 20, label: "Lvl 20 (Cat Form!)" },
      { lvl: 30, label: "Lvl 30 (Travel Form)" },
      { lvl: 40, label: "Lvl 40 (Dire Bear & Mount)" },
      { lvl: 60, label: "Lvl 60 (Raid Ready)" }
    ]);
    milestonesEl.innerHTML = `<span class="milestone-label">Key Milestones:</span>` +
      classMilestones.map(m => `<button class="pill-jump ${m.lvl === lvl ? 'current-milestone' : ''}" data-lvl="${m.lvl}" onclick="setLevel(${m.lvl})">${m.label}</button>`).join("");
  }
}

// Talent System
function getTotalTalentsSpent() {
  const validIds = new Set(ACTIVE_TALENTS_CONFIG.map(t => t.id));
  let count = 0;
  for (const tid in userTalentsState) {
    if (validIds.has(tid)) count += (userTalentsState[tid] || 0);
  }
  return count;
}

function getMaxTalentPointsAvailable() {
  return Math.max(0, currentLevel - 9);
}

function autoLearnTalentsToCurrentLevel(shouldAlert = true) {
  const maxPts = getMaxTalentPointsAvailable();
  userTalentsState = {};
  for (let i = 0; i < maxPts && i < ACTIVE_TALENT_ORDER.length; i++) {
    const tid = ACTIVE_TALENT_ORDER[i];
    userTalentsState[tid] = (userTalentsState[tid] || 0) + 1;
  }
  safeSetJSON(`wow_${activeClass}_talents`, userTalentsState);
  renderTalentTreeSummary();
  renderTreeNodes();
  if (shouldAlert) {
    alert(`⚡ Automatically allocated ${maxPts} talent points for Level ${currentLevel} ${activeClass.toUpperCase()}!`);
  }
}
window.autoLearnTalentsToCurrentLevel = autoLearnTalentsToCurrentLevel;

function resetTalents() {
  if (confirm(`Reset and respec all talent points for ${activeClass.toUpperCase()}?`)) {
    userTalentsState = {};
    safeSetJSON(`wow_${activeClass}_talents`, userTalentsState);
    renderTalentTreeSummary();
    renderTreeNodes();
  }
}
window.resetTalents = resetTalents;

function adjustTalent(id, delta) {
  const talent = ACTIVE_TALENTS_CONFIG.find(t => t.id === id);
  if (!talent) return;

  const currentVal = userTalentsState[id] || 0;
  const newVal = currentVal + delta;

  if (delta > 0) {
    if (getTotalTalentsSpent() >= getMaxTalentPointsAvailable()) {
      alert(`No talent points available! You have spent all points for Level ${currentLevel}. Level up to earn more!`);
      return;
    }
    if (newVal > talent.max) return;
  } else {
    if (newVal < 0) return;
  }

  if (newVal === 0) {
    delete userTalentsState[id];
  } else {
    userTalentsState[id] = newVal;
  }

  safeSetJSON(`wow_${activeClass}_talents`, userTalentsState);
  renderTalentTreeSummary();
  renderTreeNodes();
}
window.adjustTalent = adjustTalent;

function renderTalentTreeSummary() {
  const spent = getTotalTalentsSpent();
  const maxPts = getMaxTalentPointsAvailable();
  const rem = Math.max(0, maxPts - spent);

  const ptsAvail = document.getElementById("talentsPointsAvail");
  if (ptsAvail) ptsAvail.textContent = `${maxPts} Pts Total`;

  const ptsSpent = document.getElementById("talentsPointsSpent");
  if (ptsSpent) ptsSpent.textContent = `${spent} Spent`;

  const ptsRem = document.getElementById("talentsPointsRem");
  if (ptsRem) {
    ptsRem.textContent = `${rem} Available`;
    ptsRem.className = rem > 0 ? "points-pill available" : "points-pill spent";
  }

  const lvlBadge = document.getElementById("talentsCurrentLevelBadge");
  if (lvlBadge) lvlBadge.textContent = `Level ${currentLevel}`;

  // Trees Breakdown
  const trees = activeClass === "warlock"
    ? ["affliction", "demonology", "destruction"]
    : (activeClass === "rogue" ? ["assassination", "combat", "subtlety"] : ["balance", "feral", "restoration"]);
  const treeNames = activeClass === "warlock"
    ? ["Affliction", "Demonology", "Destruction"]
    : (activeClass === "rogue" ? ["Assassination", "Combat", "Subtlety"] : ["Balance", "Feral Combat", "Restoration"]);

  trees.forEach((tKey, idx) => {
    let tSpent = 0;
    ACTIVE_TALENTS_CONFIG.filter(t => t.tree === tKey).forEach(t => {
      tSpent += (userTalentsState[t.id] || 0);
    });
    const el = document.getElementById(`tree${idx + 1}Points`);
    if (el) el.textContent = `${tSpent} Pts`;

    const header = document.getElementById(`tree${idx + 1}Header`);
    if (header) header.textContent = treeNames[idx];
  });
}

function renderTreeNodes() {
  const trees = activeClass === "warlock"
    ? ["affliction", "demonology", "destruction"]
    : (activeClass === "rogue" ? ["assassination", "combat", "subtlety"] : ["balance", "feral", "restoration"]);

  trees.forEach((tKey, idx) => {
    const listEl = document.getElementById(`tree${idx + 1}List`);
    if (!listEl) return;

    const talents = ACTIVE_TALENTS_CONFIG.filter(t => t.tree === tKey);
    listEl.innerHTML = talents.map(t => {
      const pts = userTalentsState[t.id] || 0;
      const isMax = pts >= t.max;
      return `
        <div class="talent-row ${pts > 0 ? 'allocated' : ''}">
          <div class="talent-row-left">
            <span class="talent-icon-emoji">${t.icon || '🐾'}</span>
            <div class="talent-text-col">
              <div class="talent-name-line">
                <strong>${t.name}</strong>
                <span class="talent-rank-pill ${isMax ? 'maxed' : ''}">${pts} / ${t.max}</span>
              </div>
              <p class="talent-desc-text">${t.desc}</p>
            </div>
          </div>
          <div class="talent-btn-col">
            <button class="btn-t-step" onclick="adjustTalent('${t.id}', -1)" ${pts <= 0 ? 'disabled' : ''}>−</button>
            <button class="btn-t-step plus" onclick="adjustTalent('${t.id}', 1)" ${isMax ? 'disabled' : ''}>+</button>
          </div>
        </div>
      `;
    }).join("");
  });
}

// Interactive Paperdoll (Armor Mockup)
function renderPaperdoll(presetKey = currentPresetKey) {
  currentPresetKey = presetKey;
  const isWarlock = activeClass === "warlock";
  const presets = isWarlock ? WARLOCK_GEAR_PRESETS : (activeClass === "rogue" ? ROGUE_GEAR_PRESETS : (typeof DRUID_GEAR_PRESETS !== "undefined" ? DRUID_GEAR_PRESETS : { live_gear: { items: {} } }));
  const data = presets[presetKey] || presets.live_gear;
  const items = data.items || {};

  // Update preset button active state
  document.querySelectorAll(".btn-preset").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-preset") === presetKey);
  });

  const titleEl = document.getElementById("mockupPresetTitle");
  const subEl = document.getElementById("mockupPresetSub");
  if (titleEl) titleEl.textContent = data.label || "Gear Preset";
  if (subEl) subEl.textContent = data.desc || "";

  // Left Column Slots
  renderSlot("slotHead", items.head);
  renderSlot("slotNeck", items.neck);
  renderSlot("slotShoulders", items.shoulders);
  renderSlot("slotBack", items.back);
  renderSlot("slotChest", items.chest);
  renderSlot("slotWrists", items.wrists);

  // Right Column Slots
  renderSlot("slotHands", items.hands);
  renderSlot("slotWaist", items.waist);
  renderSlot("slotLegs", items.legs);
  renderSlot("slotFeet", items.feet);
  renderSlot("slotRing1", items.ring1);
  renderSlot("slotRing2", items.ring2);
  renderSlot("slotTrinket1", items.trinket1);
  renderSlot("slotTrinket2", items.trinket2);

  // Bottom Weapons & Ranged Slots
  renderSlot("slotMainHand", items.mainHand, true);
  renderSlot("slotOffHand", items.offHand, true);
  renderSlot("slotRelic", items.ranged || items.relic, true);

  // Center Hero Card & Stats Sheet
  const crestEl = document.getElementById("paperdollCrest");
  if (crestEl) crestEl.textContent = activeClass === "warlock" ? "🔮" : (activeClass === "rogue" ? "🗡️" : "🐾");

  const heroNameEl = document.getElementById("paperdollHeroName");
  if (heroNameEl) heroNameEl.textContent = activeClass === "warlock" ? "Affliction Warlock" : (activeClass === "rogue" ? "Combat Rogue (Duo)" : "Feral Druid");

  const specBadgeEl = document.getElementById("paperdollSpecBadge");
  if (specBadgeEl) {
    specBadgeEl.textContent = activeClass === "warlock" ? "Affliction Drain Tank" : (activeClass === "rogue" ? "Combat Swords (Duo Cleave)" : "Feral Cat / Bear Leveling");
    specBadgeEl.style.color = activeClass === "warlock" ? "#c084fc" : (activeClass === "rogue" ? "#fbbf24" : "#ff7d0a");
    specBadgeEl.style.borderColor = activeClass === "warlock" ? "#c084fc" : (activeClass === "rogue" ? "#fbbf24" : "#ff7d0a");
  }

  // Update Stats Sheet
  const hpEl = document.getElementById("statHp");
  if (hpEl) hpEl.textContent = activeClass === "warlock" ? (380 + currentLevel * 26) : (activeClass === "rogue" ? (410 + currentLevel * 32) : (440 + currentLevel * 36));

  const resLbl = document.getElementById("statResourceLbl");
  if (resLbl) resLbl.textContent = activeClass === "warlock" ? "Mana (MP):" : (activeClass === "rogue" ? "Energy:" : "Energy / Rage / Mana:");

  const mpEl = document.getElementById("statMp");
  if (mpEl) mpEl.textContent = activeClass === "warlock" ? (420 + currentLevel * 28) : (activeClass === "rogue" ? "100" : "100 Energy / 100 Rage");

  const pwrLbl = document.getElementById("statPowerLbl");
  if (pwrLbl) pwrLbl.textContent = activeClass === "warlock" ? "Shadow Spell Power:" : "Attack Power (AP):";

  const pwrVal = document.getElementById("statPowerVal");
  if (pwrVal) {
    pwrVal.textContent = activeClass === "warlock"
      ? `+${Math.max(0, (currentLevel - 10) * 4)} Shadow`
      : `${Math.floor(currentLevel * 14 + 40)} AP`;
  }

  const armorVal = document.getElementById("statArmorVal");
  if (armorVal) {
    armorVal.textContent = activeClass === "warlock"
      ? `${currentLevel * 12 + 60} (~14%)`
      : (activeClass === "rogue" ? `${currentLevel * 35 + 120} (~28%)` : `${currentLevel * 55 + 240} (~45% in Bear)`);
  }

  const critLbl = document.getElementById("statCritLbl");
  if (critLbl) critLbl.textContent = isWarlock ? "Spell Crit:" : "Melee Crit:";

  const critEl = document.getElementById("statCrit");
  if (critEl) critEl.textContent = isWarlock ? "5.4%" : "14.8%";

  const subLbl = document.getElementById("statSubLbl");
  if (subLbl) subLbl.textContent = isWarlock ? "Drain Life / sec:" : "Dodge Chance:";

  const subVal = document.getElementById("statSubVal");
  if (subVal) {
    subVal.textContent = isWarlock
      ? `${Math.floor(currentLevel * 3.5 + 18)} / sec`
      : `${Math.min(25, (8 + currentLevel * 0.3)).toFixed(1)}%`;
  }

  const hitEl = document.getElementById("statHit");
  if (hitEl) hitEl.textContent = presetKey === "lvl60" ? "+2% (BiS)" : "0%";

  initTooltipEvents();
}
window.renderPaperdoll = renderPaperdoll;

function renderSlot(elementId, itemData, isWeaponRow = false) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const isWarlock = activeClass === "warlock";
  const defaultSlotName = capitalize(elementId.replace("slot", ""));
  const item = itemData || {
    slot: defaultSlotName,
    name: "None Equipped",
    quality: "common",
    source: "Empty Slot",
    stats: []
  };

  try {
    el.dataset.itemJson = JSON.stringify(item);
  } catch (_) {}

  const iconBox = el.querySelector(".slot-icon-box");
  const nameEl = el.querySelector(".slot-item-name");
  const sourceEl = el.querySelector(".slot-source-text");
  const badgeEl = el.querySelector(".weapon-slot-badge");
  const labelEl = el.querySelector(".slot-label-text");

  if (iconBox) {
    iconBox.className = `slot-icon-box rarity-${item.quality || 'common'}`;
    iconBox.textContent = getSlotEmoji(item.slot || elementId);
  }

  if (nameEl) {
    nameEl.textContent = item.name || "None Equipped";
    nameEl.className = `slot-item-name ${item.quality || 'common'}`;
  }

  if (sourceEl) {
    sourceEl.textContent = item.source || item.tip || "Empty Slot";
  }

  if (labelEl && elementId === "slotRelic") {
    labelEl.textContent = activeClass === "warlock" ? "Ranged / Wand" : (activeClass === "rogue" ? "Ranged / Bow" : "Relic / Idol");
  }

  if (badgeEl && isWeaponRow) {
    if (elementId === "slotMainHand") {
      badgeEl.className = "weapon-slot-badge badge-2h";
      badgeEl.textContent = activeClass === "warlock" ? "Main Hand / Staff" : (activeClass === "rogue" ? "Main Hand (Slow)" : "2H Staff / Mace");
    } else if (elementId === "slotOffHand") {
      if (item.quality === "disabled" || activeClass === "druid") {
        badgeEl.className = "weapon-slot-badge badge-no-shield";
        badgeEl.textContent = activeClass === "druid" ? "Two-Handed" : "Empty";
      } else {
        badgeEl.className = "weapon-slot-badge badge-offhand";
        badgeEl.textContent = activeClass === "warlock" ? "Off-Hand / Tome" : "Off-Hand (Fast)";
      }
    } else if (elementId === "slotRelic") {
      badgeEl.className = "weapon-slot-badge badge-relic";
      badgeEl.textContent = activeClass === "warlock" ? "Wand / Ranged" : (activeClass === "rogue" ? "Bow / Gun" : "Idol / Relic");
    }
  }
}

function getSlotEmoji(slot) {
  const s = String(slot).toLowerCase();
  if (s.includes("head")) return "👑";
  if (s.includes("neck")) return "📿";
  if (s.includes("shoulder")) return "🛡️";
  if (s.includes("back") || s.includes("cloak")) return "🧣";
  if (s.includes("chest") || s.includes("robe")) return "🥋";
  if (s.includes("wrist") || s.includes("bracer")) return "⛓️";
  if (s.includes("hand") || s.includes("glove")) return "🧤";
  if (s.includes("waist") || s.includes("belt")) return "🎗️";
  if (s.includes("leg") || s.includes("pant")) return "👖";
  if (s.includes("feet") || s.includes("boot")) return "👢";
  if (s.includes("ring") || s.includes("finger")) return "💍";
  if (s.includes("trinket")) return "🔮";
  if (s.includes("main") || s.includes("two-hand") || s.includes("sword") || s.includes("dagger") || s.includes("staff")) return activeClass === "druid" ? "🪄" : "⚔️";
  if (s.includes("off-hand")) return activeClass === "warlock" ? "📖" : (activeClass === "rogue" ? "🗡️" : "📖");
  if (s.includes("relic") || s.includes("ranged") || s.includes("wand") || s.includes("idol")) return activeClass === "warlock" ? "✨" : (activeClass === "rogue" ? "🏹" : "🐾");
  return "📦";
}

// Tooltip System
let tooltipEl = null;
function initTooltipEvents() {
  tooltipEl = document.getElementById("wowItemTooltip");
  if (!tooltipEl) {
    tooltipEl = document.createElement("div");
    tooltipEl.id = "wowItemTooltip";
    tooltipEl.className = "wow-item-tooltip";
    document.body.appendChild(tooltipEl);
  }

  document.querySelectorAll(".gear-slot-item, .weapon-slot-card").forEach(slotEl => {
    slotEl.onmouseenter = (e) => showItemTooltip(slotEl, e);
    slotEl.onmousemove = (e) => positionTooltip(e);
    slotEl.onmouseleave = () => hideItemTooltip();
  });
}

function showItemTooltip(slotEl, e) {
  if (!slotEl || !slotEl.dataset || !slotEl.dataset.itemJson) return;
  let item = null;
  try {
    item = JSON.parse(slotEl.dataset.itemJson);
  } catch (_) {
    return;
  }
  if (!item || !item.name || item.name === "None Equipped") {
    hideItemTooltip();
    return;
  }

  let html = `
    <div class="tt-name ${item.quality || 'common'}">${item.name}</div>
    <div class="tt-bind">Binds when picked up</div>
    <div class="tt-slot-row">
      <span>${item.slot || ""}</span>
      <span>${item.type || ""}</span>
    </div>
  `;
  if (item.armor) html += `<div class="tt-armor">${item.armor}</div>`;
  if (item.stats && item.stats.length > 0) {
    item.stats.forEach(st => { html += `<div class="tt-stat">${st}</div>`; });
  }
  if (item.req) html += `<div class="tt-req">${item.req}</div>`;
  if (item.tip || item.source) html += `<div class="tt-source">Source: ${item.source || item.tip}</div>`;

  tooltipEl.innerHTML = html;
  tooltipEl.style.display = "block";
  positionTooltip(e);
}

function positionTooltip(e) {
  if (!tooltipEl) return;
  const x = e.pageX + 16;
  const y = e.pageY + 16;
  tooltipEl.style.left = `${x}px`;
  tooltipEl.style.top = `${y}px`;
}

function hideItemTooltip() {
  if (tooltipEl) tooltipEl.style.display = "none";
}

// Upgrade Advisor (Usable Now + Next 2 Levels, with Working Category & Source Filters)
function getUpgradeCatalog(cls) {
  if (cls === "warlock") {
    return [
      { lvl: 1, name: "Bent Staff / Starter Robe", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Northshire Starting Quests", stats: "4.5 DPS", why: "Immediate starter weapon & cloth from Northshire Valley quests." },
      { lvl: 3, name: "Linen Boots & Belt", slot: "Feet / Waist", cat: "acc", srcType: "ah", source: "Tailoring / Auction House", stats: "+22 Armor, +1 Stamina", why: "Cheap Tailoring/AH pieces to fill empty armor slots early." },
      { lvl: 5, name: "Lesser Magic Wand", slot: "Ranged / Wand", cat: "weapon", srcType: "ah", source: "Enchanting (10) / Auction House", stats: "11.3 DPS Fire", why: "Crucial zero-mana wanding — saves huge mana every pull!" },
      { lvl: 6, name: "Soft-Soled Linen Boots", slot: "Feet", cat: "acc", srcType: "ah", source: "Tailoring (40) / AH", stats: "24 Armor, +2 Spirit", why: "Easy early cloth boot upgrade in Goldshire / Stormwind." },
      { lvl: 8, name: "Simple Linen Pants / Gloves", slot: "Legs / Gloves", cat: "core", srcType: "ah", source: "Tailoring / Auction House", stats: "+3 Int, +2 Stam", why: "Look for 'of the Owl' or 'of the Eagle' greens on the AH." },
      { lvl: 10, name: "Lion's Pride / Westfall Cloth Robes", slot: "Chest", cat: "core", srcType: "quest", source: "Elwynn / Westfall Quests", stats: "+4 Int, +3 Stam", why: "Guaranteed quest robes as you enter Westfall at Level 10." },
      { lvl: 12, name: "Staff of Westfall / Emberstone", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Westfall / Deadmines Quest", stats: "+7 Int, +4 Stam, +5 Spirit", why: "Big early caster stat stick from Westfall questline." },
      { lvl: 13, name: "Greater Magic Wand", slot: "Ranged / Wand", cat: "weapon", srcType: "ah", source: "Enchanting (75) / Auction House", stats: "17.5 DPS Arcane", why: "Massive DPS leap! Out-damages Shadow Bolt without spending mana." },
      { lvl: 16, name: "Spidersilk Boots & Belt", slot: "Feet / Waist", cat: "acc", srcType: "ah", source: "Tailoring / Auction House", stats: "+4 Stam, +4 Int", why: "Solid Stamina/Intellect pieces for Life Tap sustain." },
      { lvl: 18, name: "Invoker's / Eagle Cloth Set", slot: "Chest / Legs", cat: "core", srcType: "ah", source: "Auction House ('of the Eagle')", stats: "+6 Stam, +6 Int", why: "Prioritize Stamina + Intellect greens while leveling in Redridge." },
      { lvl: 21, name: "Azure Silk Hood / Pants", slot: "Head / Legs", cat: "core", srcType: "ah", source: "Tailoring (150) / AH", stats: "+8 Int, +6 Frost/Spell", why: "First strong crafted head & leg options in the 20s." },
      { lvl: 24, name: "Robes of Arugal", slot: "Chest", cat: "core", srcType: "quest", source: "Baron Silverlaine (SFK)", stats: "+10 Int, +5 Spirit, +3 Agi", why: "Best caster robe until late 30s if grouping." },
      { lvl: 25, name: "Duskwood 'of Shadow Wrath' Gear", slot: "Wrists / Hands", cat: "acc", srcType: "ah", source: "Auction House", stats: "+9 Shadow Spell Power", why: "Boosts Corruption, Bane of Agony, and Drain Life simultaneously!" },
      { lvl: 27, name: "Gravestone Scepter", slot: "Ranged / Wand", cat: "weapon", srcType: "quest", source: "Blackfathom Villainy (BFD Quest)", stats: "29.0 DPS Shadow", why: "Best wand in the 27-40 bracket!" },
      { lvl: 32, name: "Crimson Silk Vest / Gloves", slot: "Chest / Hands", cat: "core", srcType: "ah", source: "Tailoring (195) / AH", stats: "+12 Int, +8 Fire/Spell", why: "Great mid-30s Tailoring upgrades." },
      { lvl: 39, name: "Robe of the Lich", slot: "Chest", cat: "core", srcType: "quest", source: "Amnennar (RFD)", stats: "+20 Stamina, +14 Shadow Power", why: "Massive shadow power and stamina." },
      { lvl: 42, name: "Nether Force Wand", slot: "Ranged / Wand", cat: "weapon", srcType: "quest", source: "Tanaris Quest", stats: "40.5 DPS Shadow", why: "High DPS shadow wand." },
      { lvl: 45, name: "Zum'rah's Vexing Cane", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Witch Doctor Zum'rah (ZF)", stats: "+21 Shadow Power", why: "Top tier caster staff." },
      { lvl: 57, name: "Robe of the Void", slot: "Chest", cat: "core", srcType: "ah", source: "Tailoring (300)", stats: "+46 Shadow Power, Heal 1200", why: "Epic Warlock chestpiece." }
    ];
  }
  if (cls === "rogue") {
    return [
      { lvl: 1, name: "Bent Shortsword / Worn Dagger", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Coldridge Valley Quests", stats: "3.9+ DPS", why: "Immediate starter weapon from Anvilmar quests." },
      { lvl: 3, name: "Handcrafted Leather Boots & Belt", slot: "Feet / Waist", cat: "acc", srcType: "ah", source: "Leatherworking / AH", stats: "+22 Armor, +1 Agi", why: "Cheap early leather pieces to fill empty slots." },
      { lvl: 5, name: "Light Leather Pants & Tunic", slot: "Chest / Legs", cat: "core", srcType: "ah", source: "Leatherworking / AH", stats: "+38 Armor, +2 Agi", why: "Early Kharanos / Ironforge crafted armor." },
      { lvl: 7, name: "Keen Machete / Vendor 1H Sword", slot: "Main Hand", cat: "weapon", srcType: "ah", source: "Kharanos / Ironforge Vendor", stats: "7.5 DPS Slow 1H Sword", why: "Slow, high-damage main hand makes Sinister Strike hit harder!" },
      { lvl: 10, name: "Westfall / Loch Modan 1H Swords", slot: "Main / Off-Hand", cat: "weapon", srcType: "quest", source: "Westfall / Loch Modan Quests", stats: "8.5+ DPS Swords", why: "Train Dual Wield at Level 10: slow 1H Sword MH + fast Sword/Dagger OH." },
      { lvl: 14, name: "Embossed Leather Gloves & Boots", slot: "Hands / Feet", cat: "acc", srcType: "ah", source: "Leatherworking / AH", stats: "+4 Agility, +3 Stamina", why: "Great 'of the Monkey' / 'of the Tiger' Agility leather." },
      { lvl: 17, name: "Thief's Blade", slot: "Off-Hand", cat: "weapon", srcType: "quest", source: "Mr. Smite (The Deadmines)", stats: "14.4 DPS, Speed 1.70, +4 Agi", why: "Fast 1.70 speed Deadmines off-hand sword!" },
      { lvl: 18, name: "Protector's Sword", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Silverwing Sentinels (WSG)", stats: "15.0 DPS, Speed 2.70, +4 Str, +2 Stam", why: "Strong slow Alliance PvP sword if you run WSG." },
      { lvl: 19, name: "Cruel Barb", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Edwin VanCleef (The Deadmines)", stats: "15.5 DPS, Speed 2.80, +12 AP", why: "#1 early MH sword! Slow 2.80 speed crushes with Sinister Strike & Riposte." },
      { lvl: 19, name: "Feet of the Lynx", slot: "Feet", cat: "acc", srcType: "ah", source: "World Drop / Auction House", stats: "63 Armor, +8 Agi, +3 Str", why: "Best physical boots in early game." },
      { lvl: 19, name: "Blackened Defias Armor", slot: "Chest", cat: "core", srcType: "quest", source: "Edwin VanCleef (The Deadmines)", stats: "92 Armor, +11 Stam, +4 Str, +3 Agi", why: "BiS Level 19 Rogue chestpiece." },
      { lvl: 25, name: "Triprunner Dungarees", slot: "Legs", cat: "core", srcType: "quest", source: "Rig Wars (Gnomeregan Quest)", stats: "+18 Agility, +6 Stamina, +3 Str", why: "Massive agility pants upgrade!" },
      { lvl: 34, name: "Sword of Serenity", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "In the Name of the Light (Alliance SM)", stats: "30.0 DPS, Speed 2.20, +9 Stam, +4 Spi", why: "Guaranteed Alliance Scarlet Monastery quest sword!" },
      { lvl: 36, name: "Vanquisher's Sword", slot: "Main / Off-Hand", cat: "weapon", srcType: "quest", source: "Bring the End (Alliance RFD)", stats: "30.0 DPS, Speed 2.20, +28 AP", why: "Guaranteed RFD quest sword! Dual wield with Sword of Serenity!" },
      { lvl: 45, name: "Thrash Blade", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Corruption of Earth and Seed (Maraudon)", stats: "35.2 DPS, Speed 2.70, Extra Attack Proc", why: "#1 leveling MH sword in Classic — procs Hack and Slash extra swings!" },
      { lvl: 50, name: "Hanzo Sword", slot: "Off-Hand", cat: "weapon", srcType: "ah", source: "World Drop / Auction House", stats: "36.3 DPS, Speed 1.50, 75 Dmg Proc", why: "Ultra-fast 1.50 speed OH sword for Instant Poison & Shank!" },
      { lvl: 51, name: "Krol Blade", slot: "Main Hand", cat: "weapon", srcType: "ah", source: "World Drop / Auction House", stats: "40.9 DPS, Speed 2.80, +7 Str, +5 Stam, +1% Crit", why: "Epic AH Main-Hand sword upgrade!" },
      { lvl: 58, name: "Mirah's Song", slot: "Off-Hand", cat: "weapon", srcType: "quest", source: "Kirtonos the Herald (Scholomance)", stats: "40.0 DPS, Speed 1.80, +9 Str, +9 Agi", why: "Guaranteed Pre-Raid BiS off-hand sword!" },
      { lvl: 58, name: "Dal'Rend's Sacred Charge", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Warchief Rend Blackhand (UBRS)", stats: "41.4 DPS, Speed 2.80, +4 Str, +1% Crit", why: "Pre-Raid BiS Main-Hand (+50 AP set bonus with Tribal Guardian)!" },
      { lvl: 60, name: "Devilsaur Gauntlets & Leggings", slot: "Hands / Legs", cat: "core", srcType: "ah", source: "Leatherworking (290-300) / AH", stats: "+74 AP, +2% Crit, 2pc: +2% Hit", why: "Mandatory pre-raid Rogue BiS armor set!" }
    ];
  }
  return [
    { lvl: 1, name: "Walking Stick / Starter Leather", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Zephras Isle / Teldrassil Quests", stats: "5.1 DPS Staff", why: "Starter 2H staff for early Wrath + melee." },
    { lvl: 5, name: "Light Leather Armor Set", slot: "Chest / Legs", cat: "core", srcType: "ah", source: "Leatherworking / AH", stats: "+3 Agi, +2 Stam", why: "Cheap Agility/Stamina leather for early questing." },
    { lvl: 10, name: "Crescent Staff", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Wailing Caverns Quest", stats: "20.3 DPS, +7 Str, +7 Agi, +7 Stam", why: "Best early Feral weapon! Cat Form scales directly with 2H weapon DPS in WoW Forever." },
    { lvl: 14, name: "Darkshore 'of the Monkey' Belt & Boots", slot: "Waist / Feet", cat: "acc", srcType: "ah", source: "Auction House / Darkshore Quests", stats: "+5 Agi, +5 Stam", why: "Agility & Stamina scale both Cat DPS and Bear survival." },
    { lvl: 18, name: "Leggings of the Fang", slot: "Legs", cat: "core", srcType: "quest", source: "Lord Cobrahn (Wailing Caverns)", stats: "74 Armor, +5 Agi, +4 Stam, +9 Spirit", why: "Superb dungeon agility leather pants." },
    { lvl: 19, name: "Feet of the Lynx", slot: "Feet", cat: "acc", srcType: "ah", source: "World Drop / Auction House", stats: "63 Armor, +8 Agi, +3 Str", why: "Premier early physical leather boots." },
    { lvl: 24, name: "Duskwood 'of the Tiger' Gloves & Bracers", slot: "Hands / Wrists", cat: "acc", srcType: "ah", source: "Auction House / Duskwood Quests", stats: "+7 Agi, +7 Str", why: "Boosts Cat Form Attack Power & Crit right in your mid-20s." },
    { lvl: 25, name: "Triprunner Dungarees", slot: "Legs", cat: "core", srcType: "quest", source: "Rig Wars (Gnomeregan Quest)", stats: "+18 Agility, +6 Stamina", why: "Top agility pants for Cat Form." },
    { lvl: 27, name: "Nightscape / Duskwood Leather Chest", slot: "Chest", cat: "core", srcType: "ah", source: "Leatherworking / AH", stats: "+10 Agi, +8 Stam", why: "Great solo chest upgrade usable right now in Duskwood/Wetlands." },
    { lvl: 28, name: "Heavy 2H Mace / Staff (30+ DPS)", slot: "Main Hand", cat: "weapon", srcType: "ah", source: "Auction House / Wetlands Quests", stats: "28-32 DPS, +Str/+Agi", why: "WoW Forever scales Cat Form damage directly from 2H weapon DPS!" },
    { lvl: 29, name: "Manual Crowd Pummeler", slot: "Main Hand", cat: "weapon", srcType: "quest", source: "Gnomeregan (Crowd Pummeler 9-60)", stats: "31.5 DPS, +16 Str, +5 Agi, +50% Haste", why: "Legendary Feral weapon — huge burst upgrade within 1-2 levels!" },
    { lvl: 40, name: "Wolfshead Helm", slot: "Head", cat: "core", srcType: "ah", source: "Leatherworking (225) / AH", stats: "+20 Energy on Cat Shift", why: "BiS forever for Feral shifting!" },
    { lvl: 43, name: "Warden Staff", slot: "Main Hand", cat: "weapon", srcType: "ah", source: "World Drop / Auction House", stats: "39.9 DPS, +260 Armor, +10 Stam", why: "Epic Feral Bear tanking staff." }
  ];
}

function getFilteredUpgrades(lvl, filter = "all") {
  const catalog = getUpgradeCatalog(activeClass);
  // Show items usable NOW (within recent bracket up to lvl) + upcoming items within +2 levels (u.lvl <= lvl + 2)
  const maxLvl = lvl + 2;
  const matchesFilter = (u) => {
    if (!filter || filter === "all") return true;
    if (filter === "weapon") return u.cat === "weapon";
    if (filter === "chest-legs") return u.cat === "core";
    if (filter === "accessories") return u.cat === "acc";
    if (filter === "ah") return u.srcType === "ah";
    if (filter === "quest") return u.srcType === "quest";
    return true;
  };

  const filtered = catalog.filter(matchesFilter);
  const upcoming = filtered.filter(u => u.lvl > lvl && u.lvl <= maxLvl);
  const usablePool = filtered.filter(u => u.lvl <= lvl);
  // Keep recent usable items (within 8 levels) plus the highest-level usable weapon & armor so you always see what you can wear right now
  const recentUsable = usablePool.filter(u => u.lvl >= Math.max(1, lvl - 8));
  if (recentUsable.length === 0 && usablePool.length > 0) {
    recentUsable.push(usablePool[usablePool.length - 1]);
  }
  // Combine usable now + upcoming (+1/+2 lvls), sorted by level
  return [...recentUsable, ...upcoming].sort((a, b) => a.lvl - b.lvl);
}

function renderUpgradeAdvisor(lvl, filter = currentAdvisorFilter) {
  currentAdvisorFilter = filter;
  const badgeEl = document.getElementById("advisorLevelBadge");
  if (badgeEl) badgeEl.textContent = lvl;

  const items = getFilteredUpgrades(lvl, filter);
  const renderCards = (list) => {
    if (!list || list.length === 0) {
      return `<div style="padding:14px; color: var(--text-muted); font-size:0.9rem;">No upgrades in this category between Level ${Math.max(1, lvl - 8)} and Level ${lvl + 2}. Try <strong>All Slots</strong>!</div>`;
    }
    return list.map(u => {
      const isNow = u.lvl <= lvl;
      const statusTag = isNow
        ? `<span style="color:#4ade80; font-weight:700; font-size:0.75rem;">✓ Usable Now</span>`
        : `<span style="color:#fbbf24; font-weight:700; font-size:0.75rem;">⏳ Next (+${u.lvl - lvl} Lvl)</span>`;
      return `
        <div class="upgrade-card ${isNow ? 'available-now' : 'upcoming'}">
          <div class="upgrade-header">
            <span class="upgrade-lvl">Lvl ${u.lvl}</span>
            <strong>${u.name}</strong>
            <span class="upgrade-slot">${u.slot}</span>
            ${statusTag}
          </div>
          <div class="upgrade-source">📍 ${u.source}${u.stats ? ` • <strong>${u.stats}</strong>` : ''}</div>
          <div class="upgrade-why">${u.why}</div>
        </div>
      `;
    }).join("");
  };

  const container = document.getElementById("advisorCardsContainer") || document.getElementById("upgradeAdvisorContainer");
  if (container) {
    container.innerHTML = renderCards(items);
  }

  // Also populate Tab 1 (Level Codex) Optimal Non-Dungeon Gear section
  const mainGearEl = document.getElementById("nonDungeonGearMainContainer");
  if (mainGearEl) {
    const codexItems = getFilteredUpgrades(lvl, "all");
    mainGearEl.innerHTML = `<div class="advisor-cards-grid">${renderCards(codexItems)}</div>`;
  }
}
window.renderUpgradeAdvisor = renderUpgradeAdvisor;

// Class Quests View
function renderClassQuests() {
  const container = document.getElementById("classQuestsContainer");
  if (!container) return;

  const isWarlock = activeClass === "warlock";
  const quests = isWarlock ? [
    { lvl: 1, title: "The Mind's Eye (Summon Imp)", zone: "Northshire Valley (Elwynn Forest)", npc: "Drusilla La Salle", desc: "Complete the summoning ritual in Northshire Abbey to bind your first demon minion, the Imp." },
    { lvl: 10, title: "The Binding (Summon Voidwalker)", zone: "Stormwind (The Slaughtered Lamb)", npc: "Gakin the Darkbinder", desc: "Speak to Gakin the Darkbinder in Stormwind's Mage Quarter, summon and defeat the Voidwalker, and bind it as your personal tank!" },
    { lvl: 20, title: "The Binding (Summon Succubus)", zone: "Stormwind / Wetlands / Ashenvale", npc: "Gakin the Darkbinder", desc: "Gather the Hearts of Wood and bind the Succubus for high solo DPS!" },
    { lvl: 30, title: "Tome of the Cabal (Summon Felhunter)", zone: "Stormwind / Ratchet / Hillsbrad", npc: "Strahad Farsan / Gakin", desc: "Gather the scattered pages of the Tome of the Cabal and summon your Felhunter minion!" },
    { lvl: 40, title: "Summon Felsteed (FREE 60% Mount!)", zone: "Stormwind / Ironforge Trainers", npc: "Warlock Trainers", desc: "Visit your Warlock trainer to receive your Level 40 Felsteed mount directly - completely free!" },
    { lvl: 50, title: "Infernal Minion & Niby the Almighty", zone: "Felwood (Jaedenar)", npc: "Niby the Almighty", desc: "Complete the infernal core retrieval in Jaedenar to learn Summon Infernal!" },
    { lvl: 60, title: "Dreadsteed of Xoroth (Epic 100% Mount)", zone: "Burning Steppes / Dire Maul / Scholomance", npc: "Mor'zul Bloodbringer", desc: "Epic multi-dungeon quest line for your 100% speed fiery Dreadsteed mount." }
  ] : (activeClass === "rogue" ? [
    { lvl: 10, title: "Dual Wielding Training", zone: "Kharanos / Ironforge / Stormwind", npc: "Hogral Bakkan / Osborne the Night Man", desc: "Train Dual Wielding at level 10 to equip an off-hand dagger or sword, doubling your auto-attack output!" },
    { lvl: 16, title: "Lockpicking Mastery (Alther's Mill)", zone: "Redridge Mountains (Alther's Mill)", npc: "Renzik 'The Shiv' (Stormwind SI:7)", desc: "Acquire your Thieves' Tools and practice picking the practice lockboxes at Alther's Mill in northern Redridge Mountains!" },
    { lvl: 20, title: "Klaven's Tower (SI:7 Poisons & Thistle Tea!)", zone: "Westfall (Klaven's Tower) / Stormwind SI:7", npc: "Master Mathias Shaw", desc: "CRUCIAL QUEST! Pickpocket the Defias Tower Key, infiltrate Klaven's Tower in Westfall, cure the Touch of Zanzil, and unlock Poisons + Thistle Tea!" },
    { lvl: 24, title: "Shank & Detect Traps", zone: "Stormwind (SI:7) / Ironforge", npc: "Rogue Trainers", desc: "Train Shank (Rank 1) for off-hand energy regen and learn to detect stealth traps!" },
    { lvl: 34, title: "Blind & Blinding Powder", zone: "Stormwind / Ironforge", npc: "Rogue Trainers", desc: "Learn Blind to disorient targets for 10 seconds. Always carry Fadeleaf to craft Blinding Powder." }
  ] : [
    { lvl: 10, title: "The Great Bear Spirit (Bear Form)", zone: "Moonglade / Darnassus", npc: "Mathrengyl Bearwalker / Lotheluum Starbreeze", desc: "Travel to Moonglade via Teleport: Moonglade. Speak with the Great Bear Spirit, defeat Lunaclaw in Darkshore, and unlock Bear Form & Enrage!" },
    { lvl: 14, title: "A Lesson to Learn & Cure Poison", zone: "Darkshore / Moonglade", npc: "Dendrite Starblaze (Moonglade)", desc: "Undertake the Trial of the Lake in Moonglade and cure the sickened deer in Darkshore to master Cure Poison." },
    { lvl: 16, title: "Trial of the Sea Lion (Aquatic Form)", zone: "Moonglade / Darkshore / Westfall", npc: "Dendrite Starblaze (Moonglade)", desc: "Retrieve the Half Pendant of Aquatic Agility in Darkshore and Half Pendant of Aquatic Endurance in Westfall to forge the Sea Lion Pendant and unlock Aquatic Form!" },
    { lvl: 20, title: "Cat Form Mastery", zone: "Darnassus / Moonglade", npc: "Druid Trainers", desc: "Visit your trainer at level 20 to learn Cat Form, Prowl (stealth), Claw, and Rake. Baseline Omen of Clarity also unlocks at Level 20!" },
    { lvl: 30, title: "Travel Form Mastery", zone: "Darnassus / Stormwind / Moonglade", npc: "Druid Trainers", desc: "Train Travel Form directly at level 30 for 40% increased outdoor movement speed without consuming mana!" },
    { lvl: 40, title: "Dire Bear Form", zone: "Darnassus / Moonglade", npc: "Druid Trainers", desc: "Train Dire Bear Form at level 40, boosting your armor contribution by 360% and stamina by 20%!" }
  ]);

  container.innerHTML = quests.map(q => `
    <div class="quest-codex-card ${q.lvl <= currentLevel ? 'completed-card' : ''}">
      <div class="quest-codex-header">
        <span class="quest-lvl-tag">Level ${q.lvl}</span>
        <strong>${q.title}</strong>
        <span class="quest-zone-tag">📍 ${q.zone}</span>
      </div>
      <div class="quest-npc-line">NPC: <em>${q.npc}</em></div>
      <p class="quest-codex-desc">${q.desc}</p>
    </div>
  `).join("");
}

// Rotations View
function renderRotations() {
  const container = document.getElementById("rotationsCodexContainer");
  if (!container) return;

  const isWarlock = activeClass === "warlock";
  if (isWarlock) {
    container.innerHTML = `
      <div class="guide-card">
        <h3>🔮 Master Solo Drain Tank Rotation (Level 20–60)</h3>
        <p style="color: var(--text-muted); margin-bottom: 12px;">Zero downtime, infinite health, and infinite mana:</p>
        <ol style="padding-left: 20px; line-height: 1.8;">
          <li><strong>Send Pet:</strong> Set Succubus or Voidwalker to attack.</li>
          <li><strong>Instant Corruption:</strong> Cast while walking into 30yd range.</li>
          <li><strong>Siphon Life:</strong> Apply 30-second heal-over-time.</li>
          <li><strong>Bane of Agony:</strong> Apply scaling shadow DoT (stacks with Curses in WoW Forever!).</li>
          <li><strong>Face-Tank with Drain Life:</strong> Channel Drain Life (70% pushback resistant via Fel Concentration). It heals you for all damage taken!</li>
          <li><strong>Nightfall Procs:</strong> Fire INSTANT Shadow Bolt immediately when Shadow Trance procs!</li>
          <li><strong>Dark Pact Recovery:</strong> Tap Dark Pact 2-3 times to drain pet mana directly into your mana bar. Pull next mob immediately!</li>
        </ol>
      </div>
    `;
  } else if (activeClass === "rogue") {
    container.innerHTML = `
      <div class="guide-card">
        <h3>🗡️ Master WoW Forever Duo Combat Rotation (Level 10–60)</h3>
        <p style="color: var(--text-muted); margin-bottom: 12px;">Built for Partner Leveling — 2-target Blade Flurry cleave, 40-Energy Sinister Strike, Shank weave, and Hack and Slash Swords:</p>
        <ol style="padding-left: 20px; line-height: 1.8;">
          <li><strong>Poisons &amp; Stones:</strong> ALWAYS keep Instant Poison on BOTH swords (stacks with sharpening stones in WoW Forever!).</li>
          <li><strong>Opener:</strong> Open with 40-Energy <strong>Sinister Strike</strong> (<em>Efficient Strikes 2/2</em>) or <strong>Cheap Shot</strong> on elites.</li>
          <li><strong>Slice and Dice:</strong> Spend 1-2 Combo Points on <strong>Slice and Dice</strong> (+20% to +30% attack speed). KEEP IT UP 100%!</li>
          <li><strong>Shank (Level 24+):</strong> Weave <strong>Shank</strong> on cooldown for off-hand energy generation and extra Instant Poison procs!</li>
          <li><strong>Riposte on Parry (Level 20+):</strong> Whenever you parry, press <strong>Riposte</strong> immediately (10 energy, 150% weapon dmg + 6s disarm!).</li>
          <li><strong>Finisher:</strong> Spend 4-5 Combo Points on <strong>Eviscerate</strong> (unused Combo Points stick across target swaps in WoW Forever!).</li>
          <li><strong>Duo Multi-Pulls:</strong> Have your partner pull 2–3 mobs together and pop <strong>Blade Flurry</strong> (Lvl 30) + <strong>Adrenaline Rush</strong> (Lvl 40) with <em>Hack and Slash</em> Swords!</li>
        </ol>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="guide-card">
        <h3>🐾 Master WoW Forever Feral Cat &amp; Bear Rotation (Level 1–60)</h3>
        <p style="color: var(--text-muted); margin-bottom: 12px;">Weapon-DPS scaling, baseline Omen of Clarity (Lvl 20), and Shifting Power energy sustain:</p>
        <ol style="padding-left: 20px; line-height: 1.8;">
          <li><strong>Levels 1–9 (Caster Phase):</strong> Cast Wrath at range -> Apply Moonfire DoT -> Melee with 2H staff while spirit mana ticks.</li>
          <li><strong>Levels 10–19 (Bear Form):</strong> Enrage -> Demoralizing Roar -> Maul spam. Bash (stun) -> Shift out -> Rejuvenation &amp; Regrowth if low!</li>
          <li><strong>Levels 20–31 (Early Cat Form):</strong> Prowl -> Claw + Rake -> Rip finisher. Spend baseline <strong>Omen of Clarity</strong> Clearcasting procs on free 0-Energy Shred/Claw or Rip!</li>
          <li><strong>Levels 32–60 (Full Cat Form):</strong> Prowl -> Ravage (behind) + <strong>Faerie Fire (Feral)</strong> -> Rake -> Shred/Claw -> Ferocious Bite!</li>
          <li><strong>2H Weapon Scaling:</strong> In WoW Forever, Cat Form attacks scale directly with slow, high-DPS 2H staves/maces (Crescent Staff, Manual Crowd Pummeler, Warden Staff).</li>
          <li><strong>Shifting Power &amp; Furor:</strong> Convert spare mana into +40 Energy with Shifting Power (or Furor shifts) for zero downtime!</li>
        </ol>
      </div>
    `;
  }

  const statMechEl = document.getElementById("statMechanicsContainer");
  if (statMechEl) {
    if (isWarlock) {
      statMechEl.innerHTML = `
        <div style="background: rgba(168, 85, 247, 0.08); padding: 18px; border-radius: var(--radius-md); border: 1px solid rgba(168, 85, 247, 0.3);">
          <h4 style="color: #c084fc; font-size: 1.1rem; margin-bottom: 10px;">🔮 Warlock Stat Priority &amp; WoW Forever Mechanics</h4>
          <p style="font-size: 0.88rem; color: #cbd5e1; line-height: 1.7;">
            <strong>1. Wand DPS &amp; Shadow Spell Power:</strong> Your wand is your #1 zero-mana finisher early on (Lesser Magic Wand at 5, Greater Magic Wand at 13). Spell Power boosts Corruption, Bane of Agony, Siphon Life, and Drain Life!<br>
            <strong>2. Stamina:</strong> Stamina = Mana because <em>Life Tap</em> converts HP into mana.<br>
            <strong>3. Intellect &amp; Spell Crit:</strong> Expands your mana pool and scales DoT critical strikes (DoTs can crit in WoW Forever!).<br>
            <strong>4. Spirit:</strong> Boosts out-of-combat regen between pulls.
          </p>
        </div>
      `;
    } else if (activeClass === "rogue") {
      statMechEl.innerHTML = `
        <div style="background: rgba(245, 158, 11, 0.08); padding: 18px; border-radius: var(--radius-md); border: 1px solid rgba(245, 158, 11, 0.3);">
          <h4 style="color: #fbbf24; font-size: 1.1rem; margin-bottom: 10px;">🗡️ Duo Combat Swords Stat Priority &amp; Weapon Speeds</h4>
          <p style="font-size: 0.88rem; color: #cbd5e1; line-height: 1.7;">
            <strong>1. Agility &amp; Hit %:</strong> 1 Agility = 1 Attack Power, +Armor, +Dodge, and Melee Crit. <em>Precision (5/5)</em> + +Hit gear eliminates dual-wield misses.<br>
            <strong>2. Attack Power, Strength &amp; Stamina:</strong> 1 Strength = 1 AP; Stamina keeps you healthy on 2–3 mob Blade Flurry pulls.<br>
            <strong>3. Sword Speeds &amp; WoW Forever Mechanics:</strong><br>
            • <strong>Main Hand: SLOW Sword (2.2 – 2.8 speed):</strong> <em>Sinister Strike</em> &amp; <em>Riposte</em> scale off top-end weapon damage (Cruel Barb &rarr; Sword of Serenity / Vanquisher's &rarr; Thrash Blade &rarr; Dal'Rend's)!<br>
            • <strong>Off-Hand: FAST Sword (1.5 – 1.8 speed):</strong> Maximizes Instant Poison &amp; <em>Shank</em> procs (Thief's Blade &rarr; Vanquisher's &rarr; Hanzo Sword &rarr; Mirah's Song)!
          </p>
        </div>
      `;
    } else {
      statMechEl.innerHTML = `
        <div style="background: rgba(249, 115, 22, 0.08); padding: 18px; border-radius: var(--radius-md); border: 1px solid rgba(249, 115, 22, 0.3);">
          <h4 style="color: #fb923c; font-size: 1.1rem; margin-bottom: 10px;">🐾 Feral Druid Stat Priority &amp; WoW Forever Mechanics</h4>
          <p style="font-size: 0.88rem; color: #cbd5e1; line-height: 1.7;">
            <strong>1. Slow High-DPS 2H Weapon:</strong> In WoW Forever, Cat Form attacks scale directly with your equipped 2H Staff or Mace DPS (Crescent Staff, Manual Crowd Pummeler, Warden Staff)!<br>
            <strong>2. Agility &amp; Strength:</strong> Agility gives Cat AP, Crit %, and Dodge; Strength gives 2 melee AP per point.<br>
            <strong>3. Stamina &amp; Intellect/Spirit:</strong> Bear survivability plus mana pool for <em>Shifting Power</em> (+40 Energy) and self-heals.<br>
            <strong>4. Baseline Omen of Clarity (Lvl 20+):</strong> Spend free Clearcasting procs on Shred or Rip!
          </p>
        </div>
      `;
    }
  }
}

// Checklist Tracker View
function renderChecklist() {
  const container = document.getElementById("checklistItemsContainer");
  if (!container) return;

  const list = activeClass === "warlock" ? WARLOCK_CHECKLIST : (activeClass === "rogue" ? ROGUE_CHECKLIST : (typeof DRUID_CHECKLIST !== "undefined" ? DRUID_CHECKLIST : []));
  userChecklistState = safeGetJSON(`wow_${activeClass}_checklist`, {});

  container.innerHTML = list.map(item => {
    const isChecked = !!userChecklistState[item.id];
    return `
      <div class="checklist-item ${isChecked ? 'completed' : ''}" onclick="toggleChecklistItem('${item.id}')">
        <input type="checkbox" id="chk_${item.id}" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation(); toggleChecklistItem('${item.id}')">
        <label for="chk_${item.id}">${item.text}</label>
      </div>
    `;
  }).join("");
}

function toggleChecklistItem(id) {
  userChecklistState = safeGetJSON(`wow_${activeClass}_checklist`, {});
  userChecklistState[id] = !userChecklistState[id];
  safeSetJSON(`wow_${activeClass}_checklist`, userChecklistState);
  renderChecklist();
}
window.toggleChecklistItem = toggleChecklistItem;

const PROFESSION_GUIDES = {
  "Tailoring": {
    color: "#c084fc", bg: "rgba(168, 85, 247, 0.08)", border: "rgba(168, 85, 247, 0.3)",
    subtitle: "Bags, Shadoweave & Pre-Raid BiS Cloth",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Bolt of Linen Cloth (1–45) → Heavy Linen Gloves & Linen Bags (45–75) using Linen from Elwynn/Westfall." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Bolt of Woolen Cloth (75–105) → Woolen Bag / Double-stitched Woolen Shoulders (105–125) → Bolt of Silk Cloth (125–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Silk Headband / Azure Silk Hood (150–175) → Crimson Silk Vest / Robes of Arcana (175–200) → Bolt of Mageweave (200–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Shadoweave Mask/Pants (225–250) → Bolt of Runecloth & Runecloth Bags (250–280) → Felcloth Set & <strong>Robe of the Void</strong> (300)." }
    ]
  },
  "Enchanting": {
    color: "#38bdf8", bg: "rgba(56, 189, 248, 0.08)", border: "rgba(56, 189, 248, 0.3)",
    subtitle: "Wands, Disenchanting & Stat Enchants",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Disenchant quest greens → Runed Copper Rod (1) → <strong>Lesser Magic Wand</strong> (Skill 10, 11.3 DPS!) → Enchant Bracer - Minor Health/Stamina (20–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> <strong>Greater Magic Wand</strong> (Skill 70–75, 17.5 DPS!) → Runed Silver Rod (100) → Enchant Bracer - Minor Agility / Lesser Stamina (100–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Runed Golden Rod (150) → Enchant Bracer - Spirit / Strength (150–200) → Runed Truesilver Rod (200) → Enchant Cloak - Greater Defense (200–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Enchant Chest - Superior Health (225–245) → Enchant Bracer - Superior Strength/Stamina (245–285) → Runed Arcanite Rod & +Crusader / +15 Agi (285–300)." }
    ]
  },
  "Skinning": {
    color: "#fbbf24", bg: "rgba(245, 158, 11, 0.08)", border: "rgba(245, 158, 11, 0.3)",
    subtitle: "Zero-Downtime Gold & Leather Farming",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Skin wolves, boars, and bears in Elwynn Forest, Dun Morogh, Teldrassil, and Loch Modan for Ruined/Light Leather." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Skin beasts in Westfall, Darkshore, Redridge, and Wetlands for Light & Medium Leather." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Skin panthers, raptors, and tigers in Stranglethorn Vale, Desolace, and Arathi for Heavy Leather." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Skin yetis & beasts in Feralas, Hinterlands, and Un'Goro Crater (Devilsaurs at 290+!) for Thick & Rugged Leather." }
    ]
  },
  "Leatherworking": {
    color: "#fb923c", bg: "rgba(255, 125, 10, 0.08)", border: "rgba(255, 125, 10, 0.3)",
    subtitle: "Wolfshead Helm, Nightscape & Devilsaur BiS",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Light Armor Kit (1–30) → Handstitched Leather Cloak (30–55) → Embossed Leather Gloves (55–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Fine Leather Belt (75–100) → Dark Leather Boots / Deviate Scale Belt (100–125) → Hillmans Leather Gloves (125–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Heavy Armor Kit (150–180) → Barbaric Shoulders / Guardian Gloves (180–205) → <strong>Nightscape Headband/Tunic</strong> (205–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Craft <strong>Wolfshead Helm</strong> at 225 (Druid BiS!) → Wicked Leather Bracers (250–285) → <strong>Devilsaur Gauntlets & Leggings</strong> (290–300)!" }
    ]
  },
  "Mining": {
    color: "#94a3b8", bg: "rgba(148, 163, 184, 0.08)", border: "rgba(148, 163, 184, 0.3)",
    subtitle: "Smelting & Ore Routes for Engineering / BS",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Mine Copper Veins in Dun Morogh, Elwynn Forest, and Darkshore; smelt Copper Bars to 65+." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Mine Tin & Silver in Redridge, Wetlands, and Ashenvale; smelt Bronze Bars (Copper + Tin) to 125+." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Mine Iron & Gold in Arathi Highlands, Badlands, and Desolace; smelt Steel Bars (Iron + Coal) to 175+." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Mine Mithril in Badlands/Hinterlands/Tanaris (175–245) → Thorium & Rich Thorium in Un'Goro, Burning Steppes & EPL (245–300)." }
    ]
  },
  "Engineering": {
    color: "#38bdf8", bg: "rgba(56, 189, 248, 0.08)", border: "rgba(56, 189, 248, 0.3)",
    subtitle: "Bombs, Target Dummies, Goggles & Jumper Cables",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Rough Blasting Powder (1–30) → Rough Dynamite / Rough Copper Bomb (30–50) → Coarse Blasting Powder (50–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Silver Contact & Bronze Tube (75–105) → <strong>Target Dummy</strong> & Rough Bronze Boots (105–125) → Heavy Blasting Powder & Iron Grenades prep (125–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Gold Power Core & <strong>Iron Grenade</strong> (175–195 — AoE stun for duo pulls!) → Solid Blasting Powder & Mithril Tube (195–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Unstable Trigger & Mithril Frag Bomb (225–250) → Dense Blasting Powder & Thorium Widget (250–285) → Arcanite Dragonling / Masterwork Target Dummy (285–300)." }
    ]
  },
  "Blacksmithing": {
    color: "#f59e0b", bg: "rgba(245, 158, 11, 0.08)", border: "rgba(245, 158, 11, 0.3)",
    subtitle: "Sharpening Stones, Weapons & Mail/Plate",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Rough Sharpening Stones (1–25 — stacks with Rogue poisons in WoW Forever!) → Rough Grinding Stone → Copper Chain Belt (25–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Coarse Sharpening/Grinding Stones (75–100) → Silvered Bronze Bracers / Rough Bronze Boots (100–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Heavy Sharpening Stones (150–175) → Solid Grinding Stones & Steel Plate Helm (175–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Dense Sharpening Stones (250+) → Imperial Plate / Thorium Bracers → Weaponsmith/Armorsmith BiS crafts (285–300)." }
    ]
  },
  "Herbalism": {
    color: "#4ade80", bg: "rgba(34, 197, 94, 0.08)", border: "rgba(34, 197, 94, 0.3)",
    subtitle: "Alchemy Herbs & High-Value Raid Consumables",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Peacebloom & Silverleaf in Elwynn, Dun Morogh, Teldrassil (1–50) → Earthroot (15–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Mageroyal & Briarthorn in Westfall, Darkshore, Loch Modan (50–115) → Bruiseweed & Wild Steelbloom in Redridge/Wetlands (100–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Kingsblood & Liferoot in Duskwood, Wetlands, Hillsbrad, and STV (125–185) → Fadeleaf & Khadgar's Whisker (160–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> Sungrass & Blindweed in Feralas, Hinterlands, Swamp of Sorrows (230–270) → Dreamfoil, Plaguebloom & Black Lotus in Felwood/WPL/EPL (270–300)." }
    ]
  },
  "Alchemy": {
    color: "#34d399", bg: "rgba(16, 185, 129, 0.08)", border: "rgba(16, 185, 129, 0.3)",
    subtitle: "Healing/Mana Potions, Elixirs & Flasks",
    steps: [
      { min: 1, max: 75, text: "<strong>1–75 (Apprentice):</strong> Minor Healing Potion (1–60) → Minor Rejuvenation / Minor Mana Potion (60–75)." },
      { min: 75, max: 150, text: "<strong>75–150 (Journeyman):</strong> Lesser Healing Potion (75–110) → Healing Potion & Elixir of Defense (110–150)." },
      { min: 150, max: 225, text: "<strong>150–225 (Expert):</strong> Greater Healing Potion (155–185) → <strong>Elixir of Agility</strong> & Greater Mana Potion (185–225)." },
      { min: 225, max: 300, text: "<strong>225–300 (Artisan):</strong> <strong>Elixir of the Mongoose</strong> & Major Healing Potion (250–285) → Flasks & Transmute: Arcanite (285–300)." }
    ]
  },
  "First Aid": {
    color: "#f87171", bg: "rgba(239, 68, 68, 0.08)", border: "rgba(239, 68, 68, 0.3)",
    subtitle: "Mandatory Zero-Downtime Bandages (All Classes)",
    steps: [
      { min: 1, max: 75, text: "<strong>1–80:</strong> Linen Bandage (1–40) → Heavy Linen Bandage (40–80) using Linen from Elwynn/Westfall/Dun Morogh." },
      { min: 75, max: 150, text: "<strong>80–150:</strong> Wool Bandage (80–115) → Heavy Wool Bandage (115–150). Buy Expert First Aid book in Stromgarde / Theramore!" },
      { min: 150, max: 225, text: "<strong>150–225:</strong> Silk Bandage (150–180) → Heavy Silk Bandage (180–210) → Mageweave Bandage (210–225)." },
      { min: 225, max: 300, text: "<strong>225–300:</strong> Complete Artisan First Aid quest in Theramore Isle (Lvl 35+, 225 skill) → Heavy Mageweave (240–260) → Runecloth & Heavy Runecloth Bandage (260–300)!" }
    ]
  }
};

function renderProfGuideCard(profObj) {
  const g = PROFESSION_GUIDES[profObj.name];
  if (!g) return "";
  const curLvl = profObj.level || 0;
  return `
    <div style="background: ${g.bg}; padding: 18px; border-radius: var(--radius-md); border: 1px solid ${g.border};">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <h4 style="color: ${g.color}; margin: 0;">${profObj.icon || '🛠️'} ${profObj.name} 1–300 (${g.subtitle})</h4>
        <span class="tag-badge" style="background: rgba(255,255,255,0.08); color: ${g.color};">Current: ${curLvl} / ${profObj.max || 75}</span>
      </div>
      <div style="font-size: 0.87rem; line-height: 1.65; color: #cbd5e1; display:flex; flex-direction:column; gap:6px;">
        ${g.steps.map(st => {
          const isCurrent = curLvl >= st.min - 1 && curLvl < st.max;
          return `<div style="${isCurrent ? 'background: rgba(255,255,255,0.07); padding: 6px 10px; border-radius: 6px; border-left: 3px solid ' + g.color + ';' : 'padding: 2px 6px;'}">${isCurrent ? '👉 ' : '• '}${st.text}</div>`;
        }).join("")}
      </div>
    </div>
  `;
}

// Professions Codex View
function renderProfessions() {
  const container = document.getElementById("professionsContainer");
  if (!container) return;

  const isWarlock = activeClass === "warlock";
  const isRogue = activeClass === "rogue";
  const syncedData = (typeof window !== "undefined" && window.WOW_SYNCED_DATA) ? window.WOW_SYNCED_DATA : null;
  const char = (syncedData && syncedData.characters && syncedData.characters[activeClass]) || syncedData || {};
  const profs = char.professions || {};

  const p1 = profs.primary1 || (isWarlock ? { name: "Tailoring", level: 0, max: 75, rank: "Untrained", icon: "🧵" } : { name: "Skinning", level: 0, max: 75, rank: "Untrained", icon: "🗡️" });
  const p2 = profs.primary2 || (isWarlock ? { name: "Enchanting", level: 0, max: 75, rank: "Untrained", icon: "✨" } : { name: "Leatherworking", level: 0, max: 75, rank: "Untrained", icon: "✂️" });
  const fa = profs.firstAid || { name: "First Aid", level: 0, max: 75, rank: "Untrained", icon: "🩹" };

  const activeTitles = [p1.name, p2.name].filter(n => n && !n.includes("Untrained"));
  const headerTitle = activeTitles.length > 0
    ? `${activeTitles.join(" & ")} 1–300 Guide`
    : (isWarlock ? "Tailoring & Enchanting 1–300 Speed Guide" : (isRogue ? "Skinning, Leatherworking & Poisons 1–300 Guide" : "Skinning & Leatherworking 1–300 Feral Guide"));

  const renderBannerCard = (p, barColor) => `
    <div class="prof-sync-card">
      <div class="prof-sync-card-top">
        <span>${p.icon || '🛠️'} ${p.name}</span>
        <span class="prof-sync-rank">${p.rank || 'Untrained'}</span>
      </div>
      <div class="prof-sync-val">${p.level || 0} <span class="prof-sync-max">/ ${p.max || 75}</span></div>
      <div class="prof-sync-bar-bg">
        <div class="prof-sync-bar-fill" style="width: ${Math.min(100, Math.round(((p.level || 0) / Math.max(1, p.max || 75)) * 100))}%; background: ${barColor};"></div>
      </div>
    </div>
  `;

  let html = `
    <div class="guide-card">
      <div class="card-header-with-badge" style="margin-bottom: 8px;">
        <h3 class="card-title" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <svg viewBox="0 0 24 24"><path d="M20.71 5.63l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41zM3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg>
          ${headerTitle}
        </h3>
        <span class="tag-badge" style="background: rgba(37, 99, 235, 0.2); color: #60a5fa;">Alliance 1-300 Blueprint</span>
      </div>

      <!-- Live Synced Professions Banner -->
      <div class="prof-sync-banner" style="margin-bottom: 20px;">
        <div class="prof-sync-header">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="sync-status-dot"></span>
            <span class="prof-sync-title">Live Client Professions (${char.name || (isWarlock ? "Jendy" : (isRogue ? "Peppeppettie" : "Chongo"))})</span>
          </div>
          <button type="button" class="btn-prof-sync" onclick="directSyncHeaderClick()">⚡ Re-Sync</button>
        </div>
        <div class="prof-sync-grid">
          ${renderBannerCard(p1, "#4ade80")}
          ${renderBannerCard(p2, "#38bdf8")}
          ${renderBannerCard(fa, "#f87171")}
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
  `;

  if (PROFESSION_GUIDES[p1.name]) {
    html += renderProfGuideCard(p1);
  } else {
    const rec1 = isWarlock ? { name: "Tailoring", level: 0, max: 75, icon: "🧵" } : { name: "Skinning", level: 0, max: 75, icon: "🗡️" };
    html += renderProfGuideCard(rec1);
  }

  if (PROFESSION_GUIDES[p2.name]) {
    html += renderProfGuideCard(p2);
  } else {
    const rec2 = isWarlock ? { name: "Enchanting", level: 0, max: 75, icon: "✨" } : (isRogue ? { name: "Engineering", level: 0, max: 75, icon: "⚙️" } : { name: "Leatherworking", level: 0, max: 75, icon: "✂️" });
    html += renderProfGuideCard(rec2);
  }

  html += renderProfGuideCard(fa);

  if (isRogue) {
    html += `
      <div style="background: rgba(34, 197, 94, 0.08); padding: 18px; border-radius: var(--radius-md); border: 1px solid rgba(34, 197, 94, 0.3);">
        <h4 style="color: #4ade80; margin-bottom: 8px;">☠️ Rogue Poisons &amp; Lockpicking (Alliance Route)</h4>
        <div style="font-size: 0.87rem; line-height: 1.65; color: #cbd5e1;">
          • <strong>Level 16 Lockpicking (1–100):</strong> Practice on lockboxes at <strong>Alther's Mill</strong> (northern Redridge Mountains) from Master Renzik 'The Shiv'!<br>
          • <strong>Level 20 Poisons Quest:</strong> Complete <strong>Klaven's Tower</strong> (Westfall / Stormwind SI:7) to unlock <strong>Instant Poison</strong> &amp; <strong>Thistle Tea</strong>!<br>
          • <strong>WoW Forever Poison Stacking:</strong> Instant Poison on BOTH swords stacks with Blacksmithing Sharpening Stones!<br>
          • <strong>Lockpicking 100–300:</strong> Durnholde / Wetlands murlocs (100–175) → Badlands Angor Fortress (175–225) → Searing Gorge / BRD doors (225–300).
        </div>
      </div>
    `;
  }

  html += `</div></div>`;
  container.innerHTML = html;
}

// Horde Racials & Macros View
function renderHordeMacros() {
  const container = document.getElementById("hordeMacrosContainer");
  if (!container) return;

  const isWarlock = activeClass === "warlock";
  const isRogue = activeClass === "rogue";

  let html = `
    <div class="guide-card">
      <h3 class="card-title">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        Alliance Champions Master Guide & 1-Click Essential Macros
      </h3>
      <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 16px;">
        Pair your Alliance racials with these essential ${isWarlock ? "Warlock" : (isRogue ? "Rogue" : "Druid")} macros for optimal combat speed and zero-target loss!
      </p>

      <div class="sidebar-widget" style="margin-bottom: 20px;">
        <h4 style="color: #60a5fa; margin-bottom: 8px;">${isWarlock ? "🦁 Alliance Human / Gnome Racial Synergies" : (isRogue ? "⚙️ Alliance Gnome Racial Synergies" : "🦅 Alliance Skyborne Racial Synergies")}</h4>
        <div style="font-size: 0.88rem; color: #cbd5e1; line-height: 1.6;">
          ${isWarlock ? `
            • <strong>Escape Artist (Gnome) / Perception (Human):</strong> Break roots/snares instantly or detect stealth!<br>
            • <strong>Expansive Mind / The Human Spirit:</strong> +5% Intellect (Gnome) or +5% Spirit (Human) for smoother mana sustain.<br>
            • <strong>Diplomacy (Human):</strong> +10% Reputation gains across Stormwind, Ironforge, and Argent Dawn!
          ` : (isRogue ? `
            • <strong>Escape Artist:</strong> Active. Instantly breaks Frost Nova, Roots, and movement-impairing effects so you can stick to targets or Vanish!<br>
            • <strong>Engineering Specialization:</strong> Passive. +15 bonus Engineering skill for early Iron Grenades and Gnomish gadgets.<br>
            • <strong>Expansive Mind:</strong> Passive. +5% Intellect.<br>
            • <strong>Arcane Resistance:</strong> +10 passive Arcane Resistance.
          ` : `
            • <strong>Skyborne / Alliance Mobility:</strong> Pair your natural agility and Feral Swiftness (+30% Cat speed) for lightning-fast outdoor questing!<br>
            • <strong>Shadowmeld / Stealth Synergy:</strong> Drop combat aggro or ambush cleanly alongside Cat Form Prowl.<br>
            • <strong>2H Weapon Scaling:</strong> Always prioritize slow, high-DPS staves and two-handed maces in WoW Forever!
          `)}
        </div>
      </div>
  `;

  if (isWarlock) {
    html += `
      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">1. Spam-Safe Auto-Wand (Never Cancels on Re-click)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Shoot
/cast !Shoot</div>
        <div class="macro-explain">Standard wanding cancels if clicked twice. Adding exclamation point prevents accidentally stopping your wand attack!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">2. Pet Attack + Corruption (One-Click Pull)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Corruption
/petattack
/cast Corruption</div>
        <div class="macro-explain">Sends your pet immediately into melee while applying instant Corruption on your target!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">3. Panic Voidwalker Sacrifice + Healthstone Bubble</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Sacrifice
/cast Sacrifice
/use Master Healthstone
/use Major Healthstone
/use Greater Healthstone
/use Healthstone</div>
        <div class="macro-explain">Instantly pops your Voidwalker shield for thousands of absorption and uses the highest available Healthstone in your bags!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">4. Mouseover Fear (Emergency Crowd Control)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Fear
/cast [@mouseover,harm,nodead][harm,nodead] Fear</div>
        <div class="macro-explain">Fears an extra incoming add without having to deselect the monster you are currently drain-tanking!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">5. Dark Pact / Life Tap Mana Battery</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Dark Pact
/cast [pet] Dark Pact; Life Tap</div>
        <div class="macro-explain">If your demon pet is alive, siphons mana from your pet. If your pet is dead, automatically casts Life Tap instead!</div>
      </div>
    `;
  } else if (isRogue) {
    html += `
      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">1. Spam-Safe Stealth (Never Cancels on Double Tap)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Stealth
/cast [nostealth] Stealth</div>
        <div class="macro-explain">Spamming standard stealth cancels it if hit twice. This macro guarantees you only enter stealth and never accidentally break it!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">2. Sinister Strike & Start Attack</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Sinister Strike
/startattack
/cast Sinister Strike</div>
        <div class="macro-explain">Ensures your weapons keep swinging even if you don't have enough Energy for Sinister Strike!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">3. Riposte & Sinister Strike Priority</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Riposte
/cast Riposte
/cast Sinister Strike</div>
        <div class="macro-explain">Presses Riposte if you recently parried (10 energy for 150% dmg + 6s disarm). Otherwise casts Sinister Strike!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">4. Gouge & First Aid Combat Reset</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Gouge
/cast Gouge
/stopattack</div>
        <div class="macro-explain">Incapacitates target for 4 seconds and immediately halts auto-attacks so you don't break the gouge. Step back and use a bandage!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">5. Blade Flurry + Adrenaline Rush Burst Window</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Adrenaline Rush
/cast Blade Flurry
/cast Adrenaline Rush</div>
        <div class="macro-explain">Pops both cooldowns simultaneously to shred packs of 2-3 mobs with 100% increased energy regeneration and 20% attack speed cleave!</div>
      </div>
    `;
  } else {
    html += `
      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">1. Smart Shapeshift / Travel Form Toggle</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip [swimming] Aquatic Form; [outdoors] Travel Form; Cat Form
/cancelform [nostance:0]
/cast [swimming] Aquatic Form; [outdoors] Travel Form; Cat Form</div>
        <div class="macro-explain">One button for all movement: automatically enters Aquatic Form if underwater, Travel Form if outdoors, or Cat Form if indoors!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">2. Bash & Immediate Healing Touch</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Bash
/cast [stance:1] Bash
/cancelform
/cast Healing Touch</div>
        <div class="macro-explain">Stuns enemy with Bear Form Bash, immediately drops form, and begins casting Healing Touch while the target is incapacitated!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">3. Cat Form Powershift (Instant 40-60 Energy Reset)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Cat Form
/cancelform
/cast !Cat Form</div>
        <div class="macro-explain">Powershifting: with Furor and Wolfshead Helm, shifting out and back in instantly awards 40-60 energy without waiting for ticks!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">4. Bear Form Powershift (Instant 10 Rage via Furor)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip Bear Form
/cancelform
/cast !Bear Form</div>
        <div class="macro-explain">Instantly grants 10 free rage upon entering Bear Form with Furor talent, allowing immediate Enrage or Demoralizing Roar!</div>
      </div>

      <div class="macro-box">
        <div class="macro-top">
          <span class="macro-title">5. Smart Faerie Fire (Feral or Caster)</span>
          <button class="btn-copy" onclick="copyMacro(this)">Copy Macro</button>
        </div>
        <div class="macro-code">#showtooltip [stance:1/3] Faerie Fire (Feral); Faerie Fire
/cast [stance:1/3] Faerie Fire (Feral); Faerie Fire</div>
        <div class="macro-explain">Casts Faerie Fire (Feral) when in Cat or Bear Form, and regular caster Faerie Fire when in caster form!</div>
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
}

// 1-Click Macro Copy Helper
function copyMacro(btn) {
  const box = btn.closest(".macro-box");
  if (!box) return;
  const codeEl = box.querySelector(".macro-code");
  if (!codeEl) return;
  const text = codeEl.textContent.trim();
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = "✓ Copied!";
    btn.style.backgroundColor = "#4ade80";
    btn.style.color = "#000";
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.backgroundColor = "";
      btn.style.color = "";
    }, 2000);
  });
}
window.copyMacro = copyMacro;

// Professions UI Bridge
function updateSyncedProfessionsUI(professions) {
  if (!professions) return;
  const p1 = professions.primary1 || professions.leatherworking || professions.tailoring || null;
  const p2 = professions.primary2 || professions.skinning || professions.enchanting || null;

  const prof1El = document.getElementById("headerProf1");
  if (prof1El && p1) {
    prof1El.textContent = `${p1.icon || '🛠️'} ${p1.level}`;
    prof1El.title = `${p1.name}: ${p1.level}/${p1.max} (${p1.rank})`;
  }

  const prof2El = document.getElementById("headerProf2");
  if (prof2El && p2) {
    prof2El.textContent = `${p2.icon || '🗡️'} ${p2.level}`;
    prof2El.title = `${p2.name}: ${p2.level}/${p2.max} (${p2.rank})`;
  }
}

// Direct 1-Click Game & Gist Sync Action
let lastGistFetchTime = 0;

async function executeGameSyncFromSite(silent = false) {
  const btnHeader = document.getElementById("btnHeaderDirectSync");
  const dot = document.getElementById("autoSyncDot");
  if (btnHeader && !silent) {
    btnHeader.innerHTML = "⏳ Syncing...";
    btnHeader.style.backgroundColor = "#38bdf8";
    btnHeader.style.color = "#000";
  }

  const feedbackEl = document.getElementById("syncFeedbackMsg");
  if (feedbackEl && !silent) {
    feedbackEl.style.display = "block";
    feedbackEl.style.color = "#38bdf8";
    feedbackEl.textContent = "⚡ Syncing live character data from WTF & Cloud...";
  }

  let syncedResult = null;
  let fromLocal = false;

  // Step 1: Check local companion server first (/api/latest for fast silent poll, /api/sync for forced rescan)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    const endpoint = silent ? "http://127.0.0.1:3888/api/latest" : "http://127.0.0.1:3888/api/sync";
    const res = await fetch(endpoint, {
      method: silent ? "GET" : "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (res.ok) {
      const json = await res.json();
      if (json && json.character) {
        syncedResult = json.character;
        fromLocal = true;
      }
    }
  } catch (_) {}

  // Step 2: Fallback to GitHub Cloud Gist (rate-limited for silent background polls to stay under 60/hr limit)
  const now = Date.now();
  if (!syncedResult && (!silent || now - lastGistFetchTime > 65000)) {
    lastGistFetchTime = now;
    try {
      const res = await fetch(`${GITHUB_GIST_API_URL}?t=${now}`, {
        headers: { "Accept": "application/vnd.github.v3+json" }
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.files && json.files["synced_character.json"]) {
          syncedResult = JSON.parse(json.files["synced_character.json"].content);
        }
      }
    } catch (_) {}

    // Fallback to unauthenticated Raw Gist or repo synced_character.json if API is rate-limited
    if (!syncedResult) {
      try {
        const res = await fetch(`${GITHUB_GIST_RAW_URL}?t=${now}`);
        if (res.ok) {
          syncedResult = await res.json();
        }
      } catch (_) {}
    }
    try {
      const repoRes = await fetch(`synced_character.json?t=${now}`);
      if (repoRes.ok) {
        const repoJson = await repoRes.json();
        if (!syncedResult || (repoJson.syncedAt && (!syncedResult.syncedAt || repoJson.syncedAt > syncedResult.syncedAt))) {
          syncedResult = repoJson;
        }
      }
    } catch (_) {}
  }

  if (syncedResult) {
    if (dot) dot.style.background = "#22c55e";
    const prevTime = window.WOW_SYNCED_DATA ? window.WOW_SYNCED_DATA.syncedAt : null;
    const prevActive = window.WOW_SYNCED_DATA ? window.WOW_SYNCED_DATA.activeCharacter : null;
    const prevLevel = window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters[activeClass] ? window.WOW_SYNCED_DATA.characters[activeClass].level : null;
    const isNewer = !prevTime || !syncedResult.syncedAt || syncedResult.syncedAt >= prevTime;
    if (isNewer) {
      window.WOW_SYNCED_DATA = syncedResult;
    }
    const targetCls = (isNewer && syncedResult.activeCharacter && syncedResult.activeCharacter !== prevActive)
      ? syncedResult.activeCharacter
      : activeClass;
    const newLevel = window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters[targetCls] ? window.WOW_SYNCED_DATA.characters[targetCls].level : null;

    if (isNewer && (!silent || prevTime !== syncedResult.syncedAt || prevLevel !== newLevel || targetCls !== activeClass)) {
      switchActiveCharacter(targetCls);
    }

    if (feedbackEl && !silent) {
      feedbackEl.style.color = "#4ade80";
      feedbackEl.textContent = `✓ Successfully synced! Active: ${activeClass.toUpperCase()} (Lvl ${currentLevel})`;
      setTimeout(() => { feedbackEl.style.display = "none"; }, 4000);
    }
  } else {
    if (dot && !fromLocal) dot.style.background = "#f59e0b";
    if (feedbackEl && !silent) {
      feedbackEl.style.color = "#fbbf24";
      feedbackEl.textContent = "⚠️ Could not reach local sync server. Refreshing from local cache.";
    }
  }

  if (btnHeader && !silent) {
    btnHeader.innerHTML = '<span id="autoSyncDot" style="display:inline-block; width:7px; height:7px; border-radius:50%; background:#22c55e; margin-right:4px; box-shadow:0 0 5px #22c55e;" title="Live Real-Time Auto-Sync Active"></span>⚡ Sync';
    btnHeader.style.backgroundColor = "";
    btnHeader.style.color = "";
  }
}
window.executeGameSyncFromSite = executeGameSyncFromSite;

function directSyncHeaderClick() {
  executeGameSyncFromSite(false);
}
window.directSyncHeaderClick = directSyncHeaderClick;

// Live Real-Time Auto-Sync Listener (SSE + Fast Local Polling)
function setupLiveAutoSync() {
  // Connect to local SSE stream when on http:// or file://
  if (window.location.protocol !== "https:") {
    try {
      const es = new EventSource("http://127.0.0.1:3888/api/events");
      es.onopen = () => {
        console.log("[Auto-Sync] Connected to live local companion SSE stream.");
        const dot = document.getElementById("autoSyncDot");
        if (dot) dot.style.background = "#22c55e";
      };
      es.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === "sync" && msg.character) {
            console.log(`[Auto-Sync] Live game update detected (${msg.source})!`);
            window.WOW_SYNCED_DATA = msg.character;
            switchActiveCharacter(activeClass);
          }
        } catch (_) {}
      };
      es.onerror = () => {};
    } catch (_) {}
  }

  // Fast 5-second background sync poll (uses /api/latest locally, throttled Gist fallback)
  setInterval(() => {
    executeGameSyncFromSite(true);
  }, 5000);
}

// Modal Controls
function openSyncModal() {
  const m = document.getElementById("syncAccountModal") || document.getElementById("syncModalOverlay");
  if (m) m.style.display = "flex";
}
window.openSyncModal = openSyncModal;

function closeSyncModal() {
  const m = document.getElementById("syncAccountModal") || document.getElementById("syncModalOverlay");
  if (m) m.style.display = "none";
}
window.closeSyncModal = closeSyncModal;

// Navigation Tab Switcher
function initNavigation() {
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add("active");
    });
  });
}

function initSlider() {
  const slider = document.getElementById("levelSlider");
  if (slider) {
    slider.addEventListener("input", (e) => {
      setLevel(parseInt(e.target.value, 10));
    });
  }

  const prevBtn = document.getElementById("prevLevelBtn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => quickStepLevel(-1));
  }

  const nextBtn = document.getElementById("nextLevelBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => quickStepLevel(1));
  }

  document.querySelectorAll(".pill-jump").forEach(pill => {
    pill.addEventListener("click", () => {
      const plvl = parseInt(pill.getAttribute("data-lvl"), 10);
      setLevel(plvl);
    });
  });
}

function initPresetButtons() {
  document.querySelectorAll(".preset-buttons .btn-preset").forEach(btn => {
    btn.addEventListener("click", () => {
      const presetKey = btn.getAttribute("data-preset");
      if (presetKey) renderPaperdoll(presetKey);
    });
  });

  document.querySelectorAll(".btn-adv-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-adv-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter") || "all";
      renderUpgradeAdvisor(currentLevel, filter);
    });
  });
}

// Utility String Helpers
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Modal Stepper & Sync Controls
function stepModalLevel(delta) {
  const input = document.getElementById("directSyncLevelInput");
  if (!input) return;
  let val = parseInt(input.value, 10) || 1;
  val = Math.max(1, Math.min(60, val + delta));
  input.value = val;
}
window.stepModalLevel = stepModalLevel;

function handleDirectLevelSync() {
  const nameInput = document.getElementById("directSyncNameInput");
  const levelInput = document.getElementById("directSyncLevelInput");
  const feedbackEl = document.getElementById("syncFeedbackMsg");

  const defaultName = activeClass === "warlock" ? "Jendy" : (activeClass === "rogue" ? "Peppeppettie" : "Chongo");
  const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : defaultName;
  const lvl = levelInput ? Math.max(1, Math.min(60, parseInt(levelInput.value, 10) || 1)) : currentLevel;

  if (!window.WOW_SYNCED_DATA) {
    window.WOW_SYNCED_DATA = { activeCharacter: activeClass, characters: {} };
  }
  if (!window.WOW_SYNCED_DATA.characters) {
    window.WOW_SYNCED_DATA.characters = {};
  }
  if (!window.WOW_SYNCED_DATA.characters[activeClass]) {
    window.WOW_SYNCED_DATA.characters[activeClass] = {
      name,
      level: lvl,
      class: activeClass === "warlock" ? "Warlock" : (activeClass === "rogue" ? "Rogue" : "Druid"),
      race: activeClass === "druid" ? "Alliance Skyborne" : (activeClass === "rogue" ? "Alliance Gnome" : "Alliance Human"),
      spec: activeClass === "warlock" ? "Affliction Drain Tank / Wand Spec" : (activeClass === "rogue" ? "Combat Swords (Duo Cleave)" : "Feral Cat / Bear Leveling"),
      liveGear: {},
      professions: {}
    };
  }

  window.WOW_SYNCED_DATA.characters[activeClass].name = name;
  window.WOW_SYNCED_DATA.characters[activeClass].level = lvl;
  window.WOW_SYNCED_DATA.name = name;
  window.WOW_SYNCED_DATA.level = lvl;

  localStorage.setItem(`wow_${activeClass}_custom_name`, name);
  localStorage.setItem(`wow_${activeClass}_custom_level`, lvl);

  setLevel(lvl);
  switchActiveCharacter(activeClass);

  if (feedbackEl) {
    feedbackEl.style.display = "block";
    feedbackEl.style.color = "#4ade80";
    feedbackEl.textContent = `✓ Set ${name} to Level ${lvl}! Guide updated.`;
    setTimeout(() => {
      feedbackEl.style.display = "none";
      closeSyncModal();
    }, 1500);
  }
}
window.handleDirectLevelSync = handleDirectLevelSync;

function handleInGameSyncString() {
  const input = document.getElementById("inGameSyncInput");
  const feedbackEl = document.getElementById("syncFeedbackMsg");
  if (!input || !input.value.trim()) return;

  const raw = input.value.trim();
  let parsedName = null;
  let parsedLevel = null;

  const colonMatch = raw.match(/([a-zA-Z]+)\s*[:=\-\s]\s*(\d+)/);
  if (colonMatch) {
    parsedName = colonMatch[1];
    parsedLevel = parseInt(colonMatch[2], 10);
  } else {
    const numMatch = raw.match(/(\d+)/);
    if (numMatch) {
      parsedLevel = parseInt(numMatch[1], 10);
    }
  }

  if (parsedLevel && parsedLevel >= 1 && parsedLevel <= 60) {
    if (!window.WOW_SYNCED_DATA) window.WOW_SYNCED_DATA = { activeCharacter: activeClass, characters: {} };
    if (!window.WOW_SYNCED_DATA.characters) window.WOW_SYNCED_DATA.characters = {};
    if (!window.WOW_SYNCED_DATA.characters[activeClass]) {
      window.WOW_SYNCED_DATA.characters[activeClass] = {
        name: parsedName || (activeClass === "warlock" ? "Jendy" : (activeClass === "rogue" ? "Peppeppettie" : "Chongo")),
        level: parsedLevel,
        class: activeClass === "warlock" ? "Warlock" : (activeClass === "rogue" ? "Rogue" : "Druid"),
        race: activeClass === "druid" ? "Alliance Skyborne" : (activeClass === "rogue" ? "Alliance Gnome" : "Alliance Human"),
        liveGear: {},
        professions: {}
      };
    }

    if (parsedName) window.WOW_SYNCED_DATA.characters[activeClass].name = parsedName;
    window.WOW_SYNCED_DATA.characters[activeClass].level = parsedLevel;
    window.WOW_SYNCED_DATA.level = parsedLevel;
    if (parsedName) window.WOW_SYNCED_DATA.name = parsedName;

    setLevel(parsedLevel);
    switchActiveCharacter(activeClass);

    if (feedbackEl) {
      feedbackEl.style.display = "block";
      feedbackEl.style.color = "#4ade80";
      feedbackEl.textContent = `✓ In-game string applied: ${parsedName || activeClass} (Level ${parsedLevel})!`;
      setTimeout(() => {
        feedbackEl.style.display = "none";
        closeSyncModal();
      }, 1500);
    }
  } else {
    if (feedbackEl) {
      feedbackEl.style.display = "block";
      feedbackEl.style.color = "#f87171";
      feedbackEl.textContent = "⚠️ Could not parse level from input. Please use format Name:Level (e.g. Warlock:14 or 14)";
    }
  }
}
window.handleInGameSyncString = handleInGameSyncString;

function handleWtfFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  const feedbackEl = document.getElementById("syncFeedbackMsg");
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    let foundName = null;
    let foundLevel = null;
    let foundClass = null;

    const classMatch = text.match(/\["class"\]\s*=\s*"([^"]+)"/i);
    if (classMatch) foundClass = classMatch[1].toLowerCase();

    const lvlMatch = text.match(/\["level"\]\s*=\s*(\d+)/);
    if (lvlMatch) foundLevel = parseInt(lvlMatch[1], 10);

    const nameMatch = text.match(/\["([A-Za-z]+)\s+[^"\]]+"\]\s*=\s*\{/);
    if (nameMatch) foundName = nameMatch[1];

    if (foundLevel) {
      let targetChar = activeClass;
      if (foundClass) {
        if (foundClass.includes("warlock")) targetChar = "warlock";
        else if (foundClass.includes("rogue")) targetChar = "rogue";
        else if (foundClass.includes("druid")) targetChar = "druid";
      }
      if (!window.WOW_SYNCED_DATA) window.WOW_SYNCED_DATA = { activeCharacter: targetChar, characters: {} };
      if (!window.WOW_SYNCED_DATA.characters) window.WOW_SYNCED_DATA.characters = {};
      if (!window.WOW_SYNCED_DATA.characters[targetChar]) {
        window.WOW_SYNCED_DATA.characters[targetChar] = { name: foundName || targetChar, level: foundLevel, class: targetChar, liveGear: {} };
      }
      if (foundName) window.WOW_SYNCED_DATA.characters[targetChar].name = foundName;
      window.WOW_SYNCED_DATA.characters[targetChar].level = foundLevel;

      setLevel(foundLevel);
      switchActiveCharacter(targetChar);

      if (feedbackEl) {
        feedbackEl.style.display = "block";
        feedbackEl.style.color = "#4ade80";
        feedbackEl.textContent = `✓ Uploaded file parsed: ${foundName || targetChar} (Level ${foundLevel})!`;
        setTimeout(() => {
          feedbackEl.style.display = "none";
          closeSyncModal();
        }, 1500);
      }
    } else {
      if (feedbackEl) {
        feedbackEl.style.display = "block";
        feedbackEl.style.color = "#f87171";
        feedbackEl.textContent = "⚠️ Could not find character data in uploaded file.";
      }
    }
  };
  reader.readAsText(file);
}
window.handleWtfFileUpload = handleWtfFileUpload;

// App Initialization
function initApp() {
  initNavigation();
  initSlider();
  initPresetButtons();
  initTooltipEvents();

  // Check URL query parameters (e.g. ?sync=CharacterName:16 or ?level=16&char=warlock)
  const urlParams = new URLSearchParams(window.location.search);
  const syncParam = urlParams.get("sync");
  const levelParam = urlParams.get("level") || urlParams.get("lvl");
  const charParam = urlParams.get("char") || urlParams.get("class");
  const nameParam = urlParams.get("name");

  if (syncParam) {
    const colonMatch = syncParam.match(/([a-zA-Z]+)\s*[:=\-\s]\s*(\d+)/);
    if (colonMatch) {
      const parsedName = colonMatch[1];
      const parsedLvl = parseInt(colonMatch[2], 10);
      if (parsedLvl >= 1 && parsedLvl <= 60) {
        if (!window.WOW_SYNCED_DATA) window.WOW_SYNCED_DATA = { activeCharacter: "warlock", characters: {} };
        if (!window.WOW_SYNCED_DATA.characters) window.WOW_SYNCED_DATA.characters = {};
        const tgt = (charParam ? charParam.toLowerCase() : null) || (window.WOW_SYNCED_DATA.activeCharacter || "warlock");
        if (!window.WOW_SYNCED_DATA.characters[tgt]) {
          window.WOW_SYNCED_DATA.characters[tgt] = { name: parsedName, level: parsedLvl, class: tgt === "warlock" ? "Warlock" : (tgt === "rogue" ? "Rogue" : "Druid"), liveGear: {} };
        }
        window.WOW_SYNCED_DATA.characters[tgt].name = parsedName;
        window.WOW_SYNCED_DATA.characters[tgt].level = parsedLvl;
        window.WOW_SYNCED_DATA.name = parsedName;
        window.WOW_SYNCED_DATA.level = parsedLvl;
        localStorage.setItem(`wow_${tgt}_custom_name`, parsedName);
        localStorage.setItem(`wow_${tgt}_custom_level`, parsedLvl);
        localStorage.setItem("wow_active_character", tgt);
        setLevel(parsedLvl);
        switchActiveCharacter(tgt);
      }
    }
  } else if (levelParam) {
    const lvl = parseInt(levelParam, 10);
    if (lvl >= 1 && lvl <= 60) {
      const tgt = (charParam ? charParam.toLowerCase() : null) || "warlock";
      localStorage.setItem("wow_active_character", tgt);
      if (nameParam) {
        localStorage.setItem(`wow_${tgt}_custom_name`, nameParam);
        if (window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.characters && window.WOW_SYNCED_DATA.characters[tgt]) {
          window.WOW_SYNCED_DATA.characters[tgt].name = nameParam;
        }
      }
      setLevel(lvl);
      switchActiveCharacter(tgt);
    }
  } else {
    // Load active character preference (defaulting to Warlock)
    const savedChar = localStorage.getItem("wow_active_character") || (window.WOW_SYNCED_DATA && window.WOW_SYNCED_DATA.activeCharacter) || "warlock";
    switchActiveCharacter(savedChar);
  }

  // Background check for Cloud Gist updates & initialize live auto-sync
  setTimeout(() => {
    executeGameSyncFromSite(true);
    setupLiveAutoSync();
  }, 1000);
}

document.addEventListener("DOMContentLoaded", initApp);
