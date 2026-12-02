-- WoW Forever: Complete Rogue Leveling Codex (Levels 1-60)
local addonName, addonTable = ...
WoWGuide_Rogue = WoWGuide_Rogue or {}
if addonTable then addonTable.Rogue = WoWGuide_Rogue end
_G["WoWGuide_Rogue"] = WoWGuide_Rogue

WoWGuide_Rogue.className = "ROGUE"
WoWGuide_Rogue.classColor = "FFF569"
WoWGuide_Rogue.title = "Combat Swords / Daggers Leveling"
WoWGuide_Rogue.specSummary = "19 Assassination / 32 Combat"
WoWGuide_Rogue.levels = {
  [1] = {
    title = "Coldridge Valley Awakening",
    zone = "Dun Morogh (Coldridge Valley)",
    zoneRange = "1-5",
    hubs = "Anvilmar",
    zoneInstructions = "Rise in Coldridge Valley! Speak to Solm Hargrin (Rogue Trainer) inside Anvilmar. Complete 'Dwarven Outfitters' and 'Coldridge Valley Mail Delivery'. Kill Wolves and Troggs around Anvilmar.",
    talent = nil,
    talentNote = "First talent point unlocks at Level 10. Prepare for Remorseless Attacks in Assassination.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {"Sinister Strike (Rank 1)", "Eviscerate (Rank 1)", "Stealth (Rank 1)"},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [2] = {
    title = "Eviscerate & Frostmane Trolls",
    zone = "Dun Morogh (Coldridge Valley)",
    zoneRange = "1-5",
    hubs = "Anvilmar",
    zoneInstructions = "Train Eviscerate (Rank 1) from Solm Hargrin. Complete 'The Boar Hunter' and 'A Refugee's Quandary'. Build 3-4 Combo Points with Sinister Strike -> finish with Eviscerate!",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [3] = {
    title = "Trolls of Frostmane Hold",
    zone = "Dun Morogh (Coldridge Valley)",
    zoneRange = "1-5",
    hubs = "Anvilmar",
    zoneInstructions = "Head west to Frostmane Hold for 'The Troll Cave'. Keep your best white/green dagger or 1H sword in Main Hand.",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [4] = {
    title = "Gouge & Road to Kharanos",
    zone = "Dun Morogh (Kharanos)",
    zoneRange = "5-10",
    hubs = "Anvilmar, Kharanos",
    zoneInstructions = "Train Stealth (Rank 1) and Backstab/Gouge as you leave Coldridge Valley through the tunnel to Kharanos. Pick up 'Beer Basted Boar Ribs' and 'Frostmane Hold'.",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {"Backstab (Rank 1)", "Pick Pocket (Rank 1)"},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [5] = {
    title = "Kharanos & First Aid Prep",
    zone = "Dun Morogh (Kharanos)",
    zoneRange = "5-10",
    hubs = "Kharanos, Ironforge",
    zoneInstructions = "Visit Hogral Bakkan (Rogue Trainer) in Kharanos. Train First Aid in Kharanos or Ironforge so you can Gouge -> Bandage mid-combat!",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [6] = {
    title = "Gouge & Wendigo Cave",
    zone = "Dun Morogh (Kharanos)",
    zoneRange = "5-10",
    hubs = "Kharanos",
    zoneInstructions = "Train Gouge (Rank 1) and Sinister Strike (Rank 2). Clear 'The Perfect Stout' and 'Shimmer Stout' near Brewnall Village and Gol'Bolar Quarry.",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {"Sinister Strike (Rank 2)", "Gouge (Rank 1)"},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [7] = {
    title = "Gol'Bolar Quarry & Amberstill Ranch",
    zone = "Dun Morogh (Kharanos)",
    zoneRange = "5-10",
    hubs = "Kharanos",
    zoneInstructions = "Complete 'Those Blasted Troggs!' at Gol'Bolar Quarry and 'Protecting the Herd' at Amberstill Ranch. Keep upgrading your 1H weapon.",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [8] = {
    title = "Evasion & Ironforge Weapon Master",
    zone = "Dun Morogh / Ironforge",
    zoneRange = "6-10",
    hubs = "Kharanos, Ironforge",
    zoneInstructions = "Train Evasion (Rank 1) and Sap (Rank 1). Visit Buliwyf Stonehand in Ironforge to train 1H Swords and Bows!",
    talent = nil,
    talentNote = "Talents unlock at Level 10.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {"Evasion (Rank 1)", "Eviscerate (Rank 2)"},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [9] = {
    title = "Dun Morogh Finale & Deeprun Tram",
    zone = "Dun Morogh / Elwynn Forest",
    zoneRange = "8-12",
    hubs = "Ironforge, Goldshire",
    zoneInstructions = "Wrap up Dun Morogh quests and take the Deeprun Tram from Ironforge to Stormwind (and Goldshire / Westfall) for fast Alliance questing!",
    talent = nil,
    talentNote = "First talent point at Level 10! You will choose Remorseless Attacks.",
    gearTip = "Equip the slowest, highest-damage 1H Sword in Main Hand! Agility gives AP, Crit %, Armor, and Dodge.",
    trainerTrain = {},
    rotation = {"Pull with your partner: Sinister Strike to 3-4 Combo Points -> Eviscerate", "Use Gouge (4s stun) to interrupt casts or step back for a First Aid bandage!"},
    dungeonGear = {
    }
  },
  [10] = {
    title = "DUAL WIELD SWORDS & Efficient Strikes (1/2)",
    zone = "Westfall / Loch Modan",
    zoneRange = "10-15",
    hubs = "Sentinel Hill, Thelsamar",
    zoneInstructions = "Train Dual Wielding, Sprint (Rank 1), and Slice and Dice (Rank 1)! Pick up 'Westfall Stew' and 'Goretusk Liver Pie' in Westfall.",
    talent = { name = "Efficient Strikes", rank = "1/2", tree = "combat", why = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!)." },
    talentNote = "Invest point into Efficient Strikes (1/2) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Sprint (Rank 1)", "Slice and Dice (Rank 1)", "Sap (Rank 1)", "Dual Wield"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
      { name = "Westfall / Loch Modan 1H Swords", quality = "uncommon", source = "Alliance Quest Rewards / AH", stats = "8.5+ DPS Slow MH + Fast OH", tip = "Dual Wield unlocks at Lvl 10! Slow 1H Sword in MH, fast Sword/Dagger in OH." },
    }
  },
  [11] = {
    title = "Efficient Strikes (2/2)  -  40-Energy Sinister Strike!",
    zone = "Westfall",
    zoneRange = "10-16",
    hubs = "Sentinel Hill, Moonbrook",
    zoneInstructions = "Keep Slice and Dice (+20% attack speed) active 100% of the time! Farm Defias Trappers and Harvest Watchers in Westfall.",
    talent = { name = "Efficient Strikes", rank = "2/2", tree = "combat", why = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!)." },
    talentNote = "Invest point into Efficient Strikes (2/2) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
    }
  },
  [12] = {
    title = "Improved Gouge (1/3)  -  Westfall",
    zone = "Westfall",
    zoneRange = "11-16",
    hubs = "Sentinel Hill",
    zoneInstructions = "Train Kick (Rank 1) to interrupt Defias Pillager Fireballs! Complete 'The People's Militia' chain.",
    talent = { name = "Improved Gouge", rank = "1/3", tree = "combat", why = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets." },
    talentNote = "Invest point into Improved Gouge (1/3) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Kick (Rank 1)", "Gouge (Rank 2)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
    }
  },
  [13] = {
    title = "Improved Gouge (2/3)  -  Westfall",
    zone = "Westfall",
    zoneRange = "12-17",
    hubs = "Sentinel Hill",
    zoneInstructions = "Clear 'Patrolling Westfall' and 'Keeper of the Flame' along the Longshore coast.",
    talent = { name = "Improved Gouge", rank = "2/3", tree = "combat", why = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets." },
    talentNote = "Invest point into Improved Gouge (2/3) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
      { name = "Beholder's Eye", quality = "uncommon", source = "Wandering Eye of Kilrogg", stats = "14-26 Dmg, 11.1 DPS, +2 Agi, +1 Stam", tip = "Live equipped on Peppeppettie!" },
    }
  },
  [14] = {
    title = "Improved Gouge (3/3)  -  Westfall",
    zone = "Westfall",
    zoneRange = "13-18",
    hubs = "Sentinel Hill, Stormwind",
    zoneInstructions = "With Improved Gouge (3/3), Gouge gives you a full 5.5s window to step back and First Aid Bandage during tough fights!",
    talent = { name = "Improved Gouge", rank = "3/3", tree = "combat", why = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets." },
    talentNote = "Invest point into Improved Gouge (3/3) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Sinister Strike (Rank 3)", "Garrote (Rank 1)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
    }
  },
  [15] = {
    title = "Deflection (1/5)  -  Redridge Mountains",
    zone = "Redridge Mountains",
    zoneRange = "15-20",
    hubs = "Lakeshire",
    zoneInstructions = "Head east from Elwynn into Redridge Mountains (Lakeshire). Pick up 'Encroaching Gnolls' and 'A Free Lunch'.",
    talent = { name = "Deflection", rank = "1/5", tree = "combat", why = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte." },
    talentNote = "Invest point into Deflection (1/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
    }
  },
  [16] = {
    title = "Deflection (2/5)  -  Redridge Mountains",
    zone = "Redridge Mountains",
    zoneRange = "15-20",
    hubs = "Lakeshire",
    zoneInstructions = "Train Lockpicking at Stormwind SI:7 and practice on the locked chests at Alther's Mill in northern Redridge!",
    talent = { name = "Deflection", rank = "2/5", tree = "combat", why = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte." },
    talentNote = "Invest point into Deflection (2/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Feint (Rank 1)", "Eviscerate (Rank 3)", "Pick Lock (Quest/Trainer)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
    }
  },
  [17] = {
    title = "Thief's Blade (Deadmines OH) & Deflection (3/5)",
    zone = "Westfall / Redridge",
    zoneRange = "16-20",
    hubs = "Sentinel Hill, Lakeshire",
    zoneInstructions = "Run Deadmines for Cruel Barb / Blackened Defias Armor, or farm Redridge gnolls for fast solo XP.",
    talent = { name = "Deflection", rank = "3/5", tree = "combat", why = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte." },
    talentNote = "Invest point into Deflection (3/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
      { name = "Thief's Blade", quality = "rare", source = "Mr. Smite (The Deadmines)", stats = "17-32 Dmg (14.4 DPS), Speed 1.70, +4 Agility", tip = "Fast 1.70 speed Off-Hand Sword from Deadmines!" },
    }
  },
  [18] = {
    title = "Deflection (4/5)  -  Redridge Mountains",
    zone = "Redridge Mountains",
    zoneRange = "17-22",
    hubs = "Lakeshire",
    zoneInstructions = "Complete 'Redridge Goulash' and 'Messenger to Stormwind'. Upgrade your main-hand sword on the Auction House or from quests.",
    talent = { name = "Deflection", rank = "4/5", tree = "combat", why = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte." },
    talentNote = "Invest point into Deflection (4/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Ambush (Rank 1)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
      { name = "Meteor Shard", quality = "rare", source = "Archmage Arugal (Shadowfang Keep)", stats = "16.8 DPS, Speed 1.80, Chance: Fireball", tip = "Superb fast off-hand or main-hand dungeon dagger!" },
    }
  },
  [19] = {
    title = "Cruel Barb (Deadmines MH) & Deflection (5/5)",
    zone = "Redridge / Wetlands",
    zoneRange = "18-24",
    hubs = "Lakeshire, Menethil Harbor",
    zoneInstructions = "Finish Redridge quests or fly to Menethil Harbor (Wetlands) for dense solo quests.",
    talent = { name = "Deflection", rank = "5/5", tree = "combat", why = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte." },
    talentNote = "Invest point into Deflection (5/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> keep Slice and Dice up", "Duo Tip: Have your partner pull 2 mobs, focus one down with 4-5 CP Eviscerate, Gouge if you pull aggro!"},
    dungeonGear = {
      { name = "Cruel Barb", quality = "rare", source = "Edwin VanCleef (The Deadmines)", stats = "30-57 Dmg (15.5 DPS), Speed 2.80, +12 Attack Power", tip = "THE #1 Early Main-Hand Sword! Slow 2.80 speed makes Sinister Strike & Riposte crush!" },
      { name = "Feet of the Lynx", quality = "rare", source = "World Drop / Auction House", stats = "63 Armor, +8 Agility, +3 Strength", tip = "Best low-level physical DPS leather boots in Classic!" },
      { name = "Blackened Defias Armor", quality = "rare", source = "Edwin VanCleef (The Deadmines)", stats = "92 Armor, +11 Stamina, +4 Strength, +3 Agility", tip = "Premier Deadmines chestpiece!" },
    }
  },
  [20] = {
    title = "RIPOSTE UNLOCKED (1/1) & Klaven's Tower Poisons!",
    zone = "Westfall / Stormwind (SI:7)",
    zoneRange = "20-25",
    hubs = "Stormwind SI:7, Sentinel Hill",
    zoneInstructions = "CRUCIAL LEVEL 20! Visit Mathias Shaw at Stormwind SI:7 for 'Klaven's Tower' (unlocks Poisons & Thistle Tea!). Train Backstab!",
    talent = { name = "Riposte", rank = "1/1", tree = "combat", why = "A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy." },
    talentNote = "Invest point into Riposte (1/1) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Poisons (Quest)", "Instant Poison (Rank 1)", "Crippling Poison (Rank 1)", "Distract", "Stealth (Rank 2)", "Backstab (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Feet of the Lynx", quality = "rare", source = "World Drop / AH", stats = "+8 Agility, +3 Strength", tip = "Best boots in Classic at Level 19-20." },
    }
  },
  [21] = {
    title = "Precision (1/5)  -  Wetlands",
    zone = "Wetlands",
    zoneRange = "20-25",
    hubs = "Menethil Harbor",
    zoneInstructions = "Keep Instant Poison coated on both weapons! Clear 'Claws from the Deep' and 'Young Crocolisk Skins' in Wetlands.",
    talent = { name = "Precision", rank = "1/5", tree = "combat", why = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses." },
    talentNote = "Invest point into Precision (1/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [22] = {
    title = "Precision (2/5)  -  Duskwood",
    zone = "Duskwood",
    zoneRange = "21-27",
    hubs = "Darkshire",
    zoneInstructions = "Head to Darkshire in Duskwood. Pick up 'The Legend of Stalvan', 'Raven Hill', and 'Wolves at Our Heels'.",
    talent = { name = "Precision", rank = "2/5", tree = "combat", why = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses." },
    talentNote = "Invest point into Precision (2/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Vanish (Rank 1)", "Sinister Strike (Rank 4)", "Garrote (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Wolfclaw Gloves", quality = "rare", source = "World Drop / AH", stats = "+6 Agility, +6 Stamina, +5 Strength", tip = "Superb rogue physical gloves." },
    }
  },
  [23] = {
    title = "Precision (3/5)  -  Duskwood",
    zone = "Duskwood",
    zoneRange = "22-27",
    hubs = "Darkshire, Raven Hill",
    zoneInstructions = "Hunt skeletal warriors and ghouls at Raven Hill. Use Backstab on every parry!",
    talent = { name = "Precision", rank = "3/5", tree = "combat", why = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses." },
    talentNote = "Invest point into Precision (3/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [24] = {
    title = "Precision (4/5)  -  Duskwood",
    zone = "Duskwood",
    zoneRange = "23-28",
    hubs = "Darkshire",
    zoneInstructions = "Train Shank (Rank 1)  -  your new WoW Forever off-hand energy generator! Hunt Nightbane Worgen in central Duskwood.",
    talent = { name = "Precision", rank = "4/5", tree = "combat", why = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses." },
    talentNote = "Invest point into Precision (4/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Shank (Rank 1)", "Eviscerate (Rank 4)", "Mind-numbing Poison (Rank 1)", "Pick Pocket (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [25] = {
    title = "PRECISION (5/5) +5% Hit & Triprunner Dungarees!",
    zone = "Duskwood / Ashenvale",
    zoneRange = "24-29",
    hubs = "Darkshire, Astranaar",
    zoneInstructions = "Complete 'Worgen in the Woods' and 'Look To The Stars' in Duskwood, or quest in Astranaar (Ashenvale).",
    talent = { name = "Precision", rank = "5/5", tree = "combat", why = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses." },
    talentNote = "Invest point into Precision (5/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Triprunner Dungarees", quality = "rare", source = "Rig Wars (Gnomeregan Quest)", stats = "101 Armor, +18 Agility, +6 Stamina, +3 Strength", tip = "Massive +18 Agility pants upgrade!" },
    }
  },
  [26] = {
    title = "Dual Wield Specialization (1/5)  -  Duskwood",
    zone = "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    zoneRange = "25-30",
    hubs = "Darkshire, Menethil Harbor",
    zoneInstructions = "Complete 'Worgen in the Woods', 'The Legend of Stalvan', and 'The Green Hills of Stranglethorn' prep. Clear Worgen and Undead camps in Duskwood.",
    talent = { name = "Dual Wield Specialization", rank = "1/5", tree = "combat", why = "Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "Invest point into Dual Wield Specialization (1/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Cheap Shot (Rank 1)", "Rupture (Rank 1)", "Kick (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [27] = {
    title = "Dual Wield Specialization (2/5)  -  Ashenvale",
    zone = "Ashenvale (Astranaar)",
    zoneRange = "25-30",
    hubs = "Astranaar (Flight Master)",
    zoneInstructions = "Head north to Astranaar in Ashenvale. Complete 'Raene's Cleansing' and 'Warsong Supplies'. Watch out for Alliance gankers near Astranaar.",
    talent = { name = "Dual Wield Specialization", rank = "2/5", tree = "combat", why = "Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "Invest point into Dual Wield Specialization (2/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [28] = {
    title = "Dual Wield Specialization (3/5)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore)",
    zoneRange = "25-30",
    hubs = "Southshore",
    zoneInstructions = "Quest from Southshore in Hillsbrad Foothills. Clear Syndicate camps and Hillsbrad Yeti caves for 'Syndicate Assassins', 'Costly Menace', and 'Soothing Turtle Bisque'. Pickpocket Syndicate members for lockboxes.",
    talent = { name = "Dual Wield Specialization", rank = "3/5", tree = "combat", why = "Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "Invest point into Dual Wield Specialization (3/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Instant Poison (Rank 2)", "Ambush (Rank 2)", "Sinister Strike (Rank 5)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Toxic Revenger", quality = "rare", source = "Viscous Fallout (Gnomeregan)", stats = "21.6 DPS, Speed 1.60, Chance: Poison", tip = "Great fast off-hand dagger for poison procs!" },
    }
  },
  [29] = {
    title = "Dual Wield Specialization (4/5)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "25-30",
    hubs = "Mirage Raceway",
    zoneInstructions = "MAX DUAL WIELD SPECIALIZATION! Your off-hand weapon now deals a full +50% DAMAGE, completely negating the dual-wield damage reduction! Head east into the salt flats of Mirage Raceway. Level 30 Blade Flurry unlocks on next ding!",
    talent = { name = "Dual Wield Specialization", rank = "4/5", tree = "combat", why = "Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "Invest point into Dual Wield Specialization (4/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [30] = {
    title = "BLADE FLURRY UNLOCKED (1/1)  -  #1 Duo Cleave!",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway",
    zoneInstructions = "COMBAT MASTERSTROKE! Learn BLADE FLURRY! Increases your attack speed by 20% AND causes your attacks to strike an additional nearby enemy for 15 seconds on a 2-minute cooldown! You can now pull 2 mobs at once, pop Blade Flurry + Slice and Dice, and shred both targets simultaneously!",
    talent = { name = "Blade Flurry", rank = "1/1", tree = "combat", why = "Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec on a 2 min cooldown. #1 Duo cleave cooldown!" },
    talentNote = "Invest point into Blade Flurry (1/1) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Kidney Shot (Rank 1)", "Deadly Poison (Rank 1)", "Feint (Rank 2)", "Gouge (Rank 3)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [31] = {
    title = "Hack and Slash (1/5)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway",
    zoneInstructions = "The salt flats are a paradise for Combat Rogues! Dense turtles, scorpids, and basilisks with no obstructions. Pop Blade Flurry every 2 minutes and cleave pairs of mobs.",
    talent = { name = "Hack and Slash", rank = "1/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "Invest point into Hack and Slash (1/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [32] = {
    title = "Hack and Slash (2/5)  -  Arathi Highlands",
    zone = "Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Refuge Pointe (Flight Master)",
    zoneInstructions = "Travel east from Hillsbrad into Arathi Highlands. Secure Refuge Pointe Flight Path. Complete 'Foul Magics', 'The Broken Sigil', and clear Boulderfist Ogres.",
    talent = { name = "Hack and Slash", rank = "2/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "Invest point into Hack and Slash (2/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Eviscerate (Rank 5)", "Garrote (Rank 3)", "Wound Poison (Rank 1)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [33] = {
    title = "Hack and Slash (3/5)  -  Desolace",
    zone = "Desolace (Nijel's Point)",
    zoneRange = "30-35",
    hubs = "Nijel's Point, Nijel's Point",
    zoneInstructions = "Travel into Desolace. Secure the Nijel's Point flight path. Complete 'Bone Collector' and 'Reagents for Reclaimers Inc.'. Clear Magram centaur camps with Blade Flurry cleave.",
    talent = { name = "Hack and Slash", rank = "3/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "Invest point into Hack and Slash (3/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [34] = {
    title = "Sword of Serenity (SM Quest) & Hack and Slash (4/5)",
    zone = "Stranglethorn Vale (Rebel Camp / Booty Bay)",
    zoneRange = "30-35",
    hubs = "Booty Bay / Rebel Camp Base Camp",
    zoneInstructions = "MAJOR UTILITY MILESTONE! Visit the Rogue Trainer to learn BLIND! Blinds the target for up to 10 seconds (consumes Blinding Powder). Essential for stopping runners, resetting fights, or controlling adds! Take Zeppelin to Rebel Camp / Booty Bay.",
    talent = { name = "Hack and Slash", rank = "4/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "Invest point into Hack and Slash (4/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Blind (Rank 1)", "Sprint (Rank 2)", "Distract (Rank 2)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
      { name = "Sword of Serenity", quality = "rare", source = "In the Name of the Light (Alliance SM Quest)", stats = "46-86 Dmg (30.0 DPS), Speed 2.20, +9 Stamina, +4 Spirit", tip = "Guaranteed Alliance Scarlet Monastery quest sword! Huge Duo power spike!" },
    }
  },
  [35] = {
    title = "HACK AND SLASH (5/5)  -  Extra Sword Swings!",
    zone = "Stranglethorn Vale (Nesingwary Expedition)",
    zoneRange = "35-40",
    hubs = "Booty Bay / Rebel Camp, Nesingwary's Camp",
    zoneInstructions = "MAX SWORD SPECIALIZATION! 5% chance on EVERY sword swing to trigger an immediate extra attack! Combined with fast off-hand and Slice and Dice, bonus attacks fly non-stop! Clear Tiger, Panther, and Raptor mastery quests.",
    talent = { name = "Hack and Slash", rank = "5/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "Invest point into Hack and Slash (5/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [36] = {
    title = "Vanquisher's Sword (RFD Quest) & Weapon Expertise (1/2)",
    zone = "Badlands (Thelsamar / Thorium Point)",
    zoneRange = "35-40",
    hubs = "Thelsamar / Thorium Point (Flight Master)",
    zoneInstructions = "Travel to Thelsamar / Thorium Point in the Badlands. Grab the Flight Path. Pick up 'Badlands Reagents' and 'Mirages'. Kill Coyotes and Lesser Rock Elementals.",
    talent = { name = "Weapon Expertise", rank = "1/2", tree = "combat", why = "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty against higher-level mobs and bosses." },
    talentNote = "Invest point into Weapon Expertise (1/2) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Sinister Strike (Rank 6)", "Instant Poison (Rank 3)", "Rupture (Rank 2)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
      { name = "Vanquisher's Sword", quality = "rare", source = "Bring the End (Alliance RFD Quest)", stats = "46-86 Dmg (30.0 DPS), Speed 2.20, +28 Attack Power", tip = "Guaranteed RFD quest sword! Pair with Sword of Serenity (MH/OH)!" },
    }
  },
  [37] = {
    title = "Weapon Expertise (2/2)  -  Badlands",
    zone = "Badlands (Dustbelcher Grotto)",
    zoneRange = "35-40",
    hubs = "Thelsamar / Thorium Point",
    zoneInstructions = "MAX WEAPON EXPERTISE! +5 Weapon Skill with all weapons! This virtually eliminates glancing blow penalties and reduces mob dodge/parry by 1%. Clear Dustbelcher Ogres.",
    talent = { name = "Weapon Expertise", rank = "2/2", tree = "combat", why = "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty against higher-level mobs and bosses." },
    talentNote = "Invest point into Weapon Expertise (2/2) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [38] = {
    title = "Aggression (1/3)  -  Swamp of Sorrows",
    zone = "Swamp of Sorrows (Nethergarde Keep)",
    zoneRange = "35-40",
    hubs = "Nethergarde Keep (Flight Master)",
    zoneInstructions = "Travel to Nethergarde Keep in Swamp of Sorrows. Clear Swamp Jaguars and Dragonkin. Prepare for your Level 40 Mount!",
    talent = { name = "Aggression", rank = "1/3", tree = "combat", why = "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%." },
    talentNote = "Invest point into Aggression (1/3) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Shank (Rank 2)", "Deadly Poison (Rank 2)", "Ambush (Rank 3)", "Backstab (Rank 3)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [39] = {
    title = "Aggression (2/3)  -  Stranglethorn Vale",
    zone = "Stranglethorn Vale (Bloodscalp & Skullsplitter)",
    zoneRange = "35-40",
    hubs = "Booty Bay / Rebel Camp Base Camp",
    zoneInstructions = "Complete 'Venture Co. Mining' and 'Skullsplitter Tusk' quests in STV. Finish off the Nesingwary big game hunt. Ding 40 incoming!",
    talent = { name = "Aggression", rank = "2/3", tree = "combat", why = "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%." },
    talentNote = "Invest point into Aggression (2/3) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [40] = {
    title = "ADRENALINE RUSH (1/1) & LEVEL 40 MOUNT!",
    zone = "Stormwind (SI:7) / Ironforge -> Tanaris (Gadgetzan)",
    zoneRange = "40-45",
    hubs = "Stormwind (SI:7), Gadgetzan",
    zoneInstructions = "THE GREATEST ROGUE MILESTONE! 1) Learn ADRENALINE RUSH! Increases your energy regeneration rate by 100% (20 energy every second!) for 15 seconds on a 5-minute cooldown! You can spam Sinister Strike non-stop like a machine gun! 2) Purchase your Level 40 Mount (Mechanostrider / Steed) for 60% faster movement! 3) Ride into Tanaris!",
    talent = { name = "Adrenaline Rush", rank = "1/1", tree = "combat", why = "Increases your energy regeneration rate by 100% for 15 sec on a 5 min cooldown." },
    talentNote = "Invest point into Adrenaline Rush (1/1) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Safe Fall", "Eviscerate (Rank 6)", "Mount Riding"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [41] = {
    title = "Malice (1/5)  -  Tanaris",
    zone = "Tanaris (Gadgetzan)",
    zoneRange = "40-45",
    hubs = "Gadgetzan (Flight Master)",
    zoneInstructions = "Ride across the Tanaris desert. Pick up 'WANTED: Caliph Scorpidsting' and 'Water Pouch Bounty'. Clear Wastewander thieves and assassins.",
    talent = { name = "Malice", rank = "1/5", tree = "assassination", why = "Increases your critical strike chance by 1% to 5%." },
    talentNote = "Invest point into Malice (1/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [42] = {
    title = "Malice (2/5)  -  Feralas",
    zone = "Feralas (Feathermoon Stronghold)",
    zoneRange = "40-45",
    hubs = "Feathermoon Stronghold (Flight Master)",
    zoneInstructions = "Travel west to Feathermoon Stronghold in Feralas. Pick up 'A New Cloak's Sheen', 'Gordunni Cobalt', and 'The Woodpaw Gnolls'.",
    talent = { name = "Malice", rank = "2/5", tree = "assassination", why = "Increases your critical strike chance by 1% to 5%." },
    talentNote = "Invest point into Malice (2/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Vanish (Rank 2)", "Garrote (Rank 4)", "Kick (Rank 3)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [43] = {
    title = "Malice (3/5)  -  Feralas",
    zone = "Feralas (Feathermoon Stronghold)",
    zoneRange = "40-45",
    hubs = "Feathermoon Stronghold",
    zoneInstructions = "Clear Woodpaw Gnoll camps in southern Feralas. Pickpocket gnolls for Heavy Lockboxes (skill 175-200).",
    talent = { name = "Malice", rank = "3/5", tree = "assassination", why = "Increases your critical strike chance by 1% to 5%." },
    talentNote = "Invest point into Malice (3/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [44] = {
    title = "Malice (4/5)  -  The Hinterlands",
    zone = "The Hinterlands (Aerie Peak)",
    zoneRange = "40-45",
    hubs = "Aerie Peak (Flight Master)",
    zoneInstructions = "Fly to Southshore and ride into The Hinterlands. Claim Aerie Peak Flight Path. Complete 'Cannibalistic Cousins' and 'Message to the Wildhammer'.",
    talent = { name = "Malice", rank = "4/5", tree = "assassination", why = "Increases your critical strike chance by 1% to 5%." },
    talentNote = "Invest point into Malice (4/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Sinister Strike (Rank 7)", "Instant Poison (Rank 4)", "Mind-numbing Poison (Rank 2)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [45] = {
    title = "THRASH BLADE (Maraudon Quest) & Malice (5/5)!",
    zone = "Tanaris (Zul'Farrak) & Desolace (Maraudon)",
    zoneRange = "45-50",
    hubs = "Gadgetzan, Nijel's Point",
    zoneInstructions = "DUO MAJOR WEAPON QUEST! Run Maraudon with your partner for 'Corruption of Earth and Seed' to earn THRASH BLADE (66-124 Dmg, Speed 2.70, Extra Attack proc)!",
    talent = { name = "Malice", rank = "5/5", tree = "assassination", why = "Increases your critical strike chance by 1% to 5%." },
    talentNote = "Invest point into Malice (5/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Thrash Blade", quality = "rare", source = "Corruption of Earth and Seed (Maraudon Quest)", stats = "66-124 Dmg (35.2 DPS), Speed 2.70, Chance: 1 Extra Attack", tip = "#1 Leveling Main-Hand Sword in Classic! Procs Hack and Slash extra swings!" },
    }
  },
  [46] = {
    title = "Ruthlessness (1/3)  -  Searing Gorge",
    zone = "Searing Gorge (Thorium Point)",
    zoneRange = "45-50",
    hubs = "Thorium Point (Flight Master)",
    zoneInstructions = "MAX MALICE! +5% Critical Strike chance with all attacks and abilities! Travel to Searing Gorge and clear Dark Iron Dwarves and Golems at the Cauldron.",
    talent = { name = "Ruthlessness", rank = "1/3", tree = "assassination", why = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target." },
    talentNote = "Invest point into Ruthlessness (1/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Deadly Poison (Rank 3)", "Rupture (Rank 3)", "Feint (Rank 3)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [47] = {
    title = "Ruthlessness (2/3)  -  Tanaris",
    zone = "Tanaris (Southbreak Shore & Thistleshrub)",
    zoneRange = "45-50",
    hubs = "Gadgetzan",
    zoneInstructions = "Clear south Tanaris. Complete 'Tooga's Quest' and pirate camps. Pickpocket southsea pirates for Mageweave and lockboxes.",
    talent = { name = "Ruthlessness", rank = "2/3", tree = "assassination", why = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target." },
    talentNote = "Invest point into Ruthlessness (2/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [48] = {
    title = "Ruthlessness (3/3)  -  Blasted Lands",
    zone = "Blasted Lands (Nethergarde Keep)",
    zoneRange = "45-50",
    hubs = "Nethergarde Keep, Aerie Peak",
    zoneInstructions = "Head to the Blasted Lands. Complete 'A Boar's Vitality', 'Snickerfang Jowls', and 'The Decisive Strife' for permanent +25 Agility stat food buffs!",
    talent = { name = "Ruthlessness", rank = "3/3", tree = "assassination", why = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target." },
    talentNote = "Invest point into Ruthlessness (3/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Eviscerate (Rank 7)", "Ambush (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Shadowblade", quality = "epic", source = "World Drop / Auction House", stats = "39.2 DPS, Speed 1.40, Chance: 120 Shadow", tip = "Epic dagger upgrade if found on AH!" },
    }
  },
  [49] = {
    title = "Murder (1/2)  -  Un'Goro Crater",
    zone = "Un'Goro Crater (Marshal's Stand / Alliance Camp)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand (Un'Goro Crater)",
    zoneInstructions = "Descend into Un'Goro Crater! Grab all quests: 'Lurking Prowlers', 'Alien Ecology', 'Super Sticky', and 'It's a Secret to Everybody'. Dinos give massive XP!",
    talent = { name = "Murder", rank = "1/2", tree = "assassination", why = "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin." },
    talentNote = "Invest point into Murder (1/2) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Blackstone Ring", quality = "rare", source = "Princess Theradras (Maraudon)", stats = "+6 Stamina, +20 Attack Power, +1% Hit", tip = "BiS leveling ring!" },
    }
  },
  [50] = {
    title = "Murder (2/2)  -  Un'Goro Crater",
    zone = "Un'Goro Crater (Golakka Hot Springs)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand",
    zoneInstructions = "ROTATIONAL BREAKTHROUGH! Learn RELENTLESS STRIKES! Your finishing moves have a 20% chance per combo point to restore 25 ENERGY! When executing a 5-point Eviscerate or Slice and Dice, you have a 100% GUARANTEED CHANCE TO GET 25 ENERGY BACK INSTANTLY! Combined with Ruthlessness, finishers are practically free!",
    talent = { name = "Murder", rank = "2/2", tree = "assassination", why = "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin." },
    talentNote = "Invest point into Murder (2/2) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Kidney Shot (Rank 2)", "Crippling Poison (Rank 2)", "Garrote (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Hanzo Sword", quality = "rare", source = "World Drop / Auction House", stats = "38-71 Dmg (36.3 DPS), Speed 1.50, Chance: 75 Damage", tip = "Ultra-fast 1.50 speed Off-Hand Sword for Instant Poison & Shank procs!" },
    }
  },
  [51] = {
    title = "RELENTLESS STRIKES (1/1) & Krol Blade / Hanzo Sword!",
    zone = "Un'Goro Crater (Tar Pits)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand",
    zoneInstructions = "Clear Stegodons, Pterodactyls, and Tar Beasts. Turn in 'Volcanic Activity' and 'Chasing A-Me 01'.",
    talent = { name = "Relentless Strikes", rank = "1/1", tree = "assassination", why = "Your finishing moves have a 20% chance per combo point to restore 25 energy (100% on a 5-CP finisher!)." },
    talentNote = "Invest point into Relentless Strikes (1/1) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Krol Blade", quality = "epic", source = "World Drop / Auction House", stats = "80-149 Dmg (40.9 DPS), Speed 2.80, +7 Str, +5 Stam, +1% Crit", tip = "Epic AH Main-Hand upgrade if you have the gold!" },
    }
  },
  [52] = {
    title = "Improved Slice and Dice (1/3)  -  Felwood",
    zone = "Felwood (Emerald Sanctuary)",
    zoneRange = "50-55",
    hubs = "Emerald Sanctuary, Talonbranch Glade",
    zoneInstructions = "Travel north into the tainted forests of Felwood. Claim Emerald Sanctuary and Talonbranch Glade Flight Paths. Complete 'Forces of Jaedenar' and 'Cleansing Felwood'.",
    talent = { name = "Improved Slice and Dice", rank = "1/3", tree = "assassination", why = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "Invest point into Improved Slice and Dice (1/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Shank (Rank 3)", "Sinister Strike (Rank 8)", "Instant Poison (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [53] = {
    title = "Improved Slice and Dice (2/3)  -  Felwood",
    zone = "Felwood (Jaedenar)",
    zoneRange = "50-55",
    hubs = "Emerald Sanctuary, Talonbranch Glade",
    zoneInstructions = "Infiltrate Shadow Hold in Jaedenar. Clear Shadow Council warlocks and cultists. Kick demonic summoners.",
    talent = { name = "Improved Slice and Dice", rank = "2/3", tree = "assassination", why = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "Invest point into Improved Slice and Dice (2/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [54] = {
    title = "Improved Slice and Dice (3/3)  -  Western Plaguelands",
    zone = "Western Plaguelands (Chillwind Camp)",
    zoneRange = "50-55",
    hubs = "Chillwind Camp (Flight Master)",
    zoneInstructions = "Fly to Southshore and ride north into Chillwind Camp! Accept Cauldron quests: 'Target: Felstone Field', 'Target: Dalson's Tears', and 'A Plague Upon Thee'. Clear Sorrow Hill and Sorrow Hill crypts.",
    talent = { name = "Improved Slice and Dice", rank = "3/3", tree = "assassination", why = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "Invest point into Improved Slice and Dice (3/3) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Deadly Poison (Rank 4)", "Wound Poison (Rank 2)", "Rupture (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [55] = {
    title = "Lethality (1/5)  -  Winterspring",
    zone = "Winterspring (Everlook)",
    zoneRange = "55-60",
    hubs = "Everlook (Flight Master, Goblin Town)",
    zoneInstructions = "Pass through Timbermaw Tunnel into Winterspring! Secure Everlook Flight Path. Complete 'Winterfall Intruders' and 'Frostsaber Provisions'. Farm Winterfall Ursa and Shaman for Firewater.",
    talent = { name = "Lethality", rank = "1/5", tree = "assassination", why = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%." },
    talentNote = "Invest point into Lethality (1/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [56] = {
    title = "Lethality (2/5)  -  Eastern Plaguelands",
    zone = "Eastern Plaguelands (Light's Hope Chapel)",
    zoneRange = "55-60",
    hubs = "Light's Hope Chapel (Flight Master)",
    zoneInstructions = "Ride east into Eastern Plaguelands. Secure Light's Hope Chapel Flight Path. Complete 'The Restless Souls', 'Carrion Grub Apocalypse', and 'Zaeldron's Head'.",
    talent = { name = "Lethality", rank = "2/5", tree = "assassination", why = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%." },
    talentNote = "Invest point into Lethality (2/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Eviscerate (Rank 8)", "Ambush (Rank 5)", "Kick (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [57] = {
    title = "Lethality (3/5)  -  Western Plaguelands",
    zone = "Western Plaguelands (Scholomance / Caer Darrow)",
    zoneRange = "55-60",
    hubs = "Chillwind Camp, Caer Darrow",
    zoneInstructions = "Complete Scholomance questline ('Kirtonos the Herald') with your partner for MIRAH'S SONG (40.0 DPS, +9 Str, +9 Agi)  -  guaranteed BiS Off-Hand Sword!",
    talent = { name = "Lethality", rank = "3/5", tree = "assassination", why = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%." },
    talentNote = "Invest point into Lethality (3/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [58] = {
    title = "Mirah's Song (Scholo) & Dal'Rend's (UBRS)!",
    zone = "Blackrock Depths (BRD)",
    zoneRange = "55-60",
    hubs = "Thorium Point, Morgan's Vigil",
    zoneInstructions = "Start running Blackrock Depths! Clear the Ring of Law, General Angerforge, and Emperor Dagran Thaurissan. Target: Hand of Justice (+20 AP, 2% extra attack chance!). Complete Onyxia attunement chain.",
    talent = { name = "Lethality", rank = "4/5", tree = "assassination", why = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%." },
    talentNote = "Invest point into Lethality (4/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {"Sprint (Rank 3)", "Instant Poison (Rank 6)", "Garrote (Rank 6)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Dal'Rend's Sacred Charge", quality = "rare", source = "Warchief Rend Blackhand (UBRS)", stats = "81-151 Dmg (41.4 DPS), Speed 2.80, +4 Str, +1% Crit", tip = "Pre-Raid BiS Main-Hand Sword (+50 AP 2pc bonus with Tribal Guardian)!" },
      { name = "Mirah's Song", quality = "rare", source = "Kirtonos the Herald (Scholomance Quest)", stats = "57-87 Dmg (40.0 DPS), Speed 1.80, +9 Strength, +9 Agility", tip = "Guaranteed Pre-Raid BiS Off-Hand Sword from Scholomance!" },
    }
  },
  [59] = {
    title = "Lethality (5/5)  -  Stratholme & Scholomance",
    zone = "Stratholme & Scholomance",
    zoneRange = "55-60",
    hubs = "Light's Hope Chapel",
    zoneInstructions = "Final level before 60! Run Stratholme Live and Undead sides for Cape of the Black Baron (+15 Agi, +20 AP) and Shadowcraft Armor pieces. Turn in all high-level dungeon quests.",
    talent = { name = "Lethality", rank = "5/5", tree = "assassination", why = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%." },
    talentNote = "Invest point into Lethality (5/5) in ASSASSINATION for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Cape of the Black Baron", quality = "rare", source = "Baron Rivendare (Stratholme)", stats = "+15 Agility, +20 Attack Power", tip = "BiS rogue cloak!" },
    }
  },
  [60] = {
    title = "LEVEL 60  -  RAID-READY DUO COMBAT SWORD ROGUE!",
    zone = "Stormwind / Ironforge / Blackrock Spire / Stratholme",
    zoneRange = "60",
    hubs = "Stormwind (SI:7), Ironforge",
    zoneInstructions = "CONGRATULATIONS! Level 60 Duo Combat Sword Rogue! 1) Train max rank Sinister Strike, Eviscerate, Slice and Dice, Instant Poison VI. 2) Run UBRS for Dal'Rend's Sacred Charge + Tribal Guardian (or Thrash Blade + Mirah's Song). 3) Complete Devilsaur 2pc (+2% Hit, +74 AP) and step into Molten Core!",
    talent = { name = "Dual Wield Specialization", rank = "5/5", tree = "combat", why = "Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "Invest point into Dual Wield Specialization (5/5) in COMBAT for Duo Combat Sword cleave and sustained DPS.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {"Sinister Strike (Rank 9)", "Eviscerate (Rank 9)", "Deadly Poison (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> 5-CP Eviscerate (refunds 25 energy via Relentless Strikes at 51+; Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Devilsaur Leggings", quality = "rare", source = "Crafted via Leatherworking (300)", stats = "+12 Stamina, +46 AP, +1% Crit, 2pc: +2% Hit", tip = "Mandatory pre-raid physical DPS armor!" },
      { name = "Devilsaur Gauntlets", quality = "rare", source = "Crafted via Leatherworking (290)", stats = "+9 Stamina, +28 AP, +1% Crit, 2pc: +2% Hit", tip = "Mandatory pre-raid physical DPS gloves!" },
    }
  },
}

WoWGuide_Rogue.talentOrder = {
  [10] = { id = "efficient_strikes", name = "Efficient Strikes", desc = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!).", tree = "combat" },
  [11] = { id = "efficient_strikes", name = "Efficient Strikes", desc = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!).", tree = "combat" },
  [12] = { id = "improved_gouge", name = "Improved Gouge", desc = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets.", tree = "combat" },
  [13] = { id = "improved_gouge", name = "Improved Gouge", desc = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets.", tree = "combat" },
  [14] = { id = "improved_gouge", name = "Improved Gouge", desc = "Increases the effect duration of your Gouge ability by 0.5/1.0/1.5 sec for safer crowd control and bandage resets.", tree = "combat" },
  [15] = { id = "deflection", name = "Deflection", desc = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte.", tree = "combat" },
  [16] = { id = "deflection", name = "Deflection", desc = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte.", tree = "combat" },
  [17] = { id = "deflection", name = "Deflection", desc = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte.", tree = "combat" },
  [18] = { id = "deflection", name = "Deflection", desc = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte.", tree = "combat" },
  [19] = { id = "deflection", name = "Deflection", desc = "Increases your Parry chance by 1% to 5%. Prerequisite for Riposte.", tree = "combat" },
  [20] = { id = "riposte", name = "Riposte", desc = "A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy.", tree = "combat" },
  [21] = { id = "precision", name = "Precision", desc = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses.", tree = "combat" },
  [22] = { id = "precision", name = "Precision", desc = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses.", tree = "combat" },
  [23] = { id = "precision", name = "Precision", desc = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses.", tree = "combat" },
  [24] = { id = "precision", name = "Precision", desc = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses.", tree = "combat" },
  [25] = { id = "precision", name = "Precision", desc = "Increases your chance to hit with melee weapons by 1% to 5%. Eliminates dual-wield and yellow attack misses.", tree = "combat" },
  [26] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [27] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [28] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [29] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [30] = { id = "blade_flurry", name = "Blade Flurry", desc = "Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec on a 2 min cooldown. #1 Duo cleave cooldown!", tree = "combat" },
  [31] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [32] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [33] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [34] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [35] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [36] = { id = "weapon_expertise", name = "Weapon Expertise", desc = "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty against higher-level mobs and bosses.", tree = "combat" },
  [37] = { id = "weapon_expertise", name = "Weapon Expertise", desc = "Increases your skill with Swords, Daggers, and Maces by 3 / 5. Reduces glancing blow penalty against higher-level mobs and bosses.", tree = "combat" },
  [38] = { id = "aggression", name = "Aggression", desc = "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%.", tree = "combat" },
  [39] = { id = "aggression", name = "Aggression", desc = "Increases the damage of your Sinister Strike and Eviscerate abilities by 2% to 6%.", tree = "combat" },
  [40] = { id = "adrenaline_rush", name = "Adrenaline Rush", desc = "Increases your energy regeneration rate by 100% for 15 sec on a 5 min cooldown.", tree = "combat" },
  [41] = { id = "malice", name = "Malice", desc = "Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [42] = { id = "malice", name = "Malice", desc = "Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [43] = { id = "malice", name = "Malice", desc = "Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [44] = { id = "malice", name = "Malice", desc = "Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [45] = { id = "malice", name = "Malice", desc = "Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [46] = { id = "ruthlessness", name = "Ruthlessness", desc = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target.", tree = "assassination" },
  [47] = { id = "ruthlessness", name = "Ruthlessness", desc = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target.", tree = "assassination" },
  [48] = { id = "ruthlessness", name = "Ruthlessness", desc = "Gives your finishing moves a 20% / 40% / 60% chance to add a combo point to your target.", tree = "assassination" },
  [49] = { id = "murder", name = "Murder", desc = "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin.", tree = "assassination" },
  [50] = { id = "murder", name = "Murder", desc = "Increases all damage dealt by 1% / 2% against Humanoids, Giants, Beasts, and Dragonkin.", tree = "assassination" },
  [51] = { id = "relentless_strikes", name = "Relentless Strikes", desc = "Your finishing moves have a 20% chance per combo point to restore 25 energy (100% on a 5-CP finisher!).", tree = "assassination" },
  [52] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [53] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [54] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [55] = { id = "lethality", name = "Lethality", desc = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%.", tree = "assassination" },
  [56] = { id = "lethality", name = "Lethality", desc = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%.", tree = "assassination" },
  [57] = { id = "lethality", name = "Lethality", desc = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%.", tree = "assassination" },
  [58] = { id = "lethality", name = "Lethality", desc = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%.", tree = "assassination" },
  [59] = { id = "lethality", name = "Lethality", desc = "Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 6% to 30%.", tree = "assassination" },
  [60] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
}

WoWGuide_Rogue.classQuests = {
  { lvl = 10, title = "Dual Wielding Training", zone = "Kharanos / Ironforge / Stormwind", npc = "Hogral Bakkan / Osborne", desc = "Train Dual Wielding at level 10 to equip an off-hand dagger or sword, doubling your auto-attack output!" },
  { lvl = 16, title = "Lockpicking Mastery (Alther's Mill)", zone = "Redridge Mountains (Alther's Mill)", npc = "Renzik 'The Shiv' (SI:7)", desc = "Acquire your Thieves' Tools and practice picking the practice lockboxes at Alther's Mill in northern Redridge!" },
  { lvl = 20, title = "Klaven's Tower (SI:7 Poisons & Thistle Tea!)", zone = "Westfall (Klaven's Tower) / Stormwind SI:7", npc = "Master Mathias Shaw", desc = "CRUCIAL QUEST! Infiltrate Klaven's Tower in Westfall, cure the Touch of Zanzil, and unlock Instant Poison, Deadly Poison, and Thistle Tea!" },
  { lvl = 24, title = "Shank & Detect Traps", zone = "Stormwind (SI:7) / Ironforge", npc = "Rogue Trainers", desc = "Train Shank (Rank 1) for off-hand energy regen and learn to detect stealth traps!" },
  { lvl = 34, title = "Blind & Blinding Powder", zone = "Stormwind / Ironforge", npc = "Rogue Trainers", desc = "Learn Blind to disorient targets for 10 seconds. Always carry Fadeleaf to craft Blinding Powder." }
}

WoWGuide_Rogue.macros = {
  { title = "Spam-Safe Stealth", code = "#showtooltip Stealth\n/cast [nostealth] Stealth", desc = "Spamming will never accidentally break stealth." },
  { title = "Sinister Strike + Auto-Attack", code = "#showtooltip Sinister Strike\n/startattack\n/cast Sinister Strike", desc = "Keeps swinging even when energy is depleted." },
  { title = "Riposte Priority Strike", code = "#showtooltip Riposte\n/cast Riposte\n/cast Sinister Strike", desc = "Fires Riposte whenever parry occurs; otherwise casts Sinister Strike." },
  { title = "Gouge & First Aid Reset", code = "#showtooltip Gouge\n/cast Gouge\n/stopattack", desc = "Incapacitates target for 4 seconds and stops attack so you can bandage." },
  { title = "Blade Flurry + Adrenaline Rush Cleave", code = "#showtooltip Adrenaline Rush\n/cast Blade Flurry\n/cast Adrenaline Rush", desc = "Pops 100% energy regen and 2-target cleave simultaneously for massive burst." }
}
