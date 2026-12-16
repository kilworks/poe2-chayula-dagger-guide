# PoE 2 1.0: Acolyte of Chayula dual daggers, from level 1

A step-by-step guide and a one-page dashboard for the chaos dagger Acolyte of Chayula (Monk) in Path of Exile 2 1.0 "Conquerors of Wraeclast", Softcore Trade, starting from nothing. Written for a beginner who wants the strongest build the current data supports.

Open `index.html` in a browser (or the GitHub Pages link in the repo sidebar). It works offline: no network calls, no dependencies, one file.

![Dashboard](docs/dashboard.png)

## Why this build

Data from 2026-12-16, patch 1.0.0b Hotfix 3:

| Signal | Value | Source |
| --- | --- | --- |
| Tier lists | S on all 5 lists compared | MetaRoad league starter tier list |
| Trade ladder share | 11.27%, #3 and rising | poe.ninja snapshot via ARPG Meta, 03:50 UTC |
| SSF / HC / HC SSF share | 7.75% / 7.33% / 6.34%, #3 / #3 / #4 | same snapshot |
| Weapon choice | 43% of Chayula players use dual daggers | poe.ninja |

The Decay passive adds chaos damage on every hit, so bosses die fast even with a weak weapon.

Master at Arms is the most played ascendancy (20.28% of Trade) but only rated A, and the top ladder players run Engage + Eviscerate rather than the popular guides' skills. The other S picks are Trap Infiltrator (Dart Trap nerf announced), Gemling Legionnaire with Oil Grenade, and Tactician.

Beginner warning: this is a combo build. Bosses need a 3 to 4 skill sequence, not one button.

## Guide

### Step 0: the mule (5 minutes)

The Monk does not start with daggers.

1. Make a Shadow. In the first zone, pick up the dagger, keep it in the inventory without equipping it, and respawn at the checkpoint for a second one.
2. Also take Shroud (first zone) and cut Viper Strike from the quest's uncut gem.
3. Stash everything, then make the Monk.

### Step 1: Act 1

Equip both daggers and Shroud.

- **Shroud**: movement and damage. Its cooldown resets on kill: dash between packs and out of danger.
- **Viper Strike**: first attack, bonus when hitting from stealth.
- **Ethereal Knives** (second uncut gem): applies Impale on bosses.
- **Blade of Night** (Rust King gem): pack clear, big area.
- **Shadow Assault** (level 5 gem): replaces Viper Strike on bosses.

Boss rotation: Blade of Night ×1, Shroud to back off, Ethereal Knives ×1-2, Viper Strike (later Shadow Assault) until Shroud is back. Repeat.

Supports in the order you find them:

- Lightning Attunement (Mud Burrow) on Viper Strike
- Innervate (rare witch hut), if shocks proc often
- Conceal (Rotten Druid, Grim Tangle) on Shroud
- Magnified Area I + Lightning Attunement (Praetor, Consort) on Blade of Night
- Retreat I (Hunting Grounds) and Rapid Attacks I (Manor Ramparts) on Ethereal Knives
- War Banner + Prolonged Duration I (Freythorn)

Kill Beira, the cold witch, for +10% cold resistance.

### Step 2: rest of the campaign

Rotation: Blade of Night ×1, Shroud, Ethereal Knives for Impale, Shadow Assault + War Banner.

When a boss is untargetable: Nightmare. Cast Shadow Assault before the boss spawns to get max Shades (clones that hit with you).

Ascendancy:

1. First Trial: Waking Dream
2. Second Trial: Lucid Dreaming, "Choice of Power" (purple remnants only, chaos)
3. Third Trial: Herald of Chayula (clear + purple explosions). Until then, take the cold Unravelling: chaos damage can freeze.
4. Fourth Trial: Archon of Chayula. Needs the Breach quest, which the guide author reports may be bugged.

Campaign defense: life + Evasion/Energy Shield. Take life everywhere.

### Step 3: supports to aim for later

- Blade of Night: Close Combat II, Rapid Attacks II, Magnified Area II, Momentum
- Shadow Assault: Crescendo I, Close Combat II, Rapid Attacks II, Concentrated Area
- Ethereal Knives: Retreat III, Rapid Attacks II, Withering Touch, Chain II
- Shroud: Conceal, Rapid Attacks II, Cooldown Recovery II
- Into the Breach: Harmonic Remnants II, Remnant Potency II
- Eclipse: Glorious Carnage, Rapid Casting II (99% and 90% of ladder Eclipse users run them)
- Nightmare: Prolonged Duration III, Close Combat II, Rapid Attacks II

### Step 4: endgame (maps)

- Spirit: Grim Bargain (crits give Darkness, which charges Eclipse).
- Rotation: Eclipse, Shadow Assault, Nightmare, Shadow Assault for max Shades, then Blade of Night or Viper Strike.
- Into the Breach + Lucid Dreaming: remnants add chaos damage automatically.
- Archon of Chayula: constant chaos tornadoes, after the Breach quest.
- Defense: Evasion + Energy Shield, then Chaos Inoculation only once gear allows.

### Gear

- Daggers: max damage, + melee levels, increased crit if possible.
- Helmet, amulet, gloves: crit chance first.
- Amulet: + melee skill levels.
- Gloves and rings: flat physical damage.
- Boots: movement speed.
- Everywhere: attack speed and life.
- Cold resistance before Count Geonor. Lesser Glacial Rune or Lesser Storm Rune to fill gaps.

Attribute requirements: Str 25, Dex 40, Int 20.

## Combos and keys

| When | Sequence (suggested keys) |
| --- | --- |
| Clear a pack | W Shroud, Q Blade of Night from stealth |
| Boss, Act 1 | Q Blade of Night, W Shroud (back off), E Ethereal Knives ×1-2, R Viper Strike until Shroud is back |
| Boss, campaign | Q Blade of Night, W Shroud, E Ethereal Knives, T War Banner, R Shadow Assault on repeat |
| Untargetable boss | RMB Nightmare, R Shadow Assault to max Shades before it becomes attackable |
| Endgame burst | MMB Eclipse, R Shadow Assault, RMB Nightmare, R Shadow Assault, Q Blade of Night, all inside Eclipse |

The letters only use the game's default skill slots (LMB, MMB, RMB, Q W E R T, Ctrl + Q to T for the second bar), so nothing collides with dodge roll (Space) or weapon swap (X). Defaults from the Fextralife controls page, edited 2026-09-22.

**No combo macros.** GGG's rule is one action per key press: a key that fires several skills, or cycles between them on each press, is automation and can get the account banned. Chat macros (/hideout, a thank-you message) and plain rebinding are fine. Sources: [Will_GGG on the official forum](https://www.pathofexile.com/forum/view-thread/3389653) and [GGG's third-party tool rules](https://thepoeindex.com/overlays), read 2026-11-17.

## How the data was checked

- Every number on the page is copied from a source in the footer, with its date. Nothing is computed or estimated.
- The guide follows CaptainLance9's Verified Mobalytics guide (updated 2026-12-16) and was cross-checked with MisoxShiru (2026-12-15) and craftman.dev (2026-12-14). Where they disagree, CaptainLance9's guide wins (most favorited, updated last).
- Ladder shares are one poe.ninja snapshot. They move daily: check [poe.ninja](https://poe.ninja/poe2/builds) for today's numbers.
- No damage was measured in game. "Strongest" means expert ratings that agree with the ladder, not a DPS test.

## Dashboard

- **Stage selector**: Mule, Act 1, Campaign, Maps. The source guides split by act and give no level ranges, so none are invented. The chosen stage lights up its card and shows what comes next; the choice is saved in `localStorage`.
- **Heatmap**: Trade top 10 ascendancies across the 4 modes, colour by share relative to the leader, Chayula highlighted. "n/a" means outside that mode's top 10.
- **Checklist** for the mule step, also saved in `localStorage`.
- Dark only, no external fonts or scripts, respects `prefers-reduced-motion`.

## Limits

- Snapshot of 2026-12-16. A patch can change the meta overnight; the authors mark their guides as work in progress.
- The fourth ascendancy point may be blocked by the Breach quest bug until GGG fixes it.
- Gem and support locations come from the guide and were not replayed.

## Credits

Build and progression: [CaptainLance9](https://mobalytics.gg/poe-2/builds/chaos-dagger-chayula-shade-master), [MisoxShiru](https://mobalytics.gg/poe-2/builds/perma-eclipse-shades-acolyte-of-chayula-league-starter), [craftman.dev](https://guides.craftman.dev/poe2/1.0/builds/eclipse-dagger-acolyte-of-chayula/). Tier lists: [MetaRoad](https://metaroad.gg/poe2/meta/poe2-1-0-league-starter-tier-list). Ladder: [poe.ninja](https://poe.ninja/poe2/builds) via [ARPG Meta](https://arpgmeta.com/poe-2-builds-tier-list/).

Fan-made, not affiliated with or endorsed by Grinding Gear Games. Path of Exile is a trademark of Grinding Gear Games.

## License

MIT for the page and the text written here. Linked guides belong to their authors.
