/**
 * WoW Forever - Alliance Rogue Leveling Codex (1-60)
 * Optimal Solo Leveling: Combat Swords / Daggers
 * Tailored for Peppeppettie (Gnome Rogue) and all Alliance Rogues.
 * Comprehensive quest routes, talent paths, trainer spells, rotations, and gear upgrades.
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
      "Walk up behind target",
      "Sinister Strike twice to build 2 Combo Points",
      "Eviscerate to finish mob",
      "Use Cannibalize (Undead racial) on humanoids/undead corpses to restore 7% max health every 2 sec for 10 sec!"
    ],
    "gearTip": "Equip any dropped daggers or one-handed swords. Agility increases Attack Power, Crit, and Dodge.",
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
      "Sinister Strike -> Sinister Strike -> Eviscerate."
    ],
    "gearTip": "Always Cannibalize corpses between pulls to eliminate eating downtime.",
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
      "Sinister Strike x3 -> Eviscerate."
    ],
    "gearTip": "Start Skinning beasts if training skinning, or hold leather scraps.",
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
      "Enter Stealth -> Creep behind mob",
      "Pickpocket for free copper and lockboxes before attacking!",
      "Open with Sinister Strike -> Build combo points",
      "If health drops: Gouge (4 sec stun) -> Step back -> Apply First Aid bandage -> Re-engage!"
    ],
    "gearTip": "Always Pickpocket humanoids before opening attack for extra money and potions.",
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
      "Stealth -> Pickpocket -> Sinister Strike x3 -> Eviscerate."
    ],
    "gearTip": "Sell trash grays in Goldshire and buy starter 6-slot bags.",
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
      "Stealth -> Pickpocket -> Sinister Strike Rank 2",
      "Pop Evasion whenever you pull 2+ mobs (+50% dodge keeps you alive!)",
      "Finish with Eviscerate"
    ],
    "gearTip": "Look for leather armor with Agility and Strength.",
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
      "Sinister Strike x3 -> Eviscerate. Use Cannibalize between pulls."
    ],
    "gearTip": "Check corpse drops for green leather boots and gloves.",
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
      "Sinister Strike x3 -> Eviscerate Rank 2. Use Sprint to close distance."
    ],
    "gearTip": "Fine Longbow or Thrown weapon for pulling single mobs safely.",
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
      "Stealth -> Open with Sinister Strike -> Eviscerate -> Cannibalize."
    ],
    "gearTip": "Prepare a secondary one-handed weapon in your bags for Dual Wielding at 10.",
    "dungeonGear": []
  },
  "10": {
    "title": "Dual Wielding & Slice and Dice!",
    "zone": "Westfall / Loch Modan",
    "zoneRange": "10-15",
    "hubs": "Sentinel Hill, Thelsamar",
    "zoneInstructions": "Train Dual Wielding, Sprint (Rank 1), and Slice and Dice (Rank 1)! Pick up 'Westfall Stew' and 'Goretusk Liver Pie' in Westfall.",
    "talent": {
      "name": "Improved Sinister Strike",
      "rank": "1/2",
      "tree": "combat",
      "why": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy!)."
    },
    "talentNote": "Huge chain-pulling burst. Chaining mobs back-to-back yields constant crits.",
    "trainerTrain": [
      "Sprint (Rank 1)",
      "Slice and Dice (Rank 1)",
      "Sap (Rank 1)",
      "Dual Wield"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open with Sinister Strike",
      "Build 1-2 Combo Points -> CAST SLICE AND DICE (+20% Attack Speed!)",
      "Spam Sinister Strike with fast off-hand attacks shredding mob",
      "Finish with Eviscerate -> Remorseless Attacks procs for next mob!"
    ],
    "gearTip": "Equip your highest damage weapon in Main Hand (slow is best for Sinister Strike), and fastest weapon in Off-Hand.",
    "dungeonGear": [
      {
        "name": "Forsaken Dagger",
        "quality": "uncommon",
        "source": "Elwynn Forest Quest",
        "stats": "14-26 Damage, 11.1 DPS, Speed 1.80",
        "tip": "Great early leveling weapon!"
      }
    ]
  },
  "11": {
    "title": "Westfall Harvest Golems & Defias",
    "zone": "Westfall",
    "zoneRange": "10-16",
    "hubs": "Sentinel Hill, Moonbrook",
    "zoneInstructions": "Keep Slice and Dice (+20% attack speed) active 100% of the time! Farm Defias Trappers and Harvest Watchers in Westfall.",
    "talent": {
      "name": "Improved Sinister Strike",
      "rank": "2/2",
      "tree": "combat",
      "why": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy!)."
    },
    "talentNote": "Chain pulls are insanely fast. Kill mob -> Run to next -> Instant 40% crit!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull with +40% Crit Sinister Strike opener!",
      "Slice and Dice at 1-2 CP -> Sinister Strike to death -> Chain next mob!"
    ],
    "gearTip": "Keep dual weapons updated. Black Wolf Bracers (+2 Agility).",
    "dungeonGear": []
  },
  "12": {
    "title": "People's Militia & Kick",
    "zone": "Westfall",
    "zoneRange": "11-16",
    "hubs": "Sentinel Hill",
    "zoneInstructions": "Train Kick (Rank 1) to interrupt Defias Pillager Fireballs! Complete 'The People's Militia' chain.",
    "talent": {
      "name": "Improved Gouge",
      "rank": "1/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer First Aid bandage resets."
    },
    "talentNote": "Transition into the Combat tree for unmatched sustained physical DPS.",
    "trainerTrain": [
      "Kick (Rank 1)",
      "Gouge (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Sinister Strike -> Kick enemy spell casts -> Slice and Dice -> Eviscerate."
    ],
    "gearTip": "Grassland Pants (+4 Agility, +3 Stamina).",
    "dungeonGear": []
  },
  "13": {
    "title": "Murloc Coast & Westfall Quests",
    "zone": "Westfall",
    "zoneRange": "12-17",
    "hubs": "Sentinel Hill",
    "zoneInstructions": "Clear 'Patrolling Westfall' and 'Keeper of the Flame' along the Longshore coast.",
    "talent": {
      "name": "Improved Gouge",
      "rank": "2/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer First Aid bandage resets."
    },
    "talentNote": "The single most important energy reduction talent in the game for leveling.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with 40-energy Sinister Strike (40 energy via Improved Sinister Strike!)",
      "Immediate 2nd Sinister Strike",
      "Slice and Dice -> Spam Sinister Strike -> Eviscerate!"
    ],
    "gearTip": "⭐ BEHOLDER'S EYE: 14-26 Damage, Speed 1.80, +2 Agi, +1 Stam. Equipped on Phana!",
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
    "title": "Gouge Mastery & Deadmines Prep",
    "zone": "Westfall",
    "zoneRange": "13-18",
    "hubs": "Sentinel Hill, Stormwind",
    "zoneInstructions": "With Improved Gouge (3/3), Gouge gives you a full 5.5s window to step back and First Aid Bandage during tough fights!",
    "talent": {
      "name": "Improved Gouge",
      "rank": "3/3",
      "tree": "combat",
      "why": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer First Aid bandage resets."
    },
    "talentNote": "Parrying avoids 100% of physical damage and resets swing timer.",
    "trainerTrain": [
      "Sinister Strike (Rank 3)",
      "Garrote (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Garrote opener on high-armor mobs -> Slice and Dice -> Sinister Strike."
    ],
    "gearTip": "Troll's Sweatcloth (+3 Stamina, +2 Spirit).",
    "dungeonGear": []
  },
  "15": {
    "title": "Redridge Mountains Transition",
    "zone": "Redridge Mountains",
    "zoneRange": "15-20",
    "hubs": "Lakeshire",
    "zoneInstructions": "Head east from Elwynn into Redridge Mountains (Lakeshire). Pick up 'Encroaching Gnolls' and 'A Free Lunch'.",
    "talent": {
      "name": "Deflection",
      "rank": "1/5",
      "tree": "combat",
      "why": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
    },
    "talentNote": "Every parry prevents incoming damage.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "40-energy Sinister Strike -> Slice and Dice -> Sinister Strike spam."
    ],
    "gearTip": "⭐ GRIZZLY JERKIN: 88 Armor, +6 Strength (+12 AP), +5 Stamina. Equipped on Phana!",
    "dungeonGear": []
  },
  "16": {
    "title": "Lockpicking Mastery (Alther's Mill)",
    "zone": "Redridge Mountains",
    "zoneRange": "15-20",
    "hubs": "Lakeshire",
    "zoneInstructions": "Train Lockpicking at Stormwind SI:7 and practice on the locked chests at Alther's Mill in northern Redridge!",
    "talent": {
      "name": "Deflection",
      "rank": "2/5",
      "tree": "combat",
      "why": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
    },
    "talentNote": "Lockpicking lets you open locked strongboxes, footlockers, and dungeon doors.",
    "trainerTrain": [
      "Feint (Rank 1)",
      "Eviscerate (Rank 3)",
      "Pick Lock (Quest/Trainer)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Sinister Strike x2 -> Slice and Dice -> Sinister Strike -> Eviscerate."
    ],
    "gearTip": "Keep Thieves' Tools in your inventory at all times to pick lockboxes.",
    "dungeonGear": []
  },
  "17": {
    "title": "Deadmines & Blackrock Orcs",
    "zone": "Westfall / Redridge",
    "zoneRange": "16-20",
    "hubs": "Sentinel Hill, Lakeshire",
    "zoneInstructions": "Run Deadmines for Cruel Barb / Blackened Defias Armor, or farm Redridge gnolls for fast solo XP.",
    "talent": {
      "name": "Deflection",
      "rank": "3/5",
      "tree": "combat",
      "why": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
    },
    "talentNote": "Phana's current progression level. Riposte unlocks at Level 19!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with Remorseless Attacks (+40% Crit Sinister Strike!)",
      "Pop Slice and Dice at 1-2 Combo Points",
      "Keep Slice and Dice active 100% of the time",
      "Use Gouge + First Aid bandage if health dips below 50%"
    ],
    "gearTip": "Current gear: Beholder's Eye dagger, Fine Longbow, Grizzly Jerkin, Grizzly Cape, Grassland Pants, Black Wolf Bracers, Troll's Sweatcloth.",
    "dungeonGear": [
      {
        "name": "Thief's Blade",
        "quality": "uncommon",
        "source": "World Drop / AH",
        "stats": "21-39 Dmg, 16.5 DPS, Speed 2.20, +3 Agi, +2 Str",
        "tip": "Superb Combat sword upgrade!"
      }
    ]
  },
  "18": {
    "title": "Redridge Canyon & Bellygrub",
    "zone": "Redridge Mountains",
    "zoneRange": "17-22",
    "hubs": "Lakeshire",
    "zoneInstructions": "Complete 'Redridge Goulash' and 'Messenger to Stormwind'. Upgrade your main-hand sword on the Auction House or from quests.",
    "talent": {
      "name": "Deflection",
      "rank": "4/5",
      "tree": "combat",
      "why": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
    },
    "talentNote": "Riposte unlocks on your next level ding!",
    "trainerTrain": [
      "Ambush (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Stealth -> Ambush opener with Beholder's Eye dagger (massive chunk damage!)",
      "Slice and Dice -> Sinister Strike spam -> Eviscerate"
    ],
    "gearTip": "Leggings of the Fang (+9 Agility, +4 Strength) from Wailing Caverns.",
    "dungeonGear": [
      {
        "name": "Leggings of the Fang",
        "quality": "rare",
        "source": "Lord Cobrahn (WC)",
        "stats": "+9 Agility, +4 Strength",
        "tip": "🔥 Best leveling legs in the 18-30 bracket!"
      }
    ]
  },
  "19": {
    "title": "Duskwood / Wetlands Entry",
    "zone": "Redridge / Wetlands",
    "zoneRange": "18-24",
    "hubs": "Lakeshire, Menethil Harbor",
    "zoneInstructions": "Finish Redridge quests or fly to Menethil Harbor (Wetlands) for dense solo quests.",
    "talent": {
      "name": "Deflection",
      "rank": "5/5",
      "tree": "combat",
      "why": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
    },
    "talentNote": "Bind Riposte to an easily reachable key (e.g. 'F' or 'Q'). Press it immediately whenever you parry!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with Sinister Strike",
      "Slice and Dice for +20% attack speed",
      "Watch for Parry -> HIT RIPOSTE IMMEDIATELY (10 energy for 150% dmg + disarm!)",
      "Finish with Eviscerate"
    ],
    "gearTip": "Shadowfang (SFK drop) or Thief's Blade in Main Hand.",
    "dungeonGear": [
      {
        "name": "Shadowfang",
        "quality": "epic",
        "source": "Shadowfang Keep Drop",
        "stats": "18.1 DPS, Speed 1.90, Proc: 30 Shadow Damage",
        "tip": "The legendary rogue one-hander."
      }
    ]
  },
  "20": {
    "title": "Klaven's Tower (SI:7 Poisons!) & Riposte",
    "zone": "Westfall / Stormwind (SI:7)",
    "zoneRange": "20-25",
    "hubs": "Stormwind SI:7, Sentinel Hill",
    "zoneInstructions": "CRUCIAL LEVEL 20! Visit Mathias Shaw at Stormwind SI:7 for 'Klaven's Tower' (unlocks Poisons & Thistle Tea!). Train Riposte!",
    "talent": {
      "name": "Riposte",
      "rank": "1/1",
      "tree": "combat",
      "why": "A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy."
    },
    "talentNote": "Dual wield hit penalty is reduced. Working toward +5% hit chance.",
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
      "Coat both blades with Instant Poison (stacks with sharpening stones in WoW Forever!)",
      "Sinister Strike -> keep Slice and Dice (+20-30% haste) active 100%",
      "Hit Riposte the instant you Parry for huge cheap damage + 6s Disarm! Combo points stick across target swaps."
    ],
    "gearTip": "Always carry 1-2 vials of Thistle Tea for emergency 100 energy bursts.",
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
    "title": "Wetlands Crocolisks & Gnoll Camps",
    "zone": "Wetlands",
    "zoneRange": "20-25",
    "hubs": "Menethil Harbor",
    "zoneInstructions": "Keep Instant Poison coated on both weapons! Clear 'Claws from the Deep' and 'Young Crocolisk Skins' in Wetlands.",
    "talent": {
      "name": "Precision",
      "rank": "1/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
    },
    "talentNote": "Fewer missed Sinister Strikes and auto-attacks.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Coat both blades with Instant Poison (stacks with sharpening stones in WoW Forever!)",
      "Sinister Strike -> keep Slice and Dice (+20-30% haste) active 100%",
      "Hit Riposte the instant you Parry for huge cheap damage + 6s Disarm! Combo points stick across target swaps."
    ],
    "gearTip": "Look for 'Of the Tiger' (+Agi, +Str) or 'Of the Monkey' (+Agi, +Stam).",
    "dungeonGear": []
  },
  "22": {
    "title": "Duskwood: Darkshire Hub",
    "zone": "Duskwood",
    "zoneRange": "21-27",
    "hubs": "Darkshire",
    "zoneInstructions": "Head to Darkshire in Duskwood. Pick up 'The Legend of Stalvan', 'Raven Hill', and 'Wolves at Our Heels'.",
    "talent": {
      "name": "Precision",
      "rank": "2/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
    },
    "talentNote": "Hit chance continues scaling.",
    "trainerTrain": [
      "Vanish (Rank 1)",
      "Sinister Strike (Rank 4)",
      "Garrote (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Coat both blades with Instant Poison (stacks with sharpening stones in WoW Forever!)",
      "Sinister Strike -> keep Slice and Dice (+20-30% haste) active 100%",
      "Hit Riposte the instant you Parry for huge cheap damage + 6s Disarm! Combo points stick across target swaps."
    ],
    "gearTip": "Distract stops wandering guards and turns them around for easy stealth openers.",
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
    "title": "Duskwood: Raven Hill Cemetery",
    "zone": "Duskwood",
    "zoneRange": "22-27",
    "hubs": "Darkshire, Raven Hill",
    "zoneInstructions": "Hunt skeletal warriors and ghouls at Raven Hill. Use Riposte on every parry!",
    "talent": {
      "name": "Precision",
      "rank": "3/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
    },
    "talentNote": "Yellow ability attacks will almost never miss same-level mobs.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Coat both blades with Instant Poison (stacks with sharpening stones in WoW Forever!)",
      "Sinister Strike -> keep Slice and Dice (+20-30% haste) active 100%",
      "Hit Riposte the instant you Parry for huge cheap damage + 6s Disarm! Combo points stick across target swaps."
    ],
    "gearTip": "Brawler Gloves (+8 Strength, +7 Stamina).",
    "dungeonGear": []
  },
  "24": {
    "title": "Shank Mastery & Worgen in Duskwood",
    "zone": "Duskwood",
    "zoneRange": "23-28",
    "hubs": "Darkshire",
    "zoneInstructions": "Train Shank (Rank 1) — your new WoW Forever off-hand energy generator! Hunt Nightbane Worgen in central Duskwood.",
    "talent": {
      "name": "Precision",
      "rank": "4/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
    },
    "talentNote": "Yellow attacks are hit-capped for leveling.",
    "trainerTrain": [
      "Shank (Rank 1)",
      "Eviscerate (Rank 4)",
      "Mind-numbing Poison (Rank 1)",
      "Pick Pocket (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Check Southshore vendors for Silk Bandages.",
    "dungeonGear": []
  },
  "25": {
    "title": "Duskwood / Ashenvale Mid-20s Grind",
    "zone": "Duskwood / Ashenvale",
    "zoneRange": "24-29",
    "hubs": "Darkshire, Astranaar",
    "zoneInstructions": "Complete 'Worgen in the Woods' and 'Look To The Stars' in Duskwood, or quest in Astranaar (Ashenvale).",
    "talent": {
      "name": "Precision",
      "rank": "5/5",
      "tree": "combat",
      "why": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
    },
    "talentNote": "Building toward +50% off-hand damage bonus.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Humbert's Helm (Hillsbrad drop) or Engineering goggles.",
    "dungeonGear": [
      {
        "name": "Triprunner Dungarees",
        "quality": "rare",
        "source": "Quest: Rig Wars (Gnomeregan)",
        "stats": "+18 Agility, +6 Stamina, +3 Strength",
        "tip": "👑 God-tier leather pants for the 25-40 bracket!"
      }
    ]
  },
  "26": {
    "title": "Dual Wield Spec (2/5) & Duskwood / Wetlands Quests",
    "zone": "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    "zoneRange": "25-30",
    "hubs": "Darkshire, Menethil Harbor",
    "zoneInstructions": "Complete 'Worgen in the Woods', 'The Legend of Stalvan', and 'The Green Hills of Stranglethorn' prep. Clear Worgen and Undead camps in Duskwood.",
    "talent": {
      "name": "Dual Wield Specialization",
      "rank": "1/5",
      "tree": "combat",
      "why": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
    },
    "talentNote": "Off-hand auto-attacks hit noticeably harder.",
    "trainerTrain": [
      "Cheap Shot (Rank 1)",
      "Rupture (Rank 1)",
      "Kick (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Cheap Shot provides 4 seconds of free damage before mob can touch you.",
    "dungeonGear": []
  },
  "27": {
    "title": "Dual Wield Spec (3/5) & Ashenvale Outpost",
    "zone": "Ashenvale (Astranaar)",
    "zoneRange": "25-30",
    "hubs": "Astranaar (Flight Master)",
    "zoneInstructions": "Head north to Astranaar in Ashenvale. Complete 'Raene's Cleansing' and 'Warsong Supplies'. Watch out for Alliance gankers near Astranaar.",
    "talent": {
      "name": "Dual Wield Specialization",
      "rank": "2/5",
      "tree": "combat",
      "why": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
    },
    "talentNote": "Off-hand damage scaling rapidly.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Astranaar flight path connects to Sentinel Hill / Auberdine and Stormwind / Ironforge.",
    "dungeonGear": []
  },
  "28": {
    "title": "Dual Wield Spec (4/5) & Hillsbrad Syndicate Quests",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "25-30",
    "hubs": "Southshore",
    "zoneInstructions": "Quest from Southshore in Hillsbrad Foothills. Clear Syndicate camps and Hillsbrad Yeti caves for 'Syndicate Assassins', 'Costly Menace', and 'Soothing Turtle Bisque'. Pickpocket Syndicate members for lockboxes.",
    "talent": {
      "name": "Dual Wield Specialization",
      "rank": "3/5",
      "tree": "combat",
      "why": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
    },
    "talentNote": "One point away from full +50% off-hand damage.",
    "trainerTrain": [
      "Instant Poison (Rank 2)",
      "Ambush (Rank 2)",
      "Sinister Strike (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Syndicate lockboxes level Lockpicking to 125-150.",
    "dungeonGear": []
  },
  "29": {
    "title": "+50% OFF-HAND DAMAGE (5/5) & Mirage Raceway Prep",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "25-30",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "MAX DUAL WIELD SPECIALIZATION! Your off-hand weapon now deals a full +50% DAMAGE, completely negating the dual-wield damage reduction! Head east into the salt flats of Mirage Raceway. Level 30 Blade Flurry unlocks on next ding!",
    "talent": {
      "name": "Dual Wield Specialization",
      "rank": "4/5",
      "tree": "combat",
      "why": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
    },
    "talentNote": "Next level is Blade Flurry—the premier multi-target physical cooldown!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Open with Cheap Shot / Sinister Strike -> activate Slice and Dice",
      "Weave Shank (learned at 24) on cooldown for off-hand energy return + extra poison procs!",
      "Press Riposte immediately on Parry -> Eviscerate at 4-5 Combo Points (sticky CP carry over to next mob!)"
    ],
    "gearTip": "Mirage Raceway vendors sell repair and poison reagents.",
    "dungeonGear": []
  },
  "30": {
    "title": "BLADE FLURRY UNLOCKED (1/1) - AOE CLEAVE GOD!",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "COMBAT MASTERSTROKE! Learn BLADE FLURRY! Increases your attack speed by 20% AND causes your attacks to strike an additional nearby enemy for 15 seconds on a 2-minute cooldown! You can now pull 2 mobs at once, pop Blade Flurry + Slice and Dice, and shred both targets simultaneously!",
    "talent": {
      "name": "Blade Flurry",
      "rank": "1/1",
      "tree": "combat",
      "why": "Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec on a 2 min cooldown."
    },
    "talentNote": "Combine Blade Flurry + Evasion to wipe out double pulls effortlessly.",
    "trainerTrain": [
      "Kidney Shot (Rank 1)",
      "Deadly Poison (Rank 1)",
      "Feint (Rank 2)",
      "Gouge (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Tigerstrike Mantle (+8 Agility, +7 Stamina) cloak.",
    "dungeonGear": [
      {
        "name": "Sword of Omen",
        "quality": "rare",
        "source": "Scarlet Monastery Quest",
        "stats": "22.2 DPS, Speed 2.20, +7 Str, +5 Agi",
        "tip": "🔥 Premier quest sword for Combat Rogues!"
      }
    ]
  },
  "31": {
    "title": "Sword Specialization (1/5) & Shimmering Flats Grind",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "The salt flats are a paradise for Combat Rogues! Dense turtles, scorpids, and basilisks with no obstructions. Pop Blade Flurry every 2 minutes and cleave pairs of mobs.",
    "talent": {
      "name": "Hack and Slash",
      "rank": "1/5",
      "tree": "combat",
      "why": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
    },
    "talentNote": "Hack and Slash (1/5) - works with Swords, Axes, Maces, or Daggers in WoW Forever!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Heavy Silk Bandages keep downtime to 0.",
    "dungeonGear": []
  },
  "32": {
    "title": "Sword Specialization (2/5) & Arathi Highlands",
    "zone": "Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Refuge Pointe (Flight Master)",
    "zoneInstructions": "Travel east from Hillsbrad into Arathi Highlands. Secure Refuge Pointe Flight Path. Complete 'Foul Magics', 'The Broken Sigil', and clear Boulderfist Ogres.",
    "talent": {
      "name": "Hack and Slash",
      "rank": "2/5",
      "tree": "combat",
      "why": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
    },
    "talentNote": "Hack and Slash (2/5) - works with Swords, Axes, Maces, or Daggers in WoW Forever!",
    "trainerTrain": [
      "Eviscerate (Rank 5)",
      "Garrote (Rank 3)",
      "Wound Poison (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Refuge Pointe vendors sell level 35+ gear and poison reagents.",
    "dungeonGear": []
  },
  "33": {
    "title": "Sword Specialization (3/5) & Desolace (Nijel's Point)",
    "zone": "Desolace (Nijel's Point)",
    "zoneRange": "30-35",
    "hubs": "Nijel's Point, Nijel's Point",
    "zoneInstructions": "Travel into Desolace. Secure the Nijel's Point flight path. Complete 'Bone Collector' and 'Reagents for Reclaimers Inc.'. Clear Magram centaur camps with Blade Flurry cleave.",
    "talent": {
      "name": "Hack and Slash",
      "rank": "3/5",
      "tree": "combat",
      "why": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
    },
    "talentNote": "Hack and Slash (3/5) - works with Swords, Axes, Maces, or Daggers in WoW Forever!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Centaur ears and bones give great XP turn-ins.",
    "dungeonGear": []
  },
  "34": {
    "title": "BLIND UNLOCKED & Sword Specialization (4/5)",
    "zone": "Stranglethorn Vale (Rebel Camp / Booty Bay)",
    "zoneRange": "30-35",
    "hubs": "Booty Bay / Rebel Camp Base Camp",
    "zoneInstructions": "MAJOR UTILITY MILESTONE! Visit the Rogue Trainer to learn BLIND! Blinds the target for up to 10 seconds (consumes Blinding Powder). Essential for stopping runners, resetting fights, or controlling adds! Take Zeppelin to Rebel Camp / Booty Bay.",
    "talent": {
      "name": "Hack and Slash",
      "rank": "4/5",
      "tree": "combat",
      "why": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
    },
    "talentNote": "Hack and Slash (4/5) - works with Swords, Axes, Maces, or Daggers in WoW Forever!",
    "trainerTrain": [
      "Blind (Rank 1)",
      "Sprint (Rank 2)",
      "Distract (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Always keep 10-20 Blinding Powders in your bags.",
    "dungeonGear": []
  },
  "35": {
    "title": "5% SWORD SPECIALIZATION (5/5) & Nesingwary STV",
    "zone": "Stranglethorn Vale (Nesingwary Expedition)",
    "zoneRange": "35-40",
    "hubs": "Booty Bay / Rebel Camp, Nesingwary's Camp",
    "zoneInstructions": "MAX SWORD SPECIALIZATION! 5% chance on EVERY sword swing to trigger an immediate extra attack! Combined with fast off-hand and Slice and Dice, bonus attacks fly non-stop! Clear Tiger, Panther, and Raptor mastery quests.",
    "talent": {
      "name": "Hack and Slash",
      "rank": "5/5",
      "tree": "combat",
      "why": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
    },
    "talentNote": "Hack and Slash (5/5) - works with Swords, Axes, Maces, or Daggers in WoW Forever!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Check AH for Vanquisher's Sword or Black Menace.",
    "dungeonGear": []
  },
  "36": {
    "title": "Weapon Expertise (1/2) & Badlands (Thelsamar / Thorium Point)",
    "zone": "Badlands (Thelsamar / Thorium Point)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point (Flight Master)",
    "zoneInstructions": "Travel to Thelsamar / Thorium Point in the Badlands. Grab the Flight Path. Pick up 'Badlands Reagents' and 'Mirages'. Kill Coyotes and Lesser Rock Elementals.",
    "talent": {
      "name": "Weapon Expertise",
      "rank": "1/2",
      "tree": "combat",
      "why": "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty."
    },
    "talentNote": "Weapon skill reduces glancing blow penalty against higher-level mobs.",
    "trainerTrain": [
      "Sinister Strike (Rank 6)",
      "Instant Poison (Rank 3)",
      "Rupture (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Slice and Dice Rank 2 duration increased.",
    "dungeonGear": []
  },
  "37": {
    "title": "+5 WEAPON SKILL (2/2) & Dustbelcher Ogres",
    "zone": "Badlands (Dustbelcher Grotto)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point",
    "zoneInstructions": "MAX WEAPON EXPERTISE! +5 Weapon Skill with all weapons! This virtually eliminates glancing blow penalties and reduces mob dodge/parry by 1%. Clear Dustbelcher Ogres.",
    "talent": {
      "name": "Weapon Expertise",
      "rank": "2/2",
      "tree": "combat",
      "why": "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty."
    },
    "talentNote": "Massive mathematical DPS increase in Classic WoW.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Elemental Earth sells for high gold on AH.",
    "dungeonGear": []
  },
  "38": {
    "title": "Aggression (1/3) & Swamp of Sorrows",
    "zone": "Swamp of Sorrows (Nethergarde Keep)",
    "zoneRange": "35-40",
    "hubs": "Nethergarde Keep (Flight Master)",
    "zoneInstructions": "Travel to Nethergarde Keep in Swamp of Sorrows. Clear Swamp Jaguars and Dragonkin. Prepare for your Level 40 Mount!",
    "talent": {
      "name": "Aggression",
      "rank": "1/3",
      "tree": "combat",
      "why": "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%."
    },
    "talentNote": "Direct damage multiplier to your primary spenders.",
    "trainerTrain": [
      "Shank (Rank 2)",
      "Deadly Poison (Rank 2)",
      "Ambush (Rank 3)",
      "Backstab (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Save gold for Level 40 mount (approx 90g with honored reputation).",
    "dungeonGear": []
  },
  "39": {
    "title": "Aggression (2/3) & Stranglethorn Vale Finale",
    "zone": "Stranglethorn Vale (Bloodscalp & Skullsplitter)",
    "zoneRange": "35-40",
    "hubs": "Booty Bay / Rebel Camp Base Camp",
    "zoneInstructions": "Complete 'Venture Co. Mining' and 'Skullsplitter Tusk' quests in STV. Finish off the Nesingwary big game hunt. Ding 40 incoming!",
    "talent": {
      "name": "Aggression",
      "rank": "2/3",
      "tree": "combat",
      "why": "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%."
    },
    "talentNote": "Next level is Adrenaline Rush—the ultimate physical burst cooldown!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Pull 2 mobs -> Pop Blade Flurry (+20% speed + cleave both!)",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Visit bank to collect Mount gold.",
    "dungeonGear": []
  },
  "40": {
    "title": "ADRENALINE RUSH UNLOCKED (1/1) & LEVEL 40 MOUNT!",
    "zone": "Stormwind (SI:7) / Ironforge -> Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Stormwind (SI:7), Gadgetzan",
    "zoneInstructions": "THE GREATEST ROGUE MILESTONE! 1) Learn ADRENALINE RUSH! Increases your energy regeneration rate by 100% (20 energy every second!) for 15 seconds on a 5-minute cooldown! You can spam Sinister Strike non-stop like a machine gun! 2) Purchase your Level 40 Mount (Mechanostrider / Steed) for 60% faster movement! 3) Ride into Tanaris!",
    "talent": {
      "name": "Adrenaline Rush",
      "rank": "1/1",
      "tree": "combat",
      "why": "Increases your energy regeneration rate by 100% for 15 sec on a 5 min cooldown."
    },
    "talentNote": "Macro: /cast Blade Flurry /cast Adrenaline Rush for legendary boss and elite melting!",
    "trainerTrain": [
      "Safe Fall",
      "Eviscerate (Rank 6)",
      "Mount Riding"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Equip your Mechanostrider / Steed mount. Head immediately to Gadgetzan.",
    "dungeonGear": [
      {
        "name": "Vanquisher's Sword",
        "quality": "rare",
        "source": "Quest: Bring the Light (RFD)",
        "stats": "30.6 DPS, Speed 2.10, +28 Attack Power",
        "tip": "⭐ Guaranteed quest sword upgrade at Level 40-45!"
      }
    ]
  },
  "41": {
    "title": "Aggression (3/3) & Tanaris Wastewanders",
    "zone": "Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Gadgetzan (Flight Master)",
    "zoneInstructions": "Ride across the Tanaris desert. Pick up 'WANTED: Caliph Scorpidsting' and 'Water Pouch Bounty'. Clear Wastewander thieves and assassins.",
    "talent": {
      "name": "Malice",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Combat tree core complete. Now moving to Assassination for Crit!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Water pouches give great gold and XP turn-in.",
    "dungeonGear": []
  },
  "42": {
    "title": "Malice (1/5) & Feralas (Feathermoon Stronghold)",
    "zone": "Feralas (Feathermoon Stronghold)",
    "zoneRange": "40-45",
    "hubs": "Feathermoon Stronghold (Flight Master)",
    "zoneInstructions": "Travel west to Feathermoon Stronghold in Feralas. Pick up 'A New Cloak's Sheen', 'Gordunni Cobalt', and 'The Woodpaw Gnolls'.",
    "talent": {
      "name": "Malice",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Stacking passive crit for physical strikes.",
    "trainerTrain": [
      "Vanish (Rank 2)",
      "Garrote (Rank 4)",
      "Kick (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Feathermoon Stronghold vendors sell level 40+ reagents.",
    "dungeonGear": []
  },
  "43": {
    "title": "Malice (2/5) & Woodpaw Gnoll Camps",
    "zone": "Feralas (Feathermoon Stronghold)",
    "zoneRange": "40-45",
    "hubs": "Feathermoon Stronghold",
    "zoneInstructions": "Clear Woodpaw Gnoll camps in southern Feralas. Pickpocket gnolls for Heavy Lockboxes (skill 175-200).",
    "talent": {
      "name": "Malice",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "Crit chance continues climbing.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Heavy Silk / Mageweave bandages.",
    "dungeonGear": []
  },
  "44": {
    "title": "Malice (3/5) & The Hinterlands (Aerie Peak)",
    "zone": "The Hinterlands (Aerie Peak)",
    "zoneRange": "40-45",
    "hubs": "Aerie Peak (Flight Master)",
    "zoneInstructions": "Fly to Southshore and ride into The Hinterlands. Claim Aerie Peak Flight Path. Complete 'Cannibalistic Cousins' and 'Message to the Wildhammer'.",
    "talent": {
      "name": "Malice",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "+3% passive crit active.",
    "trainerTrain": [
      "Sinister Strike (Rank 7)",
      "Instant Poison (Rank 4)",
      "Mind-numbing Poison (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Aerie Peak troll quests give incredible XP and blue agility rewards.",
    "dungeonGear": []
  },
  "45": {
    "title": "Malice (4/5) & THRASH BLADE PREPARATION!",
    "zone": "Tanaris (Zul'Farrak) & Desolace (Maraudon)",
    "zoneRange": "45-50",
    "hubs": "Gadgetzan, Nijel's Point",
    "zoneInstructions": "MAJOR WEAPON QUEST ALERT! Pick up 'Corruption of Earth and Seed' in Desolace for Maraudon. The quest reward is the legendary THRASH BLADE (Speed 2.70, chance on hit to grant an EXTRA ATTACK)! Combines with Sword Spec to trigger insane multi-swings!",
    "talent": {
      "name": "Malice",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Increases your critical strike chance by 1% to 5%."
    },
    "talentNote": "One point away from full +5% Malice.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "👑 THRASH BLADE: 39.4 DPS, Speed 2.70, Chance on hit: 1 extra attack! The best leveling sword in Vanilla WoW!",
    "dungeonGear": [
      {
        "name": "Thrash Blade",
        "quality": "rare",
        "source": "Quest: Corruption of Earth and Seed (Maraudon)",
        "stats": "66-124 Dmg, 39.4 DPS, Speed 2.70, Extra Attack Proc",
        "tip": "👑 Undisputed #1 leveling sword in Classic WoW!"
      }
    ]
  },
  "46": {
    "title": "+5% CRIT CHANCE (5/5) & Searing Gorge",
    "zone": "Searing Gorge (Thorium Point)",
    "zoneRange": "45-50",
    "hubs": "Thorium Point (Flight Master)",
    "zoneInstructions": "MAX MALICE! +5% Critical Strike chance with all attacks and abilities! Travel to Searing Gorge and clear Dark Iron Dwarves and Golems at the Cauldron.",
    "talent": {
      "name": "Ruthlessness",
      "rank": "1/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "Crits trigger Remorseless Attacks and huge burst.",
    "trainerTrain": [
      "Deadly Poison (Rank 3)",
      "Rupture (Rank 3)",
      "Feint (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Thorium Point quests give great armor upgrades.",
    "dungeonGear": []
  },
  "47": {
    "title": "Ruthlessness (1/3) & Tanaris South Dunes",
    "zone": "Tanaris (Southbreak Shore & Thistleshrub)",
    "zoneRange": "45-50",
    "hubs": "Gadgetzan",
    "zoneInstructions": "Clear south Tanaris. Complete 'Tooga's Quest' and pirate camps. Pickpocket southsea pirates for Mageweave and lockboxes.",
    "talent": {
      "name": "Ruthlessness",
      "rank": "2/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "Starts building free combo point resets.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Mageweave bandages heal for 1,148 HP.",
    "dungeonGear": []
  },
  "48": {
    "title": "Ruthlessness (2/3) & Blasted Lands Initiation",
    "zone": "Blasted Lands (Nethergarde Keep)",
    "zoneRange": "45-50",
    "hubs": "Nethergarde Keep, Aerie Peak",
    "zoneInstructions": "Head to the Blasted Lands. Complete 'A Boar's Vitality', 'Snickerfang Jowls', and 'The Decisive Strife' for permanent +25 Agility stat food buffs!",
    "talent": {
      "name": "Ruthlessness",
      "rank": "3/3",
      "tree": "assassination",
      "why": "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target."
    },
    "talentNote": "40% combo point refund on every finisher.",
    "trainerTrain": [
      "Eviscerate (Rank 7)",
      "Ambush (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Blasted Lands Agility buffs grant +25 Agility (+50 AP / +0.8% crit) for 1 hour!",
    "dungeonGear": []
  },
  "49": {
    "title": "Ruthlessness (3/3) & Un'Goro Crater Descent",
    "zone": "Un'Goro Crater (Marshal's Stand / Alliance Camp)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand (Un'Goro Crater)",
    "zoneInstructions": "Descend into Un'Goro Crater! Grab all quests: 'Lurking Prowlers', 'Alien Ecology', 'Super Sticky', and 'It's a Secret to Everybody'. Dinos give massive XP!",
    "talent": {
      "name": "Murder",
      "rank": "1/2",
      "tree": "assassination",
      "why": "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin."
    },
    "talentNote": "Combines with Relentless Strikes on next level for infinite energy loops.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Blackstone Ring (Princess Theradras in Maraudon) provides +20 AP and +1% Hit!",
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
    "title": "RELENTLESS STRIKES (1/1) - INFINITE ENERGY FINISHER!",
    "zone": "Un'Goro Crater (Golakka Hot Springs)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand",
    "zoneInstructions": "ROTATIONAL BREAKTHROUGH! Learn RELENTLESS STRIKES! Your finishing moves have a 20% chance per combo point to restore 25 ENERGY! When executing a 5-point Eviscerate or Slice and Dice, you have a 100% GUARANTEED CHANCE TO GET 25 ENERGY BACK INSTANTLY! Combined with Ruthlessness, finishers are practically free!",
    "talent": {
      "name": "Murder",
      "rank": "2/2",
      "tree": "assassination",
      "why": "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin."
    },
    "talentNote": "5-point Slice and Dice or Eviscerate refunds 25 energy + 60% chance for 1 combo point!",
    "trainerTrain": [
      "Kidney Shot (Rank 2)",
      "Crippling Poison (Rank 2)",
      "Garrote (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Un'Goro raptors and gorillas are great for Skinning (thick leather/rugged leather).",
    "dungeonGear": []
  },
  "51": {
    "title": "Murder (1/2) & Tar Pits Beast Hunting",
    "zone": "Un'Goro Crater (Tar Pits)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand",
    "zoneInstructions": "Clear Stegodons, Pterodactyls, and Tar Beasts. Turn in 'Volcanic Activity' and 'Chasing A-Me 01'.",
    "talent": {
      "name": "Relentless Strikes",
      "rank": "1/1",
      "tree": "assassination",
      "why": "Your finishing moves have a 20% chance per combo point to restore 25 energy (100% on a 5-CP finisher!)."
    },
    "talentNote": "Universal damage increase against virtually all leveling mobs.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Devilsaur Leather from devilsaurs in Un'Goro is used for BiS raid gloves and legs.",
    "dungeonGear": []
  },
  "52": {
    "title": "Murder (2/2) & Felwood (Emerald Sanctuary)",
    "zone": "Felwood (Emerald Sanctuary)",
    "zoneRange": "50-55",
    "hubs": "Emerald Sanctuary, Talonbranch Glade",
    "zoneInstructions": "Travel north into the tainted forests of Felwood. Claim Emerald Sanctuary and Talonbranch Glade Flight Paths. Complete 'Forces of Jaedenar' and 'Cleansing Felwood'.",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "1/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "2% flat damage boost.",
    "trainerTrain": [
      "Shank (Rank 3)",
      "Sinister Strike (Rank 8)",
      "Instant Poison (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Whipper Root Tubers in Felwood restore 700-900 HP instantly without sharing potion cooldown!",
    "dungeonGear": []
  },
  "53": {
    "title": "Lethality (1/5) & Jaedenar Shadow Hold",
    "zone": "Felwood (Jaedenar)",
    "zoneRange": "50-55",
    "hubs": "Emerald Sanctuary, Talonbranch Glade",
    "zoneInstructions": "Infiltrate Shadow Hold in Jaedenar. Clear Shadow Council warlocks and cultists. Kick demonic summoners.",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "2/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "Building toward +30% crit damage bonus on Sinister Strike.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Pickpocket cultists for heavy lockboxes (Lockpicking 200-225).",
    "dungeonGear": []
  },
  "54": {
    "title": "Lethality (2/5) & Western Plaguelands (Chillwind Camp)",
    "zone": "Western Plaguelands (Chillwind Camp)",
    "zoneRange": "50-55",
    "hubs": "Chillwind Camp (Flight Master)",
    "zoneInstructions": "Fly to Southshore and ride north into Chillwind Camp! Accept Cauldron quests: 'Target: Felstone Field', 'Target: Dalson's Tears', and 'A Plague Upon Thee'. Clear Sorrow Hill and Sorrow Hill crypts.",
    "talent": {
      "name": "Improved Slice and Dice",
      "rank": "3/3",
      "tree": "assassination",
      "why": "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%."
    },
    "talentNote": "Sinister Strike crits hit noticeably harder.",
    "trainerTrain": [
      "Deadly Poison (Rank 4)",
      "Wound Poison (Rank 2)",
      "Rupture (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Cauldron quest turn-ins grant massive lump-sum XP!",
    "dungeonGear": []
  },
  "55": {
    "title": "Lethality (3/5) & Winterspring (Everlook)",
    "zone": "Winterspring (Everlook)",
    "zoneRange": "55-60",
    "hubs": "Everlook (Flight Master, Goblin Town)",
    "zoneInstructions": "Pass through Timbermaw Tunnel into Winterspring! Secure Everlook Flight Path. Complete 'Winterfall Intruders' and 'Frostsaber Provisions'. Farm Winterfall Ursa and Shaman for Firewater.",
    "talent": {
      "name": "Lethality",
      "rank": "1/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
    },
    "talentNote": "The final stretch to 60 begins!",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Winterfall Firewater grants +35 Attack Power and enlarges character for 20 min!",
    "dungeonGear": []
  },
  "56": {
    "title": "Lethality (4/5) & Eastern Plaguelands",
    "zone": "Eastern Plaguelands (Light's Hope Chapel)",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel (Flight Master)",
    "zoneInstructions": "Ride east into Eastern Plaguelands. Secure Light's Hope Chapel Flight Path. Complete 'The Restless Souls', 'Carrion Grub Apocalypse', and 'Zaeldron's Head'.",
    "talent": {
      "name": "Lethality",
      "rank": "2/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
    },
    "talentNote": "Nearly maxed crit bonus.",
    "trainerTrain": [
      "Eviscerate (Rank 8)",
      "Ambush (Rank 5)",
      "Kick (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Collect Argent Dawn Valor Tokens from undead.",
    "dungeonGear": []
  },
  "57": {
    "title": "+30% CRIT DAMAGE (5/5) & Mirah's Song Quest",
    "zone": "Western Plaguelands (Scholomance / Caer Darrow)",
    "zoneRange": "55-60",
    "hubs": "Chillwind Camp, Caer Darrow",
    "zoneInstructions": "MAX LETHALITY! +30% Critical Strike Damage bonus to Sinister Strike and Riposte! Complete the Caer Darrow quest chain for Scholomance ('Kirtonos the Herald') to receive MIRAH'S SONG (Speed 1.80, +9 Agi, +9 Str)—the premier off-hand sword in Classic WoW!",
    "talent": {
      "name": "Lethality",
      "rank": "3/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
    },
    "talentNote": "Mirah's Song paired with Thrash Blade forms the iconic Combat Swords leveling duo.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "⭐ MIRAH'S SONG: 39.4 DPS, Speed 1.80, +9 Agi, +9 Str. Best off-hand sword in the game!",
    "dungeonGear": [
      {
        "name": "Mirah's Song",
        "quality": "rare",
        "source": "Quest: Kirtonos the Herald (Scholomance)",
        "stats": "57-87 Dmg, 39.4 DPS, Speed 1.80, +9 Agi, +9 Str",
        "tip": "👑 The ultimate off-hand sword for Combat Rogues!"
      }
    ]
  },
  "58": {
    "title": "Improved Slice and Dice (1/3) & Blackrock Depths",
    "zone": "Blackrock Depths (BRD)",
    "zoneRange": "55-60",
    "hubs": "Thorium Point, Morgan's Vigil",
    "zoneInstructions": "Start running Blackrock Depths! Clear the Ring of Law, General Angerforge, and Emperor Dagran Thaurissan. Target: Hand of Justice (+20 AP, 2% extra attack chance!). Complete Onyxia attunement chain.",
    "talent": {
      "name": "Lethality",
      "rank": "4/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
    },
    "talentNote": "Less combo points spent refreshing Slice and Dice = more 5-point Eviscerates!",
    "trainerTrain": [
      "Sprint (Rank 3)",
      "Instant Poison (Rank 6)",
      "Garrote (Rank 6)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Hand of Justice trinket (Emperor Dagran Thaurissan in BRD).",
    "dungeonGear": [
      {
        "name": "Hand of Justice",
        "quality": "rare",
        "source": "Emperor Dagran Thaurissan (BRD)",
        "stats": "+20 Attack Power, 2% Chance on hit to grant extra attack",
        "tip": "🔥 BiS melee trinket throughout entire Classic era!"
      }
    ]
  },
  "59": {
    "title": "Improved Slice and Dice (2/3) & Final Push to 60!",
    "zone": "Stratholme & Scholomance",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel",
    "zoneInstructions": "Final level before 60! Run Stratholme Live and Undead sides for Cape of the Black Baron (+15 Agi, +20 AP) and Shadowcraft Armor pieces. Turn in all high-level dungeon quests.",
    "talent": {
      "name": "Lethality",
      "rank": "5/5",
      "tree": "assassination",
      "why": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
    },
    "talentNote": "Slice and Dice lasts up to 27+ seconds.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Cadaverous Armor (Scholomance) or Devilsaur 2-piece set.",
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
    "title": "LEVEL 60 ACHIEVED - RAID READY COMBAT SWORD ROGUE!",
    "zone": "Stormwind / Ironforge / Blackrock Spire / Stratholme",
    "zoneRange": "60",
    "hubs": "Stormwind (SI:7), Ironforge",
    "zoneInstructions": "CONGRATULATIONS! You have conquered Classic WoW and reached Level 60 as a Combat Swords Rogue! 1) Train max rank abilities: Sinister Strike Rank 9, Eviscerate Rank 8, Instant Poison VI. 2) Equip the iconic Thrash Blade (Main Hand) and Mirah's Song (Off-Hand). 3) Complete Devilsaur 2-piece set (+2% Hit, +74 AP!). 4) Get attuned for Molten Core and Onyxia's Lair. You are now a top-tier DPS juggernaut for the Alliance!",
    "talent": {
      "name": "Dual Wield Specialization",
      "rank": "5/5",
      "tree": "combat",
      "why": "Increases the damage dealt by your off-hand weapon by 10% to 50%."
    },
    "talentNote": "You are now fully leveled, geared, and raid-ready for Molten Core!",
    "trainerTrain": [
      "Sinister Strike (Rank 9)",
      "Eviscerate (Rank 9)",
      "Deadly Poison (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "On multi-pulls/elites: Pop Blade Flurry + Adrenaline Rush!",
      "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100% of the time",
      "Hit Riposte on Parry -> 5-CP Eviscerate (Hack and Slash procs extra swings with Swords/Axes!)"
    ],
    "gearTip": "Devilsaur Gauntlets & Leggings (2% Hit bonus), Thrash Blade, Mirah's Song, Hand of Justice, Blackhand's Breadth.",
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
    "desc": "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%."
  },
  {
    "id": "improved_sinister_strike",
    "name": "Improved Sinister Strike",
    "max": 2,
    "tree": "combat",
    "icon": "⚔️",
    "desc": "Reduces the Energy cost of your Sinister Strike ability by 3 / 5 (down to 40 energy!)."
  },
  {
    "id": "improved_gouge",
    "name": "Improved Gouge",
    "max": 3,
    "tree": "combat",
    "desc": "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer First Aid bandage resets."
  },
  {
    "id": "deflection",
    "name": "Deflection",
    "max": 5,
    "tree": "combat",
    "icon": "🛡️",
    "desc": "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte."
  },
  {
    "id": "precision",
    "name": "Precision",
    "max": 5,
    "tree": "combat",
    "icon": "🎯",
    "desc": "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates yellow attack misses against same-level mobs."
  },
  {
    "id": "riposte",
    "name": "Riposte",
    "max": 1,
    "tree": "combat",
    "icon": "⚔️",
    "desc": "A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy."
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
    "id": "blade_flurry",
    "name": "Blade Flurry",
    "max": 1,
    "tree": "combat",
    "icon": "🌀",
    "desc": "Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec on a 2 min cooldown."
  },
  {
    "id": "sword_specialization",
    "name": "Hack and Slash",
    "max": 5,
    "tree": "combat",
    "icon": "⚔️",
    "desc": "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes, +1%-5% crit with Daggers/Fists, or 3%-15% armor penetration with Maces!"
  },
  {
    "id": "weapon_expertise",
    "name": "Weapon Expertise",
    "max": 2,
    "tree": "combat",
    "icon": "⚔️",
    "desc": "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty."
  },
  {
    "id": "aggression",
    "name": "Aggression",
    "max": 3,
    "tree": "combat",
    "icon": "💢",
    "desc": "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%."
  },
  {
    "id": "adrenaline_rush",
    "name": "Adrenaline Rush",
    "max": 1,
    "tree": "combat",
    "icon": "⚡",
    "desc": "Increases your energy regeneration rate by 100% for 15 sec on a 5 min cooldown."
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
  "improved_sinister_strike",
  "improved_sinister_strike",
  "improved_gouge",
  "improved_gouge",
  "improved_gouge",
  "deflection",
  "deflection",
  "deflection",
  "deflection",
  "deflection",
  "riposte",
  "precision",
  "precision",
  "precision",
  "precision",
  "precision",
  "dual_wield_specialization",
  "dual_wield_specialization",
  "dual_wield_specialization",
  "dual_wield_specialization",
  "blade_flurry",
  "sword_specialization",
  "sword_specialization",
  "sword_specialization",
  "sword_specialization",
  "sword_specialization",
  "weapon_expertise",
  "weapon_expertise",
  "aggression",
  "aggression",
  "adrenaline_rush",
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
  "relentless_strikes",
  "improved_slice_and_dice",
  "improved_slice_and_dice",
  "improved_slice_and_dice",
  "lethality",
  "lethality",
  "lethality",
  "lethality",
  "lethality",
  "dual_wield_specialization"
];

if (typeof window !== "undefined") {
  window.ROGUE_LEVEL_DATA = ROGUE_LEVEL_DATA;
  window.ROGUE_TALENTS_CONFIG = ROGUE_TALENTS_CONFIG;
  window.ROGUE_TALENT_ORDER = ROGUE_TALENT_ORDER;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ROGUE_LEVEL_DATA, ROGUE_TALENTS_CONFIG, ROGUE_TALENT_ORDER };
}
