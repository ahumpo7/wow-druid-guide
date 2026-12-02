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
    title = "Remorseless Attacks (1/2) & Dual Wield Swords!",
    zone = "Westfall / Loch Modan",
    zoneRange = "10-15",
    hubs = "Sentinel Hill, Thelsamar",
    zoneInstructions = "Train Dual Wielding, Sprint (Rank 1), and Slice and Dice (Rank 1)! Pick up 'Westfall Stew' and 'Goretusk Liver Pie' in Westfall.",
    talent = { name = "Remorseless Attacks", rank = "1/2", tree = "assassination", why = "WoW Forever Assassination: After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush." },
    talentNote = "WoW Forever Duo Build: Put point into Remorseless Attacks (1/2) in ASSASSINATION.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Sprint (Rank 1)", "Slice and Dice (Rank 1)", "Sap (Rank 1)", "Dual Wield"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Westfall / Loch Modan 1H Swords", quality = "uncommon", source = "Alliance Quest Rewards / AH", stats = "8.5+ DPS Slow MH + Fast OH", tip = "Dual Wield unlocks at Lvl 10! Slow 1H Sword in MH, fast Sword/Dagger in OH." },
    }
  },
  [11] = {
    title = "Remorseless Attacks (2/2)  -  +40% Crit After Every Kill!",
    zone = "Westfall",
    zoneRange = "10-16",
    hubs = "Sentinel Hill, Moonbrook",
    zoneInstructions = "Keep Slice and Dice (+20% attack speed) active 100% of the time! Farm Defias Trappers and Harvest Watchers in Westfall.",
    talent = { name = "Remorseless Attacks", rank = "2/2", tree = "assassination", why = "WoW Forever Assassination: After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush." },
    talentNote = "WoW Forever Duo Build: Put point into Remorseless Attacks (2/2) in ASSASSINATION.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [12] = {
    title = "Efficient Strikes (1/2)  -  Westfall",
    zone = "Westfall",
    zoneRange = "11-16",
    hubs = "Sentinel Hill",
    zoneInstructions = "Train Kick (Rank 1) to interrupt Defias Pillager Fireballs! Complete 'The People's Militia' chain.",
    talent = { name = "Efficient Strikes", rank = "1/2", tree = "combat", why = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!)." },
    talentNote = "WoW Forever Duo Build: Put point into Efficient Strikes (1/2) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Kick (Rank 1)", "Gouge (Rank 2)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [13] = {
    title = "Efficient Strikes (2/2)  -  40-Energy Sinister Strike!",
    zone = "Westfall",
    zoneRange = "12-17",
    hubs = "Sentinel Hill",
    zoneInstructions = "Clear 'Patrolling Westfall' and 'Keeper of the Flame' along the Longshore coast.",
    talent = { name = "Efficient Strikes", rank = "2/2", tree = "combat", why = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!)." },
    talentNote = "WoW Forever Duo Build: Put point into Efficient Strikes (2/2) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Beholder's Eye", quality = "uncommon", source = "Wandering Eye of Kilrogg", stats = "14-26 Dmg, 11.1 DPS, +2 Agi, +1 Stam", tip = "Live equipped on Peppeppettie!" },
    }
  },
  [14] = {
    title = "Coup de Grace (1/3)  -  Westfall",
    zone = "Westfall",
    zoneRange = "13-18",
    hubs = "Sentinel Hill, Stormwind",
    zoneInstructions = "With Improved Gouge (3/3), Gouge gives you a full 5.5s window to step back and First Aid Bandage during tough fights!",
    talent = { name = "Coup de Grace", rank = "1/3", tree = "combat", why = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%." },
    talentNote = "WoW Forever Duo Build: Put point into Coup de Grace (1/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Sinister Strike (Rank 3)", "Garrote (Rank 1)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [15] = {
    title = "Coup de Grace (2/3)  -  Redridge Mountains",
    zone = "Redridge Mountains",
    zoneRange = "15-20",
    hubs = "Lakeshire",
    zoneInstructions = "Head east from Elwynn into Redridge Mountains (Lakeshire). Pick up 'Encroaching Gnolls' and 'A Free Lunch'.",
    talent = { name = "Coup de Grace", rank = "2/3", tree = "combat", why = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%." },
    talentNote = "WoW Forever Duo Build: Put point into Coup de Grace (2/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [16] = {
    title = "Coup de Grace (3/3)  -  +15% Eviscerate & Death Mark!",
    zone = "Redridge Mountains",
    zoneRange = "15-20",
    hubs = "Lakeshire",
    zoneInstructions = "Train Lockpicking at Stormwind SI:7 and practice on the locked chests at Alther's Mill in northern Redridge!",
    talent = { name = "Coup de Grace", rank = "3/3", tree = "combat", why = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%." },
    talentNote = "WoW Forever Duo Build: Put point into Coup de Grace (3/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Feint (Rank 1)", "Eviscerate (Rank 3)", "Pick Lock (Quest/Trainer)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [17] = {
    title = "Deflection (1/3)  -  Westfall / Redridge",
    zone = "Westfall / Redridge",
    zoneRange = "16-20",
    hubs = "Sentinel Hill, Lakeshire",
    zoneInstructions = "Run Deadmines for Cruel Barb / Blackened Defias Armor, or farm Redridge gnolls for fast solo XP.",
    talent = { name = "Deflection", rank = "1/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte." },
    talentNote = "WoW Forever Duo Build: Put point into Deflection (1/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Thief's Blade", quality = "rare", source = "Mr. Smite (The Deadmines)", stats = "17-32 Dmg (14.4 DPS), Speed 1.70, +4 Agility", tip = "Fast 1.70 speed Off-Hand Sword from Deadmines!" },
    }
  },
  [18] = {
    title = "Deflection (2/3)  -  Redridge Mountains",
    zone = "Redridge Mountains",
    zoneRange = "17-22",
    hubs = "Lakeshire",
    zoneInstructions = "Complete 'Redridge Goulash' and 'Messenger to Stormwind'. Upgrade your main-hand sword on the Auction House or from quests.",
    talent = { name = "Deflection", rank = "2/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte." },
    talentNote = "WoW Forever Duo Build: Put point into Deflection (2/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {"Ambush (Rank 1)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Meteor Shard", quality = "rare", source = "Archmage Arugal (Shadowfang Keep)", stats = "16.8 DPS, Speed 1.80, Chance: Fireball", tip = "Superb fast off-hand or main-hand dungeon dagger!" },
    }
  },
  [19] = {
    title = "Cruel Barb (Deadmines MH) & Deflection (3/3)",
    zone = "Redridge / Wetlands",
    zoneRange = "18-24",
    hubs = "Lakeshire, Menethil Harbor",
    zoneInstructions = "Finish Redridge quests or fly to Menethil Harbor (Wetlands) for dense solo quests.",
    talent = { name = "Deflection", rank = "3/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte." },
    talentNote = "WoW Forever Duo Build: Put point into Deflection (3/3) in COMBAT.",
    gearTip = "Run The Deadmines with your partner at 17-19 for Thief's Blade (1.70 OH) + Cruel Barb (2.80 MH)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Cruel Barb", quality = "rare", source = "Edwin VanCleef (The Deadmines)", stats = "30-57 Dmg (15.5 DPS), Speed 2.80, +12 Attack Power", tip = "THE #1 Early Main-Hand Sword! Slow 2.80 speed makes Sinister Strike & Riposte crush!" },
      { name = "Feet of the Lynx", quality = "rare", source = "World Drop / Auction House", stats = "63 Armor, +8 Agility, +3 Strength", tip = "Best low-level physical DPS leather boots in WoW Forever!" },
      { name = "Blackened Defias Armor", quality = "rare", source = "Edwin VanCleef (The Deadmines)", stats = "92 Armor, +11 Stamina, +4 Strength, +3 Agility", tip = "Premier Deadmines chestpiece!" },
    }
  },
  [20] = {
    title = "Precision (1/3)  -  Westfall / Stormwind",
    zone = "Westfall / Stormwind (SI:7)",
    zoneRange = "20-25",
    hubs = "Stormwind SI:7, Sentinel Hill",
    zoneInstructions = "CRUCIAL LEVEL 20! Visit Mathias Shaw at Stormwind SI:7 for 'Klaven's Tower' (unlocks Poisons & Thistle Tea!). Train Backstab!",
    talent = { name = "Precision", rank = "1/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses." },
    talentNote = "WoW Forever Duo Build: Put point into Precision (1/3) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Poisons (Quest)", "Instant Poison (Rank 1)", "Crippling Poison (Rank 1)", "Distract", "Stealth (Rank 2)", "Backstab (Rank 2)"},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
      { name = "Feet of the Lynx", quality = "rare", source = "World Drop / AH", stats = "+8 Agility, +3 Strength", tip = "Best boots in Classic at Level 19-20." },
    }
  },
  [21] = {
    title = "Precision (2/3)  -  Wetlands",
    zone = "Wetlands",
    zoneRange = "20-25",
    hubs = "Menethil Harbor",
    zoneInstructions = "Keep Instant Poison coated on both weapons! Clear 'Claws from the Deep' and 'Young Crocolisk Skins' in Wetlands.",
    talent = { name = "Precision", rank = "2/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses." },
    talentNote = "WoW Forever Duo Build: Put point into Precision (2/3) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Dual Wield 1H Swords! 40-Energy Sinister Strike (Efficient Strikes 2/2) -> Slice and Dice", "Finish with Eviscerate (boosted +15% by Coup de Grace 3/3)  -  Remorseless Attacks gives +40% crit on next pull!"},
    dungeonGear = {
    }
  },
  [22] = {
    title = "RIPOSTE UNLOCKED (1/1)  -  10-Energy 150% Dmg + Disarm!",
    zone = "Duskwood",
    zoneRange = "21-27",
    hubs = "Darkshire",
    zoneInstructions = "Head to Darkshire in Duskwood. Pick up 'The Legend of Stalvan', 'Raven Hill', and 'Wolves at Our Heels'.",
    talent = { name = "Riposte", rank = "1/1", tree = "combat", why = "WoW Forever Combat: A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy." },
    talentNote = "WoW Forever Duo Build: Put point into Riposte (1/1) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Vanish (Rank 1)", "Sinister Strike (Rank 4)", "Garrote (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Wolfclaw Gloves", quality = "rare", source = "World Drop / AH", stats = "+6 Agility, +6 Stamina, +5 Strength", tip = "Superb rogue physical gloves." },
    }
  },
  [23] = {
    title = "PRECISION (3/3)  -  WoW Forever Hit Cap!",
    zone = "Duskwood",
    zoneRange = "22-27",
    hubs = "Darkshire, Raven Hill",
    zoneInstructions = "Hunt skeletal warriors and ghouls at Raven Hill. Use Backstab on every parry!",
    talent = { name = "Precision", rank = "3/3", tree = "combat", why = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses." },
    talentNote = "WoW Forever Duo Build: Put point into Precision (3/3) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [24] = {
    title = "Endurance (1/2)  -  Duskwood",
    zone = "Duskwood",
    zoneRange = "23-28",
    hubs = "Darkshire",
    zoneInstructions = "Train Shank (Rank 1)  -  your new WoW Forever off-hand energy generator! Hunt Nightbane Worgen in central Duskwood.",
    talent = { name = "Endurance", rank = "1/2", tree = "combat", why = "WoW Forever Combat: Reduces the cooldown of your Sprint and Evasion abilities by 45s / 90s for faster duo questing and safer multi-pulls." },
    talentNote = "WoW Forever Duo Build: Put point into Endurance (1/2) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Shank (Rank 1)", "Eviscerate (Rank 4)", "Mind-numbing Poison (Rank 1)", "Pick Pocket (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [25] = {
    title = "Endurance (2/2) & Triprunner Dungarees (+18 Agi)!",
    zone = "Duskwood / Ashenvale",
    zoneRange = "24-29",
    hubs = "Darkshire, Astranaar",
    zoneInstructions = "Complete 'Worgen in the Woods' and 'Look To The Stars' in Duskwood, or quest in Astranaar (Ashenvale).",
    talent = { name = "Endurance", rank = "2/2", tree = "combat", why = "WoW Forever Combat: Reduces the cooldown of your Sprint and Evasion abilities by 45s / 90s for faster duo questing and safer multi-pulls." },
    talentNote = "WoW Forever Duo Build: Put point into Endurance (2/2) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Triprunner Dungarees", quality = "rare", source = "Rig Wars (Gnomeregan Quest)", stats = "101 Armor, +18 Agility, +6 Stamina, +3 Strength", tip = "Massive +18 Agility pants upgrade!" },
    }
  },
  [26] = {
    title = "Lightning Reflexes (1/5)  -  Duskwood",
    zone = "Duskwood (Darkshire) & Wetlands (Menethil Harbor)",
    zoneRange = "25-30",
    hubs = "Darkshire, Menethil Harbor",
    zoneInstructions = "Complete 'Worgen in the Woods', 'The Legend of Stalvan', and 'The Green Hills of Stranglethorn' prep. Clear Worgen and Undead camps in Duskwood.",
    talent = { name = "Lightning Reflexes", rank = "1/5", tree = "combat", why = "WoW Forever Combat: Increases your Dodge chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Lightning Reflexes (1/5) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Cheap Shot (Rank 1)", "Rupture (Rank 1)", "Kick (Rank 2)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [27] = {
    title = "Weapon Expertise (1/2)  -  Ashenvale",
    zone = "Ashenvale (Astranaar)",
    zoneRange = "25-30",
    hubs = "Astranaar (Flight Master)",
    zoneInstructions = "Head north to Astranaar in Ashenvale. Complete 'Raene's Cleansing' and 'Warsong Supplies'. Watch out for Alliance gankers near Astranaar.",
    talent = { name = "Weapon Expertise", rank = "1/2", tree = "combat", why = "WoW Forever Combat: Increases your skill with Swords, Daggers, Fists, and Maces by 3 / 5, reducing enemy dodges and parries." },
    talentNote = "WoW Forever Duo Build: Put point into Weapon Expertise (1/2) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [28] = {
    title = "Weapon Expertise (2/2)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore)",
    zoneRange = "25-30",
    hubs = "Southshore",
    zoneInstructions = "Quest from Southshore in Hillsbrad Foothills. Clear Syndicate camps and Hillsbrad Yeti caves for 'Syndicate Assassins', 'Costly Menace', and 'Soothing Turtle Bisque'. Pickpocket Syndicate members for lockboxes.",
    talent = { name = "Weapon Expertise", rank = "2/2", tree = "combat", why = "WoW Forever Combat: Increases your skill with Swords, Daggers, Fists, and Maces by 3 / 5, reducing enemy dodges and parries." },
    talentNote = "WoW Forever Duo Build: Put point into Weapon Expertise (2/2) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {"Instant Poison (Rank 2)", "Ambush (Rank 2)", "Sinister Strike (Rank 5)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
      { name = "Toxic Revenger", quality = "rare", source = "Viscous Fallout (Gnomeregan)", stats = "21.6 DPS, Speed 1.60, Chance: Poison", tip = "Great fast off-hand dagger for poison procs!" },
    }
  },
  [29] = {
    title = "Aggression (1/3)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "25-30",
    hubs = "Mirage Raceway",
    zoneInstructions = "MAX DUAL WIELD SPECIALIZATION! Your off-hand weapon now deals a full +50% DAMAGE, completely negating the dual-wield damage reduction! Head east into the salt flats of Mirage Raceway. Level 30 Blade Flurry unlocks on next ding!",
    talent = { name = "Aggression", rank = "1/3", tree = "combat", why = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%." },
    talentNote = "WoW Forever Duo Build: Put point into Aggression (1/3) in COMBAT.",
    gearTip = "Cruel Barb (2.80 MH) + Thief's Blade (1.70 OH) + Feet of the Lynx + Triprunner Dungarees (Lvl 25)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [30] = {
    title = "Aggression (2/3)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway",
    zoneInstructions = "COMBAT MASTERSTROKE! Learn BLADE FLURRY! Increases your attack speed by 20% AND causes your attacks to strike an additional nearby enemy for 15 seconds on a 2-minute cooldown! You can now pull 2 mobs at once, pop Blade Flurry + Slice and Dice, and shred both targets simultaneously!",
    talent = { name = "Aggression", rank = "2/3", tree = "combat", why = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%." },
    talentNote = "WoW Forever Duo Build: Put point into Aggression (2/3) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Kidney Shot (Rank 1)", "Deadly Poison (Rank 1)", "Feint (Rank 2)", "Gouge (Rank 3)"},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [31] = {
    title = "Aggression (3/3)  -  Hillsbrad Foothills",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway",
    zoneInstructions = "The salt flats are a paradise for Combat Rogues! Dense turtles, scorpids, and basilisks with no obstructions. Pop Blade Flurry every 2 minutes and cleave pairs of mobs.",
    talent = { name = "Aggression", rank = "3/3", tree = "combat", why = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%." },
    talentNote = "WoW Forever Duo Build: Put point into Aggression (3/3) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"Coat BOTH swords with Instant Poison (Lvl 20+). Keep Slice and Dice up 100%!", "Sinister Strike + weave Shank (Lvl 24+) on cooldown -> hit Riposte (10 energy, 150% dmg + disarm) whenever you parry!", "Spend 4-5 Combo Points on Eviscerate (Combo Points stick across target swaps in WoW Forever!)."},
    dungeonGear = {
    }
  },
  [32] = {
    title = "BLADE FLURRY UNLOCKED (1/1)  -  #1 Duo Cleave!",
    zone = "Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Refuge Pointe (Flight Master)",
    zoneInstructions = "Travel east from Hillsbrad into Arathi Highlands. Secure Refuge Pointe Flight Path. Complete 'Foul Magics', 'The Broken Sigil', and clear Boulderfist Ogres.",
    talent = { name = "Blade Flurry", rank = "1/1", tree = "combat", why = "WoW Forever Combat: Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec (2 min cooldown). #1 Duo cleave cooldown!" },
    talentNote = "WoW Forever Duo Build: Put point into Blade Flurry (1/1) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Eviscerate (Rank 5)", "Garrote (Rank 3)", "Wound Poison (Rank 1)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [33] = {
    title = "Dual Wield Specialization (1/5)  -  Desolace",
    zone = "Desolace (Nijel's Point)",
    zoneRange = "30-35",
    hubs = "Nijel's Point, Nijel's Point",
    zoneInstructions = "Travel into Desolace. Secure the Nijel's Point flight path. Complete 'Bone Collector' and 'Reagents for Reclaimers Inc.'. Clear Magram centaur camps with Blade Flurry cleave.",
    talent = { name = "Dual Wield Specialization", rank = "1/5", tree = "combat", why = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "WoW Forever Duo Build: Put point into Dual Wield Specialization (1/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [34] = {
    title = "Sword of Serenity (SM Quest) & Dual Wield Spec (2/5)",
    zone = "Stranglethorn Vale (Rebel Camp / Booty Bay)",
    zoneRange = "30-35",
    hubs = "Booty Bay / Rebel Camp Base Camp",
    zoneInstructions = "MAJOR UTILITY MILESTONE! Visit the Rogue Trainer to learn BLIND! Blinds the target for up to 10 seconds (consumes Blinding Powder). Essential for stopping runners, resetting fights, or controlling adds! Take Zeppelin to Rebel Camp / Booty Bay.",
    talent = { name = "Dual Wield Specialization", rank = "2/5", tree = "combat", why = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "WoW Forever Duo Build: Put point into Dual Wield Specialization (2/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Blind (Rank 1)", "Sprint (Rank 2)", "Distract (Rank 2)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
      { name = "Sword of Serenity", quality = "rare", source = "In the Name of the Light (Alliance SM Quest)", stats = "46-86 Dmg (30.0 DPS), Speed 2.20, +9 Stamina, +4 Spirit", tip = "Guaranteed Alliance Scarlet Monastery quest sword! Huge Duo power spike!" },
    }
  },
  [35] = {
    title = "Hack and Slash (1/5)  -  Stranglethorn Vale",
    zone = "Stranglethorn Vale (Nesingwary Expedition)",
    zoneRange = "35-40",
    hubs = "Booty Bay / Rebel Camp, Nesingwary's Camp",
    zoneInstructions = "MAX SWORD SPECIALIZATION! 5% chance on EVERY sword swing to trigger an immediate extra attack! Combined with fast off-hand and Slice and Dice, bonus attacks fly non-stop! Clear Tiger, Panther, and Raptor mastery quests.",
    talent = { name = "Hack and Slash", rank = "1/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "WoW Forever Duo Build: Put point into Hack and Slash (1/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [36] = {
    title = "Vanquisher's Sword (RFD Quest) & Hack and Slash (2/5)",
    zone = "Badlands (Thelsamar / Thorium Point)",
    zoneRange = "35-40",
    hubs = "Thelsamar / Thorium Point (Flight Master)",
    zoneInstructions = "Travel to Thelsamar / Thorium Point in the Badlands. Grab the Flight Path. Pick up 'Badlands Reagents' and 'Mirages'. Kill Coyotes and Lesser Rock Elementals.",
    talent = { name = "Hack and Slash", rank = "2/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "WoW Forever Duo Build: Put point into Hack and Slash (2/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Sinister Strike (Rank 6)", "Instant Poison (Rank 3)", "Rupture (Rank 2)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
      { name = "Vanquisher's Sword", quality = "rare", source = "Bring the End (Alliance RFD Quest)", stats = "46-86 Dmg (30.0 DPS), Speed 2.20, +28 Attack Power", tip = "Guaranteed RFD quest sword! Pair with Sword of Serenity (MH/OH)!" },
    }
  },
  [37] = {
    title = "Flash of Steel (1/5)  -  Badlands",
    zone = "Badlands (Dustbelcher Grotto)",
    zoneRange = "35-40",
    hubs = "Thelsamar / Thorium Point",
    zoneInstructions = "MAX WEAPON EXPERTISE! +5 Weapon Skill with all weapons! This virtually eliminates glancing blow penalties and reduces mob dodge/parry by 1%. Clear Dustbelcher Ogres.",
    talent = { name = "Flash of Steel", rank = "1/5", tree = "combat", why = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!" },
    talentNote = "WoW Forever Duo Build: Put point into Flash of Steel (1/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [38] = {
    title = "Flash of Steel (2/5)  -  Swamp of Sorrows",
    zone = "Swamp of Sorrows (Nethergarde Keep)",
    zoneRange = "35-40",
    hubs = "Nethergarde Keep (Flight Master)",
    zoneInstructions = "Travel to Nethergarde Keep in Swamp of Sorrows. Clear Swamp Jaguars and Dragonkin. Prepare for your Level 40 Mount!",
    talent = { name = "Flash of Steel", rank = "2/5", tree = "combat", why = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!" },
    talentNote = "WoW Forever Duo Build: Put point into Flash of Steel (2/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {"Shank (Rank 2)", "Deadly Poison (Rank 2)", "Ambush (Rank 3)", "Backstab (Rank 3)"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [39] = {
    title = "Flash of Steel (3/5)  -  Stranglethorn Vale",
    zone = "Stranglethorn Vale (Bloodscalp & Skullsplitter)",
    zoneRange = "35-40",
    hubs = "Booty Bay / Rebel Camp Base Camp",
    zoneInstructions = "Complete 'Venture Co. Mining' and 'Skullsplitter Tusk' quests in STV. Finish off the Nesingwary big game hunt. Ding 40 incoming!",
    talent = { name = "Flash of Steel", rank = "3/5", tree = "combat", why = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!" },
    talentNote = "WoW Forever Duo Build: Put point into Flash of Steel (3/5) in COMBAT.",
    gearTip = "Grab Sword of Serenity (Lvl 34, Alliance SM quest) and Vanquisher's Sword (Lvl 36, Alliance RFD quest)!",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [40] = {
    title = "Flash of Steel (4/5)  -  Stormwind",
    zone = "Stormwind (SI:7) / Ironforge -> Tanaris (Gadgetzan)",
    zoneRange = "40-45",
    hubs = "Stormwind (SI:7), Gadgetzan",
    zoneInstructions = "THE GREATEST ROGUE MILESTONE! 1) Learn ADRENALINE RUSH! Increases your energy regeneration rate by 100% (20 energy every second!) for 15 seconds on a 5-minute cooldown! You can spam Sinister Strike non-stop like a machine gun! 2) Purchase your Level 40 Mount (Mechanostrider / Steed) for 60% faster movement! 3) Ride into Tanaris!",
    talent = { name = "Flash of Steel", rank = "4/5", tree = "combat", why = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!" },
    talentNote = "WoW Forever Duo Build: Put point into Flash of Steel (4/5) in COMBAT.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Safe Fall", "Eviscerate (Rank 6)", "Mount Riding"},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [41] = {
    title = "FLASH OF STEEL (5/5)  -  Shank & Attack Speed Spike!",
    zone = "Tanaris (Gadgetzan)",
    zoneRange = "40-45",
    hubs = "Gadgetzan (Flight Master)",
    zoneInstructions = "Ride across the Tanaris desert. Pick up 'WANTED: Caliph Scorpidsting' and 'Water Pouch Bounty'. Clear Wastewander thieves and assassins.",
    talent = { name = "Flash of Steel", rank = "5/5", tree = "combat", why = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!" },
    talentNote = "WoW Forever Duo Build: Put point into Flash of Steel (5/5) in COMBAT.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {},
    rotation = {"DUO CLEAVE MODE: Pull 2-3 mobs with your partner and pop Blade Flurry (+20% speed + 2-target cleave)!", "Sinister Strike + weave Shank on cooldown (supercharged by Flash of Steel!) -> Riposte on Parry -> 5-CP Eviscerate", "Keep Slice and Dice + Instant Poison active on both swords 100% of the time."},
    dungeonGear = {
    }
  },
  [42] = {
    title = "ADRENALINE RUSH (1/1)  -  +100% Energy Regen!",
    zone = "Feralas (Feathermoon Stronghold)",
    zoneRange = "40-45",
    hubs = "Feathermoon Stronghold (Flight Master)",
    zoneInstructions = "Travel west to Feathermoon Stronghold in Feralas. Pick up 'A New Cloak's Sheen', 'Gordunni Cobalt', and 'The Woodpaw Gnolls'.",
    talent = { name = "Adrenaline Rush", rank = "1/1", tree = "combat", why = "WoW Forever Combat Capstone: Increases your energy regeneration rate by 100% for 15 sec (5 min cooldown) to burn down elites and duo packs." },
    talentNote = "WoW Forever Duo Build: Put point into Adrenaline Rush (1/1) in COMBAT.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Vanish (Rank 2)", "Garrote (Rank 4)", "Kick (Rank 3)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [43] = {
    title = "Hack and Slash (3/5)  -  Feralas",
    zone = "Feralas (Feathermoon Stronghold)",
    zoneRange = "40-45",
    hubs = "Feathermoon Stronghold",
    zoneInstructions = "Clear Woodpaw Gnoll camps in southern Feralas. Pickpocket gnolls for Heavy Lockboxes (skill 175-200).",
    talent = { name = "Hack and Slash", rank = "3/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "WoW Forever Duo Build: Put point into Hack and Slash (3/5) in COMBAT.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [44] = {
    title = "Hack and Slash (4/5)  -  The Hinterlands",
    zone = "The Hinterlands (Aerie Peak)",
    zoneRange = "40-45",
    hubs = "Aerie Peak (Flight Master)",
    zoneInstructions = "Fly to Southshore and ride into The Hinterlands. Claim Aerie Peak Flight Path. Complete 'Cannibalistic Cousins' and 'Message to the Wildhammer'.",
    talent = { name = "Hack and Slash", rank = "4/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "WoW Forever Duo Build: Put point into Hack and Slash (4/5) in COMBAT.",
    gearTip = "Main Hand: Sword of Serenity / Vanquisher's Sword! Stack Agility, Hit %, and Attack Power leather.",
    trainerTrain = {"Sinister Strike (Rank 7)", "Instant Poison (Rank 4)", "Mind-numbing Poison (Rank 2)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [45] = {
    title = "THRASH BLADE (Maraudon Quest) & Hack and Slash (5/5)!",
    zone = "Tanaris (Zul'Farrak) & Desolace (Maraudon)",
    zoneRange = "45-50",
    hubs = "Gadgetzan, Nijel's Point",
    zoneInstructions = "DUO MAJOR WEAPON QUEST! Run Maraudon with your partner for 'Corruption of Earth and Seed' to earn THRASH BLADE (66-124 Dmg, Speed 2.70, Extra Attack proc)!",
    talent = { name = "Hack and Slash", rank = "5/5", tree = "combat", why = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces)." },
    talentNote = "WoW Forever Duo Build: Put point into Hack and Slash (5/5) in COMBAT.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Thrash Blade", quality = "rare", source = "Corruption of Earth and Seed (Maraudon Quest)", stats = "66-124 Dmg (35.2 DPS), Speed 2.70, Chance: 1 Extra Attack", tip = "#1 Leveling Main-Hand Sword! Procs Hack and Slash extra swings!" },
    }
  },
  [46] = {
    title = "Malice (1/5)  -  Searing Gorge",
    zone = "Searing Gorge (Thorium Point)",
    zoneRange = "45-50",
    hubs = "Thorium Point (Flight Master)",
    zoneInstructions = "MAX MALICE! +5% Critical Strike chance with all attacks and abilities! Travel to Searing Gorge and clear Dark Iron Dwarves and Golems at the Cauldron.",
    talent = { name = "Malice", rank = "1/5", tree = "assassination", why = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Malice (1/5) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Deadly Poison (Rank 3)", "Rupture (Rank 3)", "Feint (Rank 3)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [47] = {
    title = "Malice (2/5)  -  Tanaris",
    zone = "Tanaris (Southbreak Shore & Thistleshrub)",
    zoneRange = "45-50",
    hubs = "Gadgetzan",
    zoneInstructions = "Clear south Tanaris. Complete 'Tooga's Quest' and pirate camps. Pickpocket southsea pirates for Mageweave and lockboxes.",
    talent = { name = "Malice", rank = "2/5", tree = "assassination", why = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Malice (2/5) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [48] = {
    title = "Malice (3/5)  -  Blasted Lands",
    zone = "Blasted Lands (Nethergarde Keep)",
    zoneRange = "45-50",
    hubs = "Nethergarde Keep, Aerie Peak",
    zoneInstructions = "Head to the Blasted Lands. Complete 'A Boar's Vitality', 'Snickerfang Jowls', and 'The Decisive Strife' for permanent +25 Agility stat food buffs!",
    talent = { name = "Malice", rank = "3/5", tree = "assassination", why = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Malice (3/5) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Eviscerate (Rank 7)", "Ambush (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Shadowblade", quality = "epic", source = "World Drop / Auction House", stats = "39.2 DPS, Speed 1.40, Chance: 120 Shadow", tip = "Epic dagger upgrade if found on AH!" },
    }
  },
  [49] = {
    title = "Malice (4/5)  -  Un'Goro Crater",
    zone = "Un'Goro Crater (Marshal's Stand / Alliance Camp)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand (Un'Goro Crater)",
    zoneInstructions = "Descend into Un'Goro Crater! Grab all quests: 'Lurking Prowlers', 'Alien Ecology', 'Super Sticky', and 'It's a Secret to Everybody'. Dinos give massive XP!",
    talent = { name = "Malice", rank = "4/5", tree = "assassination", why = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Malice (4/5) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Blackstone Ring", quality = "rare", source = "Princess Theradras (Maraudon)", stats = "+6 Stamina, +20 Attack Power, +1% Hit", tip = "BiS leveling ring!" },
    }
  },
  [50] = {
    title = "MALICE (5/5) +5% Crit & Hanzo Sword (1.50 OH)!",
    zone = "Un'Goro Crater (Golakka Hot Springs)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand",
    zoneInstructions = "ROTATIONAL BREAKTHROUGH! Learn RELENTLESS STRIKES! Your finishing moves have a 20% chance per combo point to restore 25 ENERGY! When executing a 5-point Eviscerate or Slice and Dice, you have a 100% GUARANTEED CHANCE TO GET 25 ENERGY BACK INSTANTLY! Combined with Ruthlessness, finishers are practically free!",
    talent = { name = "Malice", rank = "5/5", tree = "assassination", why = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%." },
    talentNote = "WoW Forever Duo Build: Put point into Malice (5/5) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Kidney Shot (Rank 2)", "Crippling Poison (Rank 2)", "Garrote (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Hanzo Sword", quality = "rare", source = "World Drop / Auction House", stats = "38-71 Dmg (36.3 DPS), Speed 1.50, Chance: 75 Damage", tip = "Ultra-fast 1.50 speed Off-Hand Sword for Instant Poison & Shank procs!" },
    }
  },
  [51] = {
    title = "Improved Slice and Dice (1/3)  -  Un'Goro Crater",
    zone = "Un'Goro Crater (Tar Pits)",
    zoneRange = "50-55",
    hubs = "Marshal's Stand",
    zoneInstructions = "Clear Stegodons, Pterodactyls, and Tar Beasts. Turn in 'Volcanic Activity' and 'Chasing A-Me 01'.",
    talent = { name = "Improved Slice and Dice", rank = "1/3", tree = "assassination", why = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "WoW Forever Duo Build: Put point into Improved Slice and Dice (1/3) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Krol Blade", quality = "epic", source = "World Drop / Auction House", stats = "80-149 Dmg (40.9 DPS), Speed 2.80, +7 Str, +5 Stam, +1% Crit", tip = "Epic AH Main-Hand upgrade if you have the gold!" },
    }
  },
  [52] = {
    title = "Improved Slice and Dice (2/3)  -  Felwood",
    zone = "Felwood (Emerald Sanctuary)",
    zoneRange = "50-55",
    hubs = "Emerald Sanctuary, Talonbranch Glade",
    zoneInstructions = "Travel north into the tainted forests of Felwood. Claim Emerald Sanctuary and Talonbranch Glade Flight Paths. Complete 'Forces of Jaedenar' and 'Cleansing Felwood'.",
    talent = { name = "Improved Slice and Dice", rank = "2/3", tree = "assassination", why = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "WoW Forever Duo Build: Put point into Improved Slice and Dice (2/3) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Shank (Rank 3)", "Sinister Strike (Rank 8)", "Instant Poison (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [53] = {
    title = "Improved Slice and Dice (3/3)  -  Felwood",
    zone = "Felwood (Jaedenar)",
    zoneRange = "50-55",
    hubs = "Emerald Sanctuary, Talonbranch Glade",
    zoneInstructions = "Infiltrate Shadow Hold in Jaedenar. Clear Shadow Council warlocks and cultists. Kick demonic summoners.",
    talent = { name = "Improved Slice and Dice", rank = "3/3", tree = "assassination", why = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%." },
    talentNote = "WoW Forever Duo Build: Put point into Improved Slice and Dice (3/3) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [54] = {
    title = "Vigor (1/2)  -  Western Plaguelands",
    zone = "Western Plaguelands (Chillwind Camp)",
    zoneRange = "50-55",
    hubs = "Chillwind Camp (Flight Master)",
    zoneInstructions = "Fly to Southshore and ride north into Chillwind Camp! Accept Cauldron quests: 'Target: Felstone Field', 'Target: Dalson's Tears', and 'A Plague Upon Thee'. Clear Sorrow Hill and Sorrow Hill crypts.",
    talent = { name = "Vigor", rank = "1/2", tree = "assassination", why = "WoW Forever Assassination (Row 3): Increases your maximum Energy by 10 / 20 (up to 120 Energy)!" },
    talentNote = "WoW Forever Duo Build: Put point into Vigor (1/2) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Deadly Poison (Rank 4)", "Wound Poison (Rank 2)", "Rupture (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [55] = {
    title = "VIGOR (2/2)  -  120 Max Energy!",
    zone = "Winterspring (Everlook)",
    zoneRange = "55-60",
    hubs = "Everlook (Flight Master, Goblin Town)",
    zoneInstructions = "Pass through Timbermaw Tunnel into Winterspring! Secure Everlook Flight Path. Complete 'Winterfall Intruders' and 'Frostsaber Provisions'. Farm Winterfall Ursa and Shaman for Firewater.",
    talent = { name = "Vigor", rank = "2/2", tree = "assassination", why = "WoW Forever Assassination (Row 3): Increases your maximum Energy by 10 / 20 (up to 120 Energy)!" },
    talentNote = "WoW Forever Duo Build: Put point into Vigor (2/2) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [56] = {
    title = "Lethality (1/2)  -  Eastern Plaguelands",
    zone = "Eastern Plaguelands (Light's Hope Chapel)",
    zoneRange = "55-60",
    hubs = "Light's Hope Chapel (Flight Master)",
    zoneInstructions = "Ride east into Eastern Plaguelands. Secure Light's Hope Chapel Flight Path. Complete 'The Restless Souls', 'Carrion Grub Apocalypse', and 'Zaeldron's Head'.",
    talent = { name = "Lethality", rank = "1/2", tree = "assassination", why = "WoW Forever Assassination (2 ranks): Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 15% / 30%." },
    talentNote = "WoW Forever Duo Build: Put point into Lethality (1/2) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {"Eviscerate (Rank 8)", "Ambush (Rank 5)", "Kick (Rank 4)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [57] = {
    title = "Lethality (2/2)  -  Western Plaguelands",
    zone = "Western Plaguelands (Scholomance / Caer Darrow)",
    zoneRange = "55-60",
    hubs = "Chillwind Camp, Caer Darrow",
    zoneInstructions = "Complete Scholomance questline ('Kirtonos the Herald') with your partner for MIRAH'S SONG (40.0 DPS, +9 Str, +9 Agi)  -  guaranteed BiS Off-Hand Sword!",
    talent = { name = "Lethality", rank = "2/2", tree = "assassination", why = "WoW Forever Assassination (2 ranks): Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 15% / 30%." },
    talentNote = "WoW Forever Duo Build: Put point into Lethality (2/2) in ASSASSINATION.",
    gearTip = "Main Hand: Thrash Blade (Maraudon quest) or Krol Blade (Lvl 51)! Off-Hand: Vanquisher's Sword -> Hanzo Sword (Lvl 50, 1.50 speed)!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
    }
  },
  [58] = {
    title = "COLD BLOOD (1/1) + Mirah's Song & Dal'Rend's!",
    zone = "Blackrock Depths (BRD)",
    zoneRange = "55-60",
    hubs = "Thorium Point, Morgan's Vigil",
    zoneInstructions = "Start running Blackrock Depths! Clear the Ring of Law, General Angerforge, and Emperor Dagran Thaurissan. Target: Hand of Justice (+20 AP, 2% extra attack chance!). Complete Onyxia attunement chain.",
    talent = { name = "Cold Blood", rank = "1/1", tree = "assassination", why = "WoW Forever Assassination: Guarantees a 100% critical strike on your next Sinister Strike, Eviscerate, Backstab, or Ambush (3 min cooldown)." },
    talentNote = "WoW Forever Duo Build: Put point into Cold Blood (1/1) in ASSASSINATION.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {"Sprint (Rank 3)", "Instant Poison (Rank 6)", "Garrote (Rank 6)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Dal'Rend's Sacred Charge", quality = "rare", source = "Warchief Rend Blackhand (UBRS)", stats = "81-151 Dmg (41.4 DPS), Speed 2.80, +4 Str, +1% Crit", tip = "Pre-Raid BiS Main-Hand Sword (+50 AP 2pc bonus with Tribal Guardian)!" },
      { name = "Mirah's Song", quality = "rare", source = "Kirtonos the Herald (Scholomance Quest)", stats = "57-87 Dmg (40.0 DPS), Speed 1.80, +9 Strength, +9 Agility", tip = "Guaranteed Pre-Raid BiS Off-Hand Sword from Scholomance!" },
    }
  },
  [59] = {
    title = "Dual Wield Specialization (3/5)  -  Stratholme & Scholomance",
    zone = "Stratholme & Scholomance",
    zoneRange = "55-60",
    hubs = "Light's Hope Chapel",
    zoneInstructions = "Final level before 60! Run Stratholme Live and Undead sides for Cape of the Black Baron (+15 Agi, +20 AP) and Shadowcraft Armor pieces. Turn in all high-level dungeon quests.",
    talent = { name = "Dual Wield Specialization", rank = "3/5", tree = "combat", why = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "WoW Forever Duo Build: Put point into Dual Wield Specialization (3/5) in COMBAT.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Cape of the Black Baron", quality = "rare", source = "Baron Rivendare (Stratholme)", stats = "+15 Agility, +20 Attack Power", tip = "BiS rogue cloak!" },
    }
  },
  [60] = {
    title = "LEVEL 60  -  WOW FOREVER DUO COMBAT SWORD ROGUE!",
    zone = "Stormwind / Ironforge / Blackrock Spire / Stratholme",
    zoneRange = "60",
    hubs = "Stormwind (SI:7), Ironforge",
    zoneInstructions = "CONGRATULATIONS! Level 60 Duo Combat Sword Rogue! 1) Train max rank Sinister Strike, Eviscerate, Slice and Dice, Instant Poison VI. 2) Run UBRS for Dal'Rend's Sacred Charge + Tribal Guardian (or Thrash Blade + Mirah's Song). 3) Complete Devilsaur 2pc (+2% Hit, +74 AP) and step into Molten Core!",
    talent = { name = "Dual Wield Specialization", rank = "4/5", tree = "combat", why = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%." },
    talentNote = "WoW Forever Duo Build: Put point into Dual Wield Specialization (4/5) in COMBAT.",
    gearTip = "Equip Dal'Rend's Sacred Charge (MH) + Mirah's Song / Dal'Rend's Tribal Guardian (OH) + Devilsaur 2-piece!",
    trainerTrain = {"Sinister Strike (Rank 9)", "Eviscerate (Rank 9)", "Deadly Poison (Rank 5)"},
    rotation = {"On 2+ mob pulls & elites: Pop Blade Flurry + Adrenaline Rush together for insane Duo cleave!", "Sinister Strike + weave Shank on cooldown (Flash of Steel 5/5!) -> keep Slice and Dice active 100%", "Hit Riposte on Parry -> Cold Blood + 5-CP Eviscerate (Coup de Grace +15%, Hack and Slash procs extra Sword swings!)"},
    dungeonGear = {
      { name = "Devilsaur Leggings", quality = "rare", source = "Crafted via Leatherworking (300)", stats = "+12 Stamina, +46 AP, +1% Crit, 2pc: +2% Hit", tip = "Mandatory pre-raid physical DPS armor!" },
      { name = "Devilsaur Gauntlets", quality = "rare", source = "Crafted via Leatherworking (290)", stats = "+9 Stamina, +28 AP, +1% Crit, 2pc: +2% Hit", tip = "Mandatory pre-raid physical DPS gloves!" },
    }
  },
}

WoWGuide_Rogue.talentOrder = {
  [10] = { id = "remorseless_attacks", name = "Remorseless Attacks", desc = "WoW Forever Assassination: After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush.", tree = "assassination" },
  [11] = { id = "remorseless_attacks", name = "Remorseless Attacks", desc = "WoW Forever Assassination: After killing an opponent that yields experience, gives a 20% / 40% increased critical strike chance on your next Sinister Strike, Backstab, or Ambush.", tree = "assassination" },
  [12] = { id = "efficient_strikes", name = "Efficient Strikes", desc = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!).", tree = "combat" },
  [13] = { id = "efficient_strikes", name = "Efficient Strikes", desc = "WoW Forever Combat: Reduces the Energy cost of your Sinister Strike and Hemorrhage abilities by 3 / 5 (down to 40 energy!).", tree = "combat" },
  [14] = { id = "coup_de_grace", name = "Coup de Grace", desc = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%.", tree = "combat" },
  [15] = { id = "coup_de_grace", name = "Coup de Grace", desc = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%.", tree = "combat" },
  [16] = { id = "coup_de_grace", name = "Coup de Grace", desc = "WoW Forever Combat: Increases the damage done by your Eviscerate and Death Mark abilities by 5% / 10% / 15%.", tree = "combat" },
  [17] = { id = "deflection", name = "Deflection", desc = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte.", tree = "combat" },
  [18] = { id = "deflection", name = "Deflection", desc = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte.", tree = "combat" },
  [19] = { id = "deflection", name = "Deflection", desc = "WoW Forever Combat (3 ranks): Increases your Parry chance by 1% / 2% / 3%. Prerequisite for Riposte.", tree = "combat" },
  [20] = { id = "precision", name = "Precision", desc = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses.", tree = "combat" },
  [21] = { id = "precision", name = "Precision", desc = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses.", tree = "combat" },
  [22] = { id = "riposte", name = "Riposte", desc = "WoW Forever Combat: A strike that becomes active after parrying an attack. Deals 150% weapon damage and disarms the target for 6 sec for only 10 energy.", tree = "combat" },
  [23] = { id = "precision", name = "Precision", desc = "WoW Forever Combat (3 ranks): Increases your chance to hit with melee weapons by 1% / 2% / 3%, cutting dual-wield misses.", tree = "combat" },
  [24] = { id = "endurance", name = "Endurance", desc = "WoW Forever Combat: Reduces the cooldown of your Sprint and Evasion abilities by 45s / 90s for faster duo questing and safer multi-pulls.", tree = "combat" },
  [25] = { id = "endurance", name = "Endurance", desc = "WoW Forever Combat: Reduces the cooldown of your Sprint and Evasion abilities by 45s / 90s for faster duo questing and safer multi-pulls.", tree = "combat" },
  [26] = { id = "lightning_reflexes", name = "Lightning Reflexes", desc = "WoW Forever Combat: Increases your Dodge chance by 1% to 5%.", tree = "combat" },
  [27] = { id = "weapon_expertise", name = "Weapon Expertise", desc = "WoW Forever Combat: Increases your skill with Swords, Daggers, Fists, and Maces by 3 / 5, reducing enemy dodges and parries.", tree = "combat" },
  [28] = { id = "weapon_expertise", name = "Weapon Expertise", desc = "WoW Forever Combat: Increases your skill with Swords, Daggers, Fists, and Maces by 3 / 5, reducing enemy dodges and parries.", tree = "combat" },
  [29] = { id = "aggression", name = "Aggression", desc = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%.", tree = "combat" },
  [30] = { id = "aggression", name = "Aggression", desc = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%.", tree = "combat" },
  [31] = { id = "aggression", name = "Aggression", desc = "WoW Forever Combat: Increases the damage of your Sinister Strike and Eviscerate abilities by 2% / 4% / 6%.", tree = "combat" },
  [32] = { id = "blade_flurry", name = "Blade Flurry", desc = "WoW Forever Combat: Increases your attack speed by 20% and strikes an additional nearby enemy for 100% damage for 15 sec (2 min cooldown). #1 Duo cleave cooldown!", tree = "combat" },
  [33] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [34] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [35] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [36] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [37] = { id = "flash_of_steel", name = "Flash of Steel", desc = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!", tree = "combat" },
  [38] = { id = "flash_of_steel", name = "Flash of Steel", desc = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!", tree = "combat" },
  [39] = { id = "flash_of_steel", name = "Flash of Steel", desc = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!", tree = "combat" },
  [40] = { id = "flash_of_steel", name = "Flash of Steel", desc = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!", tree = "combat" },
  [41] = { id = "flash_of_steel", name = "Flash of Steel", desc = "WoW Forever Combat: Enhances Shank energy generation and melee attack speed scaling for huge sustained Combat DPS!", tree = "combat" },
  [42] = { id = "adrenaline_rush", name = "Adrenaline Rush", desc = "WoW Forever Combat Capstone: Increases your energy regeneration rate by 100% for 15 sec (5 min cooldown) to burn down elites and duo packs.", tree = "combat" },
  [43] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [44] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [45] = { id = "hack_and_slash", name = "Hack and Slash", desc = "WoW Forever Combat: Grants 1%-5% extra attack chance with Swords or Axes (+1%-5% crit with Daggers/Fists, 3%-15% armor pen with Maces).", tree = "combat" },
  [46] = { id = "malice", name = "Malice", desc = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [47] = { id = "malice", name = "Malice", desc = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [48] = { id = "malice", name = "Malice", desc = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [49] = { id = "malice", name = "Malice", desc = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [50] = { id = "malice", name = "Malice", desc = "WoW Forever Assassination: Increases your critical strike chance by 1% to 5%.", tree = "assassination" },
  [51] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [52] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [53] = { id = "improved_slice_and_dice", name = "Improved Slice and Dice", desc = "WoW Forever Assassination: Increases the duration of your Slice and Dice ability by 15% / 30% / 45%.", tree = "assassination" },
  [54] = { id = "vigor", name = "Vigor", desc = "WoW Forever Assassination (Row 3): Increases your maximum Energy by 10 / 20 (up to 120 Energy)!", tree = "assassination" },
  [55] = { id = "vigor", name = "Vigor", desc = "WoW Forever Assassination (Row 3): Increases your maximum Energy by 10 / 20 (up to 120 Energy)!", tree = "assassination" },
  [56] = { id = "lethality", name = "Lethality", desc = "WoW Forever Assassination (2 ranks): Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 15% / 30%.", tree = "assassination" },
  [57] = { id = "lethality", name = "Lethality", desc = "WoW Forever Assassination (2 ranks): Increases the critical strike damage bonus of your Sinister Strike, Gouge, and Riposte by 15% / 30%.", tree = "assassination" },
  [58] = { id = "cold_blood", name = "Cold Blood", desc = "WoW Forever Assassination: Guarantees a 100% critical strike on your next Sinister Strike, Eviscerate, Backstab, or Ambush (3 min cooldown).", tree = "assassination" },
  [59] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
  [60] = { id = "dual_wield_specialization", name = "Dual Wield Specialization", desc = "WoW Forever Combat: Increases the damage dealt by your off-hand weapon by 10% to 50%.", tree = "combat" },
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
