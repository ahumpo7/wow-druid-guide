/**
 * WoW Forever - Alliance Warlock Leveling Codex (1-60)
 * Optimal Solo Leveling: Affliction Drain Tank & Wand Spec
 * Comprehensive quest routes, talent paths, trainer spells, rotations, and gear upgrades.
 */

const WARLOCK_LEVEL_DATA = {
  "1": {
    "title": "Awakening in Northshire Abbey & The First Minion",
    "zone": "Elwynn Forest (Northshire Valley)",
    "zoneRange": "1-6",
    "hubs": "Northshire Abbey Crypt, Shadow Grave",
    "zoneInstructions": "Rise from the crypt and speak to Undertaker Mordo and Drusilla La Salle. Complete 'Rude Awakening' and 'The Mind's Eye'. Accept your first Warlock class quest to summon and bind the Imp. Learn to cast Immolate, then Shadow Bolt, and finish with melee/wand attacks.",
    "talent": null,
    "talentNote": "First talent point unlocks at Level 10. Prepare for Affliction (Improved Corruption).",
    "trainerTrain": [
      "Shadow Bolt (Rank 1)",
      "Demon Skin (Rank 1)",
      "Immolate (Rank 1)",
      "Summon Imp (Quest)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Imp in to attack (set Imp on Defensive)",
      "Cast Immolate at 30 yards range",
      "Cast Shadow Bolt to burst initial health",
      "Melee with dagger/staff or wand to conserve mana"
    ],
    "gearTip": "Prioritize any gear with Intellect and Stamina. Spirit helps health/mana regeneration between pulls.",
    "dungeonGear": []
  },
  "2": {
    "title": "Northshire Abbey Scavengers & Bloodsnarl Vines",
    "zone": "Elwynn Forest (Northshire Valley)",
    "zoneRange": "1-6",
    "hubs": "Northshire Abbey",
    "zoneInstructions": "Pick up 'Scavenging Northshire Abbey' and 'Echo Ridge Mine'. Kill Scavengers and Duskbats around Northshire Abbey. Train Corruption at Level 4 immediately when you return.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Immolate -> Shadow Bolt -> Melee/Wand until dead."
    ],
    "gearTip": "Equip any cloth items that drop from humanoids or bandits.",
    "dungeonGear": []
  },
  "3": {
    "title": "Echo Ridge Mine Spider Clearing",
    "zone": "Elwynn Forest (Northshire Valley)",
    "zoneRange": "1-6",
    "hubs": "Northshire Abbey",
    "zoneInstructions": "Enter Echo Ridge Mine and kill Young Kobold Laborers and Kobold Laborers. Collect Venom Glands and Ichor. Save cloth for First Aid bandages.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Immolate -> Shadow Bolt -> Imp Firebolt -> Finish with staff."
    ],
    "gearTip": "Keep all Linen Cloth! First Aid is vital for Warlocks to restore HP after Life Tap.",
    "dungeonGear": []
  },
  "4": {
    "title": "Corruption & Bane of Agony Acquired!",
    "zone": "Elwynn Forest (Northshire Valley)",
    "zoneRange": "1-6",
    "hubs": "Northshire Abbey",
    "zoneInstructions": "Return to Maximillion (Warlock Trainer) in Northshire Abbey. Learn Corruption (Rank 1) and Curse of Weakness. You are now a true damage-over-time caster! Pick up 'The Damned' and 'Marla's Last Wish'.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Corruption (Rank 1)",
      "Curse of Weakness (Rank 1)"
    ],
    "trainerSkip": [
      "Curse of Weakness (skip if low on copper)"
    ],
    "rotation": [
      "Send Imp to attack with Firebolt",
      "Cast Immolate (2.0s cast)",
      "Cast Corruption (DoT begins ticking)",
      "Cast Shadow Bolt or melee auto-attack"
    ],
    "gearTip": "Visit general goods vendor to sell trash grays and buy 6-slot bags if available.",
    "dungeonGear": []
  },
  "5": {
    "title": "Northshire Abbey Finale & Lesser Magic Wand Milestone",
    "zone": "Elwynn Forest (Northshire Valley)",
    "zoneRange": "1-6",
    "hubs": "Northshire Abbey -> Road to Goldshire",
    "zoneInstructions": "Kill Samuel Fitts and his Rot Hide gnolls for 'The Damned'. Turn in all quests in Northshire Abbey and receive 'Vital Intelligence' to head north to Goldshire. Check the Auction House or an Enchanter for a Lesser Magic Wand (req lvl 5)—it increases your leveling speed by 200%!",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Immolate -> Corruption -> Shoot Lesser Magic Wand until mob is dead! Zero mana wasted."
    ],
    "gearTip": "⭐ CRAFT OR BUY: Lesser Magic Wand (11.3 DPS). Outdamages your spells with ZERO mana cost!",
    "dungeonGear": [
      {
        "name": "Lesser Magic Wand",
        "quality": "uncommon",
        "source": "Enchanting (Skill 10)",
        "stats": "11.3 DPS, Fire Damage, Speed 1.50",
        "tip": "🔥 Crucial Warlock leveling milestone!"
      }
    ]
  },
  "6": {
    "title": "Arrival in Goldshire & Life Tap Unleashed",
    "zone": "Elwynn Forest (Goldshire)",
    "zoneRange": "6-10",
    "hubs": "Goldshire (Innkeeper Renee, Flight Master Karos Razok)",
    "zoneInstructions": "Set your Hearthstone at the Gallows End Tavern in Goldshire. Speak to Apprentice Aleister and Deathguard Simmer. Learn Life Tap (Rank 1)—your engine of infinite mana. Pick up 'A New Plague', 'Kobold Candles', and 'The Chill Web Spider'.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Life Tap (Rank 1)",
      "Shadow Bolt (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Imp to attack",
      "Immolate -> Corruption -> Shoot Wand",
      "Tap Life Tap once per mob to convert health to mana",
      "Bandage or eat between combat to stay topped"
    ],
    "gearTip": "Look for 'Of the Eagle' (Int + Stam) or 'Of the Owl' (Int + Spirit) cloth pieces.",
    "dungeonGear": []
  },
  "7": {
    "title": "Jasperlode Mine & Fields of Elwynn Forest",
    "zone": "Elwynn Forest (Goldshire)",
    "zoneRange": "6-10",
    "hubs": "Goldshire",
    "zoneInstructions": "Head east to Jasperlode Mine for 'Kobold Candles' and kill Rotting Dead and Ravaged Corpse. Collect Putrid Claws. Be cautious of wandering Son of Arugal (level 24 elite roaming nearby Westfall border).",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Corruption -> Immolate -> Wand. Use Life Tap while moving."
    ],
    "gearTip": "Check corpse drops for green cloth gear and wand upgrades.",
    "dungeonGear": []
  },
  "8": {
    "title": "Bane of Agony & Fear Acquired!",
    "zone": "Elwynn Forest (Goldshire)",
    "zoneRange": "6-10",
    "hubs": "Goldshire",
    "zoneInstructions": "Visit Maximillian Crowe / Gakin the Darkbinder (Warlock Trainer) in Goldshire. Train Bane of Agony (Rank 1) and Fear (Rank 1)—your ultimate crowd control tool. Pick up 'Westbrook Garrison Needs Help!' and 'Bounty on Garrick Padfoot'.",
    "talent": null,
    "talentNote": "Talents unlock at Level 10.",
    "trainerTrain": [
      "Bane of Agony (Rank 1)",
      "Fear (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Immolate -> Bane of Agony -> Corruption",
      "Cast Fear if mob reaches melee range or if you pull two mobs",
      "Wand down the feared target safely!"
    ],
    "gearTip": "Keep your Wand equipped and stay topped on Food/Water before venturing into Brackwell Pumpkin Patch.",
    "dungeonGear": []
  },
  "9": {
    "title": "Brackwell Pumpkin Patch & Defias Brotherhood Camp",
    "zone": "Elwynn Forest (Brackwell Pumpkin Patch)",
    "zoneRange": "6-10",
    "hubs": "Goldshire",
    "zoneInstructions": "Head northwest to Brackwell Pumpkin Patch. Kill Vicious Kobold Laborers and Defias Thugs / Highwaymen for Captain Perrine. Gather Devlin's Remains. Prepare your gold and reagents for Level 10!",
    "talent": null,
    "talentNote": "First talent point at Level 10! You will choose Improved Corruption.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Bane of Agony -> Corruption -> Immolate -> Wand. Use Fear if adds join."
    ],
    "gearTip": "Sell grays in Goldshire and prepare 10 silver for trainer skills and grimoires.",
    "dungeonGear": []
  },
  "10": {
    "title": "VOIDWALKER UNLOCKED & IMPROVED CORRUPTION (1/5)",
    "zone": "Elwynn Forest (Goldshire) -> Westfall / Redridge Mountains / Westfall",
    "zoneRange": "10-15",
    "hubs": "Goldshire, Stormwind (The Slaughtered Lamb)",
    "zoneInstructions": "MAJOR MILESTONE! Visit Maximillian Crowe / Gakin the Darkbinder in Goldshire to accept 'The Binding' (Voidwalker Class Quest). Travel to the ruined tower in northern Elwynn Forest, defeat the summoned Voidwalker, and bind it to your will! Now you have a personal tank minion with Taunt (Torment) and Sacrifice shield!",
    "talent": {
      "name": "Improved Corruption",
      "rank": "1/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
    },
    "talentNote": "Improved Corruption (1/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Create Healthstone (Minor)",
      "Summon Voidwalker (Quest)",
      "Drain Soul (Rank 1)",
      "Demon Skin (Rank 2)",
      "Immolate (Rank 2)",
      "Health Funnel (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Order Voidwalker to attack (Torment grabs aggro)",
      "Bane of Agony -> Corruption -> Immolate",
      "Shoot Wand while Voidwalker tanks",
      "Cast Drain Soul when mob reaches 10% HP to harvest a Soul Shard!"
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": [
      {
        "name": "Staff of the Blessed",
        "quality": "uncommon",
        "source": "Elwynn Forest Quest",
        "stats": "+4 Intellect, +2 Spirit",
        "tip": "Solid starter caster staff."
      }
    ]
  },
  "11": {
    "title": "Westfall Militia & Improved Corruption (2/5)",
    "zone": "Westfall / Loch Modan (Sentinel Hill / Thelsamar)",
    "zoneRange": "10-15",
    "hubs": "Sentinel Hill / Thelsamar (Flight Master Karos, Innkeeper)",
    "zoneInstructions": "Head south into Westfall / Loch Modan and reach Sentinel Hill / Thelsamar. Grab the flight path! Pick up 'Proudfang / Moonrage Whitescalp' quests. Watch out for wandering Arugal's pets.",
    "talent": {
      "name": "Improved Corruption",
      "rank": "2/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
    },
    "talentNote": "Improved Corruption (2/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Voidwalker Torment -> Agony -> Corruption -> Immolate -> Wand."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "12": {
    "title": "Loch Modan Trogg Camps & Improved Corruption (3/5)",
    "zone": "Westfall / Loch Modan (Sentinel Hill / Thelsamar)",
    "zoneRange": "10-15",
    "hubs": "Sentinel Hill / Thelsamar",
    "zoneInstructions": "Travel to Pyrewood Village border and kill Moonrage Worgen. Train Life Tap (Rank 2) and Corruption (Rank 2) at the Warlock Trainer in Stormwind (The Slaughtered Lamb) (Magic Quarter).",
    "talent": {
      "name": "Improved Corruption",
      "rank": "3/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
    },
    "talentNote": "Improved Corruption (3/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Curse of Weakness (Rank 2)",
      "Shadow Bolt (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Voidwalker attacks -> Agony -> Corruption -> Wand -> Life Tap -> First Aid bandage."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "13": {
    "title": "Greater Magic Wand Leap & Improved Corruption (4/5)",
    "zone": "Westfall / Loch Modan -> Westfall / Redridge Mountains (Sentinel Hill / Lakeshire)",
    "zoneRange": "10-15",
    "hubs": "The Sentinel Hill / Lakeshire (Westfall / Redridge Mountains)",
    "zoneInstructions": "Take the Flight Path / Boat from Stormwind to Elwynn Forest / Westfall, then walk west to The Sentinel Hill / Lakeshire in Westfall / Redridge Mountains! CRUCIAL: Acquire a Greater Magic Wand (req lvl 13, 17.5 DPS). This wand single-handedly obliterates mobs in seconds without spending any mana!",
    "talent": {
      "name": "Improved Corruption",
      "rank": "4/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
    },
    "talentNote": "Improved Corruption (4/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Voidwalker Torment -> Agony -> Corruption -> Drain Life or Shoot Greater Magic Wand!",
      "Greater Magic Wand deals 17.5 DPS for 0 mana!"
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": [
      {
        "name": "Greater Magic Wand",
        "quality": "uncommon",
        "source": "Enchanting (75) / AH",
        "stats": "17.5 DPS, Arcane, Speed 1.30",
        "tip": "Huge DPS leap for Warlock leveling!"
      }
    ]
  },
  "14": {
    "title": "INSTANT CORRUPTION UNLOCKED (5/5) & Westfall & Darkshore Quests",
    "zone": "Westfall / Redridge Mountains (The Sentinel Hill / Lakeshire)",
    "zoneRange": "10-15",
    "hubs": "The Sentinel Hill / Lakeshire",
    "zoneInstructions": "GAME CHANGER! Improved Corruption reaches 5/5, making Corruption 100% INSTANT CAST! Now you can tag mobs, kite, and cast DoTs on the run without stopping. Pick up 'Disrupt the Attacks', 'The Forgotten Pools', and 'Plainstrider Menace'.",
    "talent": {
      "name": "Improved Corruption",
      "rank": "5/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
    },
    "talentNote": "Improved Corruption (5/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Corruption (Rank 2)",
      "Drain Life (Rank 1)",
      "Curse of Recklessness (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Cast instant Corruption while running toward mob",
      "Voidwalker charges in and Torments",
      "Apply Bane of Agony instantly",
      "Wand with Greater Magic Wand -> Mob dies -> Life Tap -> Keep running!"
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "15": {
    "title": "Improved Drain Soul (1/2) & Darkshore & Wetlands",
    "zone": "Westfall / Redridge Mountains (The Sentinel Hill / Lakeshire)",
    "zoneRange": "15-20",
    "hubs": "The Sentinel Hill / Lakeshire",
    "zoneInstructions": "Investigate The Forgotten Pools and The Lushwater Oasis for Apothecary Helbrim. Kill Oasis Snapjaws and Centaur. Drain Soul right as the mob dies to trigger mana regen.",
    "talent": {
      "name": "Improved Life Tap",
      "rank": "1/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Increases the mana awarded by your Life Tap spell by 10%/20%."
    },
    "talentNote": "Improved Life Tap (1/2) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Agony -> Wand -> Channel Drain Soul on final 5% HP."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "16": {
    "title": "100% MANA REGEN ON KILL (2/2) & Samophlange",
    "zone": "Westfall / Redridge Mountains (The Sentinel Hill / Lakeshire & Sludge Fen)",
    "zoneRange": "15-20",
    "hubs": "The Sentinel Hill / Lakeshire, Ratchet",
    "zoneInstructions": "Improved Drain Soul hits 2/2! Killing an enemy while channeling Drain Soul gives +100% mana regeneration and allows 50% mana regen to continue while casting for 10 seconds! Complete 'The Samophlange' chain at the Venture Co. oil rig in Sludge Fen.",
    "talent": {
      "name": "Improved Life Tap",
      "rank": "2/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Increases the mana awarded by your Life Tap spell by 10%/20%."
    },
    "talentNote": "Improved Life Tap (2/2) - AFFLICTION Tree.",
    "trainerTrain": [
      "Life Tap (Rank 2)",
      "Unending Breath"
    ],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Bane of Agony",
      "Wand down or channel Drain Life while Voidwalker tanks",
      "Use Drain Soul on low-HP mobs to harvest Soul Shards (or Life Tap + First Aid between pulls)"
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "17": {
    "title": "Improved Life Tap (1/2) & Ratchet Quests",
    "zone": "Westfall / Redridge Mountains (Ratchet & South Westfall / Darkshore)",
    "zoneRange": "15-20",
    "hubs": "Ratchet (Gazlowe, Flight Master)",
    "zoneInstructions": "Head to Ratchet and grab the Flight Path. Complete 'Raptor Horns', 'Southsea Freebooters', and 'The Guns of Northwatch'.",
    "talent": {
      "name": "Improved Drains",
      "rank": "1/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 2 Affliction: Increases the damage and health/mana drained by Drain Life, Drain Soul, and Drain Mana."
    },
    "talentNote": "Improved Drains (1/3) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Agony -> Wand -> Drain Soul finisher -> Life Tap."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "18": {
    "title": "Improved Life Tap (2/2) & Wailing Caverns Pre-Quests",
    "zone": "Westfall / Redridge Mountains (Wailing Caverns & Darkshire / Lakeshire)",
    "zoneRange": "15-20",
    "hubs": "The Sentinel Hill / Lakeshire, Darkshire / Lakeshire",
    "zoneInstructions": "Max out Improved Life Tap (+20% mana conversion). Pick up Wailing Caverns quests: 'Leaders of the Fang', 'Deviate Hides', and 'Smart Drinks'. Optionally run Wailing Caverns for Robe of the Moccasin and Deviate Scale Belt.",
    "talent": {
      "name": "Improved Drains",
      "rank": "2/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 2 Affliction: Increases the damage and health/mana drained by Drain Life, Drain Soul, and Drain Mana."
    },
    "talentNote": "Improved Drains (2/3) - AFFLICTION Tree.",
    "trainerTrain": [
      "Create Soulstone (Minor)",
      "Bane of Agony (Rank 2)",
      "Searing Pain (Rank 1)",
      "Drain Soul (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Bane of Agony -> Wand -> Drain Soul -> Life Tap."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": [
      {
        "name": "Robe of the Moccasin",
        "quality": "uncommon",
        "source": "Lord Cobrahn (Wailing Caverns)",
        "stats": "+6 Spirit, +3 Intellect",
        "tip": "Great caster robe from early dungeon run."
      }
    ]
  },
  "19": {
    "title": "Fel Concentration (1/5) & Wailing Caverns Finale",
    "zone": "Westfall / Redridge Mountains (Darkshire / Lakeshire)",
    "zoneRange": "15-20",
    "hubs": "Darkshire / Lakeshire (Flight Master)",
    "zoneInstructions": "Kill Thunderhawks and Bristleback Quilboars around Darkshire / Lakeshire. Complete 'Tribal Warfare' and 'Betrayal from Within'. Prepare for your Level 20 Succubus class quest!",
    "talent": {
      "name": "Improved Drains",
      "rank": "3/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 2 Affliction: Increases the damage and health/mana drained by Drain Life, Drain Soul, and Drain Mana."
    },
    "talentNote": "Improved Drains (3/3) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Agony -> Wand -> Drain Soul finisher."
    ],
    "gearTip": "WoW Forever: Keep Voidwalker tanking (buffed threat!) while Bane of Agony + instant Corruption tick. Use Lesser/Greater Magic Wand to save mana.",
    "dungeonGear": []
  },
  "20": {
    "title": "SUCCUBUS UNLOCKED & FEL CONCENTRATION (2/5)",
    "zone": "Westfall / Redridge Mountains -> Westfall -> Stormwind (The Slaughtered Lamb)",
    "zoneRange": "20-25",
    "hubs": "Goldshire / Stormwind (The Slaughtered Lamb) / The Sentinel Hill / Lakeshire",
    "zoneInstructions": "MAJOR MILESTONE! Pick up 'Devourer of Souls' (Succubus Class Quest) from Gakin the Darkbinder in Stormwind (The Slaughtered Lamb) or The Sentinel Hill / Lakeshire. Travel to the Westfall hills and the wetlands of Westfall / Darkshore to collect the Hearts of Wood. Summon and defeat the Succubus to bind her! The Succubus brings high DPS, Seduction CC, and Lash of Pain!",
    "talent": {
      "name": "Improved Bane of Agony",
      "rank": "1/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 3 Affliction (2 ranks): Increases the damage done by your Bane of Agony spell."
    },
    "talentNote": "Improved Bane of Agony (1/2) - AFFLICTION Tree.",
    "trainerTrain": [
      "Demon Armor (Rank 1)",
      "Summon Succubus (Quest)",
      "Ritual of Summoning",
      "Shadow Bolt (Rank 4)",
      "Immolate (Rank 3)",
      "Health Funnel (Rank 2)",
      "Rain of Fire (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Succubus in with Lash of Pain (huge damage burst)",
      "Instant Corruption -> Bane of Agony",
      "Channel Drain Life or Shoot Wand",
      "Finish with Drain Soul for mana refund"
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": [
      {
        "name": "Robes of Arugal",
        "quality": "rare",
        "source": "Baron Silverlaine / Arugal (SFK)",
        "stats": "+10 Intellect, +5 Spirit, +3 Agility",
        "tip": "🔥 Best caster robe until your 30s!"
      }
    ]
  },
  "21": {
    "title": "Stonetalon Mountains Foot & Fel Concentration (3/5)",
    "zone": "Stonetalon Mountains (Astranaar / Thalanaar)",
    "zoneRange": "20-25",
    "hubs": "Astranaar / Thalanaar (Flight Master)",
    "zoneInstructions": "Travel west from Westfall / Redridge Mountains into Stonetalon Mountains. Grab the Flight Path at Astranaar / Thalanaar. Complete 'Avenge My Village' and kill Grimtotem Tauren.",
    "talent": {
      "name": "Improved Bane of Agony",
      "rank": "2/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 3 Affliction (2 ranks): Increases the damage done by your Bane of Agony spell."
    },
    "talentNote": "Improved Bane of Agony (2/2) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Succubus attacks -> Instant Corruption -> Agony -> Drain Life -> Wand."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "22": {
    "title": "Hillsbrad Foothills & Fel Concentration (4/5)",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "20-25",
    "hubs": "Southshore (Flight Master, Inn)",
    "zoneInstructions": "Fly to Sentinel Hill / Thelsamar and run east into Hillsbrad Foothills! Reach Southshore and secure the Flight Path. Pick up 'The Battle for Hillsbrad' (Town Hall & Farmers) and 'Elixir of Suffering'.",
    "talent": {
      "name": "Fel Concentration",
      "rank": "1/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 3 Affliction (3 ranks): 23%/46%/70% chance to avoid interruption while channeling Drain Life, Drain Soul, Drain Mana, and Wrack."
    },
    "talentNote": "Fel Concentration (1/3) - AFFLICTION Tree.",
    "trainerTrain": [
      "Create Healthstone (Lesser)",
      "Drain Life (Rank 2)",
      "Curse of Tongues (Rank 1)",
      "Eye of Kilrogg",
      "Curse of Weakness (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Agony -> Drain Life directly tanking mobs in face."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "23": {
    "title": "70% PUSHBACK RESISTANCE (5/5) - DRAIN TANK ONLINE!",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "20-25",
    "hubs": "Southshore",
    "zoneInstructions": "MAX FEL CONCENTRATION! You now have a 70% chance to resist pushback while channeling Drain Life. Mobs hitting you in melee will rarely interrupt your heal-drain! You can now face-tank enemies comfortably.",
    "talent": {
      "name": "Fel Concentration",
      "rank": "2/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 3 Affliction (3 ranks): 23%/46%/70% chance to avoid interruption while channeling Drain Life, Drain Soul, Drain Mana, and Wrack."
    },
    "talentNote": "Fel Concentration (2/3) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Bane of Agony",
      "Face tank the mob while channeling Drain Life",
      "Drain Life heals you for all damage taken",
      "Finish with Drain Soul -> Life Tap back to full mana!"
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "24": {
    "title": "Amplify Curse (1/1) & Hillsbrad Fields",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "20-25",
    "hubs": "Southshore",
    "zoneInstructions": "Complete 'The Battle for Hillsbrad' part 1 and 2 at Hillsbrad Fields. Kill Hillsbrad Farmers, Clerics, and Miners. Train Life Tap (Rank 4) and Corruption (Rank 4) in Stormwind (The Slaughtered Lamb).",
    "talent": {
      "name": "Fel Concentration",
      "rank": "3/3",
      "tree": "affliction",
      "why": "WoW Forever Tier 3 Affliction (3 ranks): 23%/46%/70% chance to avoid interruption while channeling Drain Life, Drain Soul, Drain Mana, and Wrack."
    },
    "talentNote": "Fel Concentration (3/3) - AFFLICTION Tree.",
    "trainerTrain": [
      "Corruption (Rank 3)",
      "Drain Mana (Rank 1)",
      "Life Tap (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Amplify Curse + Bane of Agony -> Instant Corruption -> Drain Life -> Wand."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "25": {
    "title": "Nightfall (1/2) & Duskwood & Wetlands Quests",
    "zone": "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    "zoneRange": "25-30",
    "hubs": "Thalanaar / Shimmering Flats (Flight Master, Innkeeper)",
    "zoneInstructions": "Quest through Duskwood (Darkshire) and Wetlands (Menethil Harbor) and reach Thalanaar / Shimmering Flats on top of the canyon needle. Grab the Flight Path! Pick up 'Alien Egg', 'Wind Rider', and 'A Different Approach'.",
    "talent": {
      "name": "Amplify Curse",
      "rank": "1/1",
      "tree": "affliction",
      "why": "Increases the effect of your next Bane of Agony by 50% or Curse of Exhaustion by 20% on a 3 min cooldown."
    },
    "talentNote": "Amplify Curse (1/1) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Bane of Agony -> Drain Life",
      "Watch for Nightfall 'Shadow Trance' buff -> Immediately fire INSTANT SHADOW BOLT!"
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "26": {
    "title": "NIGHTFALL (2/2) & Gravestone Scepter Prep",
    "zone": "Duskwood (Darkshire) & Ashenvale (Astranaar)",
    "zoneRange": "25-30",
    "hubs": "Thalanaar / Shimmering Flats, Astranaar",
    "zoneInstructions": "Max out Nightfall to 2/2 (4% proc chance per tick). With Corruption and Drain Life ticking simultaneously, Nightfall procs frequently! Pick up 'Blackfathom Villainy' for Blackfathom Deeps—the quest reward is the legendary GRAVESTONE SCEPTER (29.0 DPS Shadow Wand!).",
    "talent": {
      "name": "Nightfall",
      "rank": "1/2",
      "tree": "affliction",
      "why": "Gives your Corruption and Drain Life ticks a 2% / 4% chance to grant an instant-cast Shadow Bolt."
    },
    "talentNote": "Nightfall (1/2) - AFFLICTION Tree.",
    "trainerTrain": [
      "Demon Armor (Rank 2)",
      "Curse of Recklessness (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Agony -> Drain Life -> INSTANT Shadow Bolt on proc!"
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": [
      {
        "name": "Gravestone Scepter",
        "quality": "rare",
        "source": "Quest: Blackfathom Villainy (BFD)",
        "stats": "29.0 DPS, Shadow Damage, Speed 1.50, +5 Shadow Res",
        "tip": "👑 The legendary leveling wand! Carries you all the way to level 45!"
      }
    ]
  },
  "27": {
    "title": "Grim Reach (1/2) & Shimmering Flats Entrance",
    "zone": "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    "zoneRange": "25-30",
    "hubs": "Thalanaar / Shimmering Flats",
    "zoneInstructions": "Clear the Galak Centaur camps in the Duskwood / Wetlands basin. Complete 'Assault on Thalanaar / Shimmering Flats'. Turn in 'Alien Egg'.",
    "talent": {
      "name": "Nightfall",
      "rank": "2/2",
      "tree": "affliction",
      "why": "Gives your Corruption and Drain Life ticks a 2% / 4% chance to grant an instant-cast Shadow Bolt."
    },
    "talentNote": "Nightfall (2/2) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Tag from 33 yards with Instant Corruption -> Agony -> Drain Life."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "28": {
    "title": "Grim Reach (2/2) & Southshore Syndicate",
    "zone": "Hillsbrad Foothills (Syndicate Camps)",
    "zoneRange": "25-30",
    "hubs": "Southshore",
    "zoneInstructions": "Travel back to Hillsbrad Foothills. Clear Durnholde Keep and the Syndicate camps for 'The Battle for Hillsbrad' finale and 'Prison Break in Durnholde'.",
    "talent": {
      "name": "Grim Reach",
      "rank": "1/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 2 Affliction: Increases the range of your Affliction spells by 10%/20%."
    },
    "talentNote": "Grim Reach (1/2) - AFFLICTION Tree.",
    "trainerTrain": [
      "Banish (Rank 1)",
      "Bane of Agony (Rank 3)",
      "Shadow Bolt (Rank 5)",
      "Create Firestone (Lesser)",
      "Create Soulstone (Lesser)",
      "Immolate (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "36yd Corruption -> 36yd Agony -> Drain Life -> Instant Shadow Bolt on Nightfall proc."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "29": {
    "title": "Improved Drain Life (1/5) & Level 30 Preparation",
    "zone": "Hillsbrad Foothills (Southshore)",
    "zoneRange": "25-30",
    "hubs": "Mirage Raceway (Shimmering Flats)",
    "zoneInstructions": "Head east into the Shimmering Flats! Grab the quests at the Gnomish and Goblin race track: 'Rocket Car Parts', 'Salt Flat Venom', and 'Hardened Shells'. Prepare for Level 30 Felhunter quest!",
    "talent": {
      "name": "Grim Reach",
      "rank": "2/2",
      "tree": "affliction",
      "why": "WoW Forever Tier 2 Affliction: Increases the range of your Affliction spells by 10%/20%."
    },
    "talentNote": "Grim Reach (2/2) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Instant Corruption -> Bane of Agony -> Drain Life -> Drain Soul on kill."
    ],
    "gearTip": "WoW Forever: DoTs can crit! Stack Bane of Agony + Corruption + Utility Curse, then Drain Life (pushback-protected by Fel Concentration) or Wand.",
    "dungeonGear": []
  },
  "30": {
    "title": "SIPHON LIFE UNLOCKED (1/1) & FELHUNTER MINION!",
    "zone": "Duskwood -> Wetlands -> Stormwind (The Slaughtered Lamb)",
    "zoneRange": "30-35",
    "hubs": "Thalanaar / Shimmering Flats, Mirage Raceway, Stormwind (The Slaughtered Lamb)",
    "zoneInstructions": "MASSIVE MILESTONE! 1) Train SIPHON LIFE—a permanent 30-second heal-over-time that damages the enemy while continually healing you! 2) Accept 'Tome of the Cabal' (Felhunter Class Quest) from Strahad Farsan / Gakin in Stormwind (The Slaughtered Lamb). Travel to Ratchet, Hillsbrad, and Duskwood / Wetlands to gather the pages and summon your Felhunter (magic devourer and caster slayer)!",
    "talent": {
      "name": "Siphon Life",
      "rank": "1/1",
      "tree": "affliction",
      "why": "Transfers health from the target to the caster every 3 sec for 30 sec. Foundation of Affliction soloing."
    },
    "talentNote": "Siphon Life (1/1) - AFFLICTION Tree.",
    "trainerTrain": [
      "Summon Felhunter (Quest)",
      "Enslave Demon (Rank 1)",
      "Drain Life (Rank 3)",
      "Drain Soul (Rank 3)",
      "Hellfire (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Shadow Damage gear makes Siphon Life tick for massive healing numbers.",
    "dungeonGear": [
      {
        "name": "Hypnotic Blade",
        "quality": "rare",
        "source": "Scarlet Monastery (Library)",
        "stats": "+8 Intellect, +3 Spirit, +9 Spell Damage",
        "tip": "Incredible caster one-hand dagger."
      }
    ]
  },
  "31": {
    "title": "Shadow Mastery (1/5) & Shimmering Flats Speedrun",
    "zone": "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Mirage Raceway",
    "zoneInstructions": "The Shimmering Flats is the single best solo grinding zone in the game! Mobs are densely packed turtles, basilisks, and scorpids with no line of sight obstructions. Dot 2-3 mobs simultaneously and let Siphon Life heal you through everything!",
    "talent": {
      "name": "Suppression",
      "rank": "1/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Increases Affliction hit chance by 1%-5% and reduces threat by 4%-20%."
    },
    "talentNote": "Suppression (1/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Heavy Silk Bandages heal for 640 HP.",
    "dungeonGear": []
  },
  "32": {
    "title": "Shadow Mastery (2/5) & Arathi Highlands Arrival",
    "zone": "Arathi Highlands (Refuge Pointe)",
    "zoneRange": "30-35",
    "hubs": "Refuge Pointe (Flight Master, Innkeeper)",
    "zoneInstructions": "Travel east from Southshore across the bridge into Arathi Highlands. Secure the Refuge Pointe Flight Path. Pick up 'Refuge Pointe', 'Foul Magics', and 'Sigil of Stromgarde'.",
    "talent": {
      "name": "Suppression",
      "rank": "2/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Increases Affliction hit chance by 1%-5% and reduces threat by 4%-20%."
    },
    "talentNote": "Suppression (2/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Curse of the Elements (Rank 1)",
      "Fear (Rank 2)",
      "Shadow Ward (Rank 1)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Look for 'Of Shadow Wrath' shoulders and belts.",
    "dungeonGear": []
  },
  "33": {
    "title": "Shadow Mastery (3/5) & Desolace (Nijel's Point)",
    "zone": "Desolace (Nijel's Point / Nijel's Point)",
    "zoneRange": "30-35",
    "hubs": "Nijel's Point, Nijel's Point",
    "zoneInstructions": "Travel west from Stonetalon into Desolace. Grab Nijel's Point and Nijel's Point flight paths. Complete 'Gelkis Alliance' (kill Magram centaur) and 'Bone Collector'.",
    "talent": {
      "name": "Suppression",
      "rank": "3/5",
      "tree": "affliction",
      "why": "WoW Forever Tier 1 Affliction: Increases Affliction hit chance by 1%-5% and reduces threat by 4%-20%."
    },
    "talentNote": "Suppression (3/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Nijel's Point has fishing vendors and fish quests.",
    "dungeonGear": []
  },
  "34": {
    "title": "Shadow Mastery (4/5) & Stranglethorn Vale Landing",
    "zone": "Stranglethorn Vale (Rebel Camp / Booty Bay Base Camp)",
    "zoneRange": "30-35",
    "hubs": "Rebel Camp / Booty Bay Base Camp (Zeppelin to Stormwind (The Slaughtered Lamb)/Ironforge / Stormwind)",
    "zoneInstructions": "Take the Zeppelin from Stormwind (The Slaughtered Lamb) directly to Rebel Camp / Booty Bay Base Camp in Stranglethorn Vale! Grab the Flight Path. Pick up 'Welcome to the Jungle', 'Bloodscalp Ears', and 'Hunt for Yenniku'.",
    "talent": {
      "name": "Improved Drain Life",
      "rank": "1/5",
      "tree": "affliction",
      "why": "Increases the health drained by your Drain Life spell by 2% to 10%."
    },
    "talentNote": "Improved Drain Life (1/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Create Healthstone (Rank 3)",
      "Corruption (Rank 4)",
      "Searing Pain (Rank 2)",
      "Rain of Fire (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Keep PvP trinket or healthstone ready on Rebel Camp / Booty Bay's contested roads.",
    "dungeonGear": []
  },
  "35": {
    "title": "10% SHADOW MASTERY (5/5) & Nesingwary Camp",
    "zone": "Stranglethorn Vale (Nesingwary Expedition)",
    "zoneRange": "35-40",
    "hubs": "Rebel Camp / Booty Bay, Nesingwary's Camp",
    "zoneInstructions": "MAX SHADOW MASTERY! All Shadow spells (Corruption, Drain Life, Siphon Life, Agony, Shadow Bolt) deal +10% MORE DAMAGE! Complete the Tiger, Panther, and Raptor mastery hunting quests at Nesingwary's camp.",
    "talent": {
      "name": "Shadow Mastery",
      "rank": "1/5",
      "tree": "affliction",
      "why": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
    },
    "talentNote": "Shadow Mastery (1/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Robes of Arugal or Robe of the Lich (from Razorfen Downs).",
    "dungeonGear": [
      {
        "name": "Robe of the Lich",
        "quality": "rare",
        "source": "Razorfen Downs (Amnennar)",
        "stats": "+20 Stamina, +14 Shadow Spell Damage",
        "tip": "⭐ Incredible leveling robe for Affliction Warlocks!"
      }
    ]
  },
  "36": {
    "title": "Demonic Embrace (1/5) & Badlands Incursion",
    "zone": "Badlands (Thelsamar / Thorium Point)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point (Flight Master, Inn)",
    "zoneInstructions": "Take the flight to Refuge Pointe and run south through Loch Modan into the Badlands! Reach Thelsamar / Thorium Point and claim the Flight Path. Pick up 'Badlands Reagents' and 'Mirages'.",
    "talent": {
      "name": "Shadow Mastery",
      "rank": "2/5",
      "tree": "affliction",
      "why": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
    },
    "talentNote": "Shadow Mastery (2/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Demon Armor (Rank 3)",
      "Shadow Bolt (Rank 6)",
      "Life Tap (Rank 4)",
      "Drain Mana (Rank 2)",
      "Curse of Weakness (Rank 4)",
      "Create Firestone (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Thelsamar / Thorium Point vendor sells level 35+ food, water, and reagents.",
    "dungeonGear": []
  },
  "37": {
    "title": "Demonic Embrace (2/5) & Dustbelcher Ogre Caves",
    "zone": "Badlands (Dustbelcher Grotto)",
    "zoneRange": "35-40",
    "hubs": "Thelsamar / Thorium Point",
    "zoneInstructions": "Clear Dustbelcher Ogres and Lesser Rock Elementals in the Badlands for Lotwil Veriatus. Farm Solid Stone and Elemental Earth (sells for big gold on AH!).",
    "talent": {
      "name": "Shadow Mastery",
      "rank": "3/5",
      "tree": "affliction",
      "why": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
    },
    "talentNote": "Shadow Mastery (3/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Elemental Earth from rock elementals is valuable—hold for AH sale.",
    "dungeonGear": []
  },
  "38": {
    "title": "Demonic Embrace (3/5) & Swamp of Sorrows",
    "zone": "Swamp of Sorrows (Nethergarde Keep)",
    "zoneRange": "35-40",
    "hubs": "Nethergarde Keep (Flight Master)",
    "zoneInstructions": "Head to Nethergarde Keep in Swamp of Sorrows. Grab the Flight Path. Complete 'Fall Savage' and kill Swamp Jaguars and Sorrow Spinners.",
    "talent": {
      "name": "Shadow Mastery",
      "rank": "4/5",
      "tree": "affliction",
      "why": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
    },
    "talentNote": "Shadow Mastery (4/5) - AFFLICTION Tree.",
    "trainerTrain": [
      "Create Soulstone (Rank 3)",
      "Bane of Agony (Rank 4)",
      "Drain Life (Rank 4)",
      "Immolate (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Nethergarde Keep innkeeper and flight path make Swamp of Sorrows easy to traverse.",
    "dungeonGear": []
  },
  "39": {
    "title": "Demonic Embrace (4/5) & Preparation for Mount!",
    "zone": "Stranglethorn Vale (Rebel Camp / Booty Bay & Bloodscalp Ruins)",
    "zoneRange": "35-40",
    "hubs": "Rebel Camp / Booty Bay Base Camp",
    "zoneInstructions": "Return to Rebel Camp / Booty Bay and finish Bloodscalp Ruins quests. Gather 90 silver (Warlock mount is practically FREE at trainer!). Level 40 is right around the corner!",
    "talent": {
      "name": "Shadow Mastery",
      "rank": "5/5",
      "tree": "affliction",
      "why": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
    },
    "talentNote": "Shadow Mastery (5/5) - AFFLICTION Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Life Tap + First Aid Bandage / First Aid between pulls for zero downtime!"
    ],
    "gearTip": "Prepare to visit Stormwind (The Slaughtered Lamb) / Stormwind / Ironforge Warlock Trainer at 40.",
    "dungeonGear": []
  },
  "40": {
    "title": "FELSTEED FREE MOUNT & DARK PACT (1/1) - INFINITE MANA!",
    "zone": "Stormwind (The Slaughtered Lamb) / Ironforge / Stormwind -> Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Stormwind (The Slaughtered Lamb), Gadgetzan",
    "zoneInstructions": "THE ULTIMATE WARLOCK MILESTONE! 1) Learn 'Summon Felsteed' directly from your Warlock trainer—A FREE 60% MOUNT! No 100 gold cost like other classes! 2) Learn DARK PACT (Affliction 31-point capstone)! Dark Pact instantly drains 150 mana from your summoned demon and transfers it directly to you! Keep your Imp or Succubus out, and you have INFINITE MANA without spending health or drinking water ever again!",
    "talent": {
      "name": "Dark Pact",
      "rank": "1/1",
      "tree": "affliction",
      "why": "Drains 150-300 mana from your summoned demon and transfers it directly to you. Eliminates mana downtime."
    },
    "talentNote": "Dark Pact (1/1) - AFFLICTION Tree.",
    "trainerTrain": [
      "Howl of Terror (Rank 1)",
      "Summon Felsteed (FREE Mount!)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Mount increases questing and travel speed by 60%! Head immediately to Tanaris (Gadgetzan).",
    "dungeonGear": [
      {
        "name": "Spellshock Wand",
        "quality": "rare",
        "source": "World Drop / AH",
        "stats": "48.8 DPS, Arcane Damage",
        "tip": "Superb wand upgrade around level 40-45."
      }
    ]
  },
  "41": {
    "title": "Demonic Embrace (5/5) & Tanaris (Gadgetzan)",
    "zone": "Tanaris (Gadgetzan)",
    "zoneRange": "40-45",
    "hubs": "Gadgetzan (Flight Master, Neutral City)",
    "zoneInstructions": "Ride your fiery Felsteed into Gadgetzan! Pick up 'WANTED: Caliph Scorpidsting', 'Water Pouch Bounty', and 'Wastewander Justice'. Farm Wastewanders in the desert dunes.",
    "talent": {
      "name": "Demonic Embrace",
      "rank": "1/5",
      "tree": "demonology",
      "why": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
    },
    "talentNote": "Demonic Embrace (1/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Water Pouch bounty gives massive XP and gold.",
    "dungeonGear": []
  },
  "42": {
    "title": "Improved Voidwalker (1/3) & Nether Force Wand",
    "zone": "Tanaris (Gadgetzan & Noonshade Ruins)",
    "zoneRange": "40-45",
    "hubs": "Gadgetzan",
    "zoneInstructions": "Complete 'More Wastewander Justice' and farm Dunemaul Ogres. Complete the Tanaris wand quest for the NETHER FORCE WAND (40.5 Shadow DPS!).",
    "talent": {
      "name": "Demonic Embrace",
      "rank": "2/5",
      "tree": "demonology",
      "why": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
    },
    "talentNote": "Demonic Embrace (2/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Death Coil (Rank 1)",
      "Corruption (Rank 5)",
      "Banish (Rank 2)",
      "Curse of Recklessness (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Nether Force Wand: 40.5 Shadow DPS!",
    "dungeonGear": [
      {
        "name": "Nether Force Wand",
        "quality": "rare",
        "source": "Tanaris Quest Reward",
        "stats": "40.5 DPS, Shadow Damage",
        "tip": "Massive wand upgrade in Tanaris."
      }
    ]
  },
  "43": {
    "title": "Improved Voidwalker (2/3) & Feralas (Feathermoon Stronghold)",
    "zone": "Feralas (Feathermoon Stronghold)",
    "zoneRange": "40-45",
    "hubs": "Feathermoon Stronghold (Flight Master, Innkeeper)",
    "zoneInstructions": "Travel from Desolace / Nijel's Point into Feralas! Reach Feathermoon Stronghold and grab the Flight Path. Pick up 'A New Cloak's Sheen', 'Gordunni Cobalt', and 'The Woodpaw Gnolls'.",
    "talent": {
      "name": "Demonic Embrace",
      "rank": "3/5",
      "tree": "demonology",
      "why": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
    },
    "talentNote": "Demonic Embrace (3/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Feathermoon Stronghold has leatherworking and tailoring trainers.",
    "dungeonGear": []
  },
  "44": {
    "title": "Improved Voidwalker (3/3) & Hinterlands Arrival",
    "zone": "The Hinterlands (Aerie Peak)",
    "zoneRange": "40-45",
    "hubs": "Aerie Peak (Flight Master on coast)",
    "zoneInstructions": "Take the Zeppelin to Stormwind (The Slaughtered Lamb), fly to Southshore, and head northeast through the mountain pass into The Hinterlands! Reach Aerie Peak on the eastern coast. Claim the Flight Path.",
    "talent": {
      "name": "Demonic Embrace",
      "rank": "4/5",
      "tree": "demonology",
      "why": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
    },
    "talentNote": "Demonic Embrace (4/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Curse of Shadow (Rank 1)",
      "Shadow Bolt (Rank 7)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Hinterlands quests reward exceptional blue items for casters.",
    "dungeonGear": []
  },
  "45": {
    "title": "FEL DOMINATION (1/1) - INSTANT PET SUMMON!",
    "zone": "The Hinterlands & Tanaris (Zul'Farrak)",
    "zoneRange": "45-50",
    "hubs": "Aerie Peak, Gadgetzan",
    "zoneInstructions": "HUGE DEFENSIVE TOOL! Fel Domination reduces your next pet summon cast time by 5.5 seconds and its mana cost by 50% on a 15-minute cooldown! If your pet dies or you need an instant Voidwalker Sacrifice shield in PvP/danger, pop Fel Domination and summon in 0.5 seconds flat!",
    "talent": {
      "name": "Demonic Embrace",
      "rank": "5/5",
      "tree": "demonology",
      "why": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
    },
    "talentNote": "Demonic Embrace (5/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Zul'Farrak run: Zum'rah's Vexing Cane (+Spell Damage staff).",
    "dungeonGear": [
      {
        "name": "Zum'rah's Vexing Cane",
        "quality": "rare",
        "source": "Witch Doctor Zum'rah (Zul'Farrak)",
        "stats": "+10 Stamina, +21 Shadow Spell Damage",
        "tip": "🔥 Premier Warlock staff from ZF!"
      }
    ]
  },
  "46": {
    "title": "Fel Intellect (1/5) & Searing Gorge",
    "zone": "Searing Gorge (Thorium Point)",
    "zoneRange": "45-50",
    "hubs": "Thorium Point (Flight Master)",
    "zoneInstructions": "Travel to Searing Gorge via the Badlands key gate. Grab Thorium Point flight path. Complete 'STOLEN: Smithing Tuyere and Lookout's Spyglass', 'Incendosaurs? Whatever-osaurs!', and 'The Flawless Flame'.",
    "talent": {
      "name": "Improved Voidwalker",
      "rank": "1/3",
      "tree": "demonology",
      "why": "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, and Sacrifice by 10% to 30%."
    },
    "talentNote": "Improved Voidwalker (1/3) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Create Healthstone (Greater)",
      "Create Soulstone (Greater)",
      "Demon Armor (Rank 4)",
      "Drain Life (Rank 5)",
      "Life Tap (Rank 5)",
      "Drain Soul (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Thorium Brotherhood reputation starts here.",
    "dungeonGear": []
  },
  "47": {
    "title": "Fel Intellect (2/5) & Feralas Ruins",
    "zone": "Feralas (Ruins of Ravenwind & Isildien)",
    "zoneRange": "45-50",
    "hubs": "Feathermoon Stronghold",
    "zoneInstructions": "Return to Feralas and finish the high-level quests at the Ruins of Ravenwind (Harpies) and Isildien (Ogres). Turn in Gordok scrolls.",
    "talent": {
      "name": "Improved Voidwalker",
      "rank": "2/3",
      "tree": "demonology",
      "why": "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, and Sacrifice by 10% to 30%."
    },
    "talentNote": "Improved Voidwalker (2/3) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Vendor gray drops in Feathermoon Stronghold.",
    "dungeonGear": []
  },
  "48": {
    "title": "Fel Intellect (3/5) & Tanaris South Coast",
    "zone": "Tanaris (Southbreak Shore & Thistleshrub Valley)",
    "zoneRange": "45-50",
    "hubs": "Gadgetzan",
    "zoneInstructions": "Head to Thistleshrub Valley in southwest Tanaris. Clear Gnarled Thistleshrubs for 'Tooga's Quest' and pirate camps on the Southbreak Shore for Southsea pirate hats.",
    "talent": {
      "name": "Improved Voidwalker",
      "rank": "3/3",
      "tree": "demonology",
      "why": "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, and Sacrifice by 10% to 30%."
    },
    "talentNote": "Improved Voidwalker (3/3) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Bane of Agony (Rank 5)",
      "Soul Fire (Rank 1)",
      "Immolate (Rank 6)",
      "Searing Pain (Rank 3)",
      "Rain of Fire (Rank 3)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Prepare soul shards and reagents for your level 50 class quest.",
    "dungeonGear": []
  },
  "49": {
    "title": "Fel Intellect (4/5) & Blasted Lands Initiation",
    "zone": "Blasted Lands (Bloodvenom / Nethergarde)",
    "zoneRange": "45-50",
    "hubs": "Nethergarde Keep -> Bloodvenom Post",
    "zoneInstructions": "Travel south from Swamp of Sorrows into the crimson wastes of Blasted Lands. Speak to Bloodmage Lynnore and Kum'isha the Collector. Complete 'A Boar's Vitality', 'Snickerfang Jowls', and 'The Decisive Strife'.",
    "talent": {
      "name": "Fel Intellect",
      "rank": "1/5",
      "tree": "demonology",
      "why": "Increases the maximum mana of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Intellect (1/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Blasted Lands buff consumables grant +25 Stamina or +25 Intellect for 1 hour!",
    "dungeonGear": []
  },
  "50": {
    "title": "15% PET MANA (5/5) & UN'GORO CRATER EXPLORATION!",
    "zone": "Un'Goro Crater (Marshal's Stand / Alliance Camp)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand (Un'Goro Crater)",
    "zoneInstructions": "THE DINO CRATER SPEEDRUN! Descend from Tanaris into the prehistoric jungle of Un'Goro Crater. Grab all quests: 'It's a Secret to Everybody' (Linken chain), 'Lurking Prowlers', 'Alien Ecology', and 'Chasing A-Me 01'. Dinos give massive XP!",
    "talent": {
      "name": "Fel Intellect",
      "rank": "2/5",
      "tree": "demonology",
      "why": "Increases the maximum mana of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Intellect (2/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Inferno (Quest)",
      "Corruption (Rank 6)",
      "Drain Mana (Rank 3)",
      "Curse of Weakness (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Un'Goro Soil and Bloodpetal Sprouts are needed for quests.",
    "dungeonGear": []
  },
  "51": {
    "title": "Master Summoner (1/2) & Un'Goro Dinosaurs",
    "zone": "Un'Goro Crater (Tar Pits & Golakka Hot Springs)",
    "zoneRange": "50-55",
    "hubs": "Marshal's Stand",
    "zoneInstructions": "Kill Stegodons, Pterodactyls, and Tar Beasts around Golakka Hot Springs. Complete 'Super Sticky' and 'Volcanic Activity'.",
    "talent": {
      "name": "Fel Domination",
      "rank": "1/1",
      "tree": "demonology",
      "why": "Your next Imp, Voidwalker, Succubus, or Felhunter summon spell has its cast time reduced by 5.5s and mana cost by 50%."
    },
    "talentNote": "Fel Domination (1/1) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Look for Devilsaur spawns—call out to high-level guildies or skinners.",
    "dungeonGear": []
  },
  "52": {
    "title": "Master Summoner (2/2) & Felwood (Bloodvenom Post)",
    "zone": "Felwood (Bloodvenom Post)",
    "zoneRange": "50-55",
    "hubs": "Bloodvenom Post (Flight Master)",
    "zoneInstructions": "Travel north into the corrupted forests of Felwood. Claim the Bloodvenom Post Flight Path. Pick up 'Forces of Jaedenar', 'Well of Corruption', and 'Cleansing Felwood'.",
    "talent": {
      "name": "Fel Intellect",
      "rank": "3/5",
      "tree": "demonology",
      "why": "Increases the maximum mana of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Intellect (3/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Shadow Bolt (Rank 8)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Corrupted flowers in Felwood provide Whipper Root Tubers (instant heal!).",
    "dungeonGear": []
  },
  "53": {
    "title": "Fel Stamina (1/5) & Jaedenar Cultists",
    "zone": "Felwood (Jaedenar & Shadow Hold)",
    "zoneRange": "50-55",
    "hubs": "Bloodvenom Post",
    "zoneInstructions": "Descend into Jaedenar and clear Shadow Council Warlocks and Infernals. Complete 'A Husband's Revenge' and collect Corrupted Soul Shards.",
    "talent": {
      "name": "Fel Intellect",
      "rank": "4/5",
      "tree": "demonology",
      "why": "Increases the maximum mana of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Intellect (4/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Borean Mantle from world drop or Scholomance prep.",
    "dungeonGear": []
  },
  "54": {
    "title": "Fel Stamina (2/5) & Western Plaguelands (The Bulwark)",
    "zone": "Western Plaguelands (The Bulwark)",
    "zoneRange": "50-55",
    "hubs": "The Bulwark (Elwynn Forest/WPL border, Flight Master)",
    "zoneInstructions": "Fly to Goldshire and run east through The Bulwark into Western Plaguelands! Pick up the Cauldron quest chain: 'A Plague Upon Thee', 'Target: Felstone Field', and 'Target: Dalson's Tears'. Clear the undead scythemen and ghouls.",
    "talent": {
      "name": "Fel Intellect",
      "rank": "5/5",
      "tree": "demonology",
      "why": "Increases the maximum mana of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Intellect (5/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Create Soulstone (Major)",
      "Demon Armor (Rank 5)",
      "Drain Life (Rank 6)",
      "Hellfire (Rank 2)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Cauldron quest turn-ins grant gigantic lump-sum XP payouts!",
    "dungeonGear": []
  },
  "55": {
    "title": "Fel Stamina (3/5) & Winterspring (Everlook)",
    "zone": "Winterspring (Everlook)",
    "zoneRange": "55-60",
    "hubs": "Everlook (Flight Master, Neutral Goblin Town)",
    "zoneInstructions": "Pass through the Timbermaw Tunnel from Felwood into the snowy alpine peaks of Winterspring! Grab the Everlook Flight Path. Pick up 'Winterfall Intruders', 'Frostsaber Provisions', and 'Are We There, Yeti?'.",
    "talent": {
      "name": "Fel Stamina",
      "rank": "1/5",
      "tree": "demonology",
      "why": "Increases the maximum health of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Stamina (1/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Winterfall Furbolgs drop Firewater and Ekos (valuable raid consumables).",
    "dungeonGear": []
  },
  "56": {
    "title": "Fel Stamina (4/5) & Eastern Plaguelands",
    "zone": "Eastern Plaguelands (Light's Hope Chapel)",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel (Flight Master)",
    "zoneInstructions": "Ride east past Sorrow Hill into Eastern Plaguelands! Secure the Light's Hope Chapel Flight Path. Complete 'The Restless Souls', 'Carrion Grub Apocalypse', and 'Zaeldron's Head'.",
    "talent": {
      "name": "Master Summoner",
      "rank": "1/2",
      "tree": "demonology",
      "why": "Reduces the casting time of your summoning spells by 2s / 4s, and the mana cost by 20% / 40%."
    },
    "talentNote": "Master Summoner (1/2) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Life Tap (Rank 6)",
      "Fear (Rank 3)",
      "Immolate (Rank 7)",
      "Rain of Fire (Rank 4)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Collect Argent Dawn Valor Tokens from scourge mobs.",
    "dungeonGear": []
  },
  "57": {
    "title": "15% PET STAMINA (5/5) & Burning Steppes (Flame Crest)",
    "zone": "Burning Steppes (Flame Crest)",
    "zoneRange": "55-60",
    "hubs": "Flame Crest (Flight Master)",
    "zoneInstructions": "Travel south of Blackrock Mountain into Burning Steppes. Secure Flame Crest flight path. Complete 'Marrow Fiend', 'Broodling Essence', and 'Tablet of the Seven'.",
    "talent": {
      "name": "Master Summoner",
      "rank": "2/2",
      "tree": "demonology",
      "why": "Reduces the casting time of your summoning spells by 2s / 4s, and the mana cost by 20% / 40%."
    },
    "talentNote": "Master Summoner (2/2) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Blackrock Mountain dungeons: BRD, LBRS, Stratholme.",
    "dungeonGear": []
  },
  "58": {
    "title": "Improved Healthstone (1/2) & Dungeon Pre-BIS Runs",
    "zone": "Blackrock Depths & Stratholme",
    "zoneRange": "55-60",
    "hubs": "Flame Crest, Light's Hope Chapel",
    "zoneInstructions": "Start running high-level 5-man dungeons! Complete Blackrock Depths (Emperor Dagran Thaurissan), Scholomance, and Stratholme. Complete the Onyxia attunement chain starting in Thelsamar / Thorium Point.",
    "talent": {
      "name": "Fel Stamina",
      "rank": "2/5",
      "tree": "demonology",
      "why": "Increases the maximum health of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Stamina (2/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Create Healthstone (Major)",
      "Bane of Agony (Rank 6)",
      "Banish (Rank 3)",
      "Drain Soul (Rank 5)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Scholomance: Necropile Raiment set pieces.",
    "dungeonGear": [
      {
        "name": "Skibi's Pendant",
        "quality": "rare",
        "source": "Scholomance",
        "stats": "+15 Intellect, +5 Spirit, +14 Spell Damage",
        "tip": "Superb neck piece."
      }
    ]
  },
  "59": {
    "title": "Improved Healthstone (2/2) & Final Push to 60!",
    "zone": "Western Plaguelands (Hearthglen) & Winterspring",
    "zoneRange": "55-60",
    "hubs": "Light's Hope Chapel, Everlook",
    "zoneInstructions": "Final level before 60! Farm Scarlet Spellbinders in Hearthglen for Crusader Enchant formulas, or grind Winterfall Furbolgs in Winterspring. Turn in all completed dungeon and elite quests.",
    "talent": {
      "name": "Fel Stamina",
      "rank": "3/5",
      "tree": "demonology",
      "why": "Increases the maximum health of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Stamina (3/5) - DEMONOLOGY Tree.",
    "trainerTrain": [],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Collect 300 gold or prep materials for Epic Dreadsteed quest line at Level 60!",
    "dungeonGear": []
  },
  "60": {
    "title": "LEVEL 60 ACHIEVED - RAID READY & DREADSTEED AWAITS!",
    "zone": "Stormwind (The Slaughtered Lamb) / Ironforge / Stormwind / Dire Maul / Scholomance",
    "zoneRange": "60",
    "hubs": "Stormwind (The Slaughtered Lamb), Ironforge / Stormwind",
    "zoneInstructions": "CONGRATULATIONS! You have conquered Classic WoW and reached Level 60 as an Affliction Warlock! 1) Train max rank spells: Corruption Rank 10, Drain Life Rank 7, Shadow Bolt Rank 10, Curse of Shadows / Elements. 2) Begin the epic DREADSTEED OF XOROTH quest chain with Mor'zul Bloodbringer in Burning Steppes for your 100% Epic Mount! 3) Collect Pre-Raid BiS from Stratholme, Scholomance, and BRD. 4) Prepare for Molten Core and Onyxia's Lair!",
    "talent": {
      "name": "Fel Stamina",
      "rank": "4/5",
      "tree": "demonology",
      "why": "Increases the maximum health of your summoned demons by 3% to 15%."
    },
    "talentNote": "Fel Stamina (4/5) - DEMONOLOGY Tree.",
    "trainerTrain": [
      "Bane of Doom (Rank 1)",
      "Corruption (Rank 7)",
      "Shadow Bolt (Rank 9)",
      "Ritual of Doom",
      "Summon Dreadsteed (Epic Mount Quest)",
      "Demon Armor (Rank 6)",
      "Immolate (Rank 8)"
    ],
    "trainerSkip": [],
    "rotation": [
      "Send Voidwalker/Succubus -> Instant Corruption + Siphon Life + Bane of Agony (all 3 DoTs rolling!)",
      "Channel Drain Life (boosted by Improved Drains & Fel Concentration) -> fire instant Shadow Bolt on Nightfall proc",
      "Tap Dark Pact / Life Tap to convert pet mana or HP into full mana -> pull next mob with zero drinking!"
    ],
    "gearTip": "Crown of the Ogre King, Robe of the Void (Crafted Tailoring 300), Briarwood Reed, Rod of the Ogre Magi.",
    "dungeonGear": [
      {
        "name": "Robe of the Void",
        "quality": "epic",
        "source": "Tailoring (Skill 300)",
        "stats": "+14 Stamina, +46 Shadow Spell Damage, Use: Heal 1200",
        "tip": "🏆 The ultimate classic Warlock chestpiece!"
      },
      {
        "name": "Briarwood Reed",
        "quality": "rare",
        "source": "Jed Runewatcher (UBRS)",
        "stats": "Equip: +29 Spell Damage",
        "tip": "Essential pre-raid BiS trinket!"
      }
    ]
  }
};

const WARLOCK_TALENTS_CONFIG = [
  {
    "id": "suppression",
    "name": "Suppression",
    "max": 5,
    "tree": "affliction",
    "icon": "👁️",
    "desc": "WoW Forever Tier 1 Affliction: Increases Affliction hit chance by 1%-5% and reduces threat by 4%-20%."
  },
  {
    "id": "improved_corruption",
    "name": "Improved Corruption",
    "max": 5,
    "tree": "affliction",
    "icon": "☣️",
    "desc": "WoW Forever Tier 1 Affliction: Reduces Corruption cast time by 0.4s per rank (instant at 5/5) and increases periodic damage by up to 10%."
  },
  {
    "id": "improved_drain_soul",
    "name": "Improved Drains",
    "max": 3,
    "tree": "affliction",
    "icon": "💀",
    "desc": "WoW Forever Tier 2 Affliction: Increases the damage and health/mana drained by Drain Life, Drain Soul, and Drain Mana."
  },
  {
    "id": "improved_life_tap",
    "name": "Improved Life Tap",
    "max": 2,
    "tree": "affliction",
    "icon": "🩸",
    "desc": "WoW Forever Tier 1 Affliction: Increases the mana awarded by your Life Tap spell by 10%/20%."
  },
  {
    "id": "improved_drain_life",
    "name": "Improved Drain Life",
    "max": 5,
    "tree": "affliction",
    "icon": "🩸",
    "desc": "Increases the health drained by your Drain Life spell by 2% to 10%."
  },
  {
    "id": "fel_concentration",
    "name": "Fel Concentration",
    "max": 3,
    "tree": "affliction",
    "icon": "🛡️",
    "desc": "WoW Forever Tier 3 Affliction (3 ranks): 23%/46%/70% chance to avoid interruption while channeling Drain Life, Drain Soul, Drain Mana, and Wrack."
  },
  {
    "id": "improved_bane_of_agony",
    "name": "Improved Bane of Agony",
    "max": 2,
    "tree": "affliction",
    "icon": "☣️",
    "desc": "WoW Forever Tier 3 Affliction (2 ranks): Increases the damage done by your Bane of Agony spell."
  },
  {
    "id": "amplify_curse",
    "name": "Amplify Curse",
    "max": 1,
    "tree": "affliction",
    "icon": "⚡",
    "desc": "Increases the effect of your next Bane of Agony by 50% or Curse of Exhaustion by 20% on a 3 min cooldown."
  },
  {
    "id": "grim_reach",
    "name": "Grim Reach",
    "max": 2,
    "tree": "affliction",
    "icon": "🏹",
    "desc": "WoW Forever Tier 2 Affliction: Increases the range of your Affliction spells by 10%/20%."
  },
  {
    "id": "nightfall",
    "name": "Nightfall",
    "max": 2,
    "tree": "affliction",
    "icon": "🌑",
    "desc": "Gives your Corruption and Drain Life ticks a 2% / 4% chance to grant an instant-cast Shadow Bolt."
  },
  {
    "id": "siphon_life",
    "name": "Siphon Life",
    "max": 1,
    "tree": "affliction",
    "icon": "🩸",
    "desc": "Transfers health from the target to the caster every 3 sec for 30 sec. Foundation of Affliction soloing."
  },
  {
    "id": "shadow_mastery",
    "name": "Shadow Mastery",
    "max": 5,
    "tree": "affliction",
    "icon": "🔮",
    "desc": "Increases the damage dealt by your Shadow spells or effects by 2% to 10%."
  },
  {
    "id": "dark_pact",
    "name": "Dark Pact",
    "max": 1,
    "tree": "affliction",
    "icon": "🌀",
    "desc": "Drains 150-300 mana from your summoned demon and transfers it directly to you. Eliminates mana downtime."
  },
  {
    "id": "improved_healthstone",
    "name": "Improved Healthstone",
    "max": 2,
    "tree": "demonology",
    "icon": "💚",
    "desc": "Increases the amount of health restored by your Healthstone by 10% / 20%."
  },
  {
    "id": "improved_imp",
    "name": "Improved Imp",
    "max": 3,
    "tree": "demonology",
    "icon": "🔥",
    "desc": "Increases the effect of your Imp's Firebolt, Fire Shield, and Blood Pact spells by 10% to 30%."
  },
  {
    "id": "demonic_embrace",
    "name": "Demonic Embrace",
    "max": 5,
    "tree": "demonology",
    "icon": "💪",
    "desc": "Increases your total Stamina by 3% to 15%, but reduces your total Spirit by 1% to 5%."
  },
  {
    "id": "improved_voidwalker",
    "name": "Improved Voidwalker",
    "max": 3,
    "tree": "demonology",
    "icon": "🛡️",
    "desc": "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, and Sacrifice by 10% to 30%."
  },
  {
    "id": "fel_intellect",
    "name": "Fel Intellect",
    "max": 5,
    "tree": "demonology",
    "icon": "🧠",
    "desc": "Increases the maximum mana of your summoned demons by 3% to 15%."
  },
  {
    "id": "fel_domination",
    "name": "Fel Domination",
    "max": 1,
    "tree": "demonology",
    "icon": "⚡",
    "desc": "Your next Imp, Voidwalker, Succubus, or Felhunter summon spell has its cast time reduced by 5.5s and mana cost by 50%."
  },
  {
    "id": "fel_stamina",
    "name": "Fel Stamina",
    "max": 5,
    "tree": "demonology",
    "icon": "❤️",
    "desc": "Increases the maximum health of your summoned demons by 3% to 15%."
  },
  {
    "id": "master_summoner",
    "name": "Master Summoner",
    "max": 2,
    "tree": "demonology",
    "icon": "⏱️",
    "desc": "Reduces the casting time of your summoning spells by 2s / 4s, and the mana cost by 20% / 40%."
  },
  {
    "id": "improved_shadow_bolt",
    "name": "Improved Shadow Bolt",
    "max": 5,
    "tree": "destruction",
    "icon": "⚡",
    "desc": "Critical strikes from Shadow Bolt increase Shadow damage dealt to the target by 4% to 20% for 4 non-periodic strikes."
  },
  {
    "id": "cataclysm",
    "name": "Cataclysm",
    "max": 5,
    "tree": "destruction",
    "icon": "☄️",
    "desc": "Reduces the mana cost of your Destruction spells by 1% to 5%."
  },
  {
    "id": "bane",
    "name": "Bane",
    "max": 5,
    "tree": "destruction",
    "icon": "🔥",
    "desc": "Reduces the casting time of your Shadow Bolt and Immolate spells by 0.1s to 0.5s."
  },
  {
    "id": "devastation",
    "name": "Devastation",
    "max": 5,
    "tree": "destruction",
    "icon": "💥",
    "desc": "Increases the critical strike chance of your Destruction spells by 1% to 5%."
  },
  {
    "id": "shadowburn",
    "name": "Shadowburn",
    "max": 1,
    "tree": "destruction",
    "icon": "🔥",
    "desc": "Instantly blasts the target for Shadow damage. Requires 1 Soul Shard."
  },
  {
    "id": "ruin",
    "name": "Ruin",
    "max": 1,
    "tree": "destruction",
    "icon": "👑",
    "desc": "Increases the critical strike damage bonus of your Destruction spells by 100%."
  }
];

const WARLOCK_TALENT_ORDER = [
  "improved_corruption",
  "improved_corruption",
  "improved_corruption",
  "improved_corruption",
  "improved_corruption",
  "improved_life_tap",
  "improved_life_tap",
  "improved_drain_soul",
  "improved_drain_soul",
  "improved_drain_soul",
  "improved_bane_of_agony",
  "improved_bane_of_agony",
  "fel_concentration",
  "fel_concentration",
  "fel_concentration",
  "amplify_curse",
  "nightfall",
  "nightfall",
  "grim_reach",
  "grim_reach",
  "siphon_life",
  "suppression",
  "suppression",
  "suppression",
  "improved_drain_life",
  "shadow_mastery",
  "shadow_mastery",
  "shadow_mastery",
  "shadow_mastery",
  "shadow_mastery",
  "dark_pact",
  "demonic_embrace",
  "demonic_embrace",
  "demonic_embrace",
  "demonic_embrace",
  "demonic_embrace",
  "improved_voidwalker",
  "improved_voidwalker",
  "improved_voidwalker",
  "fel_intellect",
  "fel_intellect",
  "fel_domination",
  "fel_intellect",
  "fel_intellect",
  "fel_intellect",
  "fel_stamina",
  "master_summoner",
  "master_summoner",
  "fel_stamina",
  "fel_stamina",
  "fel_stamina"
];

if (typeof window !== "undefined") {
  window.WARLOCK_LEVEL_DATA = WARLOCK_LEVEL_DATA;
  window.WARLOCK_TALENTS_CONFIG = WARLOCK_TALENTS_CONFIG;
  window.WARLOCK_TALENT_ORDER = WARLOCK_TALENT_ORDER;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WARLOCK_LEVEL_DATA, WARLOCK_TALENTS_CONFIG, WARLOCK_TALENT_ORDER };
}
