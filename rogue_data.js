/**
 * WoW Forever - Alliance Rogue Leveling Codex (1-60)
 * Optimal Solo & Dungeon Spec: Assassination Double Daggers (Cold Blood / Seal Fate)
 * Tailored for Peppeppettie (Gnome Rogue) and all Alliance Rogues.
 * Comprehensive quest routes, talent paths, trainer spells, rotations, and dagger/armor upgrades.
 */

const ROGUE_LEVEL_DATA = {
  "1": {
    "title": "Coldridge Valley Awakening",
    "zone": "Dun Morogh (Coldridge Valley)",
    "zoneRange": "1-5",
    "hubs": "Anvilmar",
    "zoneInstructions": "Rise in Coldridge Valley! Speak to Solm Hargrin (Rogue Trainer) inside Anvilmar. Complete 'Dwarven Outfitters' and 'Coldridge Valley Mail Delivery'. Kill Wolves and Troggs around Anvilmar.",
    "talent": null,
    "talentNote": "First talent point unlocks at Level 10. Prepare for Remorseless Attacks in Assassination.",
    "trainerTrain": [
      "Sinister Strike (Rank 1)",
      "Eviscerate (Rank 1)",
      "Stealth (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "2": {
    "title": "Eviscerate & Frostmane Trolls",
    "zone": "Dun Morogh (Coldridge Valley)",
    "zoneRange": "1-5",
    "hubs": "Anvilmar",
    "zoneInstructions": "Train Eviscerate (Rank 1) from Solm Hargrin. Complete 'The Boar Hunter' and 'A Refugee's Quandary'. Build 3-4 Combo Points with Sinister Strike -> finish with Eviscerate!",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "3": {
    "title": "Trolls of Frostmane Hold",
    "zone": "Dun Morogh (Coldridge Valley)",
    "zoneRange": "1-5",
    "hubs": "Anvilmar",
    "zoneInstructions": "Head west to Frostmane Hold for 'The Troll Cave'. Keep your best white/green dagger or 1H sword in Main Hand.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "4": {
    "title": "Gouge & Road to Kharanos",
    "zone": "Dun Morogh (Kharanos)",
    "zoneRange": "5-10",
    "hubs": "Anvilmar, Kharanos",
    "zoneInstructions": "Train Stealth (Rank 1) and Backstab/Gouge as you leave Coldridge Valley through the tunnel to Kharanos. Pick up 'Beer Basted Boar Ribs' and 'Frostmane Hold'.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Backstab (Rank 1)",
      "Pick Pocket (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "5": {
    "title": "Kharanos & First Aid Prep",
    "zone": "Dun Morogh (Kharanos)",
    "zoneRange": "5-10",
    "hubs": "Kharanos, Ironforge",
    "zoneInstructions": "Visit Hogral Bakkan (Rogue Trainer) in Kharanos. Train First Aid in Kharanos or Ironforge so you can Gouge -> Bandage mid-combat!",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "6": {
    "title": "Gouge & Wendigo Cave",
    "zone": "Dun Morogh (Kharanos)",
    "zoneRange": "5-10",
    "hubs": "Kharanos",
    "zoneInstructions": "Train Gouge (Rank 1) and Sinister Strike (Rank 2). Clear 'The Perfect Stout' and 'Shimmer Stout' near Brewnall Village and Gol'Bolar Quarry.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Sinister Strike (Rank 2)",
      "Gouge (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "7": {
    "title": "Gol'Bolar Quarry & Amberstill Ranch",
    "zone": "Dun Morogh (Kharanos)",
    "zoneRange": "5-10",
    "hubs": "Kharanos",
    "zoneInstructions": "Complete 'Those Blasted Troggs!' at Gol'Bolar Quarry and 'Protecting the Herd' at Amberstill Ranch. Keep upgrading your 1H weapon.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "8": {
    "title": "Evasion & Ironforge Weapon Master",
    "zone": "Dun Morogh / Ironforge",
    "zoneRange": "6-10",
    "hubs": "Kharanos, Ironforge",
    "zoneInstructions": "Train Evasion (Rank 1) and Sap (Rank 1). Visit Buliwyf Stonehand in Ironforge to train 1H Swords and Bows!",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Evasion (Rank 1)",
      "Eviscerate (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "9": {
    "title": "Dun Morogh Finale & Deeprun Tram",
    "zone": "Dun Morogh / Elwynn Forest",
    "zoneRange": "8-12",
    "hubs": "Ironforge, Goldshire",
    "zoneInstructions": "Wrap up Dun Morogh quests and take the Deeprun Tram from Ironforge to Stormwind (and Goldshire / Westfall) for fast Alliance questing!",
    "talent": null,
    "talentNote": "First talent point at Level 10! You will choose Remorseless Attacks.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open from Stealth behind target with Backstab (Lvl 4+) -> Sinister Strike to build 3-4 Combo Points",
      "Finish with Eviscerate; use Gouge (4 sec stun) to step behind mob for Backstab or First Aid bandage!"
    ],
    "gearTip": "Equip your highest-DPS Daggers! Agility gives Attack Power, Crit %, Armor, and Dodge.",
    "dungeonGear": []
  },
  "10": {
    "title": "DUAL WIELD DAGGERS & Remorseless Attacks (1/2)",
    "zone": "Westfall / Loch Modan",
    "zoneRange": "10-15",
    "hubs": "Sentinel Hill, Thelsamar",
    "zoneInstructions": "Train Dual Wielding, Sprint (Rank 1), and Slice and Dice (Rank 1)! Pick up 'Westfall Stew' and 'Goretusk Liver Pie' in Westfall.",
    "talent": {
      "name": "Remorseless Attacks",
      "rank": "1/2",
      "tree": "assassination",
      "why": "After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush."
    },
    "talentNote": "Invest point into Remorseless Attacks (1/2) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sprint (Rank 1)",
      "Slice and Dice (Rank 1)",
      "Sap (Rank 1)",
      "Dual Wield"
    ],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": [
      {
        "name": "Dual Wield Starter Daggers",
        "quality": "uncommon",
        "source": "Westfall / Loch Modan Quests",
        "stats": "8.2 DPS Fast Daggers",
        "tip": "Equip Double Daggers immediately at Level 10!"
      }
    ]
  },
  "11": {
    "title": "Remorseless Attacks (2/2) — +40% Crit After Every Kill!",
    "zone": "Westfall",
    "zoneRange": "10-16",
    "hubs": "Sentinel Hill, Moonbrook",
    "zoneInstructions": "Keep Slice and Dice (+20% attack speed) active 100% of the time! Farm Defias Trappers and Harvest Watchers in Westfall.",
    "talent": {
      "name": "Remorseless Attacks",
      "rank": "2/2",
      "tree": "assassination",
      "why": "After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush."
    },
    "talentNote": "Invest point into Remorseless Attacks (2/2) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": []
  },
  "12": {
    "title": "Malice (1/5) & Kick",
    "zone": "Westfall",
    "zoneRange": "11-16",
    "hubs": "Sentinel Hill",
    "zoneInstructions": "Train Kick (Rank 1) to interrupt Defias Pillager Fireballs! Complete 'The People's Militia' chain.",
    "talent": {
      "name": "Malice",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Invest point into Malice (1/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Kick (Rank 1)",
      "Gouge (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": []
  },
  "13": {
    "title": "Malice (2/5) & Westfall Quests",
    "zone": "Westfall",
    "zoneRange": "12-17",
    "hubs": "Sentinel Hill",
    "zoneInstructions": "Clear 'Patrolling Westfall' and 'Keeper of the Flame' along the Longshore coast.",
    "talent": {
      "name": "Malice",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Invest point into Malice (2/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": [
      {
        "name": "Beholder's Eye",
        "quality": "uncommon",
        "source": "Wandering Eye of Kilrogg",
        "stats": "14-26 Dmg, 11.1 DPS, +2 Agi, +1 Stam",
        "tip": "Live equipped on Phana!"
      }
    ]
  },
  "14": {
    "title": "Malice (3/5) & Deadmines Prep",
    "zone": "Westfall",
    "zoneRange": "13-18",
    "hubs": "Sentinel Hill, Stormwind",
    "zoneInstructions": "With Improved Gouge (3/3), Gouge gives you a full 5.5s window to step back and First Aid Bandage during tough fights!",
    "talent": {
      "name": "Malice",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Invest point into Malice (3/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sinister Strike (Rank 3)",
      "Garrote (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": []
  },
  "15": {
    "title": "Malice (4/5) — Redridge Mountains",
    "zone": "Redridge Mountains",
    "zoneRange": "15-20",
    "hubs": "Lakeshire",
    "zoneInstructions": "Head east from Elwynn into Redridge Mountains (Lakeshire). Pick up 'Encroaching Gnolls' and 'A Free Lunch'.",
    "talent": {
      "name": "Malice",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Invest point into Malice (4/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": []
  },
  "16": {
    "title": "+5% CRIT (Malice 5/5) & Lockpicking (Alther's Mill)",
    "zone": "Redridge Mountains",
    "zoneRange": "15-20",
    "hubs": "Lakeshire",
    "zoneInstructions": "Train Lockpicking at Stormwind SI:7 and practice on the locked chests at Alther's Mill in northern Redridge!",
    "talent": {
      "name": "Malice",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Invest point into Malice (5/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Feint (Rank 1)",
      "Eviscerate (Rank 3)",
      "Pick Lock (Quest/Trainer)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": []
  },
  "17": {
    "title": "Ruthlessness (1/3) & Blackrock Orcs",
    "zone": "Westfall / Redridge",
    "zoneRange": "16-20",
    "hubs": "Sentinel Hill, Lakeshire",
    "zoneInstructions": "Run Deadmines for Cruel Barb / Blackened Defias Armor, or farm Redridge gnolls for fast solo XP.",
    "talent": {
      "name": "Ruthlessness",
      "rank": "1/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "Invest point into Ruthlessness (1/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Dual Wield Double Daggers! Open from behind with Backstab -> Sinister Strike to 3-4 CP",
      "Keep Slice and Dice active for fast double-dagger attacks -> finish with Eviscerate",
      "Gouge (4s) -> walk behind enemy -> Backstab for massive burst!"
    ],
    "gearTip": "Equip a slow, high-damage Main-Hand Dagger (for Backstab) + a fast Off-Hand Dagger!",
    "dungeonGear": [
      {
        "name": "Stiletto / Assassin's Blade Prep",
        "quality": "uncommon",
        "source": "World Drop / AH",
        "stats": "15.5+ DPS Dagger, +Agi/+Crit",
        "tip": "⭐ Great Level 17 dagger before SFK Assassin's Blade & Meteor Shard!"
      }
    ]
  },
  "18": {
    "title": "Ambush Unlocked! Stealth Crits & SFK Daggers",
    "zone": "Redridge Mountains",
    "zoneRange": "17-22",
    "hubs": "Lakeshire",
    "zoneInstructions": "Complete 'Redridge Goulash' and 'Messenger to Stormwind'. Upgrade your main-hand sword on the Auction House or from quests.",
    "talent": {
      "name": "Ruthlessness",
      "rank": "2/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "Invest point into Ruthlessness (2/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Ambush (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Assassin's Blade",
        "quality": "rare",
        "source": "Shadowfang Keep / Auction House",
        "stats": "16.3 DPS, Speed 1.90, +3 Agi, +4 Str",
        "tip": "🔥 Top-tier Level 19 Main-Hand Dagger for huge Ambush & Backstab crits!"
      },
      {
        "name": "Meteor Shard",
        "quality": "rare",
        "source": "Archmage Arugal (Shadowfang Keep)",
        "stats": "16.8 DPS, Speed 1.80, Chance: Fireball",
        "tip": "⭐ Superb fast off-hand or main-hand dungeon dagger!"
      }
    ]
  },
  "19": {
    "title": "Ruthlessness (3/3) — Redridge / Wetlands",
    "zone": "Redridge / Wetlands",
    "zoneRange": "18-24",
    "hubs": "Lakeshire, Menethil Harbor",
    "zoneInstructions": "Finish Redridge quests or fly to Menethil Harbor (Wetlands) for dense solo quests.",
    "talent": {
      "name": "Ruthlessness",
      "rank": "3/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "Invest point into Ruthlessness (3/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Feet of the Lynx",
        "quality": "rare",
        "source": "World Drop / Auction House",
        "stats": "63 Armor, +8 Agility, +3 Strength",
        "tip": "🔥 Best low-level physical DPS leather boots in Classic!"
      },
      {
        "name": "Blackened Defias Armor",
        "quality": "rare",
        "source": "Edwin VanCleef (Deadmines)",
        "stats": "92 Armor, +11 Stamina, +4 Strength, +3 Agility",
        "tip": "⭐ Premier Deadmines chestpiece!"
      }
    ]
  },
  "20": {
    "title": "Poison Quest (Klaven's Tower) & Murder (1/2)",
    "zone": "Westfall / Stormwind (SI:7)",
    "zoneRange": "20-25",
    "hubs": "Stormwind SI:7, Sentinel Hill",
    "zoneInstructions": "CRUCIAL LEVEL 20! Visit Mathias Shaw at Stormwind SI:7 for 'Klaven's Tower' (unlocks Poisons & Thistle Tea!). Train Backstab!",
    "talent": {
      "name": "Murder",
      "rank": "1/2",
      "tree": "assassination",
      "why": "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin."
    },
    "talentNote": "Invest point into Murder (1/2) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Poisons (Quest)",
      "Instant Poison (Rank 1)",
      "Crippling Poison (Rank 1)",
      "Distract",
      "Stealth (Rank 2)",
      "Backstab (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Feet of the Lynx",
        "quality": "rare",
        "source": "World Drop / AH",
        "stats": "+8 Agility, +3 Strength",
        "tip": "Best boots in Classic at Level 19-20."
      }
    ]
  },
  "21": {
    "title": "Murder (2/2) & Gnoll Camps",
    "zone": "Wetlands",
    "zoneRange": "20-25",
    "hubs": "Menethil Harbor",
    "zoneInstructions": "Keep Instant Poison coated on both weapons! Clear 'Claws from the Deep' and 'Young Crocolisk Skins' in Wetlands.",
    "talent": {
      "name": "Murder",
      "rank": "2/2",
      "tree": "assassination",
      "why": "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin."
    },
    "talentNote": "Invest point into Murder (2/2) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "22": {
    "title": "Improved Slice and Dice (1/3) — Duskwood",
    "zone": "Duskwood",
    "zoneRange": "21-27",
    "hubs": "Darkshire",
    "zoneInstructions": "Head to Darkshire in Duskwood. Pick up 'The Legend of Stalvan', 'Raven Hill', and 'Wolves at Our Heels'.",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "1/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "Invest point into Improved Slice and Dice (1/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Vanish (Rank 1)",
      "Sinister Strike (Rank 4)",
      "Garrote (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Wolfclaw Gloves",
        "quality": "rare",
        "source": "World Drop / AH",
        "stats": "+6 Agility, +6 Stamina, +5 Strength",
        "tip": "Superb rogue physical gloves."
      }
    ]
  },
  "23": {
    "title": "Improved Slice and Dice (2/3) — Duskwood",
    "zone": "Duskwood",
    "zoneRange": "22-27",
    "hubs": "Darkshire, Raven Hill",
    "zoneInstructions": "Hunt skeletal warriors and ghouls at Raven Hill. Use Backstab on every parry!",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "2/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "Invest point into Improved Slice and Dice (2/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "24": {
    "title": "Improved Slice and Dice (3/3) & Worgen in Duskwood",
    "zone": "Duskwood",
    "zoneRange": "23-28",
    "hubs": "Darkshire",
    "zoneInstructions": "Train Shank (Rank 1) — your new WoW Forever off-hand energy generator! Hunt Nightbane Worgen in central Duskwood.",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "3/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "Invest point into Improved Slice and Dice (3/3) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Shank (Rank 1)",
      "Eviscerate (Rank 4)",
      "Mind-numbing Poison (Rank 1)",
      "Pick Pocket (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "25": {
    "title": "RELENTLESS STRIKES (1/1) & Triprunner Dungarees!",
    "zone": "Duskwood / Ashenvale",
    "zoneRange": "24-29",
    "hubs": "Darkshire, Astranaar",
    "zoneInstructions": "Complete 'Worgen in the Woods' and 'Look To The Stars' in Duskwood, or quest in Astranaar (Ashenvale).",
    "talent": {
      "name": "Relentless Strikes",
      "rank": "1/1",
      "tree": "assassination",
      "why": "Your finishing moves have a 20% chance per combo point to restore 25 energy (100% on a 5-CP finisher!)."
    },
    "talentNote": "Invest point into Relentless Strikes (1/1) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Triprunner Dungarees",
        "quality": "rare",
        "source": "Rig Wars (Gnomeregan Quest)",
        "stats": "101 Armor, +18 Agility, +6 Stamina, +3 Strength",
        "tip": "👑 Massive +18 Agility pants upgrade!"
      }
    ]
  },
  "26": {
    "title": "Lethality (1/5) & Duskwood / Wetlands Quests",
    "zone": "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    "zoneRange": "25-30",
    "hubs": "Darkshire, Menethil Harbor",
    "zoneInstructions": "Complete 'Worgen in the Woods', 'The Legend of Stalvan', and 'The Green Hills of Stranglethorn' prep. Clear Worgen and Undead camps in Duskwood.",
    "talent": {
      "name": "Lethality",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
    },
    "talentNote": "Invest point into Lethality (1/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Cheap Shot (Rank 1)",
      "Rupture (Rank 1)",
      "Kick (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "27": {
    "title": "Lethality (2/5) & Ashenvale Outpost",
    "zone": "Ashenvale (Astranaar)",
    "zoneRange": "25-30",
    "hubs": "Astranaar (Flight Master)",
    "zoneInstructions": "Head north to Astranaar in Ashenvale. Complete 'Raene's Cleansing' and 'Warsong Supplies'. Watch out for Alliance gankers near Astranaar.",
    "talent": {
      "name": "Lethality",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
    },
    "talentNote": "Invest point into Lethality (2/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "28": {
    "title": "Lethality (3/5) & Hillsbrad Syndicate Quests",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "25-30",
    "hubs": "Southshore",
    "zoneInstructions": "Quest from Southshore in Hillsbrad Foothills. Clear Syndicate camps and Hillsbrad Yeti caves for 'Syndicate Assassins', 'Costly Menace', and 'Soothing Turtle Bisque'. Pickpocket Syndicate members for lockboxes.",
    "talent": {
      "name": "Lethality",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
    },
    "talentNote": "Invest point into Lethality (3/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Instant Poison (Rank 2)",
      "Ambush (Rank 2)",
      "Sinister Strike (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Toxic Revenger",
        "quality": "rare",
        "source": "Viscous Fallout (Gnomeregan)",
        "stats": "21.6 DPS, Speed 1.60, Chance: Poison",
        "tip": "⭐ Great fast off-hand dagger for poison procs!"
      }
    ]
  },
  "29": {
    "title": "Lethality (4/5) & Mirage Raceway Prep",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "25-30",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "MAX DUAL WIELD SPECIALIZATION! Your off-hand weapon now deals a full +50% DAMAGE, completely negating the dual-wield damage reduction! Head east into the salt flats of Mirage Raceway. Level 30 Blade Flurry unlocks on next ding!",
    "talent": {
      "name": "Lethality",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
    },
    "talentNote": "Invest point into Lethality (4/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "30": {
    "title": "LETHALITY (5/5) +30% CRIT DMG & Gouge -> Backstab!",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "COMBAT MASTERSTROKE! Learn BLADE FLURRY! Increases your attack speed by 20% AND causes your attacks to strike an additional nearby enemy for 15 seconds on a 2-minute cooldown! You can now pull 2 mobs at once, pop Blade Flurry + Slice and Dice, and shred both targets simultaneously!",
    "talent": {
      "name": "Lethality",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
    },
    "talentNote": "Invest point into Lethality (5/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Kidney Shot (Rank 1)",
      "Deadly Poison (Rank 1)",
      "Feint (Rank 2)",
      "Gouge (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "31": {
    "title": "Vile Poisons (1/5) & Shimmering Flats Grind",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "The salt flats are a paradise for Combat Rogues! Dense turtles, scorpids, and basilisks with no obstructions. Pop Blade Flurry every 2 minutes and cleave pairs of mobs.",
    "talent": {
      "name": "Vile Poisons",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases the damage dealt by your poisons by 4% to 20% and gives your poisons 8% to 40% dispel resistance."
    },
    "talentNote": "Invest point into Vile Poisons (1/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "32": {
    "title": "Vile Poisons (2/5) & Arathi Highlands",
    "zone": "Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Refuge Pointe (Flight Master)",
    "zoneInstructions": "Travel east from Hillsbrad into Arathi Highlands. Secure Refuge Pointe Flight Path. Complete 'Foul Magics', 'The Broken Sigil', and clear Boulderfist Ogres.",
    "talent": {
      "name": "Vile Poisons",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases the damage dealt by your poisons by 4% to 20% and gives your poisons 8% to 40% dispel resistance."
    },
    "talentNote": "Invest point into Vile Poisons (2/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Eviscerate (Rank 5)",
      "Garrote (Rank 3)",
      "Wound Poison (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": []
  },
  "33": {
    "title": "Vile Poisons (3/5) & Desolace (Nijel's Point)",
    "zone": "Desolace (Nijel's Point)",
    "zoneRange": "30-35",
    "hubs": "Nijel's Point, Nijel's Point",
    "zoneInstructions": "Travel into Desolace. Secure the Nijel's Point flight path. Complete 'Bone Collector' and 'Reagents for Reclaimers Inc.'. Clear Magram centaur camps with Blade Flurry cleave.",
    "talent": {
      "name": "Vile Poisons",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases the damage dealt by your poisons by 4% to 20% and gives your poisons 8% to 40% dispel resistance."
    },
    "talentNote": "Invest point into Vile Poisons (3/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener from behind (huge crit with Remorseless Attacks + Malice!)",
      "Keep Slice and Dice active -> weave Shank (Lvl 24+) on cooldown with your fast off-hand dagger",
      "Gouge -> walk behind target -> Backstab (boosted +30% Crit Damage by Lethality!) -> 5-CP Eviscerate (25 energy refund with Relentless Strikes at 25+!)"
    ],
    "gearTip": "Coat BOTH daggers with Instant Poison (Lvl 20+). Slow MH Dagger (1.8-2.0) + Fast OH Dagger (1.3-1.6).",
    "dungeonGear": [
      {
        "name": "Torturing Poker",
        "quality": "rare",
        "source": "Interrogator Vishas (SM Graveyard)",
        "stats": "22.8 DPS, Speed 1.70, +16 AP",
        "tip": "⭐ Solid Scarlet Monastery dagger upgrade."
      }
    ]
  },
  "34": {
    "title": "COLD BLOOD UNLOCKED (1/1) — 100% Crit Finisher!",
    "zone": "Stranglethorn Vale (Rebel Camp / Booty Bay)",
    "zoneRange": "30-35",
    "hubs": "Booty Bay / Rebel Camp Base Camp",
    "zoneInstructions": "MAJOR UTILITY MILESTONE! Visit the Rogue Trainer to learn BLIND! Blinds the target for up to 10 seconds (consumes Blinding Powder). Essential for stopping runners, resetting fights, or controlling adds! Take Zeppelin to Rebel Camp / Booty Bay.",
    "talent": {
      "name": "Cold Blood",
      "rank": "1/1",
      "tree": "assassination",
      "why": "When activated, increases the critical strike chance of your next Sinister Strike, Backstab, Ambush, or Eviscerate by 100% (3 min cooldown)."
    },
    "talentNote": "Invest point into Cold Blood (1/1) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Blind (Rank 1)",
      "Sprint (Rank 2)",
      "Distract (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": []
  },
  "35": {
    "title": "Seal Fate (1/5) & Nesingwary STV",
    "zone": "Stranglethorn Vale (Nesingwary Expedition)",
    "zoneRange": "35-40",
    "hubs": "Booty Bay / Rebel Camp, Nesingwary's Camp",
    "zoneInstructions": "MAX SWORD SPECIALIZATION! 5% chance on EVERY sword swing to trigger an immediate extra attack! Combined with fast off-hand and Slice and Dice, bonus attacks fly non-stop! Clear Tiger, Panther, and Raptor mastery quests.",
    "talent": {
      "name": "Seal Fate",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
    },
    "talentNote": "Invest point into Seal Fate (1/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": []
  },
  "36": {
    "title": "Seal Fate (2/5) & Badlands (Thelsamar / Thorium Point)",
    "zone": "Badlands (Thelsamar / Thorium Point)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point (Flight Master)",
    "zoneInstructions": "Travel to Thelsamar / Thorium Point in the Badlands. Grab the Flight Path. Pick up 'Badlands Reagents' and 'Mirages'. Kill Coyotes and Lesser Rock Elementals.",
    "talent": {
      "name": "Seal Fate",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
    },
    "talentNote": "Invest point into Seal Fate (2/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sinister Strike (Rank 6)",
      "Instant Poison (Rank 3)",
      "Rupture (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": []
  },
  "37": {
    "title": "Seal Fate (3/5) & Dustbelcher Ogres",
    "zone": "Badlands (Dustbelcher Grotto)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point",
    "zoneInstructions": "MAX WEAPON EXPERTISE! +5 Weapon Skill with all weapons! This virtually eliminates glancing blow penalties and reduces mob dodge/parry by 1%. Clear Dustbelcher Ogres.",
    "talent": {
      "name": "Seal Fate",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
    },
    "talentNote": "Invest point into Seal Fate (3/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": []
  },
  "38": {
    "title": "Seal Fate (4/5) & Swamp of Sorrows",
    "zone": "Swamp of Sorrows (Nethergarde Keep)",
    "zoneRange": "35-40",
    "hubs": "Nethergarde Keep (Flight Master)",
    "zoneInstructions": "Travel to Nethergarde Keep in Swamp of Sorrows. Clear Swamp Jaguars and Dragonkin. Prepare for your Level 40 Mount!",
    "talent": {
      "name": "Seal Fate",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
    },
    "talentNote": "Invest point into Seal Fate (4/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Shank (Rank 2)",
      "Deadly Poison (Rank 2)",
      "Ambush (Rank 3)",
      "Backstab (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": [
      {
        "name": "Coldrage Dagger",
        "quality": "rare",
        "source": "Amnennar the Coldbringer (RFD)",
        "stats": "29.0 DPS, Speed 1.50, Chance: Frostbolt",
        "tip": "⭐ Fast RFD off-hand dagger with Frost proc!"
      }
    ]
  },
  "39": {
    "title": "SEAL FATE (5/5) — Crit Combo Point Machine!",
    "zone": "Stranglethorn Vale (Bloodscalp & Skullsplitter)",
    "zoneRange": "35-40",
    "hubs": "Booty Bay / Rebel Camp Base Camp",
    "zoneInstructions": "Complete 'Venture Co. Mining' and 'Skullsplitter Tusk' quests in STV. Finish off the Nesingwary big game hunt. Ding 40 incoming!",
    "talent": {
      "name": "Seal Fate",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
    },
    "talentNote": "Invest point into Seal Fate (5/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush -> Backstab / Sinister Strike + Shank on cooldown",
      "Pop Cold Blood (100% Crit!) on a 5-CP Eviscerate or Stealth Ambush to delete elites!",
      "Keep Slice and Dice up 100% so your Double Daggers melt targets with Instant Poison."
    ],
    "gearTip": "Stack Agility, Crit %, and Attack Power leather. Upgrade to Coldrage Dagger / Gut Ripper!",
    "dungeonGear": []
  },
  "40": {
    "title": "VIGOR (110 ENERGY!) & LEVEL 40 MOUNT!",
    "zone": "Stormwind (SI:7) / Ironforge -> Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Stormwind (SI:7), Gadgetzan",
    "zoneInstructions": "THE GREATEST ROGUE MILESTONE! 1) Learn ADRENALINE RUSH! Increases your energy regeneration rate by 100% (20 energy every second!) for 15 seconds on a 5-minute cooldown! You can spam Sinister Strike non-stop like a machine gun! 2) Purchase your Level 40 Mount (Mechanostrider / Steed) for 60% faster movement! 3) Ride into Tanaris!",
    "talent": {
      "name": "Vigor",
      "rank": "1/1",
      "tree": "assassination",
      "why": "Increases your maximum Energy by 10 (110 Max Energy for effortless Ambush -> Backstab openers!)."
    },
    "talentNote": "Invest point into Vigor (1/1) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Safe Fall",
      "Eviscerate (Rank 6)",
      "Mount Riding"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": [
      {
        "name": "Gut Ripper",
        "quality": "rare",
        "source": "World Drop / Auction House",
        "stats": "30.8 DPS, Speed 1.80, Chance: 95 Bleed",
        "tip": "🔥 Hard-hitting Level 40 Main-Hand Dagger for Ambush & Backstab!"
      }
    ]
  },
  "41": {
    "title": "Improved Poisons (1/5) & Tanaris Wastewanders",
    "zone": "Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Gadgetzan (Flight Master)",
    "zoneInstructions": "Ride across the Tanaris desert. Pick up 'WANTED: Caliph Scorpidsting' and 'Water Pouch Bounty'. Clear Wastewander thieves and assassins.",
    "talent": {
      "name": "Improved Poisons",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
    },
    "talentNote": "Invest point into Improved Poisons (1/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "42": {
    "title": "Improved Poisons (2/5) & Feralas (Feathermoon Stronghold)",
    "zone": "Feralas (Feathermoon Stronghold)",
    "zoneRange": "40-45",
    "hubs": "Feathermoon Stronghold (Flight Master)",
    "zoneInstructions": "Travel west to Feathermoon Stronghold in Feralas. Pick up 'A New Cloak's Sheen', 'Gordunni Cobalt', and 'The Woodpaw Gnolls'.",
    "talent": {
      "name": "Improved Poisons",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
    },
    "talentNote": "Invest point into Improved Poisons (2/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Vanish (Rank 2)",
      "Garrote (Rank 4)",
      "Kick (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "43": {
    "title": "Improved Poisons (3/5) & Woodpaw Gnoll Camps",
    "zone": "Feralas (Feathermoon Stronghold)",
    "zoneRange": "40-45",
    "hubs": "Feathermoon Stronghold",
    "zoneInstructions": "Clear Woodpaw Gnoll camps in southern Feralas. Pickpocket gnolls for Heavy Lockboxes (skill 175-200).",
    "talent": {
      "name": "Improved Poisons",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
    },
    "talentNote": "Invest point into Improved Poisons (3/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "44": {
    "title": "Improved Poisons (4/5) & The Hinterlands (Aerie Peak)",
    "zone": "The Hinterlands (Aerie Peak)",
    "zoneRange": "40-45",
    "hubs": "Aerie Peak (Flight Master)",
    "zoneInstructions": "Fly to Southshore and ride into The Hinterlands. Claim Aerie Peak Flight Path. Complete 'Cannibalistic Cousins' and 'Message to the Wildhammer'.",
    "talent": {
      "name": "Improved Poisons",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
    },
    "talentNote": "Invest point into Improved Poisons (4/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sinister Strike (Rank 7)",
      "Instant Poison (Rank 4)",
      "Mind-numbing Poison (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "45": {
    "title": "IMPROVED POISONS (5/5) & Fast Off-Hand Procs!",
    "zone": "Tanaris (Zul'Farrak) & Desolace (Maraudon)",
    "zoneRange": "45-50",
    "hubs": "Gadgetzan, Nijel's Point",
    "zoneInstructions": "Complete Zul'Farrak and Maraudon questlines while hunting for JULIE'S DAGGER (Speed 1.30, Haste proc) on the AH/world drops — its ultra-fast speed triggers Improved Poisons non-stop!",
    "talent": {
      "name": "Improved Poisons",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
    },
    "talentNote": "Invest point into Improved Poisons (5/5) in ASSASSINATION for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": [
      {
        "name": "Julie's Dagger",
        "quality": "rare",
        "source": "World Drop / Auction House",
        "stats": "38.2 DPS, Speed 1.30, Chance: Haste",
        "tip": "⚡ Ultra-fast 1.30 speed off-hand dagger — insane Instant/Deadly Poison procs!"
      }
    ]
  },
  "46": {
    "title": "Improved Sinister Strike (1/2) & Searing Gorge",
    "zone": "Searing Gorge (Thorium Point)",
    "zoneRange": "45-50",
    "hubs": "Thorium Point (Flight Master)",
    "zoneInstructions": "MAX MALICE! +5% Critical Strike chance with all attacks and abilities! Travel to Searing Gorge and clear Dark Iron Dwarves and Golems at the Cauldron.",
    "talent": {
      "name": "Improved Sinister Strike",
      "rank": "1/2",
      "tree": "combat",
      "why": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy for face-to-face backup)."
    },
    "talentNote": "Invest point into Improved Sinister Strike (1/2) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Deadly Poison (Rank 3)",
      "Rupture (Rank 3)",
      "Feint (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "47": {
    "title": "Improved Sinister Strike (2/2) & Tanaris South Dunes",
    "zone": "Tanaris (Southbreak Shore & Thistleshrub)",
    "zoneRange": "45-50",
    "hubs": "Gadgetzan",
    "zoneInstructions": "Clear south Tanaris. Complete 'Tooga's Quest' and pirate camps. Pickpocket southsea pirates for Mageweave and lockboxes.",
    "talent": {
      "name": "Improved Sinister Strike",
      "rank": "2/2",
      "tree": "combat",
      "why": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy for face-to-face backup)."
    },
    "talentNote": "Invest point into Improved Sinister Strike (2/2) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "48": {
    "title": "Improved Gouge (1/3) & Blasted Lands Initiation",
    "zone": "Blasted Lands (Nethergarde Keep)",
    "zoneRange": "45-50",
    "hubs": "Nethergarde Keep, Aerie Peak",
    "zoneInstructions": "Head to the Blasted Lands. Complete 'A Boar's Vitality', 'Snickerfang Jowls', and 'The Decisive Strife' for permanent +25 Agility stat food buffs!",
    "talent": {
      "name": "Improved Gouge",
      "rank": "1/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec (5.5s total) for easy walk-behind Backstabs and First Aid resets."
    },
    "talentNote": "Invest point into Improved Gouge (1/3) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Eviscerate (Rank 7)",
      "Ambush (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": [
      {
        "name": "Shadowblade",
        "quality": "epic",
        "source": "World Drop / Auction House",
        "stats": "39.2 DPS, Speed 1.40, Chance: 120 Shadow",
        "tip": "👑 Epic dagger upgrade if found on AH!"
      }
    ]
  },
  "49": {
    "title": "Improved Gouge (2/3) & Un'Goro Crater Descent",
    "zone": "Un'Goro Crater (Marshal's Stand / Alliance Camp)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand (Un'Goro Crater)",
    "zoneInstructions": "Descend into Un'Goro Crater! Grab all quests: 'Lurking Prowlers', 'Alien Ecology', 'Super Sticky', and 'It's a Secret to Everybody'. Dinos give massive XP!",
    "talent": {
      "name": "Improved Gouge",
      "rank": "2/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec (5.5s total) for easy walk-behind Backstabs and First Aid resets."
    },
    "talentNote": "Invest point into Improved Gouge (2/3) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": [
      {
        "name": "Blackstone Ring",
        "quality": "rare",
        "source": "Princess Theradras (Maraudon)",
        "stats": "+6 Stamina, +20 Attack Power, +1% Hit",
        "tip": "BiS leveling ring!"
      }
    ]
  },
  "50": {
    "title": "Improved Gouge (3/3) — 5.5s Gouge -> Backstab!",
    "zone": "Un'Goro Crater (Golakka Hot Springs)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand",
    "zoneInstructions": "ROTATIONAL BREAKTHROUGH! Learn RELENTLESS STRIKES! Your finishing moves have a 20% chance per combo point to restore 25 ENERGY! When executing a 5-point Eviscerate or Slice and Dice, you have a 100% GUARANTEED CHANCE TO GET 25 ENERGY BACK INSTANTLY! Combined with Ruthlessness, finishers are practically free!",
    "talent": {
      "name": "Improved Gouge",
      "rank": "3/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec (5.5s total) for easy walk-behind Backstabs and First Aid resets."
    },
    "talentNote": "Invest point into Improved Gouge (3/3) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Kidney Shot (Rank 2)",
      "Crippling Poison (Rank 2)",
      "Garrote (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "51": {
    "title": "Precision (1/5) & Tar Pits Beast Hunting",
    "zone": "Un'Goro Crater (Tar Pits)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand",
    "zoneInstructions": "Clear Stegodons, Pterodactyls, and Tar Beasts. Turn in 'Volcanic Activity' and 'Chasing A-Me 01'.",
    "talent": {
      "name": "Precision",
      "rank": "1/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
    },
    "talentNote": "Invest point into Precision (1/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Use a slow high-damage MH Dagger (Gut Ripper / Shadowblade) + fast 1.30-1.50 OH Dagger (Julie's Dagger) for maximum poison procs!",
    "dungeonGear": []
  },
  "52": {
    "title": "Barman Shanker Prep & Felwood (Emerald Sanctuary)",
    "zone": "Felwood (Emerald Sanctuary)",
    "zoneRange": "50-55",
    "hubs": "Emerald Sanctuary, Talonbranch Glade",
    "zoneInstructions": "Travel north into the tainted forests of Felwood. Claim Emerald Sanctuary and Talonbranch Glade Flight Paths. Complete 'Forces of Jaedenar' and 'Cleansing Felwood'.",
    "talent": {
      "name": "Precision",
      "rank": "2/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
    },
    "talentNote": "Invest point into Precision (2/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Shank (Rank 3)",
      "Sinister Strike (Rank 8)",
      "Instant Poison (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": [
      {
        "name": "Barman Shanker",
        "quality": "rare",
        "source": "Plugger Spazzring (BRD)",
        "stats": "41.5 DPS, Speed 2.00, Chance: 100 Bleed",
        "tip": "👑 THE KING OF PRE-RAID BACKSTAB/AMBUSH DAGGERS! Slow 2.00 speed hits like a truck!"
      }
    ]
  },
  "53": {
    "title": "Precision (3/5) & Jaedenar Shadow Hold",
    "zone": "Felwood (Jaedenar)",
    "zoneRange": "50-55",
    "hubs": "Emerald Sanctuary, Talonbranch Glade",
    "zoneInstructions": "Infiltrate Shadow Hold in Jaedenar. Clear Shadow Council warlocks and cultists. Kick demonic summoners.",
    "talent": {
      "name": "Precision",
      "rank": "3/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
    },
    "talentNote": "Invest point into Precision (3/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": []
  },
  "54": {
    "title": "Precision (4/5) & Western Plaguelands (Chillwind Camp)",
    "zone": "Western Plaguelands (Chillwind Camp)",
    "zoneRange": "50-55",
    "hubs": "Chillwind Camp (Flight Master)",
    "zoneInstructions": "Fly to Southshore and ride north into Chillwind Camp! Accept Cauldron quests: 'Target: Felstone Field', 'Target: Dalson's Tears', and 'A Plague Upon Thee'. Clear Sorrow Hill and Sorrow Hill crypts.",
    "talent": {
      "name": "Precision",
      "rank": "4/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
    },
    "talentNote": "Invest point into Precision (4/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Deadly Poison (Rank 4)",
      "Wound Poison (Rank 2)",
      "Rupture (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": []
  },
  "55": {
    "title": "PRECISION (5/5) +5% Hit & Sunken Temple / BRD",
    "zone": "Winterspring (Everlook)",
    "zoneRange": "55-60",
    "hubs": "Everlook (Flight Master, Goblin Town)",
    "zoneInstructions": "Pass through Timbermaw Tunnel into Winterspring! Secure Everlook Flight Path. Complete 'Winterfall Intruders' and 'Frostsaber Provisions'. Farm Winterfall Ursa and Shaman for Firewater.",
    "talent": {
      "name": "Precision",
      "rank": "5/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
    },
    "talentNote": "Invest point into Precision (5/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": []
  },
  "56": {
    "title": "Dagger Specialization (1/5) & Eastern Plaguelands",
    "zone": "Eastern Plaguelands (Light's Hope Chapel)",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel (Flight Master)",
    "zoneInstructions": "Ride east into Eastern Plaguelands. Secure Light's Hope Chapel Flight Path. Complete 'The Restless Souls', 'Carrion Grub Apocalypse', and 'Zaeldron's Head'.",
    "talent": {
      "name": "Dagger Specialization",
      "rank": "1/5",
      "tree": "combat",
      "why": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
    },
    "talentNote": "Invest point into Dagger Specialization (1/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Eviscerate (Rank 8)",
      "Ambush (Rank 5)",
      "Kick (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": []
  },
  "57": {
    "title": "Dagger Specialization (2/5) & Distracting Dagger Quest",
    "zone": "Western Plaguelands (Scholomance / Caer Darrow)",
    "zoneRange": "55-60",
    "hubs": "Chillwind Camp, Caer Darrow",
    "zoneInstructions": "Run Dire Maul West (Prince Tortheldrin) for DISTRACTING DAGGER (Speed 1.30, +6 Dagger Skill) and Stratholme (Baron Rivendare) for BONESCRAPER (Speed 1.40, +30 AP) — premier pre-raid off-hand daggers!",
    "talent": {
      "name": "Dagger Specialization",
      "rank": "2/5",
      "tree": "combat",
      "why": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
    },
    "talentNote": "Invest point into Dagger Specialization (2/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": [
      {
        "name": "Bonescraper",
        "quality": "rare",
        "source": "Baron Rivendare (Stratholme)",
        "stats": "40.0 DPS, Speed 1.40, +30 Attack Power",
        "tip": "⭐ Premier +30 AP fast off-hand dagger!"
      },
      {
        "name": "Distracting Dagger",
        "quality": "rare",
        "source": "Prince Tortheldrin (Dire Maul West)",
        "stats": "40.0 DPS, Speed 1.30, +6 Dagger Skill",
        "tip": "👑 +6 Dagger Skill + 1.30 speed BiS off-hand!"
      }
    ]
  },
  "58": {
    "title": "Dagger Specialization (3/5) & Blackrock Depths",
    "zone": "Blackrock Depths (BRD)",
    "zoneRange": "55-60",
    "hubs": "Thorium Point, Morgan's Vigil",
    "zoneInstructions": "Start running Blackrock Depths! Clear the Ring of Law, General Angerforge, and Emperor Dagran Thaurissan. Target: Hand of Justice (+20 AP, 2% extra attack chance!). Complete Onyxia attunement chain.",
    "talent": {
      "name": "Dagger Specialization",
      "rank": "3/5",
      "tree": "combat",
      "why": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
    },
    "talentNote": "Invest point into Dagger Specialization (3/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sprint (Rank 3)",
      "Instant Poison (Rank 6)",
      "Garrote (Rank 6)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": [
      {
        "name": "Heartseeker",
        "quality": "rare",
        "source": "Blacksmithing (300) / Auction House",
        "stats": "42.3 DPS, Speed 1.70, +4 Str, +1% Crit",
        "tip": "🔥 Crafted BiS crit dagger for Seal Fate!"
      }
    ]
  },
  "59": {
    "title": "Dagger Specialization (4/5) & Final Push to 60!",
    "zone": "Stratholme & Scholomance",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel",
    "zoneInstructions": "Final level before 60! Run Stratholme Live and Undead sides for Cape of the Black Baron (+15 Agi, +20 AP) and Shadowcraft Armor pieces. Turn in all high-level dungeon quests.",
    "talent": {
      "name": "Dagger Specialization",
      "rank": "4/5",
      "tree": "combat",
      "why": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
    },
    "talentNote": "Invest point into Dagger Specialization (4/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": [
      {
        "name": "Cape of the Black Baron",
        "quality": "rare",
        "source": "Baron Rivendare (Stratholme)",
        "stats": "+15 Agility, +20 Attack Power",
        "tip": "BiS rogue cloak!"
      }
    ]
  },
  "60": {
    "title": "LEVEL 60 — RAID-READY ASSASSINATION DOUBLE-DAGGER ROGUE!",
    "zone": "Stormwind / Ironforge / Blackrock Spire / Stratholme",
    "zoneRange": "60",
    "hubs": "Stormwind (SI:7), Ironforge",
    "zoneInstructions": "CONGRATULATIONS! You have conquered Classic WoW and reached Level 60 as an Assassination Double-Dagger Rogue! 1) Train max rank abilities: Backstab Rank 8, Ambush Rank 6, Eviscerate Rank 8, Instant Poison VI. 2) Equip Barman Shanker / Heartseeker (Main Hand) and Distracting Dagger / Bonescraper (Off-Hand). 3) Complete Devilsaur 2-piece set (+2% Hit, +74 AP!). 4) Get attuned for Molten Core and Onyxia's Lair!",
    "talent": {
      "name": "Dagger Specialization",
      "rank": "5/5",
      "tree": "combat",
      "why": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
    },
    "talentNote": "Invest point into Dagger Specialization (5/5) in COMBAT for Double-Dagger burst and poison synergy.",
    "trainerTrain": [
      "Sinister Strike (Rank 9)",
      "Eviscerate (Rank 9)",
      "Deadly Poison (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush (crit grants 2+ CP with Seal Fate!) -> keep Slice and Dice active 100%",
      "Gouge (5.5s with Improved Gouge) -> walk behind -> Backstab (huge Seal Fate + Lethality crits!) + weave Shank",
      "Use Cold Blood + 5-CP Eviscerate (refunds 25 energy via Relentless Strikes!) -> Instant/Deadly Poison on double daggers!"
    ],
    "gearTip": "Aim for Barman Shanker (2.00 slow MH) + Distracting Dagger / Bonescraper (1.30-1.40 fast OH) + Devilsaur 2-piece!",
    "dungeonGear": [
      {
        "name": "Devilsaur Leggings",
        "quality": "rare",
        "source": "Crafted via Leatherworking (300)",
        "stats": "+12 Stamina, +46 AP, +1% Crit, 2pc: +2% Hit",
        "tip": "👑 Mandatory pre-raid physical DPS armor!"
      },
      {
        "name": "Devilsaur Gauntlets",
        "quality": "rare",
        "source": "Crafted via Leatherworking (290)",
        "stats": "+9 Stamina, +28 AP, +1% Crit, 2pc: +2% Hit",
        "tip": "👑 Mandatory pre-raid physical DPS gloves!"
      }
    ]
  }
};

const ROGUE_TALENTS_CONFIG = [
  {
    "id": "remorseless_attacks",
    "name": "Remorseless Attacks",
    "max": 2,
    "tree": "assassination",
    "icon": "💀",
    "desc": "After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush."
  },
  {
    "id": "malice",
    "name": "Malice",
    "max": 5,
    "tree": "assassination",
    "icon": "🗡️",
    "desc": "Increases your critical strike chance by 1% to 5%."
  },
  {
    "id": "ruthlessness",
    "name": "Ruthlessness",
    "max": 3,
    "tree": "assassination",
    "icon": "🩸",
    "desc": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
  },
  {
    "id": "murder",
    "name": "Murder",
    "max": 2,
    "tree": "assassination",
    "icon": "🗡️",
    "desc": "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin."
  },
  {
    "id": "improved_slice_and_dice",
    "name": "Improved Slice and Dice",
    "max": 3,
    "tree": "assassination",
    "icon": "⚔️",
    "desc": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
  },
  {
    "id": "relentless_strikes",
    "name": "Relentless Strikes",
    "max": 1,
    "tree": "assassination",
    "icon": "⚡",
    "desc": "Your finishing moves have a 20% chance per combo point to restore 25 energy (100% on a 5-CP finisher!)."
  },
  {
    "id": "lethality",
    "name": "Lethality",
    "max": 5,
    "tree": "assassination",
    "icon": "💀",
    "desc": "Increases the critical strike damage bonus of your Backstab, Sinister Strike, and Gouge by 6% to 30%."
  },
  {
    "id": "vile_poisons",
    "name": "Vile Poisons",
    "max": 5,
    "tree": "assassination",
    "icon": "☠️",
    "desc": "Increases the damage dealt by your poisons by 4% to 20% and gives your poisons 8% to 40% dispel resistance."
  },
  {
    "id": "improved_poisons",
    "name": "Improved Poisons",
    "max": 5,
    "tree": "assassination",
    "icon": "🧪",
    "desc": "Increases the chance to apply poisons to your target by 2% to 10% (huge for fast Double Daggers!)."
  },
  {
    "id": "cold_blood",
    "name": "Cold Blood",
    "max": 1,
    "tree": "assassination",
    "icon": "❄️",
    "desc": "When activated, increases the critical strike chance of your next Sinister Strike, Backstab, Ambush, or Eviscerate by 100% (3 min cooldown)."
  },
  {
    "id": "seal_fate",
    "name": "Seal Fate",
    "max": 5,
    "tree": "assassination",
    "icon": "🔥",
    "desc": "Your critical strikes from abilities that add combo points (Ambush, Backstab, Sinister Strike) have a 20% to 100% chance to add an additional combo point!"
  },
  {
    "id": "vigor",
    "name": "Vigor",
    "max": 1,
    "tree": "assassination",
    "icon": "⚡",
    "desc": "Increases your maximum Energy by 10 (110 Max Energy for effortless Ambush -> Backstab openers!)."
  },
  {
    "id": "improved_sinister_strike",
    "name": "Improved Sinister Strike",
    "max": 2,
    "tree": "combat",
    "icon": "⚔️",
    "desc": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy for face-to-face backup)."
  },
  {
    "id": "improved_gouge",
    "name": "Improved Gouge",
    "max": 3,
    "tree": "combat",
    "icon": "💫",
    "desc": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec (5.5s total) for easy walk-behind Backstabs and First Aid resets."
  },
  {
    "id": "precision",
    "name": "Precision",
    "max": 5,
    "tree": "combat",
    "icon": "🎯",
    "desc": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow and dual-wield dagger misses."
  },
  {
    "id": "dagger_specialization",
    "name": "Dagger Specialization",
    "max": 5,
    "tree": "combat",
    "icon": "🗡️",
    "desc": "Increases your chance to get a critical strike with Daggers by 1% to 5% (stacks with Malice & Seal Fate!)."
  },
  {
    "id": "dual_wield_specialization",
    "name": "Dual Wield Specialization",
    "max": 5,
    "tree": "combat",
    "icon": "🗡️",
    "desc": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
  },
  {
    "id": "master_of_deception",
    "name": "Master of Deception",
    "max": 5,
    "tree": "subtlety",
    "icon": "🥷",
    "desc": "Reduces the chance enemies have to detect you while in Stealth."
  },
  {
    "id": "opportunity",
    "name": "Opportunity",
    "max": 5,
    "tree": "subtlety",
    "icon": "🎯",
    "desc": "Increases the damage dealt when striking from behind with Backstab, Garrote, or Ambush by 4% to 20%."
  },
  {
    "id": "elusiveness",
    "name": "Elusiveness",
    "max": 2,
    "tree": "subtlety",
    "icon": "👟",
    "desc": "Reduces the cooldown of your Evasion, Vanish, and Blind abilities by 45s / 90s."
  },
  {
    "id": "camouflage",
    "name": "Camouflage",
    "max": 5,
    "tree": "subtlety",
    "icon": "🍃",
    "desc": "Increases your speed while stealthed by 3% to 15% and reduces the cooldown of Stealth by 1s to 5s."
  }
];

const ROGUE_TALENT_ORDER = [
  "remorseless_attacks",
  "remorseless_attacks",
  "malice",
  "malice",
  "malice",
  "malice",
  "malice",
  "ruthlessness",
  "ruthlessness",
  "ruthlessness",
  "murder",
  "murder",
  "improved_slice_and_dice",
  "improved_slice_and_dice",
  "improved_slice_and_dice",
  "relentless_strikes",
  "lethality",
  "lethality",
  "lethality",
  "lethality",
  "lethality",
  "vile_poisons",
  "vile_poisons",
  "vile_poisons",
  "cold_blood",
  "seal_fate",
  "seal_fate",
  "seal_fate",
  "seal_fate",
  "seal_fate",
  "vigor",
  "improved_poisons",
  "improved_poisons",
  "improved_poisons",
  "improved_poisons",
  "improved_poisons",
  "improved_sinister_strike",
  "improved_sinister_strike",
  "improved_gouge",
  "improved_gouge",
  "improved_gouge",
  "precision",
  "precision",
  "precision",
  "precision",
  "precision",
  "dagger_specialization",
  "dagger_specialization",
  "dagger_specialization",
  "dagger_specialization",
  "dagger_specialization"
];

if (typeof window !== "undefined") {
  window.ROGUE_LEVEL_DATA = ROGUE_LEVEL_DATA;
  window.ROGUE_TALENTS_CONFIG = ROGUE_TALENTS_CONFIG;
  window.ROGUE_TALENT_ORDER = ROGUE_TALENT_ORDER;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ROGUE_LEVEL_DATA, ROGUE_TALENTS_CONFIG, ROGUE_TALENT_ORDER };
}
