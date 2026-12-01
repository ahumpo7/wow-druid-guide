-- WoW Forever: Complete Horde Druid Leveling Codex (Levels 1-60)
local addonName, addonTable = ...
WoWGuide_Druid = WoWGuide_Druid or {}
if addonTable then addonTable.Druid = WoWGuide_Druid end
_G["WoWGuide_Druid"] = WoWGuide_Druid

WoWGuide_Druid.className = "DRUID"
WoWGuide_Druid.classColor = "FF7D0A"
WoWGuide_Druid.title = "Feral Cat & Bear Leveling"
WoWGuide_Druid.specSummary = "14 Balance / 32 Feral / 5 Restoration"
WoWGuide_Druid.levels = {
  [1] = {
    title = "Awakening on Zephras Isle",
    zone = "Zephras Isle (Skyborne)",
    zoneRange = "1-6",
    hubs = "High Order Enclave",
    zoneInstructions = "Rise as an Alliance Druid on Zephras Isle! Train Wrath, Healing Touch, and Mark of the Wild from your starter trainer.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Wrath (Rank 1)", "Healing Touch (Rank 1)", "Mark of the Wild (Rank 1)"},
    rotation = {"Cast Wrath at range to pull", "Melee with your starter 2H club", "Cast Healing Touch when HP drops below 50%"},
    dungeonGear = {
    }
  },
  [2] = {
    title = "Moonfire & Plainstrider Feathers",
    zone = "Zephras Isle / Teldrassil",
    zoneRange = "1-6",
    hubs = "Shadowglen / High Order Enclave",
    zoneInstructions = "Visit Dazalar / Denalan to learn Moonfire (Rank 1). Pick up 'A Humble Task' and 'Rites of the Earthmother part 2'. Gather Plainstrider feathers and Dirt-stained maps. Kill Mountain Cougar cubs.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Wrath -> Moonfire -> Melee until dead"},
    dungeonGear = {
    }
  },
  [3] = {
    title = "Bristleback Quilboar Incursion",
    zone = "Zephras Isle / Teldrassil",
    zoneRange = "1-6",
    hubs = "Shadowglen / High Order Enclave",
    zoneInstructions = "Pick up 'Break the Keystone'. Head to the Bristleback Quilboar camp in southwestern Teldrassil. Kill Bristleback Shamans and Battleboars. Loot the Bristleback Keys to free the captured earth spirit.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Wrath -> Moonfire -> Melee with club"},
    dungeonGear = {
    }
  },
  [4] = {
    title = "Rejuvenation & Bristleback Leaders",
    zone = "Zephras Isle / Teldrassil",
    zoneRange = "1-6",
    hubs = "Shadowglen / High Order Enclave",
    zoneInstructions = "Return to Dazalar / Denalan to train Rejuvenation (Rank 1). Head into the Bristleback den and eliminate Chief Sharptusk Battleboar. Apply Rejuvenation to keep healing while you melee.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Moonfire (Rank 1)", "Rejuvenation (Rank 1)"},
    rotation = {"Wrath -> Moonfire -> Cast Rejuvenation on yourself -> Melee"},
    dungeonGear = {
    }
  },
  [5] = {
    title = "Rites of the Earthmother Conclusion",
    zone = "Zephras Isle / Teldrassil",
    zoneRange = "1-6",
    hubs = "Shadowglen / High Order Enclave",
    zoneInstructions = "Deliver the dirt-stained map to Conservator Ilthalaine. Ascend to the sun stone in the hills to complete the final rite of Shadowglen / High Order Enclave. Gather your gear and prepare to leave the mesa for Dolanaar.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Wrath -> Moonfire -> Rejuvenation -> Melee"},
    dungeonGear = {
    }
  },
  [6] = {
    title = "Zephras Isle & Thorns",
    zone = "Zephras Isle / Teldrassil",
    zoneRange = "6-10",
    hubs = "High Order Enclave, Dolanaar",
    zoneInstructions = "Keep Thorns and Mark of the Wild active while wrapping up Zephras Isle or Dolanaar quests.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Thorns (Rank 1)", "Wrath (Rank 2)"},
    rotation = {"Keep Thorns and Mark of the Wild active", "Wrath -> Moonfire -> Melee down"},
    dungeonGear = {
    }
  },
  [7] = {
    title = "The Sleeping Druid & Denalan's Earth",
    zone = "Teldrassil (Dolanaar)",
    zoneRange = "6-10",
    hubs = "Dolanaar, Darnassus",
    zoneInstructions = "Pick up 'The Sleeping Druid', 'Denalan's Earth', and 'The Venture Co.' from Dolanaar. Hunt Swoops for Swoop Gizzards and Plainstriders for Prairie Wolf Paws. Keep Thorns up at all times.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Wrath -> Moonfire -> Rejuvenation -> Staff melee"},
    dungeonGear = {
    }
  },
  [8] = {
    title = "Entangling Roots & Wrath Rank 2",
    zone = "Teldrassil (Dolanaar)",
    zoneRange = "6-10",
    hubs = "Dolanaar, Darnassus",
    zoneInstructions = "Train Entangling Roots (Rank 1) and Wrath (Rank 2). Entangling Roots locks melee mobs in place for up to 12 seconds! Pick up 'The Ravaged Caravan' and hunt Harpies in the northern bluffs.",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Entangling Roots (Rank 1)", "Healing Touch (Rank 2)"},
    rotation = {"Entangling Roots to freeze mob -> Cast 2x Wrath safely -> Moonfire -> Melee"},
    dungeonGear = {
    }
  },
  [9] = {
    title = "Venture Co. Mine & Pre-Bear Preparation",
    zone = "Teldrassil (Dolanaar)",
    zoneRange = "6-10",
    hubs = "Dolanaar, Darnassus",
    zoneInstructions = "Clear Gnarlpine Furbolgs in Teldrassil. Slay Rageclaw and loot his clipboard. Sell grays in Dolanaar and save at least 15 silver for your Level 10 Bear Form training!",
    talent = nil,
    talentNote = "Talents unlock at Level 10. Prepare for Ferocity in the Feral tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Entangling Roots -> Wrath -> Moonfire -> Rejuvenation -> Finish with staff"},
    dungeonGear = {
    }
  },
  [10] = {
    title = "The Great Bear Spirit (Bear Form!)",
    zone = "Moonglade / Darkshore",
    zoneRange = "10-15",
    hubs = "Moonglade, Auberdine",
    zoneInstructions = "Speak to Lotheluum Starbreeze / Mathrengyl Bearwalker for your Bear Form quest in Moonglade, then head to Auberdine (Darkshore)!",
    talent = { name = "Ferocity", rank = "1/5", tree = "feral", why = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5." },
    talentNote = "Ferocity (1/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Bear Form (Quest)", "Maul (Rank 1)", "Demoralizing Roar (Rank 1)", "Growl (Rank 1)", "Teleport: Moonglade", "Moonfire (Rank 2)", "Rejuvenation (Rank 2)"},
    rotation = {"Shift into Bear Form", "Enrage for instant Rage", "Demoralizing Roar to reduce mob damage", "Spam Maul to shred armor"},
    dungeonGear = {
    }
  },
  [11] = {
    title = "Entering Westfall / Darkshore & Crossroad Routes",
    zone = "Darkshore / Ashenvale (Auberdine / Astranaar)",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire",
    zoneInstructions = "Leave Teldrassil and enter Darkshore / Ashenvale. Run east to The Auberdine / Astranaar. Grab the flight path immediately! Pick up 'Disrupt the Attacks', 'The Forgotten Pools', and 'Plainstrider Menace'. Level up in Bear Form with 180% increased armor!",
    talent = { name = "Ferocity", rank = "2/5", tree = "feral", why = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5." },
    talentNote = "Ferocity (2/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Bear Form -> Enrage -> Demoralizing Roar -> Maul on cooldown"},
    dungeonGear = {
    }
  },
  [12] = {
    title = "Bash & Regrowth at The Sentinel Hill / Auberdine",
    zone = "Darkshore / Ashenvale (Auberdine / Astranaar)",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire",
    zoneInstructions = "Visit the Druid trainer in Darkshire or Darnassus. Train Bash (Rank 1) - an instant 2-second melee stun! Train Regrowth (Rank 1) and Maul (Rank 2). Bash lets you stun mobs, shift to caster, and heal yourself!",
    talent = { name = "Ferocity", rank = "3/5", tree = "feral", why = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5." },
    talentNote = "Ferocity (3/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Regrowth (Rank 1)", "Enrage (Rank 1)", "Healing Touch (Rank 3)"},
    rotation = {"Bear Form -> Maul -> When HP drops, Bash to stun mob -> Shift out -> Regrowth -> Shift back to Bear!"},
    dungeonGear = {
    }
  },
  [13] = {
    title = "The Forgotten Pools & Fungal Spores",
    zone = "Darkshore / Ashenvale (Auberdine / Astranaar)",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire",
    zoneInstructions = "Explore The Forgotten Pools northwest of Auberdine / Astranaar. Dive down to inspect the bubbling fissure. Slay Oasis Snapjaws and gather Kolkar Centaur boots.",
    talent = { name = "Ferocity", rank = "4/5", tree = "feral", why = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5." },
    talentNote = "Ferocity (4/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Bear Form -> Demoralizing Roar -> Maul spam"},
    dungeonGear = {
    }
  },
  [14] = {
    title = "Demoralizing Roar Rank 2 & Centaur Camps",
    zone = "Darkshore / Ashenvale (Auberdine / Astranaar)",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire",
    zoneInstructions = "Train Demoralizing Roar (Rank 2). Head south to the Stagnant Oasis. Clear Kolkar Centaurs and gather the glowing fungal spores for apothecary Zamah.",
    talent = { name = "Ferocity", rank = "5/5", tree = "feral", why = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5." },
    talentNote = "Ferocity (5/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Bash (Rank 1)", "Cure Poison (Quest)", "Demoralizing Roar (Rank 2)", "Wrath (Rank 3)"},
    rotation = {"Bear Form -> Enrage -> Demoralizing Roar -> Maul"},
    dungeonGear = {
    }
  },
  [15] = {
    title = "Wailing Caverns Pre-Quests & Darkshire / Lakeshire",
    zone = "Darkshore / Ashenvale (Auberdine / Astranaar)",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire",
    zoneInstructions = "Pick up 'Smart Drinks' in Ratchet and 'Leaders of the Fang' in Darnassus. Run south to Darkshire and grab the flight path! Clear Razormane Quilboars along the road.",
    talent = { name = "Furor", rank = "1/5", tree = "feral", why = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form." },
    talentNote = "Furor (1/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Bear Form -> Demoralizing Roar -> Maul. Use Bash for stuns."},
    dungeonGear = {
    }
  },
  [16] = {
    title = "AQUATIC FORM UNLOCKED & TRIAL OF THE SEA LION",
    zone = "Darkshore / Ashenvale / Wailing Caverns",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire, Ratchet",
    zoneInstructions = "MAJOR CLASS QUEST! Accept 'Trial of the Sea Lion' from Turak Runetotem in Darnassus. Teleport to Moonglade, then dive into the waters of Westfall and Westfall / Darkshore coast to recover the two halves of the Sea Lion Pendant! Learn Aquatic Form for 50% swim speed and infinite underwater breathing!",
    talent = { name = "Furor", rank = "2/5", tree = "feral", why = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form." },
    talentNote = "Furor (2/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Aquatic Form (Quest)", "Hibernate (Rank 1)", "Swipe (Rank 1)", "Moonfire (Rank 3)", "Rejuvenation (Rank 3)"},
    rotation = {"Bear Form -> Demoralizing Roar -> Maul. Aquatic form for all water quests!"},
    dungeonGear = {
    }
  },
  [17] = {
    title = "Wailing Caverns Dungeon Run",
    zone = "Darkshore / Ashenvale / Wailing Caverns",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire, Ratchet",
    zoneInstructions = "Assemble a group for Wailing Caverns. You can tank as Bear or heal as Caster! Defeat Lord Cobrahn, Lord Pythas, and Mutanus the Devourer. Aim for Crescent Staff and Kodo Hunter's Leggings!",
    talent = { name = "Furor", rank = "3/5", tree = "feral", why = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form." },
    talentNote = "Furor (3/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Tanking: Bear Form -> Growl -> Demoralizing Roar -> Swipe & Maul"},
    dungeonGear = {
      { name = "Crescent Staff", quality = "rare", source = "Wailing Caverns Quest: Leaders of the Fang", stats = "+7 Spirit, +7 Intellect, +7 Stamina", tip = "Best early leveling staff in the game!" },
      { name = "Kodo Hunter's Leggings", quality = "uncommon", source = "Teldrassil Quest", stats = "+5 Stamina, +4 Strength", tip = "Great feral leather legs." },
    }
  },
  [18] = {
    title = "Faerie Fire & Darkshire / Lakeshire Outpost",
    zone = "Darkshore / Ashenvale / Wailing Caverns",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire, Ratchet",
    zoneInstructions = "Train Faerie Fire (Rank 1). Cast Faerie Fire at 30 yards to pull mobs, reduce their armor, and prevent stealth! Hunt Bristleback Geomancers in southern Westfall / Darkshore.",
    talent = { name = "Furor", rank = "4/5", tree = "feral", why = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form." },
    talentNote = "Furor (4/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {"Faerie Fire (Rank 1)", "Maul (Rank 2)", "Regrowth (Rank 2)", "Healing Touch (Rank 4)"},
    rotation = {"Cast Faerie Fire at 30 yards -> Shift to Bear Form -> Demoralizing Roar -> Maul"},
    dungeonGear = {
    }
  },
  [19] = {
    title = "Bael'dun Dwarf Excavation Clearing",
    zone = "Darkshore / Ashenvale / Wailing Caverns",
    zoneRange = "10-20",
    hubs = "The Auberdine / Astranaar, Darkshire, Ratchet",
    zoneInstructions = "Clear Bael'dun Digsite in the southwestern Westfall / Darkshore. Defeat Prospector Khazgorm and loot his digging tools. Save up silver for Level 20 Cat Form!",
    talent = { name = "Furor", rank = "5/5", tree = "feral", why = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form." },
    talentNote = "Furor (5/5) - FERAL Tree.",
    gearTip = "Prioritize Stamina and Strength for Bear Form survival and melee damage.",
    trainerTrain = {},
    rotation = {"Faerie Fire -> Bear Form -> Enrage -> Maul. Bash + Regrowth for healing."},
    dungeonGear = {
    }
  },
  [20] = {
    title = "Cat Form & Ashenvale / Wetlands",
    zone = "Ashenvale / Wetlands",
    zoneRange = "20-25",
    hubs = "Astranaar, Menethil Harbor",
    zoneInstructions = "Train Cat Form, Prowl, Claw, and Rake in Darnassus or Moonglade! Quest in Astranaar (Ashenvale) and Menethil Harbor (Wetlands).",
    talent = { name = "Feral Swiftness", rank = "1/2", tree = "feral", why = "WoW Forever Feral Tier 2: Increases Cat and Travel Form movement speed by 15%/30% and increases Dodge by 2%/4%." },
    talentNote = "Feral Swiftness (1/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Cat Form (Quest)", "Claw (Rank 1)", "Prowl (Rank 1)", "Rebirth (Rank 1)", "Rip (Rank 1)", "Mark of the Wild (Rank 2)", "Wrath (Rank 4)"},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [21] = {
    title = "Ashenvale & Stonetalon Mountains Questing & Exploration",
    zone = "Ashenvale & Stonetalon Mountains",
    zoneRange = "20-25",
    hubs = "Astranaar / Thalanaar, Astranaar",
    zoneInstructions = "Quest throughout Ashenvale & Stonetalon Mountains operating from Astranaar / Thalanaar, Astranaar. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Feral Swiftness", rank = "2/2", tree = "feral", why = "WoW Forever Feral Tier 2: Increases Cat and Travel Form movement speed by 15%/30% and increases Dodge by 2%/4%." },
    talentNote = "Feral Swiftness (2/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [22] = {
    title = "Ashenvale & Stonetalon Mountains Questing & Exploration",
    zone = "Ashenvale & Stonetalon Mountains",
    zoneRange = "20-25",
    hubs = "Astranaar / Thalanaar, Astranaar",
    zoneInstructions = "Quest throughout Ashenvale & Stonetalon Mountains operating from Astranaar / Thalanaar, Astranaar. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Savage Fury", rank = "1/2", tree = "feral", why = "WoW Forever Feral Tier 3: Increases the damage caused by Claw, Rake, Maul, and Swipe by 10%/20%." },
    talentNote = "Savage Fury (1/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Rake (Rank 1)", "Moonfire (Rank 4)", "Rejuvenation (Rank 4)"},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [23] = {
    title = "Ashenvale & Stonetalon Mountains Questing & Exploration",
    zone = "Ashenvale & Stonetalon Mountains",
    zoneRange = "20-25",
    hubs = "Astranaar / Thalanaar, Astranaar",
    zoneInstructions = "Quest throughout Ashenvale & Stonetalon Mountains operating from Astranaar / Thalanaar, Astranaar. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Savage Fury", rank = "2/2", tree = "feral", why = "WoW Forever Feral Tier 3: Increases the damage caused by Claw, Rake, Maul, and Swipe by 10%/20%." },
    talentNote = "Savage Fury (2/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [24] = {
    title = "Ashenvale & Stonetalon Mountains Questing & Exploration",
    zone = "Ashenvale & Stonetalon Mountains",
    zoneRange = "20-25",
    hubs = "Astranaar / Thalanaar, Astranaar",
    zoneInstructions = "Quest throughout Ashenvale & Stonetalon Mountains operating from Astranaar / Thalanaar, Astranaar. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Shredding Attacks", rank = "1/2", tree = "feral", why = "WoW Forever Feral Tier 3: Reduces the Energy cost of Shred and Rage cost of Bear maneuvers." },
    talentNote = "Shredding Attacks (1/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Tiger's Fury (Rank 1)", "Bash (Rank 2)", "Demoralizing Roar (Rank 3)", "Swipe (Rank 2)", "Regrowth (Rank 3)", "Healing Touch (Rank 5)"},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [25] = {
    title = "Ashenvale & Stonetalon Mountains Questing & Exploration",
    zone = "Ashenvale & Stonetalon Mountains",
    zoneRange = "20-25",
    hubs = "Astranaar / Thalanaar, Astranaar",
    zoneInstructions = "Quest throughout Ashenvale & Stonetalon Mountains operating from Astranaar / Thalanaar, Astranaar. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Shredding Attacks", rank = "2/2", tree = "feral", why = "WoW Forever Feral Tier 3: Reduces the Energy cost of Shred and Rage cost of Bear maneuvers." },
    talentNote = "Shredding Attacks (2/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [26] = {
    title = "Duskwood & Wetlands Finale",
    zone = "Duskwood / Ashenvale",
    zoneRange = "24-29",
    hubs = "Darkshire, Astranaar",
    zoneInstructions = "Farm Worgen and Undead in Duskwood (Darkshire) or finish Ashenvale quests around Astranaar. Keep slow high-DPS 2H staves equipped!",
    talent = { name = "Predatory Strikes", rank = "1/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level." },
    talentNote = "Predatory Strikes (1/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Abolish Poison", "Maul (Rank 3)", "Rip (Rank 2)", "Hibernate (Rank 2)"},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [27] = {
    title = "Duskwood & Wetlands Questing & Exploration",
    zone = "Duskwood & Wetlands",
    zoneRange = "25-30",
    hubs = "Thalanaar / Shimmering Flats, Darkshire",
    zoneInstructions = "Quest throughout Duskwood & Wetlands operating from Darkshire (Duskwood) and Menethil Harbor (Wetlands), Darkshire. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Predatory Strikes", rank = "2/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level." },
    talentNote = "Predatory Strikes (2/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [28] = {
    title = "Duskwood & Wetlands Questing & Exploration",
    zone = "Duskwood & Wetlands",
    zoneRange = "25-30",
    hubs = "Thalanaar / Shimmering Flats, Darkshire",
    zoneInstructions = "Quest throughout Duskwood & Wetlands operating from Darkshire (Duskwood) and Menethil Harbor (Wetlands), Darkshire. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Predatory Strikes", rank = "3/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level." },
    talentNote = "Predatory Strikes (3/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Claw (Rank 2)", "Cower (Rank 1)", "Rake (Rank 2)", "Moonfire (Rank 5)", "Rejuvenation (Rank 5)"},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
    }
  },
  [29] = {
    title = "Duskwood & Wetlands Questing & Exploration",
    zone = "Duskwood & Wetlands",
    zoneRange = "25-30",
    hubs = "Thalanaar / Shimmering Flats, Darkshire",
    zoneInstructions = "Quest throughout Duskwood & Wetlands operating from Darkshire (Duskwood) and Menethil Harbor (Wetlands), Darkshire. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Blood Frenzy", rank = "1/2", tree = "feral", why = "WoW Forever Feral Tier 4: Enhances Bleed/critical combo point generation in Cat Form." },
    talentNote = "Blood Frenzy (1/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Claw + Rake DoT (Cat attacks scale directly with slow high-DPS 2H staves/maces in WoW Forever!)", "Spend baseline Omen of Clarity (Clearcasting) procs on free 0-energy Claw/Shred or Rip!", "Finish with Rip at 4-5 Combo Points -> Shift out to Rejuvenation/Healing Touch if needed"},
    dungeonGear = {
      { name = "Manual Crowd Pummeler", quality = "rare", source = "Gnomeregan - Crowd Pummeler 9-60", stats = "+16 Strength, +5 Agility, +50% Attack Speed On-Use!", tip = "Legendary feral weapon! Keep the on-use for bosses!" },
    }
  },
  [30] = {
    title = "Duskwood & Wetlands Questing & Exploration",
    zone = "Duskwood & Wetlands",
    zoneRange = "25-30",
    hubs = "Thalanaar / Shimmering Flats, Darkshire",
    zoneInstructions = "Quest throughout Duskwood & Wetlands operating from Darkshire (Duskwood) and Menethil Harbor (Wetlands), Darkshire. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Leader of the Pack", rank = "1/1", tree = "feral", why = "WoW Forever Feral Tier 5: Increases physical critical strike chance by 3% for your entire raid/party in Cat or Bear Form." },
    talentNote = "Leader of the Pack (1/1) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Travel Form (40% Speed!)", "Shred (Rank 1)", "Faerie Fire (Rank 2)", "Mark of the Wild (Rank 3)", "Healing Touch (Rank 6)"},
    rotation = {"Prowl -> Claw + Faerie Fire (Feral) for zero-mana armor reduction", "Apply Rake DoT -> spend baseline Omen of Clarity Clearcasting procs on free Shred/Claw!", "Rip finisher at 4-5 Combo Points -> Travel Form between quest hubs (+40% speed)"},
    dungeonGear = {
    }
  },
  [31] = {
    title = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) Questing & Exploration",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway, Thalanaar / Shimmering Flats",
    zoneInstructions = "Quest throughout Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) operating from Southshore (Hillsbrad) and Refuge Pointe (Arathi). Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Blood Frenzy", rank = "2/2", tree = "feral", why = "WoW Forever Feral Tier 4: Enhances Bleed/critical combo point generation in Cat Form." },
    talentNote = "Blood Frenzy (2/2) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Claw + Faerie Fire (Feral) for zero-mana armor reduction", "Apply Rake DoT -> spend baseline Omen of Clarity Clearcasting procs on free Shred/Claw!", "Rip finisher at 4-5 Combo Points -> Travel Form between quest hubs (+40% speed)"},
    dungeonGear = {
    }
  },
  [32] = {
    title = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) Questing & Exploration",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway, Thalanaar / Shimmering Flats",
    zoneInstructions = "Quest throughout Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) operating from Southshore (Hillsbrad) and Refuge Pointe (Arathi). Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Sharpened Claws", rank = "1/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%." },
    talentNote = "Sharpened Claws (1/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Ferocious Bite (Rank 1)", "Swipe (Rank 3)", "Regrowth (Rank 4)", "Wrath (Rank 5)"},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [33] = {
    title = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) Questing & Exploration",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway, Thalanaar / Shimmering Flats",
    zoneInstructions = "Quest throughout Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) operating from Southshore (Hillsbrad) and Refuge Pointe (Arathi). Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Sharpened Claws", rank = "2/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%." },
    talentNote = "Sharpened Claws (2/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [34] = {
    title = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) Questing & Exploration",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway, Thalanaar / Shimmering Flats",
    zoneInstructions = "Quest throughout Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) operating from Southshore (Hillsbrad) and Refuge Pointe (Arathi). Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Sharpened Claws", rank = "3/3", tree = "feral", why = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%." },
    talentNote = "Sharpened Claws (3/3) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Ravage (Rank 1)", "Maul (Rank 4)", "Demoralizing Roar (Rank 4)", "Rip (Rank 3)"},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [35] = {
    title = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) Questing & Exploration",
    zone = "Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe)",
    zoneRange = "30-35",
    hubs = "Mirage Raceway, Thalanaar / Shimmering Flats",
    zoneInstructions = "Quest throughout Hillsbrad Foothills (Southshore) & Arathi Highlands (Refuge Pointe) operating from Southshore (Hillsbrad) and Refuge Pointe (Arathi). Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Rend and Tear", rank = "1/5", tree = "feral", why = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip)." },
    talentNote = "Rend and Tear (1/5) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [36] = {
    title = "Desolace & Stranglethorn Vale Questing & Exploration",
    zone = "Desolace & Stranglethorn Vale",
    zoneRange = "35-40",
    hubs = "Nijel's Point, Rebel Camp / Booty Bay Base Camp",
    zoneInstructions = "Quest throughout Desolace & Stranglethorn Vale operating from Nijel's Point, Rebel Camp / Booty Bay Base Camp. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Rend and Tear", rank = "2/5", tree = "feral", why = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip)." },
    talentNote = "Rend and Tear (2/5) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Pounce (Rank 1)", "Rake (Rank 3)", "Cower (Rank 2)", "Moonfire (Rank 6)", "Rejuvenation (Rank 6)"},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [37] = {
    title = "Desolace & Stranglethorn Vale Questing & Exploration",
    zone = "Desolace & Stranglethorn Vale",
    zoneRange = "35-40",
    hubs = "Nijel's Point, Rebel Camp / Booty Bay Base Camp",
    zoneInstructions = "Quest throughout Desolace & Stranglethorn Vale operating from Nijel's Point, Rebel Camp / Booty Bay Base Camp. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Rend and Tear", rank = "3/5", tree = "feral", why = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip)." },
    talentNote = "Rend and Tear (3/5) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [38] = {
    title = "Desolace & Stranglethorn Vale Questing & Exploration",
    zone = "Desolace & Stranglethorn Vale",
    zoneRange = "35-40",
    hubs = "Nijel's Point, Rebel Camp / Booty Bay Base Camp",
    zoneInstructions = "Quest throughout Desolace & Stranglethorn Vale operating from Nijel's Point, Rebel Camp / Booty Bay Base Camp. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Rend and Tear", rank = "4/5", tree = "feral", why = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip)." },
    talentNote = "Rend and Tear (4/5) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Claw (Rank 3)", "Tiger's Fury (Rank 2)", "Bash (Rank 3)", "Healing Touch (Rank 7)"},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [39] = {
    title = "Desolace & Stranglethorn Vale Questing & Exploration",
    zone = "Desolace & Stranglethorn Vale",
    zoneRange = "35-40",
    hubs = "Nijel's Point, Rebel Camp / Booty Bay Base Camp",
    zoneInstructions = "Quest throughout Desolace & Stranglethorn Vale operating from Nijel's Point, Rebel Camp / Booty Bay Base Camp. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Rend and Tear", rank = "5/5", tree = "feral", why = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip)." },
    talentNote = "Rend and Tear (5/5) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Open with Ravage (from behind) + Faerie Fire (Feral)", "Apply Rake -> Shred (behind) or Claw to 4-5 Combo Points (use Omen of Clarity Clearcasting on Shred!)", "Finish with Ferocious Bite (or Rip on high-HP mobs)"},
    dungeonGear = {
    }
  },
  [40] = {
    title = "Desolace & Stranglethorn Vale Questing & Exploration",
    zone = "Desolace & Stranglethorn Vale",
    zoneRange = "35-40",
    hubs = "Nijel's Point, Rebel Camp / Booty Bay Base Camp",
    zoneInstructions = "Quest throughout Desolace & Stranglethorn Vale operating from Nijel's Point, Rebel Camp / Booty Bay Base Camp. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Shifting Power", rank = "1/1", tree = "feral", why = "WoW Forever Feral Capstone (Tier 7): Converts spare mana directly into +40 Energy on an 8-second cooldown!" },
    talentNote = "Shifting Power (1/1) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Dire Bear Form", "Ferocious Bite (Rank 2)", "Regrowth (Rank 5)", "Rebirth (Rank 2)", "Mount Riding"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [41] = {
    title = "Tanaris & Feralas Questing & Exploration",
    zone = "Tanaris & Feralas",
    zoneRange = "40-45",
    hubs = "Gadgetzan, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout Tanaris & Feralas operating from Gadgetzan, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Faerie Fire (Feral)", rank = "1/1", tree = "feral", why = "WoW Forever Feral: Reduces enemy armor and prevents stealth in Cat/Bear Form with zero mana cost." },
    talentNote = "Faerie Fire (Feral) (1/1) - FERAL Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [42] = {
    title = "Tanaris & Feralas Questing & Exploration",
    zone = "Tanaris & Feralas",
    zoneRange = "40-45",
    hubs = "Gadgetzan, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout Tanaris & Feralas operating from Gadgetzan, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Naturalist", rank = "1/5", tree = "restoration", why = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%." },
    talentNote = "Naturalist (1/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Maul (Rank 5)", "Shred (Rank 2)", "Rip (Rank 4)", "Moonfire (Rank 7)", "Rejuvenation (Rank 7)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [43] = {
    title = "Tanaris & Feralas Questing & Exploration",
    zone = "Tanaris & Feralas",
    zoneRange = "40-45",
    hubs = "Gadgetzan, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout Tanaris & Feralas operating from Gadgetzan, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Naturalist", rank = "2/5", tree = "restoration", why = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%." },
    talentNote = "Naturalist (2/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [44] = {
    title = "Tanaris & Feralas Questing & Exploration",
    zone = "Tanaris & Feralas",
    zoneRange = "40-45",
    hubs = "Gadgetzan, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout Tanaris & Feralas operating from Gadgetzan, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Naturalist", rank = "3/5", tree = "restoration", why = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%." },
    talentNote = "Naturalist (3/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Barkskin", "Rake (Rank 4)", "Swipe (Rank 4)", "Demoralizing Roar (Rank 5)", "Healing Touch (Rank 8)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [45] = {
    title = "Tanaris & Feralas Questing & Exploration",
    zone = "Tanaris & Feralas",
    zoneRange = "40-45",
    hubs = "Gadgetzan, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout Tanaris & Feralas operating from Gadgetzan, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Naturalist", rank = "4/5", tree = "restoration", why = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%." },
    talentNote = "Naturalist (4/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
      { name = "Resurgence Rod", quality = "rare", source = "Maraudon Quest: Corruption of Earth and Seed", stats = "+15 Stamina, +15 Intellect, +15 Spirit", tip = "Incredible all-around staff." },
    }
  },
  [46] = {
    title = "The Hinterlands & Feralas Questing & Exploration",
    zone = "The Hinterlands & Feralas",
    zoneRange = "45-50",
    hubs = "Aerie Peak, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout The Hinterlands & Feralas operating from Aerie Peak, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Naturalist", rank = "5/5", tree = "restoration", why = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%." },
    talentNote = "Naturalist (5/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Ravage (Rank 2)", "Cower (Rank 3)", "Regrowth (Rank 6)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [47] = {
    title = "The Hinterlands & Feralas Questing & Exploration",
    zone = "The Hinterlands & Feralas",
    zoneRange = "45-50",
    hubs = "Aerie Peak, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout The Hinterlands & Feralas operating from Aerie Peak, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Heart of the Wild", rank = "1/5", tree = "restoration", why = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%)." },
    talentNote = "Heart of the Wild (1/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [48] = {
    title = "The Hinterlands & Feralas Questing & Exploration",
    zone = "The Hinterlands & Feralas",
    zoneRange = "45-50",
    hubs = "Aerie Peak, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout The Hinterlands & Feralas operating from Aerie Peak, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Heart of the Wild", rank = "2/5", tree = "restoration", why = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%)." },
    talentNote = "Heart of the Wild (2/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Claw (Rank 4)", "Ferocious Bite (Rank 3)", "Tiger's Fury (Rank 3)", "Moonfire (Rank 8)", "Rejuvenation (Rank 8)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [49] = {
    title = "The Hinterlands & Feralas Questing & Exploration",
    zone = "The Hinterlands & Feralas",
    zoneRange = "45-50",
    hubs = "Aerie Peak, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout The Hinterlands & Feralas operating from Aerie Peak, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Heart of the Wild", rank = "3/5", tree = "restoration", why = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%)." },
    talentNote = "Heart of the Wild (3/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [50] = {
    title = "The Hinterlands & Feralas Questing & Exploration",
    zone = "The Hinterlands & Feralas",
    zoneRange = "45-50",
    hubs = "Aerie Peak, Feathermoon Stronghold",
    zoneInstructions = "Quest throughout The Hinterlands & Feralas operating from Aerie Peak, Feathermoon Stronghold. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Heart of the Wild", rank = "4/5", tree = "restoration", why = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%)." },
    talentNote = "Heart of the Wild (4/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Maul (Rank 6)", "Shred (Rank 3)", "Rip (Rank 5)", "Healing Touch (Rank 9)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [51] = {
    title = "Un'Goro Crater & Felwood Questing & Exploration",
    zone = "Un'Goro Crater & Felwood",
    zoneRange = "50-55",
    hubs = "Marshal's Refuge, Bloodvenom Post",
    zoneInstructions = "Quest throughout Un'Goro Crater & Felwood operating from Marshal's Refuge, Bloodvenom Post. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Heart of the Wild", rank = "5/5", tree = "restoration", why = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%)." },
    talentNote = "Heart of the Wild (5/5) - RESTORATION Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [52] = {
    title = "Un'Goro Crater & Felwood Questing & Exploration",
    zone = "Un'Goro Crater & Felwood",
    zoneRange = "50-55",
    hubs = "Marshal's Refuge, Bloodvenom Post",
    zoneInstructions = "Quest throughout Un'Goro Crater & Felwood operating from Marshal's Refuge, Bloodvenom Post. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Nature's Grasp", rank = "1/1", tree = "balance", why = "WoW Forever Balance Tier 1: Causes attackers to become afflicted by Entangling Roots." },
    talentNote = "Nature's Grasp (1/1) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Rake (Rank 5)", "Bash (Rank 4)", "Regrowth (Rank 7)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [53] = {
    title = "Un'Goro Crater & Felwood Questing & Exploration",
    zone = "Un'Goro Crater & Felwood",
    zoneRange = "50-55",
    hubs = "Marshal's Refuge, Bloodvenom Post",
    zoneInstructions = "Quest throughout Un'Goro Crater & Felwood operating from Marshal's Refuge, Bloodvenom Post. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Improved Nature's Grasp", rank = "1/4", tree = "balance", why = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%." },
    talentNote = "Improved Nature's Grasp (1/4) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [54] = {
    title = "Un'Goro Crater & Felwood Questing & Exploration",
    zone = "Un'Goro Crater & Felwood",
    zoneRange = "50-55",
    hubs = "Marshal's Refuge, Bloodvenom Post",
    zoneInstructions = "Quest throughout Un'Goro Crater & Felwood operating from Marshal's Refuge, Bloodvenom Post. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Improved Nature's Grasp", rank = "2/4", tree = "balance", why = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%." },
    talentNote = "Improved Nature's Grasp (2/4) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Demoralizing Roar (Rank 6)", "Swipe (Rank 5)", "Moonfire (Rank 9)", "Rejuvenation (Rank 9)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [55] = {
    title = "Un'Goro Crater & Felwood Questing & Exploration",
    zone = "Un'Goro Crater & Felwood",
    zoneRange = "50-55",
    hubs = "Marshal's Refuge, Bloodvenom Post",
    zoneInstructions = "Quest throughout Un'Goro Crater & Felwood operating from Marshal's Refuge, Bloodvenom Post. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Improved Nature's Grasp", rank = "3/4", tree = "balance", why = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%." },
    talentNote = "Improved Nature's Grasp (3/4) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [56] = {
    title = "Winterspring & Western/Eastern Plaguelands Questing & Exploration",
    zone = "Winterspring & Western/Eastern Plaguelands",
    zoneRange = "55-60",
    hubs = "Everlook, Goldshire, Light's Hope Chapel",
    zoneInstructions = "Quest throughout Winterspring & Western/Eastern Plaguelands operating from Everlook, Goldshire, Light's Hope Chapel. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Improved Nature's Grasp", rank = "4/4", tree = "balance", why = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%." },
    talentNote = "Improved Nature's Grasp (4/4) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Ferocious Bite (Rank 4)", "Ravage (Rank 3)", "Cower (Rank 4)", "Healing Touch (Rank 10)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [57] = {
    title = "Winterspring & Western/Eastern Plaguelands Questing & Exploration",
    zone = "Winterspring & Western/Eastern Plaguelands",
    zoneRange = "55-60",
    hubs = "Everlook, Goldshire, Light's Hope Chapel",
    zoneInstructions = "Quest throughout Winterspring & Western/Eastern Plaguelands operating from Everlook, Goldshire, Light's Hope Chapel. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Natural Weapons", rank = "1/5", tree = "balance", why = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%." },
    talentNote = "Natural Weapons (1/5) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [58] = {
    title = "Winterspring & Western/Eastern Plaguelands Questing & Exploration",
    zone = "Winterspring & Western/Eastern Plaguelands",
    zoneRange = "55-60",
    hubs = "Everlook, Goldshire, Light's Hope Chapel",
    zoneInstructions = "Quest throughout Winterspring & Western/Eastern Plaguelands operating from Everlook, Goldshire, Light's Hope Chapel. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Natural Weapons", rank = "2/5", tree = "balance", why = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%." },
    talentNote = "Natural Weapons (2/5) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Claw (Rank 5)", "Shred (Rank 4)", "Maul (Rank 7)", "Rip (Rank 6)", "Regrowth (Rank 8)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [59] = {
    title = "Winterspring & Western/Eastern Plaguelands Questing & Exploration",
    zone = "Winterspring & Western/Eastern Plaguelands",
    zoneRange = "55-60",
    hubs = "Everlook, Goldshire, Light's Hope Chapel",
    zoneInstructions = "Quest throughout Winterspring & Western/Eastern Plaguelands operating from Everlook, Goldshire, Light's Hope Chapel. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Natural Weapons", rank = "3/5", tree = "balance", why = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%." },
    talentNote = "Natural Weapons (3/5) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
  [60] = {
    title = "Winterspring & Western/Eastern Plaguelands Questing & Exploration",
    zone = "Winterspring & Western/Eastern Plaguelands",
    zoneRange = "55-60",
    hubs = "Everlook, Goldshire, Light's Hope Chapel",
    zoneInstructions = "Quest throughout Winterspring & Western/Eastern Plaguelands operating from Everlook, Goldshire, Light's Hope Chapel. Maintain your Feral Cat Form speed outdoors. Prioritize Agility and Strength for high physical burst and fast kills.",
    talent = { name = "Natural Weapons", rank = "4/5", tree = "balance", why = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%." },
    talentNote = "Natural Weapons (4/5) - BALANCE Tree.",
    gearTip = "Prioritize Agility (Attack Power, Crit %, Dodge %) > Strength (2 Attack Power per point in Cat Form!) > Stamina.",
    trainerTrain = {"Ferocious Bite (Rank 5)", "Rake (Rank 6)", "Rebirth (Rank 3)", "Mark of the Wild (Rank 7)", "Moonfire (Rank 10)", "Rejuvenation (Rank 10)", "Healing Touch (Rank 11)"},
    rotation = {"Prowl -> Ravage + Faerie Fire (Feral) (raid-wide +3% crit from Leader of the Pack!)", "Rake -> Shred (on Clearcasting procs) / Claw -> Ferocious Bite", "Convert spare mana into +40 Energy with Shifting Power / Furor shifts for nonstop zero-downtime pulls!"},
    dungeonGear = {
    }
  },
}

WoWGuide_Druid.talentOrder = {
  [10] = { id = "ferocity", name = "Ferocity", desc = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5.", tree = "feral" },
  [11] = { id = "ferocity", name = "Ferocity", desc = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5.", tree = "feral" },
  [12] = { id = "ferocity", name = "Ferocity", desc = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5.", tree = "feral" },
  [13] = { id = "ferocity", name = "Ferocity", desc = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5.", tree = "feral" },
  [14] = { id = "ferocity", name = "Ferocity", desc = "WoW Forever Feral Tier 1: Reduces the Rage/Energy cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1-5.", tree = "feral" },
  [15] = { id = "furor", name = "Furor", desc = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form.", tree = "feral" },
  [16] = { id = "furor", name = "Furor", desc = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form.", tree = "feral" },
  [17] = { id = "furor", name = "Furor", desc = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form.", tree = "feral" },
  [18] = { id = "furor", name = "Furor", desc = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form.", tree = "feral" },
  [19] = { id = "furor", name = "Furor", desc = "WoW Forever Feral Tier 1: Retains energy when shifting into Cat Form and grants Rage when shifting into Bear Form.", tree = "feral" },
  [20] = { id = "feral_swiftness", name = "Feral Swiftness", desc = "WoW Forever Feral Tier 2: Increases Cat and Travel Form movement speed by 15%/30% and increases Dodge by 2%/4%.", tree = "feral" },
  [21] = { id = "feral_swiftness", name = "Feral Swiftness", desc = "WoW Forever Feral Tier 2: Increases Cat and Travel Form movement speed by 15%/30% and increases Dodge by 2%/4%.", tree = "feral" },
  [22] = { id = "savage_fury", name = "Savage Fury", desc = "WoW Forever Feral Tier 3: Increases the damage caused by Claw, Rake, Maul, and Swipe by 10%/20%.", tree = "feral" },
  [23] = { id = "savage_fury", name = "Savage Fury", desc = "WoW Forever Feral Tier 3: Increases the damage caused by Claw, Rake, Maul, and Swipe by 10%/20%.", tree = "feral" },
  [24] = { id = "shredding_attacks", name = "Shredding Attacks", desc = "WoW Forever Feral Tier 3: Reduces the Energy cost of Shred and Rage cost of Bear maneuvers.", tree = "feral" },
  [25] = { id = "shredding_attacks", name = "Shredding Attacks", desc = "WoW Forever Feral Tier 3: Reduces the Energy cost of Shred and Rage cost of Bear maneuvers.", tree = "feral" },
  [26] = { id = "predatory_strikes", name = "Predatory Strikes", desc = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level.", tree = "feral" },
  [27] = { id = "predatory_strikes", name = "Predatory Strikes", desc = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level.", tree = "feral" },
  [28] = { id = "predatory_strikes", name = "Predatory Strikes", desc = "WoW Forever Feral Tier 4: Increases melee attack power in Cat, Bear, and Dire Bear Forms by 50%/100%/150% of your level.", tree = "feral" },
  [29] = { id = "blood_frenzy", name = "Blood Frenzy", desc = "WoW Forever Feral Tier 4: Enhances Bleed/critical combo point generation in Cat Form.", tree = "feral" },
  [30] = { id = "leader_of_the_pack", name = "Leader of the Pack", desc = "WoW Forever Feral Tier 5: Increases physical critical strike chance by 3% for your entire raid/party in Cat or Bear Form.", tree = "feral" },
  [31] = { id = "blood_frenzy", name = "Blood Frenzy", desc = "WoW Forever Feral Tier 4: Enhances Bleed/critical combo point generation in Cat Form.", tree = "feral" },
  [32] = { id = "sharpened_claws", name = "Sharpened Claws", desc = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%.", tree = "feral" },
  [33] = { id = "sharpened_claws", name = "Sharpened Claws", desc = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%.", tree = "feral" },
  [34] = { id = "sharpened_claws", name = "Sharpened Claws", desc = "WoW Forever Feral Tier 4: Increases your critical strike chance in Bear, Dire Bear, and Cat Form by 2%/4%/6%.", tree = "feral" },
  [35] = { id = "rend_and_tear", name = "Rend and Tear", desc = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip).", tree = "feral" },
  [36] = { id = "rend_and_tear", name = "Rend and Tear", desc = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip).", tree = "feral" },
  [37] = { id = "rend_and_tear", name = "Rend and Tear", desc = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip).", tree = "feral" },
  [38] = { id = "rend_and_tear", name = "Rend and Tear", desc = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip).", tree = "feral" },
  [39] = { id = "rend_and_tear", name = "Rend and Tear", desc = "WoW Forever Feral Tier 6: Increases damage done by your melee abilities against bleeding targets (synergizes with Rake/Rip).", tree = "feral" },
  [40] = { id = "shifting_power", name = "Shifting Power", desc = "WoW Forever Feral Capstone (Tier 7): Converts spare mana directly into +40 Energy on an 8-second cooldown!", tree = "feral" },
  [41] = { id = "faerie_fire_feral", name = "Faerie Fire (Feral)", desc = "WoW Forever Feral: Reduces enemy armor and prevents stealth in Cat/Bear Form with zero mana cost.", tree = "feral" },
  [42] = { id = "naturalist", name = "Naturalist", desc = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%.", tree = "restoration" },
  [43] = { id = "naturalist", name = "Naturalist", desc = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%.", tree = "restoration" },
  [44] = { id = "naturalist", name = "Naturalist", desc = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%.", tree = "restoration" },
  [45] = { id = "naturalist", name = "Naturalist", desc = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%.", tree = "restoration" },
  [46] = { id = "naturalist", name = "Naturalist", desc = "WoW Forever Restoration Tier 1: Reduces Healing Touch cast time and increases physical damage dealt in all forms by 2%-10%.", tree = "restoration" },
  [47] = { id = "heart_of_the_wild", name = "Heart of the Wild", desc = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%).", tree = "restoration" },
  [48] = { id = "heart_of_the_wild", name = "Heart of the Wild", desc = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%).", tree = "restoration" },
  [49] = { id = "heart_of_the_wild", name = "Heart of the Wild", desc = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%).", tree = "restoration" },
  [50] = { id = "heart_of_the_wild", name = "Heart of the Wild", desc = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%).", tree = "restoration" },
  [51] = { id = "heart_of_the_wild", name = "Heart of the Wild", desc = "WoW Forever Restoration Tier 2: Boosts Intellect, Bear Form Stamina, and Cat Form Strength (+2%-10%).", tree = "restoration" },
  [52] = { id = "nature_grasp", name = "Nature's Grasp", desc = "WoW Forever Balance Tier 1: Causes attackers to become afflicted by Entangling Roots.", tree = "balance" },
  [53] = { id = "improved_natures_grasp", name = "Improved Nature's Grasp", desc = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%.", tree = "balance" },
  [54] = { id = "improved_natures_grasp", name = "Improved Nature's Grasp", desc = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%.", tree = "balance" },
  [55] = { id = "improved_natures_grasp", name = "Improved Nature's Grasp", desc = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%.", tree = "balance" },
  [56] = { id = "improved_natures_grasp", name = "Improved Nature's Grasp", desc = "WoW Forever Balance Tier 1: Increases Nature's Grasp trigger chance by 15%-65%.", tree = "balance" },
  [57] = { id = "natural_weapons", name = "Natural Weapons", desc = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%.", tree = "balance" },
  [58] = { id = "natural_weapons", name = "Natural Weapons", desc = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%.", tree = "balance" },
  [59] = { id = "natural_weapons", name = "Natural Weapons", desc = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%.", tree = "balance" },
  [60] = { id = "natural_weapons", name = "Natural Weapons", desc = "WoW Forever Balance Tier 2: Increases physical attack damage in all forms by 2%-10%.", tree = "balance" },
}

WoWGuide_Druid.classQuests = {
  { lvl = 10, title = "The Great Bear Spirit (Bear Form Unlock)", zone = "Darnassus / Moonglade / Darkshore", npc = "Mathrengyl Bearwalker", desc = "Teleport to Moonglade to commune with the Great Bear Spirit, then defeat Lunaclaw in Darkshore to learn Bear Form, Maul, and Enrage!" },
  { lvl = 16, title = "Trial of the Sea Lion (Aquatic Form)", zone = "Moonglade / Darkshore / Westfall", npc = "Dendrite Starblaze", desc = "Retrieve the two halves of the Sea Lion Pendant from Darkshore and Westfall to unlock Aquatic Form for +50% swim speed!" },
  { lvl = 20, title = "Cat Form & Predator Mastery", zone = "Darnassus / Moonglade", npc = "Druid Trainers", desc = "Learn Cat Form, Claw, Rake, and Prowl! Baseline Omen of Clarity also unlocks at Level 20!" },
  { lvl = 30, title = "Travel Form (40% Speed!)", zone = "Moonglade / Darnassus", npc = "Loganaar", desc = "Learn Travel Form for instant-cast +40% speed outdoors. Huge questing speedup before your 40 mount!" },
  { lvl = 40, title = "Dire Bear Form & Mount Riding", zone = "Darnassus / Stormwind", npc = "Mathrengyl Bearwalker", desc = "Unlock Dire Bear Form with massive armor and health multipliers, and train Riding for your 60% mount." }
}

WoWGuide_Druid.macros = {
  { title = "Power Shift (Cat Form Reset)", code = "#showtooltip Cat Form\n/cast !Cat Form", desc = "Instantly clears slows and roots while granting immediate Energy from Furor!" },
  { title = "Smart Travel / Aquatic Form", code = "/cast [swimming] Aquatic Form; [outdoors] Travel Form; Cat Form", desc = "Automatically shifts into Aquatic Form in water, Travel Form outdoors, or Cat Form indoors!" },
  { title = "Faerie Fire (Feral & Caster)", code = "#showtooltip Faerie Fire (Feral)\n/cast [form:1/3] Faerie Fire (Feral); Faerie Fire", desc = "Casts Feral Faerie Fire in Bear or Cat form, and normal Faerie Fire in caster form." },
  { title = "Emergency Bash + Regrowth", code = "#showtooltip Bash\n/cast Bash\n/cast Regrowth", desc = "Stuns enemy in Bear Form, then immediately casts Regrowth heal." },
  { title = "Prowl + Ravage Opener", code = "#showtooltip Ravage\n/cast [nostealth] Prowl\n/cast [stealth] Ravage", desc = "Enters stealth if out of combat, or executes Ravage if stealthed behind enemy." }
}
