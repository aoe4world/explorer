import { PatchNotes } from "../../types/patches";

export const patch: PatchNotes = {
  id: "patch-17-1-12388-season-15",
  buildId: "17.1.12388",
  name: "Patch 17.1.12388",
  season: 15,
  type: "patch",
  officialUrl: "https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/",
  summary:
    "This update brings a revamped Civilization Picker, improvements to maps and resource distribution, expanded access to The Crucible, and a wide range of balance changes and bug fixes across Civilizations.",
  introduction: `
![](https://cdn.ageofempires.com/aoe/wp-content/uploads/2025/05/RTR_Patch_1920x1080.webp)

Welcome to the latest Age of Empires IV patch! This update brings a revamped Civilization Picker, improvements to maps and resource distribution, expanded access to The Crucible, and a wide range of balance changes and bug fixes across Civilizations.

Whether you’re choosing your next Civilization, exploring updated battlefields, or jumping back into The Crucible, there’s plenty to dig into. Read on for the full details!

Thanks again to our amazing community members, all of whom have helped to make Age of Empires what it is today!

—The Age of Empires Team`,
  date: new Date("2026-12-01T21:13:20Z"),
  sections: [
    {
      title: "Build Spotlight",
      civs: [],
      changes: [
        {
          title: "New Civilization Picker!",
          items: [],
          civs: [],
          uionly: true,
          diff: [
            ["change", "Replacing the drop-down Civilization list in most places with a new revamped screen that displays more information and reduces the amount of scrolling required. Civilization ordering is also updated so that content you don’t own is automatically sorted to the bottom of the list."],
          ],
        },
        {
          title: "Forest Lords Now Available with Base Game",
          items: [],
          civs: [],
          diff: [
            ["change", "The Forest Lords mission in The Crucible is now available to anyone who owns Age of Empires IV, playable in Solo and Co-op across Standard, Conqueror, and Custom modes. Matchmaking and metagame progression remain unlocked with the Dynasties of the East or Raiders of the North DLC."],
          ],
        },
      ],
    },
    {
      title: "Gameplay",
      subtitle: "General",
      civs: [],
      changes: [
        {
          items: [],
          civs: [],
          diff: [
            ["change", "Deployed a series of anti-cheating measures."],
            ["change", "In single-player matches, the game can now be paused using the pause key. While paused, you will be able to see the game world and issue commands to units."],
          ],
        },
        {
          items: ["units/knight"],
          civs: [],
          uionly: true,
          diff: [
            ["change", "Knights will now only display their charge weapon when charge is off cooldown and while out of combat and added a timer to display the charge cooldown."],
          ],
        },
        {
          items: [],
          civs: [],
          uionly: true,
          diff: [
            ["fix", "Fixed the food drop-off audio not playing when food from a boar is delivered."],
          ],
        },
      ],
    },
    {
      subtitle: "AI Changes",
      civs: [],
      changes: [
        {
          items: [],
          civs: ["sco"],
          diff: [
            ["fix", "The AI will more reliably capture sacred sites when playing as Scots."],
            ["fix", "The AI can now purchase the Fermtouns and Pastures upgrade when playing as Scots."],
          ],
        },
        {
          items: [],
          civs: ["tug"],
          diff: [
            ["fix", "Improved gathering logic when playing as the Tughlaq Dynasty."],
          ],
        },
        {
          items: [],
          civs: ["de"],
          diff: [
            ["fix", "The AI will now properly produce scholars again when playing as the Delhi Sultanate."],
          ],
        },
      ],
    },
    {
      title: "Maps",
      subtitle: "General Map Changes",
      civs: [],
      changes: [
        {
          items: [],
          civs: [],
          diff: [
            ["change", "The Sheep distribution update has been rolled out to all maps, meaning that you’ll find sheep more consistently around your starting area and with less variance in contested areas."],
            ["change", "Wolf spawns have been entirely removed from all maps."],
            ["change", "Wolf Dens have been added to Ascension, Cliffside, Danube River, Golden Pit, and Hideout (in addition to Fangs, which already featured Wolf Dens)."],
            ["buff", "Gold granted for defeating Wolves at the Wolf Den increased from 15 → 20."],
            ["fix", "Fixed a bug where players in 3v3 matches might have one team member placed right next to the enemy team."],
          ],
        },
      ],
    },
    {
      subtitle: "Map-Specific Changes",
      civs: [],
      changes: [
        {
          items: ["maps/altai"],
          civs: [],
          diff: [
            ["change", "Each player now gets 1 large and 1 small starting wood line."],
            ["change", "Increased size of path between cliffs."],
            ["fix", "Fixed a bug where trade posts sometimes did not spawn."],
            ["fix", "Fixed a bug where mountains could appear too close to the map edge causing bottlenecks."],
          ],
        },
        {
          items: ["maps/baltic"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where some teams/players had a significantly shorter route to the water than others."],
          ],
        },
        {
          items: ["maps/boulder-bay"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where one player could be placed closer to the water, getting an unfair advantage."],
            ["fix", "Fixed a bug where a player in a 4v4 could spawn next to the enemy."],
            ["fix", "Fixed a bug where players may not receive their second wood line."],
          ],
        },
        {
          items: ["maps/carmel"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where wood lines were sometimes too large."],
            ["fix", "Fixed a bug where large player count matches would have little to no wood."],
          ],
        },
        {
          items: ["maps/cliffside"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where the Sacred Sites were skewed to one side of the map making for odd/unfair matches."],
          ],
        },
        {
          items: ["maps/enlightened-horizon"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where the starting Berry Patch spawns too far away, creating a large disadvantage for some civilizations that depend on Berries."],
          ],
        },
        {
          items: ["maps/fangs"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where some biomes spawned more trees than others."],
          ],
        },
        {
          items: ["maps/flankwoods"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where boar sometimes did not spawn."],
          ],
        },
        {
          items: ["maps/glade"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where paths through dense woods could form where they shouldn’t, making peanuts happy everywhere."],
          ],
        },
        {
          items: ["maps/golden-heights"],
          civs: [],
          diff: [
            ["fix", "Fixed unfair fish distribution in 1v1 games on Golden Heights."],
          ],
        },
        {
          items: ["maps/gorge"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where forests could irregularly spawn and create walls with Tundra Summer biome."],
            ["fix", "Fixed a bug where the rear blocking forest would not always spawn properly."],
            ["fix", "Fixed a bug in 1v1 matches on micro size where gold and stone could bunch together unfairly."],
            ["fix", "Fixed a bug where forests were too large with the Alpine Spring biome."],
          ],
        },
        {
          items: ["maps/hidden-valley"],
          civs: [],
          diff: [
            ["change", "A third Berry Patch has been added per player."],
          ],
        },
        {
          items: ["maps/high-view"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where a teammate might be placed next to the enemy even though ‘Teams Together’ is selected."],
          ],
        },
        {
          items: ["maps/hill-and-dale"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where dense woods could completely block some hill exits."],
            ["fix", "Fixed a bug where some hills were more easily defended than others making for unfair matches."],
            ["fix", "Fixed a bug where a large Gold and/or Stone could spawn behind some teams and not others, making for unfair matches."],
          ],
        },
        {
          items: ["maps/himeyama"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where forests could block lake access for docks."],
          ],
        },
        {
          items: ["maps/lakeside"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where deep water fish were not consistently spawning fairly."],
          ],
        },
        {
          items: ["maps/mountain-lakes"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug on Mountain Lakes where starting large gold and/or stone might not spawn."],
          ],
        },
        {
          items: ["maps/snake-river"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where the river occasionally failed to generate."],
          ],
        },
        {
          items: ["maps/socotra"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug on Socotra where the center Boar might not spawn."],
          ],
        },
        {
          items: ["maps/the-pit"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where berries sometimes spawned inside dense woods."],
          ],
        },
        {
          items: ["maps/thickets"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug in which excessive cliff terrain could make it hard to place docks."],
          ],
        },
        {
          items: ["maps/wasteland"],
          civs: [],
          diff: [
            ["change", "Starting Gold Mine size reduced from 8000 → 4000."],
            ["change", "An additional 4000 Gold Mine per player has been added to the rest of the map."],
            ["change", "Increased the distance of the starting forests from the player’s starting Town Center by 2-3 tiles."],
            ["change", "Increased the distance of the Sacred Sites from each other by 10-20 tiles."],
          ],
        },
        {
          items: ["maps/waterholes"],
          civs: [],
          diff: [
            ["fix", "Fixed unfair deep fish distribution on Waterholes."],
          ],
        },
        {
          items: ["maps/waterlanes"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where starting gold deposits sometimes failed to spawn."],
          ],
        },
      ],
    },
    {
      subtitle: "Biomes",
      civs: [],
      changes: [
        {
          items: [],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where the monk right click capture command could not be used on a Sacred Site in the Scottish Heathland or Tundra Summer biomes."],
            ["change", "Updated biome availability in Quick Match so that Tundra Summer and Scottish Heathland will appear on more maps."],
            ["fix", "Fixed a bug where four of the new biomes were not added to the random biome list in custom lobbies."],
          ],
        },
      ],
    },
    {
      title: "The Crucible",
      civs: [],
      changes: [
        {
          title: "Balance",
          items: [],
          civs: [],
          diff: [
            ["buff", "Hero Springald damage increased from 24 → 35."],
            ["buff", "Explosive Cart bonus vs Building increased 300 → 500."],
          ],
        },
        {
          title: "Missions",
          items: [],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where Bonfire festivals did not apply to both co-op players."],
            ["fix", "On Invasion of the Isthmus, Explosive ships will more reliably target the wonder and the player’s units."],
            ["fix", "Fixed a bug where the Bastion Buster Rams and Explosive Carts could spawn in the Naval lane on Isthmus."],
            ["fix", "Fixed a bug with some outposts spawning too close together in co-op Crucible when both players had the Forward Outposts perk."],
          ],
        },
        {
          title: "Boons",
          items: [],
          civs: [],
          diff: [
            ["fix", "Fixed a bug with the ascended version of ‘Cache Converters’ not revealing caches."],
            ["fix", "Fixed a bug where the Ascended There Can Only Be One Boon did not apply the bonus health and damage for all units."],
            ["fix", "Grand Outposts now correctly use all garrison arrows when garrisoned."],
            ["fix", "Fixed a bug with the Sticks and Stones boon granting resources when buildings were lost."],
            ["fix", "When selecting the Feudalization boon, corrected an issue where the player would be granted +2 weapon range on all ranged weapons."],
            ["fix", "Fixed a bug where picking the Feudalization boon with The Vikings caused the Loom and Smithy Longhouse attachments to become unavailable.", ["vik"]],
          ],
        },
        {
          title: "Mutators",
          items: [],
          civs: [],
          diff: [
            ["fix", "Fixed a bug with the ‘Tech Debt’ mutator showing ‘techs remaining’ alerts from your co-op partner."],
            ["fix", "Healthy Correction mutator now properly applies health reductions to Elephants."],
            ["fix", "Scot Fish Ponds were being incorrectly locked by the Salted Earth Mutator. Kirkmen have been provided salt water fish for their ponds.", ["sco"]],
            ["fix", "Salted Earth mutator no longer allows Vikings to queue Farmsteads from unfinished Longhouses.", ["vik"]],
          ],
        },
        {
          title: "Metagame",
          items: [],
          civs: [],
          diff: [
            ["fix", "Fixed a bug with Malian talent #5 not applying health buff to Musofadi Warriors.", ["ma"]],
            ["change", "Added tooltips to the Crucible Advancement modal Boon Veto Icon, Boon Ascension Icon, and the Perks Icon allowing you to see the requirements of how to gain each one."],
            ["change", "Expanded the size of the boon/ability radial menu when playing on a controller from 8 to 12 so that abilities are no longer unusable when acquiring more than 8 boons."],
          ],
        },
      ],
    },
    {
      title: "Bugfixes",
      subtitle: "General Changes & Bugfixes",
      civs: [],
      changes: [
        {
          items: ["units/villager"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where Villagers can bypass gathering from a tree after felling it when there is another command queued after the resource gathering command."],
            ["fix", "Fixed a bug where Villagers do not go idle if a building being repaired is destroyed."],
          ],
        },
        {
          items: [],
          civs: [],
          diff: [
            ["fix", "The “Inverted Attack Move” control no longer sends the selected units to the center of the map."],
          ],
        },
        {
          items: ["units/scout"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where Scout’s initial melee attack does not damage the enemy."],
          ],
        },
        {
          items: ["units/demolition-ship", "units/explosive-dhow", "units/explosive-junk", "units/lodya-demolition-ship"],
          civs: [],
          diff: [
            ["change", "Explosive ships will now directly attack targets when selected in a group with other naval units."],
          ],
        },
        {
          items: ["units/monk"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug with Relics becoming invisible if the monk garrisons during the pick up animation."],
          ],
        },
        {
          items: ["buildings/farm"],
          civs: [],
          diff: [
            ["fix", "Fixed a bug where drop off buildings and Farms do not take damage from torches when being hit at a certain angle."],
          ],
        },
        {
          items: ["buildings/stone-wall-tower"],
          civs: [],
          diff: [
            ["buff", "Stone Wall Towers have been updated to detect stealth and disguises."],
          ],
        },
        {
          items: ["buildings/mercenary-house"],
          civs: ["by"],
          uionly: true,
          diff: [
            ["fix", "Controller: Fixed a bug where Byzantine Mercenaries would not be selected with Land Military shortcuts."],
          ],
        },
        {
          items: ["units/landsknecht"],
          civs: ["hr"],
          uionly: true,
          diff: [
            ["fix", "Controller: Fixed a bug where HRE Landsknecht were not selected by Land Military shortcuts."],
          ],
        },
        {
          items: ["units/carrack", "units/galleass"],
          civs: ["je"],
          uionly: true,
          diff: [
            ["fix", "Controller: Fixed a bug where Jeanne d’Arc’s Carrack and Galleass were not selected by Naval Military shortcuts."],
          ],
        },
        {
          items: ["units/monk"],
          civs: [],
          uionly: true,
          diff: [
            ["change", "Controller: Monks are no longer selected when using Land Military."],
          ],
        },
      ],
    },
    {
      title: "Balance Changes",
      subtitle: "All Civilizations",
      civs: [],
      changes: [
        {
          items: [],
          civs: [],
          diff: [
            ["change", "Changed the Staggered Formation so that infantry spread into more columns before making a new row."],
          ],
        },
        {
          items: ["units/scout", "technologies/professional-scouts"],
          civs: [],
          diff: [
            ["buff", "Deer decay rate while being carried reduced from 1.5 → 1.2 Food per second."],
          ],
        },
        {
          items: ["units/galley", "units/dhow", "units/junk", "units/light-junk", "units/lodya-galley", "units/hunting-canoe", "units/longship"],
          civs: [],
          diff: [
            ["buff", "Arrow Ship projectile speed increased by 15%."],
          ],
        },
      ],
    },
    {
      title: "Civilization-Specific Changes",
      subtitle: "Abbasid Dynasty",
      civs: ["ab"],
      changes: [
        {
          items: ["units/camel-archer"],
          civs: ["ab"],
          diff: [
            ["fix", "Camel Archers now correctly deal bonus damage to Border Reivers."],
          ],
        },
      ],
    },
    {
      subtitle: "Byzantines",
      civs: ["by"],
      changes: [
        {
          items: [],
          civs: ["by"],
          diff: [
            ["buff", "Starting Wood increased from 150 → 200."],
          ],
        },
        {
          items: ["buildings/imperial-hippodrome", "abilities/ability-triumph"],
          civs: ["by"],
          diff: [
            ["buff", "Triumph ability can be activated from cavalry units when selected."],
          ],
        },
        {
          items: ["technologies/expilatores", "units/horseman"],
          civs: ["by"],
          diff: [
            ["fix", "Expilatores: Charge attack bonus damage now properly applies to Yatai."],
            ["fix", "Expilatores: Yatai now properly grant +30 Gold when killed by a Horseman with the technology."],
          ],
        },
      ],
    },
    {
      subtitle: "Chinese",
      civs: ["ch"],
      changes: [
        {
          items: ["buildings/town-center", "buildings/capital-town-center"],
          civs: ["ch"],
          diff: [
            ["buff", "Town Centers now generate taxes when training units, researching technologies, and when Villagers drop off resources."],
          ],
        },
        {
          items: ["buildings/imperial-academy", "units/imperial-official"],
          civs: ["ch"],
          diff: [
            ["nerf", "Imperial Official discount reduced from -30% → -15%."],
            ["nerf", "Tax generated on drop off reduced from +100% → +50%."],
            ["change", "Tax generated on unit creation and researching technologies remains unchanged at +100%."],
          ],
        },
        {
          items: ["units/grenadier"],
          civs: ["ch"],
          diff: [
            ["buff", "Grenadier damage increased from 12 → 13."],
          ],
        },
      ],
    },
    {
      subtitle: "Delhi Sultanate",
      civs: ["de"],
      changes: [
        {
          items: ["buildings/stone-wall", "buildings/stone-wall-gate", "buildings/stone-wall-tower", "buildings/palisade", "buildings/palisade-gate"],
          civs: ["de"],
          diff: [
            ["nerf", "Infantry now construct walls 50% slower compared to Villagers."],
          ],
        },
        {
          items: ["buildings/compound-of-the-defender"],
          civs: ["de"],
          diff: [
            ["buff", "Compound of the Defender Stone building discount increased from 25% → 35%."],
          ],
        },
      ],
    },
    {
      subtitle: "English",
      civs: ["en"],
      changes: [
        {
          items: ["buildings/council-hall"],
          civs: ["en"],
          diff: [
            ["buff", "Council Hall unit cost discount increased from 5% → 10%. Now applies to every unit available in the building."],
          ],
        },
        {
          items: ["abilities/ability-setup-camp"],
          civs: ["en"],
          diff: [
            ["buff", "Campfire hunt gather rate bonus increased from 10% → 15%."],
          ],
        },
      ],
    },
    {
      subtitle: "French",
      civs: ["fr"],
      changes: [
        {
          items: ["buildings/market", "buildings/dock", "units/trader", "units/trade-ship"],
          civs: ["fr"],
          diff: [
            ["change", "Changed the French system to select which resources Traders and Trade Ships will collect. The toggles were moved from the Trader and Trade Ship to the Market and Dock. The toggles can now all be activated, splitting the resources collected between the active resource types. Changing the toggles on one building will change it on all buildings and affects all Traders and Trade Ships."],
          ],
        },
        {
          items: ["buildings/red-palace", "buildings/keep", "buildings/town-center", "buildings/capital-town-center"],
          civs: ["fr"],
          diff: [
            ["fix", "Red Palace’s emplacement bonus to Keeps and Town Centers will now turn off when the Landmark is destroyed."],
          ],
        },
      ],
    },
    {
      subtitle: "Holy Roman Empire",
      civs: ["hr"],
      changes: [
        {
          items: ["technologies/forlorn-hope", "units/landsknecht", "buildings/barracks", "buildings/burgrave-palace"],
          civs: ["hr"],
          diff: [
            ["buff", "New technology Forlorn Hope: Available in the Castle Age in the Barracks for 150 Food 350 Gold. Increases Landsknecht area of effect radius by 25%."],
          ],
        },
        {
          items: ["technologies/inspired-warriors", "buildings/aachen-chapel", "buildings/monastery"],
          civs: ["hr"],
          diff: [
            ["buff", "Inspired Warriors can now be applied by the Aachen Chapel’s and Monastery’s inspiration aura."],
          ],
        },
        {
          items: ["buildings/stone-wall-tower", "technologies/boiling-oil"],
          civs: ["hr"],
          diff: [
            ["fix", "Stone Wall Towers now correctly benefit from the Boiling Oil upgrade."],
          ],
        },
      ],
    },
    {
      subtitle: "House of Lancaster",
      civs: ["hl"],
      changes: [
        {
          items: ["buildings/lancaster-castle", "buildings/manor"],
          civs: ["hl"],
          diff: [
            ["buff", "Lancaster Castle now grants all Manors the ability to garrison up to 5 Villagers (in addition to +500 health and an arrowslit emplacement)."],
            ["nerf", "Lancaster Castle garrison capacity (8) removed."],
            ["nerf", "Lancaster Castle attack range reduced from 8 → 7 tiles."],
            ["buff", "Manor arrowslit emplacement damage increased from 8 → 10, range increased from 6 → 7 tiles, and attack speed improved from 3.625 → 2.5 seconds."],
          ],
          editorNote: "Unlisted changes found in the Patch 17.1.12388 game files.",
        },
        {
          items: ["units/earls-guard", "technologies/throwing-dagger-drills"],
          civs: ["hl"],
          diff: [
            ["nerf", "Elite Earl's Guard throwing dagger damage reduced from 22 → 21."],
            ["nerf", "Throwing Dagger Drills dagger damage reduced from 18 → 16 (Castle Age) and 24 → 21 (Imperial Age)."],
          ],
          editorNote: "Unlisted changes found in the Patch 17.1.12388 game files.",
        },
      ],
    },
    {
      subtitle: "Japanese",
      civs: ["ja"],
      changes: [
        {
          items: ["units/atakebune"],
          civs: ["ja"],
          diff: [
            ["buff", "Atakebune health increased from 650 → 700."],
          ],
        },
      ],
    },
    {
      subtitle: "Jeanne d'Arc",
      civs: ["je"],
      changes: [
        {
          items: ["buildings/red-palace", "buildings/keep", "buildings/town-center", "buildings/capital-town-center"],
          civs: ["je"],
          diff: [
            ["fix", "Red Palace’s emplacement bonus to Keeps and Town Centers will now turn off when the Landmark is destroyed."],
          ],
        },
      ],
    },
    {
      subtitle: "Jin Dynasty",
      civs: ["jin"],
      changes: [
        {
          items: ["buildings/grassland"],
          civs: ["jin"],
          diff: [
            ["change", "Landmarks no longer spawn Grassland Posts upon completion. Instead, Grasslands may be constructed freely beginning in the Feudal Age. The build limit increases by +1 in Castle Age and +1 in Imperial Age."],
          ],
        },
        {
          items: ["units/mounted-villager"],
          civs: ["jin"],
          diff: [
            ["nerf", "Mounted Villager cost increased from 65 Food 50 Gold → 70 Food 50 Gold."],
          ],
        },
        {
          items: ["buildings/dragon-pavilion", "units/emissary"],
          civs: ["jin"],
          diff: [
            ["nerf", "Dragon Pavilion no longer grants a free Emissary upon completion."],
          ],
        },
        {
          items: ["buildings/mountain-hall"],
          civs: ["jin"],
          diff: [
            ["buff", "Starting Karma increased from 100 → 300 points."],
            ["buff", "Villager & Mounted Villager generate +10% more Karma points."],
            ["buff", "Karma death penalty reduced from 4 → 3 points."],
            ["nerf", "Farm gather rate bonus reduced from 75% → 65%."],
            ["nerf", "Relic gold generation reduced from +300% → +250%."],
            ["nerf", "Defenses attack speed bonus reduced from 50% → 40%."],
          ],
        },
        {
          items: ["technologies/storm-lances", "units/spearman"],
          civs: ["jin"],
          diff: [
            ["fix", "Fixed a bug which prevented Jin Stormlances from damaging individual targets."],
          ],
        },
        {
          items: ["units/mohe-tribesman"],
          civs: ["jin"],
          diff: [
            ["fix", "Fixed a bug which prevented Mohe Tribesman from dealing bonus damage to Border Reivers in some cases."],
          ],
        },
      ],
    },
    {
      subtitle: "Knights Templar",
      civs: ["kt"],
      changes: [
        {
          items: ["technologies/safe-passage", "abilities/ability-pilgrim-destination"],
          civs: ["kt"],
          diff: [
            ["nerf", "Pilgrim Ship movement speed reduced from 1 → 0.75."],
            ["fix", "Fixed a bug where Pilgrims would change their destination when converting from Villager to boat if the player chooses a different Sacred Site target while the Pilgrim is en route."],
          ],
        },
        {
          items: ["buildings/harbor"],
          civs: ["kt"],
          diff: [
            ["nerf", "Dock health aura reduced from +15% → +10%."],
          ],
        },
        {
          items: ["units/teutonic-knight"],
          civs: ["kt"],
          diff: [
            ["nerf", "Teutonic Knights have a maximum stack count of 100 from their Battle Glory passive."],
          ],
        },
      ],
    },
    {
      subtitle: "Macedonian Dynasty",
      civs: ["mac"],
      changes: [
        {
          items: ["technologies/pattern-welding-tier1", "technologies/pattern-welding-tier2", "technologies/pattern-welding-tier3"],
          civs: ["mac"],
          diff: [
            ["nerf", "Pattern Welding Tier 1 cost increased from 175 Silver → 200."],
            ["nerf", "Pattern Welding Tier 2 cost increased from 350 Silver → 400."],
            ["nerf", "Pattern Welding Tier 3 cost increased from 700 Silver → 800."],
          ],
        },
        {
          items: ["technologies/blade-inlaying-tier1", "technologies/blade-inlaying-tier2", "technologies/blade-inlaying-tier3"],
          civs: ["mac"],
          diff: [
            ["nerf", "Blade Inlaying Tier 1 cost increased from 175 Silver → 200."],
            ["nerf", "Blade Inlaying Tier 2 cost increased from 350 Silver → 400."],
            ["nerf", "Blade Inlaying Tier 3 cost increased from 700 Silver → 800."],
          ],
        },
        {
          items: ["buildings/varangian-arsenal"],
          civs: ["mac"],
          uionly: true,
          diff: [
            ["fix", "Controller: Fixed a bug which would cause the Varangian Arsenal upgrades to change positions whenever an upgrade was completed."],
          ],
        },
      ],
    },
    {
      subtitle: "Malians",
      civs: ["ma"],
      changes: [
        {
          items: ["technologies/poisoned-arrows", "units/archer"],
          civs: ["ma"],
          diff: [
            ["nerf", "Poisoned Arrows poison duration increased from 6 → 8 seconds. The damage dealt within this time remains the same."],
          ],
        },
        {
          items: ["buildings/pit-mine"],
          civs: ["ma"],
          diff: [
            ["buff", "Pit Mine health increased from 1600 → 1750."],
          ],
        },
        {
          items: ["buildings/cattle-ranch"],
          civs: ["ma"],
          diff: [
            ["fix", "Fixed a bug where Malian cattle could be killed while garrisoned in their Cattle Ranch."],
            ["fix", "Fixed a bug where Scots Highland Cattle could be garrisoned in Malian Cattle Ranches."],
          ],
        },
      ],
    },
    {
      subtitle: "Mongols",
      civs: ["mo"],
      changes: [
        {
          items: ["technologies/steppe-lancers", "technologies/steppe-lancers-improved", "units/keshik"],
          civs: ["mo"],
          diff: [
            ["buff", "Steppe Lancers is now available in the Feudal Age."],
            ["buff", "Steppe Lancers cost reduced from 150 Food 350 Gold → 100 Food 250 Gold."],
            ["buff", "Improved Steppe Lancers cost reduced from 500 Stone → 350 Stone."],
          ]
        },
        {
          items: ["technologies/raid-bounty", "technologies/raid-bounty-improved"],
          civs: ["mo"],
          diff: [
            ["fix", "Fixed a bug where Mongol Raid bounty was not triggering immediately when setting a building on fire."],
          ],
        },
      ],
    },
    {
      subtitle: "Order of the Dragon",
      civs: ["od"],
      changes: [
        {
          items: ["buildings/stone-wall-tower", "technologies/boiling-oil"],
          civs: ["od"],
          diff: [
            ["fix", "Stone Wall Towers now correctly benefit from the Boiling Oil upgrade."],
          ],
        },
      ],
    },
    {
      subtitle: "Ottomans",
      civs: ["ot"],
      changes: [
        {
          items: ["buildings/military-school"],
          civs: ["ot"],
          diff: [
            ["buff", "Military School base resources per minute increased from 65.5 → 72."],
          ],
        },
        {
          items: ["units/mehter"],
          civs: ["ot"],
          diff: [
            ["buff", "Mehter health increased from 160 → 180."],
            ["buff", "Mehter cost reduced from 100 Food 80 Gold → 100 Food 60 Gold."],
            ["buff", "Mehter production time reduced from 28 → 25 seconds."],
          ],
        },
        {
          items: ["technologies/mehter-drums", "abilities/ability-mehter-speed-bonus"],
          civs: ["ot"],
          diff: [
            ["buff", "The Mehter Drums move speed bonus now also applies to units within the Mehter’s aura in addition to units in formation."],
          ],
        },
      ],
    },
    {
      subtitle: "Rus",
      civs: ["ru"],
      changes: [
        {
          items: ["buildings/kremlin", "units/militia-halberdier"],
          civs: ["ru"],
          uionly: true,
          diff: [
            ["change", "The Kremlin Levy All Militia ability now displays the total amount of Food required."],
          ],
        },
      ],
    },
    {
      subtitle: "Scots",
      civs: ["sco"],
      changes: [
        {
          items: ["technologies/muster-border-reivers", "units/border-reiver"],
          civs: ["sco"],
          diff: [
            ["nerf", "Muster Border Reivers count reduced from 12 → 10 units."],
          ],
        },
        {
          items: ["units/border-reiver"],
          civs: ["sco"],
          diff: [
            ["nerf", "Border Reiver ranged armor reduced in Castle Age from 4 → 3. Automatically restores to 4 ranged armor when advancing to the Imperial Age."],
            ["fix", "Border Reivers no longer position themselves at the front of formations."],
          ],
        },
        {
          items: ["units/highland-cattle"],
          civs: ["sco"],
          diff: [
            ["buff", "Cattle cost reduced from 75 Food 25 Gold → 70 Food 25 Gold."],
            ["fix", "Highland Cattle can now be idle targeted by enemy defenses."],
            ["fix", "Fixed a bug where Highland Cattle couldn’t eat from certain Berry Bushes on the Hallow’s Hearth biome."],
            ["fix", "Corrected an issue where Highland Cattle would sometimes seek different shelters if more than 3 units were garrisoned in a Tower House, but space was available in their unique holds."],
          ],
        },
        {
          items: ["units/highland-cattle"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["change", "More Highland Coos have been granted names."],
          ],
        },
        {
          items: ["technologies/fermtouns-and-pastures", "units/highland-cattle"],
          civs: ["sco"],
          diff: [
            ["buff", "Fermtouns and Pastures bonus to Cattle gather rate increased from 20% → 33%."],
          ],
        },
        {
          items: ["buildings/tower-house"],
          civs: ["sco"],
          diff: [
            ["buff", "Tower House default garrison space for Highland Cattle increased from 2 → 3."],
          ],
        },
        {
          items: ["technologies/barmkins", "buildings/tower-house"],
          civs: ["sco"],
          diff: [
            ["nerf", "Barmkins additional garrison space for Highland Cattle reduced from 4 → 3."],
          ],
        },
        {
          items: ["units/kirkman"],
          civs: ["sco"],
          diff: [
            ["change", "Kirkman cost changed from 150 Gold → 50 Food 100 Gold."],
          ],
        },
        {
          items: ["units/kirkman", "buildings/fishpond"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Kirkmen no longer suffer T-posing when switching between Fishponds during fishing animations."],
            ["fix", "Kirkmen no longer A-pose when ordered to work a Fishpond they’re already working on."],
          ],
        },
        {
          items: ["buildings/fishpond"],
          civs: ["sco"],
          diff: [
            ["buff", "Fishpond Gold generation rate per minute increased from 40 → 45."],
          ],
        },
        {
          items: ["buildings/fishpond", "technologies/stew-ponds"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Fixed a bug where UI information of Fishponds and Stew Ponds wouldn’t appear in some cases."],
          ],
        },
        {
          items: ["technologies/basket-hilted-broadswords"],
          civs: ["sco"],
          diff: [
            ["nerf", "Basket-hilted Broadswords cost increased from 100 Food 250 Gold → 150 Food 350 Gold."],
          ],
        },
        {
          items: ["buildings/abbey-of-the-isles", "buildings/mustering-hall", "abilities/ability-saints-relic", "abilities/ability-move-saints-relic"],
          civs: ["sco"],
          diff: [
            ["buff", "Saint’s Relic from Abbey of the Isles can now be moved to the Mustering Hall."],
            ["fix", "Saint’s Relic now properly returns to the Abbey of the Isles when the building that holds the Relic dies while the Landmark is also destroyed."],
            ["fix", "Corrected an issue where Saint’s Relic would not increase healing of units already within its aura when advancing to the next Age."],
          ],
        },
        {
          items: ["buildings/abbey-of-the-isles", "abilities/ability-saints-relic"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Saint’s Relic passive text now updates if the Landmark is destroyed."],
            ["change", "Removed the golden glow effect from healing of Saint’s Relic."],
          ],
        },
        {
          items: ["buildings/three-loch-lookout", "technologies/muster-royal-navy"],
          civs: ["sco"],
          diff: [
            ["fix", "Corrected some issues where Three Loch Lookout could not muster a navy when close enough to water."],
          ],
        },
        {
          items: ["buildings/mustering-hall"],
          civs: ["sco"],
          diff: [
            ["fix", "Corrected an issue where Mustering would not work in Empire Wars."],
          ],
        },
        {
          items: ["buildings/mustering-hall"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Fixed a display issue of the Mustering Hall’s UI when playing with keyboard and mouse on console."],
            ["fix", "Fixed a bug where Muster Charges on the UI would not decrease after mustering a navy."],
            ["fix", "Muster Charges selection card will now display “0” instead of being blank when Muster Charges are not available to the player."],
            ["change", "Select Mustering Hall has been added to the Building Selection hotkeys."],
          ],
        },
        {
          items: ["buildings/dhun-eideann"],
          civs: ["sco"],
          diff: [
            ["fix", "Dhùn Èideann’s bonus to siege engines will now turn off when the Landmark is destroyed."],
            ["fix", "Fixed a bug where Dhùn Èideann was missing +5 fire armor."],
            ["fix", "The Dhùn Èideann no longer has pitiful sight range."],
          ],
        },
        {
          items: ["units/scout", "abilities/ability-ghillie-stealth"],
          civs: ["sco"],
          diff: [
            ["fix", "Fixed a bug where the Scot’s Ghillie would still idle attack enemy units while stealth was active."],
          ],
        },
        {
          items: ["units/scout", "abilities/ability-ghillie-stealth"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["change", "Moved Ghillie Stealth ability from Q to W as it was overlapping the Herd Sheep to Building ability."],
          ],
        },
        {
          items: ["buildings/stone-of-destiny"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["change", "Stone of Destiny: Updated help text to specify that the effect does not apply to Landmarks."],
          ],
        },
        {
          items: ["abilities/ability-scorched-earth", "buildings/keep"],
          civs: ["sco"],
          diff: [
            ["fix", "Fixed a bug where enemy buildings could be damaged by Scorched Earth."],
          ],
        },
        {
          items: ["abilities/ability-scorched-earth", "buildings/keep"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Scorched Earth visuals no longer activate when using the “delete” method on Keeps."],
          ],
        },
        {
          items: ["technologies/snaphance-locks"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Fixed a bug with Snaphance Locks where requirements would appear blank when viewing the technology while it’s researching."],
          ],
        },
        {
          items: ["technologies/clan-traditions", "buildings/snowdoun-gate"],
          civs: ["sco"],
          diff: [
            ["fix", "Clan Traditions now properly applies a +15% production speed bonus to the Snowdoun Gate landmark."],
          ],
        },
        {
          items: ["units/cateran", "units/gallowglass", "units/man-at-arms"],
          civs: ["sco"],
          diff: [
            ["fix", "Fixed a bug where increases to bonus damage applied some extra cavalry damage to infantry."],
          ],
        },
        {
          items: ["units/cateran"],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Fixed a bug where Veteran Cateran would visually use the incorrect weapon when charging."],
          ],
        },
        {
          items: ["units/villager"],
          civs: ["sco"],
          diff: [
            ["fix", "Fixed a bug where Scot’s Villagers had increased hunting bow range."],
          ],
        },
        {
          items: ["technologies/fairys-protection", "buildings/tower-house"],
          civs: ["sco"],
          diff: [
            ["fix", "Corrected an issue where it was possible to queue more than 3 free Fairy Forests on Tower Houses."],
          ],
        },
        {
          items: [],
          civs: ["sco"],
          uionly: true,
          diff: [
            ["fix", "Fixed a fully remappable hotkey bug which caused the default Castle Age landmark choice hotkeys to be inverted."],
          ],
        },
      ],
    },
    {
      subtitle: "Sengoku Daimyo",
      civs: ["sen"],
      changes: [
        {
          items: ["units/atakebune"],
          civs: ["sen"],
          diff: [
            ["buff", "Atakebune health increased from 650 → 700."],
          ],
        },
        {
          items: ["buildings/castle-of-the-crow", "abilities/ability-castle-of-the-crow-aura"],
          civs: ["sen"],
          diff: [
            ["buff", "Castle of the Crow damage aura for siege units increased from +10% → +20%."],
          ],
        },
        {
          items: ["buildings/koka-township", "units/shinobi", "abilities/ability-shinobi-scout"],
          civs: ["sen"],
          diff: [
            ["buff", "Shinobi grenade projectile speed increased by 10%."],
            ["buff", "Shinobi Scout ability cooldown reduced from 120 → 90 seconds."],
          ],
        },
        {
          items: ["buildings/hojo-clan-daimyo-estate", "buildings/oda-clan-daimyo-estate", "buildings/takeda-clan-daimyo-estate"],
          civs: ["sen"],
          diff: [
            ["buff", "Daimyo Estate 1st Estate cost reduced from 125 Wood 125 Stone → 100 Wood 100 Stone."],
            ["buff", "Daimyo Estate 2nd Estate cost reduced from 250 Wood 250 Stone → 200 Wood 200 Stone."],
            ["buff", "Daimyo Estate 3rd Estate cost reduced from 500 Wood 500 Stone → 400 Wood 400 Stone."],
          ],
        },
        {
          items: ["buildings/hojo-clan-daimyo-estate", "buildings/oda-clan-daimyo-estate", "buildings/takeda-clan-daimyo-estate"],
          civs: ["sen"],
          uionly: true,
          diff: [
            ["change", "Daimyo Estates are now able to be remapped in Construction Menu II when using Fully Remappable hotkeys."],
          ],
        },
        {
          items: ["buildings/temple-of-equality", "units/ikko-ikki-monk"],
          civs: ["sen"],
          diff: [
            ["buff", "Ikko-Ikki production time reduced from 35 seconds → 25 seconds."],
          ],
        },
        {
          items: ["buildings/temple-of-equality", "technologies/mountain-top-training", "technologies/kampo-medicine", "technologies/nenbutsu"],
          civs: ["sen"],
          diff: [
            ["buff", "Mountain Top Training cost reduced from 300 Gold → 150 Gold."],
            ["buff", "Kampo Medicine cost reduced from 300 Gold → 150 Gold."],
            ["buff", "Nenbutsu cost reduced from 300 Gold → 150 Gold."],
          ],
        },
        {
          items: ["abilities/ability-deflective-armor"],
          civs: ["sen"],
          diff: [
            ["fix", "Fixed a bug causing existing units to get more than one charge of Deflective Armor when being upgraded to Veteran or Elite."],
          ],
        },
      ],
    },
    {
      subtitle: "Tughlaq Dynasty",
      civs: ["tug"],
      changes: [
        {
          items: ["units/raider-elephant"],
          civs: ["tug"],
          diff: [
            ["nerf", "Raider Elephant health reduced from 235 → 225; damage reduced from 18 → 16."],
            ["nerf", "Veteran Raider Elephant health reduced from 285 → 275; damage reduced from 23 → 21."],
            ["nerf", "Elite Raider Elephant health reduced from 410 → 380; damage reduced from 28 → 26."],
          ],
        },
        {
          items: ["units/healer-elephant"],
          civs: ["tug"],
          diff: [
            ["buff", "Healer Elephant cost reduced from 150 Food 220 Gold → 120 Food 220 Gold."],
            ["buff", "Elite Healer Elephant health increased from 400 → 500, melee armor 3 → 5, and ranged armor 1 → 4."]
          ],
          editorNote: "The Elite Healer Elephant change was undocumented in the official patch notes.",
        },
        {
          items: ["buildings/compound-of-the-defender", "buildings/tughlaqabad-fort"],
          civs: ["tug"],
          diff: [
            ["buff", "Compound of the Defender Stone building discount increased from 25% → 35%."],
            ["buff", "Benefactor Fort Improvement cost decreased from 50 Gold 200 Stone → 50 Gold 100 Stone."],
          ],
        },
        {
          items: ["buildings/stone-wall", "buildings/stone-wall-gate", "buildings/stone-wall-tower", "buildings/palisade", "buildings/palisade-gate"],
          civs: ["tug"],
          diff: [
            ["nerf", "Infantry now construct walls 50% slower compared to Villagers."],
          ],
        },
        {
          items: ["technologies/woven-baskets", "units/worker-elephant"],
          civs: ["tug"],
          diff: [
            ["buff", "Woven Baskets cost reduced from 90 Food 90 Wood 225 Gold → 50 Food 50 Wood 200 Gold."],
          ],
        },
        {
          items: ["technologies/carrying-frame", "units/worker-elephant"],
          civs: ["tug"],
          diff: [
            ["buff", "Carrying Frame cost reduced from 120 Food 120 Wood 375 Gold → 100 Food 100 Wood 300 Gold."],
          ],
        },
        {
          items: ["technologies/elephant-harness", "units/worker-elephant"],
          civs: ["tug"],
          diff: [
            ["buff", "Elephant Harness cost reduced from 240 Food 240 Wood 600 Gold → 200 Food 200 Wood 500 Gold."],
          ],
        },
        {
          items: ["units/ballista-elephant"],
          civs: ["tug"],
          diff: [
            ["buff", "Ballista Elephant population cost reduced from 4 → 3."],
            ["buff", "Ballista Elephant melee infantry bonus damage increased from 13 → 15 (III), 15 → 17 (IV)."],
            ["buff", "Ballista Elephant melee armor increased from 2 → 4 (III), 3 → 5 (IV)."],
          ],
        },
        {
          items: ["units/worker-elephant"],
          civs: ["tug"],
          uionly: true,
          diff: [
            ["change", "Worker Elephants no longer have formations so that if they are selected together with Villagers the Drop Off ability will always be visible in the UI."],
            ["fix", "Fixed a bug which prevented Tughlaq from constructing Worker Elephants when opening the radial menu on a resource when playing with a controller."],
          ],
        },
        {
          items: ["buildings/tughlaqabad-fort"],
          civs: ["tug"],
          uionly: true,
          diff: [
            ["fix", "Fixed a bug which made the “Return to Work” option inaccessible at the Tughlaqabad Fort when playing with a controller."],
          ],
        },
      ],
    },
    {
      subtitle: "Vikings",
      civs: ["vik"],
      changes: [
        {
          items: [],
          civs: ["vik"],
          diff: [
            ["nerf", "Reduced Viking starting Sheep from 5 → 3."],
          ],
        },
        {
          items: ["technologies/farmstead", "buildings/longhouse"],
          civs: ["vik"],
          diff: [
            ["nerf", "Longhouse Farmstead gather rate bonus reduced from 50% → 45%."],
            ["fix", "The Longhouse Farmstead attachment will now allow the main Longhouse structure to act as a Food drop-off."],
          ],
        },
        {
          items: ["buildings/longhouse"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed a bug where Rams cannot attack from the corners of a Longhouse."],
          ],
        },
        {
          items: ["buildings/longhouse", "technologies/bee-skeps"],
          civs: ["vik"],
          uionly: true,
          diff: [
            ["fix", "Fixed Longhouse selection when the Bee Skeps attachment is added."],
            ["fix", "Fixed the remappable key hotkey for the Bondi production in the Longhouse."],
          ],
        },
        {
          items: ["units/bondi"],
          civs: ["vik"],
          diff: [
            ["change", "Adjusted the cost of the Bondi from 75 Food 25 Wood → 85 Food 15 Wood."],
          ],
        },
        {
          items: ["units/hirdman"],
          civs: ["vik"],
          diff: [
            ["nerf", "Feudal Age Hirdman melee armor reduced from 4 → 3."],
          ],
        },
        {
          items: ["technologies/turnshoes"],
          civs: ["vik"],
          diff: [
            ["nerf", "Turnshoes technology extra charge damage reduced from +30% → +20%."],
          ],
        },
        {
          items: ["technologies/hagl-brodda"],
          civs: ["vik"],
          diff: [
            ["nerf", "Damage reduction on the extra Hagl Brodda arrows increased from -3 → -4."],
          ],
        },
        {
          items: ["technologies/dreki-saga", "buildings/gullinn-temple", "buildings/sacred-grove"],
          civs: ["vik"],
          diff: [
            ["nerf", "Reduced the Dreki Saga reward from 15% → 10% Berserker production speed."],
            ["fix", "Fixed the Dreki Saga not reducing the Sacred Grove Berserker spawn time of future Sacred Groves."],
          ],
        },
        {
          items: ["technologies/jofurr-saga"],
          civs: ["vik"],
          diff: [
            ["nerf", "Jofurr’s Hunt Saga requirement increased from 2500 → 3000 Food."],
          ],
        },
        {
          items: ["buildings/baugr-fort"],
          civs: ["vik"],
          diff: [
            ["buff", "The Baugr Fort Landmark now also reduces the research time of the Bondi tier technologies."],
          ],
        },
        {
          items: ["buildings/konungr-hall", "units/shield-maiden", "abilities/ability-call-shield-maidens", "technologies/incendiary-arrows"],
          civs: ["vik"],
          diff: [
            ["buff", "Shield Maidens levied via the Call Shield Maiden ability no longer contribute to the maximum Shield Maiden build limit."],
            ["buff", "Shield Maiden ranged armor increased from 2 → 3."],
            ["fix", "Fixed a bug with the Shield Maidens produced by Call Shield Maidens having a higher than intended maximum health."],
            ["fix", "Shield Maidens will now change their weapon to an incendiary version when the Incendiary Arrows technology is researched."],
            ["fix", "When Shield Maidens are converted the unit cap is now decremented."],
          ],
        },
        {
          items: ["buildings/valdemar-castle", "units/jylland-knight"],
          civs: ["vik"],
          diff: [
            ["nerf", "Valdemar Castle landmark bonus to Jylland Knight bonus Gold on death reduced from 20 → 15."],
          ],
        },
        {
          items: ["technologies/sunstones"],
          civs: ["vik"],
          diff: [
            ["nerf", "Sunstones technology cost increased from 75 Wood 75 Gold → 75 Wood 125 Gold."],
          ],
        },
        {
          items: ["buildings/danevirke"],
          civs: ["vik"],
          diff: [
            ["fix", "Corrected an issue where Danevirke Walls could not be targeted."],
          ],
        },
        {
          items: ["abilities/ability-toggle-berserker-production-off"],
          civs: ["vik"],
          uionly: true,
          diff: [
            ["change", "Moved the Toggle Berserker hotkey to T so that it no longer overlaps production buttons when selected with a military building."],
          ],
        },
        {
          items: ["buildings/university"],
          civs: ["vik"],
          diff: [
            ["fix", "The Viking University is no longer immune to damage when attacked from certain angles with some weapons."],
          ],
        },
        {
          items: ["abilities/ability-establish-sacred-grove", "buildings/sacred-grove"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed a bug where the Establish Grove ability can be used on the same Relic more than once and cause construction to fail."],
          ],
        },
        {
          items: ["buildings/kongens-d-r-cathedral", "buildings/rikets-nyckel-castle"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed a bug where population capacity would be reduced if the player was already over 200 population capacity when building either Kongens Dør Cathedral or Rikets Nyckel Castle."],
          ],
        },
        {
          items: ["buildings/kongens-d-r-cathedral"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed a bug with the Kongens Dør Cathedral sometimes not generating gold properly."],
          ],
        },
        {
          items: ["units/longship", "units/drakkar"],
          civs: ["vik"],
          uionly: true,
          diff: [
            ["change", "Updated the Longship and Drakkar unit icons artwork."],
          ],
        },
        {
          items: ["units/longship"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed a bug with Longships sometimes not being able to pick up units from open shore locations."],
          ],
        },
        {
          items: ["technologies/ship-barding"],
          civs: ["vik"],
          uionly: true,
          diff: [
            ["change", "Updated the text to the Ship Barding technology to make it clear that it applies to all ships."],
          ],
        },
        {
          items: ["technologies/reinforced-keel"],
          civs: ["vik"],
          diff: [
            ["fix", "Fixed the health gained by the Reinforced Keel technology to be the correct 25%."],
          ],
        },
      ],
    },
    {
      subtitle: "Zhu Xi's Legacy",
      civs: ["zx"],
      changes: [
        {
          items: ["buildings/town-center", "buildings/capital-town-center"],
          civs: ["zx"],
          diff: [
            ["buff", "Town Centers now generate taxes when training units, researching technologies, and when Villagers drop off resources."],
          ],
        },
        {
          items: ["buildings/jiangnan-tower"],
          civs: ["zx"],
          diff: [
            ["nerf", "Jiangnan Tower resources-spent requirement for the first army spawn increased from 2400 → 2500 resources."],
            ["nerf", "Jiangnan Tower resources-spent cap increased from 8400 → 8500 resources."],
          ],
        },
        {
          items: ["buildings/meditation-gardens"],
          civs: ["zx"],
          diff: [
            ["buff", "Meditation Gardens total activation time reduced from 330 → 270 seconds."],
            ["buff", "Meditation Gardens bonus resources granted per 30 second increment increased from 5% → 6%."],
          ],
        },
        {
          items: ["units/grenadier"],
          civs: ["zx"],
          diff: [
            ["buff", "Grenadier damage increased from 12 → 13."],
          ],
          editorNote: "In game data, Early Grenadier (Castle Age) damage also increased from 10 → 11.",
        },
      ],
    },
  ],
};
