# Immersive Aircraft, Now on Bedrock!

Immersive Aircraft: Bedrock Port (Official) brings all seven vanilla-style aircraft from [Conczin's](https://www.curseforge.com/members/conczin/projects) Java Edition Mod, [Immersive Aircraft](https://www.curseforge.com/minecraft/mc-mods/immersive-aircraft), directly to Bedrock! All of it! Their physics, multiplayer support, fuel, upgrades, weapons, models, animations, and sounds! It is a full port made with Conczin's permission. *Vibrant Visuals* isn't required, but there are *VV* features in the pack.

(Some images are not in-game screenshots; they are scenes with the actual aircraft models & textures (courtesy of Conczin!) rendered in BlockBench.)

---

[![My Discord](https://media.forgecdn.net/attachments/description/null/description_ab7a9039-a6dd-4435-89c5-26be8ca00636.png)](https://discord.gg/jQhc6g9qxV) [![Follow me on GitHub](https://media.forgecdn.net/attachments/description/null/description_b816e1d0-88bd-4378-b2f7-8f027747a0db.png)](https://github.com/Draco12191712-VivaanBobade) [![Subscribe to my YouTube Channel](https://media.forgecdn.net/attachments/description/1640001/description_2ae28ee4-98f1-4513-8e12-9b6d114c5846.png)](https://www.youtube.com/@Draco12191) [![Follow my CurseForge Profile](https://media.forgecdn.net/attachments/description/1640001/description_6a8c6706-ac72-4cb0-9923-40262708fd00.png)](https://www.curseforge.com/members/draco12191712/projects) [![Contact me via Gmail](https://media.forgecdn.net/attachments/description/1640001/description_933e8ef5-2ad2-4684-a2f1-d0f38534afb2.png)](https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=vivaan.bob@gmail.com)

---

## Contents

- [Requirements and installation](#requirements-and-installation)
- [Quick start](#quick-start)
- [Crafting](#crafting)
- [Aircraft](#aircraft)
- [Controls](#controls)
- [Flying](#flying)
- [Fuel, repair and wear](#fuel-repair-and-wear)
- [Weapons](#weapons)
- [Upgrades](#upgrades)
- [Stereo](#stereo)
- [Flight gear](#flight-gear)
- [Autopilot](#autopilot)
- [Aircraft Finder](#aircraft-finder)
- [Aerobatics](#aerobatics)
- [Parachute System](#parachute-system)
- [Aerial battles, ownership and locking](#aerial-battles-ownership-and-locking)
- [Getting shot down, crashes and wreckage](#getting-shot-down-crashes-and-wreckage)
- [Cargo](#cargo)
- [Banners and dyes](#banners-and-dyes)
- [The Aircraft Settings item](#the-aircraft-settings-item)
- [The aircraft panel](#the-aircraft-panel)
- [HUD and instruments](#hud-and-instruments)
- [Settings](#settings)
- [Commands and scoreboards](#commands-and-scoreboards)
- [*Vibrant Visuals*](#vibrant-visuals)
- [Troubleshooting](#troubleshooting)
- [Differences from Java Mod](#differences-from-java-mod)
- [Credits, Links, & Licensing](#credits-links--licensing)

## Requirements and installation

- **Latest version:** v1.6.0, the *Flight Gear Update*.
- **Minecraft Bedrock 1.26.60 or newer.** The autopilots biome search uses Script API 2.11.0 which only came out in 1.26.60, so on older versions the scripts wont load at all.
- Works on Windows, mobile, consoles & Realms. No experiments needed!
- **Install:** open the `.mcaddon` file. Minecraft imports a behavior pack and a resource pack.
- **Turn it on for a world:** in the world's settings, activate **Immersive Aircraft** under both *Behavior Packs* and *Resource Packs*.
- **Updating:** if the new file has the same version number as the one you already have, Minecraft just keeps the old copy (annoying, I know). Delete both Immersive Aircraft packs in *Settings → Storage* first, then import the new file.
- **Languages:** everything is translated into all 29 languages Minecraft offers, including the pack name, settings and in-game guide.

## Quick start

1. **Get an aircraft.** Craft one (see [Crafting](#crafting), it's all in the recipe book too), or take one from the Creative inventory: *Equipment → Aircraft*. Weapons, upgrades and parts have their own groups.
2. **Place it.** Use the aircraft item on the ground.
3. **Fuel it.** Sneak and use the aircraft while holding furnace fuel (coal, charcoal, wood, blaze powder and so on). The Gyrodyne needs no fuel: it runs on your food.
4. **Get in.** Use the aircraft.
5. **Fly.** See [Controls](#controls) and [Flying](#flying). The in-game guide (Aircraft Settings item → *Controls*) shows the controls for the device you're playing on.

You'll also get an **Aircraft Settings** item the first time you join a world. Dont throw it away, it has your settings, the weapon picker, aerobatics and the eject button in it!

## Crafting

Everything is made on a crafting table, and every recipe shows up in the recipe book right from the start. The aircraft and weapons are in the *Equipment* tab, the parts and upgrades in the *Items* tab. They're named after the aircraft, so search for "Biplane", not "aircraft".

You need to craft the **parts** first, then the aircraft:

| Part | Ingredients |
|---|---|
| Hull | 6 Logs, 3 Iron Ingots |
| Sail | 6 White Carpet, 3 String |
| Propeller | 5 Iron Ingots |
| Boiler | 7 Copper Ingots, 1 Furnace |
| Engine | 1 Boiler, 1 Blast Furnace, 2 Pistons, 3 Cobblestone |

| Aircraft | Ingredients |
|---|---|
| Biplane | 3 Hulls, 1 Engine, 1 Propeller |
| Gyrodyne | 2 Sails, 2 Hulls, 1 Propeller |
| Quadrocopter | 4 Propellers, 4 Bamboo, 1 Engine |
| Airship | 6 Sails, 2 Hulls, 1 Engine |
| Cargo Airship | 1 Airship, 4 Chests, 1 Hull |
| Warship | 1 Cargo Airship, 2 Engines, 3 Hulls, 2 Sails, 1 Industrial Gears |
| Bamboo Hopper | 2 Biplanes (yes, two!), 1 Hull, 1 Engine, 5 Bamboo Blocks |

The Biplane is the easiest one to start with. Every weapon, upgrade and tool recipe is on the [wiki's Crafting page](https://github.com/Draco12191712-VivaanBobade/Immersive-Aircraft-Bedrock-Port/wiki/Crafting).

## Aircraft

Several aircraft have been ported, and each has its own **unique** features!

### Biplane

The Biplane has one seat. It's powered by a Boiler (furnace fuel). It has 16 cargo slots, 1 weapon slot, and 4 upgrade slots. It needs a runway to take off and has a booster slot for fireworks.

### Gyrodyne

This has 2 seats and is powered by, well, nothing! (Okay, it's actually powered by your food, so bring snacks.) It has 18 cargo slots, 1 weapon slot, and 3 upgrade slots. Hold the W key to spin the rotor, then lift off. (For mobile players, hold the Forward button / Joystick forward to spin the rotor)

### Quadrocopter

This copter has 1 seat and is powered by 1 boiler. It has 6 cargo slots, 1 weapon slot, & 1 upgrade slot. This mainly hovers in place and moves very precisely. It is built from bamboo.

### Airship

The Airship has 2 seats, is powered by a boiler, and is easy to fly. It has 16 cargo slots, 1 weapon slot, & 3 upgrade slots. It is slow & steady, can climb altitude vertically (can move straight up), and has dyeable sails & banners!

### Cargo Airship

This huge cargo ship has 2 seats, runs on a single boiler, and has **80 cargo slots** (all on one screen), 0 weapon slots, & 4 upgrade slots. It's basically a huge flying warehouse, with, again, dyeable sails & banners!

### Warship

This beast is the only thing you need for war. And that too, the best thing! It has 4 seats, needs 3 boilers, 66 cargo slots, 2 weapon slots, and 6 upgrade slots. The pilot can fly while gunners aim turrets at things. Has 3x the hull strength & a booster slot.

### Bamboo Hopper

This ship has 3 seats and only needs one boiler. It has 16 cargo slots, 2 weapon slots, and 4 upgrade slots. It's a seaplane made of, well, you guessed it, bamboo. It can float and take off from water. It also has a booster slot!

## Controls

The same stuff works on every device. In game, open the Aircraft Settings item → *Controls* for a guide that matches whatever device your playing on.

| Action | Keyboard & mouse | Touch | Controller |
| --- | --- | --- | --- |
| Place an aircraft | Right-click the ground with the item | Tap the ground with the item | Use on the ground |
| Get in | Right-click the aircraft | Tap the aircraft | Use on the aircraft |
| Get out | Shift | Dismount button | Sneak |
| Planes: throttle up / down | W / S (S also brakes on the ground) | Joystick up / down | Left stick up / down |
| Planes: pitch and turn | Mouse: the nose follows where you look | Drag the screen | Right stick |
| Planes: turn with the stick | A / D | Joystick left / right | Left stick left / right |
| Helicopters and airships: fly | W A S D | Joystick | Left stick |
| Helicopters and airships: climb / descend | Look up / down | Look up / down | Look up / down |
| Gyrodyne: spin up the rotor | Hold W before take-off | Hold the joystick forward | Hold the left stick forward |
| Fire | Hold Space (left-click for a short burst) | Tap with any item in hand to start firing, tap again to stop | Hold Jump (Attack for a short burst) |
| Lock on | Aim at a target for about a second | Same | Same |
| Boost | Use a firework rocket while flying | Same | Same |
| Add an upgrade, weapon, banner or dye | Right-click the aircraft holding it | Tap the aircraft holding it | Use on the aircraft holding it |
| Load fuel or fireworks | Shift + right-click holding them | Sneak, then tap the aircraft holding them | Sneak + Use holding them |
| Open the aircraft's inventory | Shift + right-click it | Sneak, then the Open button | Sneak + Use |
| Aircraft panel | Shift + left-click it | Sneak and hit it | Sneak + Attack |
| Repair | Right-click a damaged aircraft | Tap a damaged aircraft | Use on a damaged aircraft |

You can switch firing between *hold* and *tap to start / tap to stop* in Aircraft Settings → *My settings*. Touch defaults to tap.

## Flying

### Planes (Biplane, Bamboo Hopper)

- The stick sets the **throttle**. Planes need airspeed to lift off, so give the Biplane a long runway (trust me on this one). A take-off assist and a small ledge hop help on short fields.
- With *Steer by looking* on (the default), the nose follows where you look. Switch it off to steer with the stick only and look around freely.
- **Cutting the engine to 0% in the air** (at least 6 blocks up) stalls the plane: "ENGINE CUT - DIVING! Throttle up to recover." The nose drops into a steep dive until you throttle up. Idling near the ground to land never stalls.
- **Running out of fuel** in the air sends a plane into a straight dive that explodes on impact ("OUT OF FUEL - DIVING!").
- Both dives can be turned off with the **Nosedives** world setting; planes then glide down instead.

### Helicopters and airships (Gyrodyne, Quadrocopter, Airship, Cargo Airship, Warship)

- The stick flies forward, back and turns. Look up to climb and down to descend. In free-look mode, they climb or descend only when you look far up or down.
- **Gyrodyne:** hold forward until the rotor reaches 100% ("…% Power, keep pushing!"), then it lifts off.
- **Airship cruise throttle** (Airship, Cargo Airship, Warship; on by default): pushing forward raises a throttle that stays set, from 0% to 100%. Pulling back lowers it to 0%. Keep holding back at 0% to reverse slowly.

### Everywhere

- **Wind** pushes aircraft around, more in rain and thunderstorms. Gyroscopes cancel it.
- **Riding along:** other players can sit in the extra seats. Mobs board like they do boats (turn that off with *Mobs can board aircraft*).
- **Hitting things hard** damages the hull, and a very hard crash wrecks the aircraft with a small explosion. Damaged aircraft smoke.
- **Flight camera:** your field of view widens with speed and when you boost, with light turbulence at high speed. Turn it off for yourself in Aircraft Settings → *My settings*, or for everyone in the world settings.
- **Tilting with the aircraft:** you can lean with the aircraft as it climbs, dives and banks. It's off by default because it can clash with other add-ons that animate players. Turn it on in Aircraft Settings → *My settings*.
- **Steam trails** stream from the wingtips at speed (world setting *Steam trails*).

## Fuel, repair and wear

- **Fuel:** basically any furnace fuel works in the boiler, plus blaze powder. Load it by sneaking and using the aircraft while holding it, or put it in the boiler slot of the aircraft's inventory. The engine spins up gradually, sputters when fuel runs low and stops when it's out.
- **Gyrodyne:** no fuel. It uses the pilot's food.
- **Boost:** put firework rockets in the booster slot (Biplane, Bamboo Hopper, Warship), then use a firework rocket while flying.
- **Repair:** use a damaged aircraft. Each use repairs a little and costs a little hunger. World settings can make repairs cost an iron nugget and a plank, require sneaking, or repair aircraft on their own over time.
- **Wear** (off by default): with *Wear while flying* above 0, aircraft lose durability as they fly and eventually break down in the air.

## Weapons

**Installing:** use the aircraft while holding the weapon, or put it in a weapon slot of the aircraft's inventory. Where it sits on the aircraft depends on the aircraft's mount for that weapon type.

**Ammo** goes in the aircrafts cargo slots.

**Firing:** see [Controls](#controls). Every weapon in the pilot's slots fires together. In multi-seat aircraft, each gunner controls only their own weapon. To choose which weapons fire, open the Aircraft Settings item → *Weapons to fire* while riding (it's also in the aircraft panel).

**Lock-on:** keep a target in your sights for about a second ("Locking on…"). Guns then fire on their own and lead the target, and missiles chase it.

**Auto-fire** (world setting, on by default): guns, cannons, rockets and missiles fire on their own at monsters in your sights. Turrets fire at what you look at, and forward guns at what's ahead. Bombs and dispensers always need a click. The **rotary cannon** also turns by itself toward hostile mobs and, with *Aerial battles* on, other players' aircraft.

**Mounts:** *Turret* weapons aim where their gunner looks. *Forward* weapons fire straight ahead. *Drop* weapons release underneath.

| Weapon | Mount | Ammo (shots per item) | What it does |
| --- | --- | --- | --- |
| Rotary Cannon | Turret | Gunpowder (10) | Fast-firing cannon, 5 damage per hit (world setting). Aims itself at monsters |
| Heavy Crossbow | Forward | Arrows (2) | Heavy, fast bolts |
| Bomb Bay | Drop | TNT (5) | Small TNT bombs, heavy damage, no block damage |
| Telescope | Turret | None | Click to zoom in, click again to zoom out |
| Autopilot Module | Weapon slot | None | See [Autopilot](#autopilot) |
| Light Machine Gun | Turret | Gunpowder (24) | Fast and light |
| Medium Machine Gun | Turret | Gunpowder (18) | Harder hits, a little slower |
| Heavy Machine Gun | Turret | Gunpowder (12) | Slow and punchy |
| Light Autocannon | Turret | Iron nugget (3) | Rapid cannon shells |
| Medium Autocannon | Turret | Iron nugget (2) | Heavier shells, slower fire |
| Heavy Autocannon | Turret | Iron nugget (1) | The heaviest rapid shells |
| Light Cannon | Forward | Iron ingot (3) | Small blast that barely scratches blocks |
| Medium Cannon | Forward | Iron ingot (2) | Bigger blast that breaks some blocks |
| Heavy Cannon | Forward | Iron ingot (1) | Huge blast that tears through blocks |
| Light Rocket Pod | Forward | Firework rocket (4) | Volleys of small rockets, no block damage |
| Medium Rocket Pod | Forward | Firework rocket (3) | Bigger rockets, no block damage |
| Heavy Rocket Pod | Forward | Firework rocket (1) | Heavy rockets that break blocks |
| Heavy Bomb | Drop | TNT (1) | A big bomb with a big blast that breaks blocks |
| Cluster Bomb | Drop | TNT (1) | Splits into seven small bombs over a wide area |
| Guided Bomb | Drop | TNT (1) | Steers toward wherever the gunner who dropped it is looking |
| Torpedo | Drop | TNT (1) | Drop it on water: it runs straight ahead and explodes on what it hits |
| Depth Charge | Drop | TNT (1) | Sinks in water and explodes deep down |
| Heat-Seeking Missile | Forward | Firework rocket (1) | Locks onto the nearest target ahead. Flares fool it |
| Radar-Guided Missile | Forward | Firework rocket (1) | Locks onto whatever its gunner is looking at. Ignores flares |
| Flare Dispenser | Drop | Fire charge (4) | Bright flares that pull heat-seeking missiles away |
| Smoke Dispenser | Drop | Coal (4) | Lays a thick smoke screen behind the aircraft |

Your own bombs and rockets never hurt you, your crew or your aircraft. Whether weapons break blocks is controlled by two world settings: *Weapons break blocks* and *Cannons, heavy rockets and heavy bombs break blocks*.

## Upgrades

Install upgrades the same way as weapons, into the upgrade slots. Each upgrade only fits once per aircraft but different upgrades stack. An aircraft remembers its upgrades and weapons when you pick it up or break it, unless *Drop upgrades when broken* is on.

| Upgrade | Effect |
| --- | --- |
| Enhanced Propeller | +5% engine speed, −75% friction |
| Sturdy Pipes | +8% engine speed |
| Steel Boiler | +20% engine speed, +50% fuel use |
| Nether Engine | +30% engine speed, +30% fuel use |
| Eco Engine | −20% engine speed, −75% fuel use |
| Supercharger | +30% engine speed, +30% acceleration, +50% fuel use |
| Industrial Gears | −20% fuel use |
| Improved Landing Gear | +75% acceleration |
| Hull Reinforcement | +100% durability |
| Armor Plating | +50% durability, −15% engine speed, +25% fuel use |
| Reinforced Airframe | +25% durability, −30% wind, slightly slower acceleration, turning and climbing |
| Gyroscope | No wind drift, +3% stabilizer |
| Advanced Gyroscope | Gyroscope effects plus a dial readout (airspeed, altitude, vertical speed, heading, warnings) |
| Electronic Gyroscope | Gyroscope effects plus a full flight HUD (airspeed, altitude, heading, attitude, warnings) |
| Armor-Piercing Rounds | +30% weapon damage, and hits players and armored mobs even harder |
| High-Explosive Rounds | Bullets and shells burst on impact (−15% damage) |
| Incendiary Rounds | Hits set targets on fire |
| Extended-Range Barrels | +50% projectile speed and range |
| High-Capacity Magazines | +50% shots per ammo item |
| Precision Sights | −70% bullet spread |
| Rapid Reload | +30% fire rate |
| Bomb Bay Module | Twice the bombs from every TNT, dropped twice as fast |
| External Cargo Hooks | Hook a mob or item hanging below the aircraft (see [Cargo](#cargo)). −15% speed while carrying |
| Gunner Control Stations | Passengers get their own light machine gun (the pilot can't use them). Uses gunpowder from the cargo |
| Passenger Parachute System | Anyone who leaves the aircraft in the air floats down under a parachute |
| Searchlight | Shines an adjustable beam at the ground |
| Stereo | Plays music discs and mixtapes while you fly (see [Stereo](#stereo)) |
| Smoke Canisters | Trails colored smoke in any of the 16 dye colors |
| Crop Duster | Dusts bone meal from the cargo over crops on a low pass |
| Camp Roll | Pitches a tiny camp (bed and campfire) next to your parked aircraft |
| Emergency Canopy | Opens when the aircraft is about to break in the air, and it drifts down in one piece. Works once |
| Tow Hook | Hauls a boat, minecart, mob or an empty aircraft |
| Cabin Heater | Keeps the cold off everyone on board at high altitude |
| Rope Ladder | Drops a ladder so someone below can grab on and get pulled up |
| Fireworks Rack | Fires fireworks from the cargo off both wings, in time with other racks |

The aircraft panel's *Upgrade summary* shows the combined effect of everything installed.

## Stereo

Put a Stereo in an upgrade slot, then use a music disc on the aircraft to add it (it goes into the cargo). Open the menu with your Aircraft Settings item.

- **Volume:** everyone on board sets their own.
- **Pilot lock:** only the pilot picks tracks, unless they turn it off.
- **Biome radio:** picks a fitting disc whenever you fly into a new biome, like eerie ones over the deep dark or warm ones over the desert. You don't need any discs for it.
- **Mixtape:** record up to 8 tracks from the discs you're carrying, plus background music, onto one item. You keep your discs.
- **People on the ground** hear it like a jukebox as you fly past.
- **Vinyl crackle** means your aircraft is badly damaged, so land and repair!

## Flight gear

The menus for these are in the Aircraft Settings item, under *Aircraft gear*.

- **Searchlight:** a real lamp under the nose with a smooth beam. Change its brightness and radius, and use it in daytime too if you want.
- **Hangar Logbook:** writes down the places you land, your longest trips and your rough landings.
- **Parachute Cargo Crate:** use it while flying to drop up to 9 stacks of cargo under a little canopy. Hit the crate to get everything out.
- **Flare Launcher:** fires a slow-falling flare that lights up the ground. Uses 1 gunpowder.
- **Wing walking:** passengers on the Bamboo Hopper, airships and Warship can get up and walk around on top. Dismount to sit back down, or keep pushing at the edge to jump.
- **Sonic boom:** use two boosters in a row in a steep dive.
- **Frost and dust:** snow builds up on a parked aircraft in cold biomes and sand in deserts, and it blows off once you're flying fast.

### High altitude

Above about y 170 you start to freeze, and above y 215 the air gets too thin to breathe. Your screen frosts over and you slowly take damage. The **pilot suit** (helmet, jacket, trousers and boots) keeps you warm, and the helmet gives you oxygen. A Cabin Heater stops the cold but not the thin air. Turn all of this off with the *Cold and thin air at high altitude* world setting.

## Autopilot

The autopilot basically flies for you. It takes off, climbs to a safe height, flies around hills, trees & builds to get to your destination, and then lands by itself.

### Setting it up

1. Craft the **Autopilot Module** and install it in a **weapon slot**. Every aircraft except the Cargo Airship (which has no weapon slot) can take it.
2. Sit in the pilot seat holding an **Aircraft Finder** (bound or not) and use it. The [aircraft panel](#the-aircraft-panel) opens: choose **Autopilot destination**.
3. Pick a destination (below). Choosing one turns the autopilot on straight away.
4. Leave **Land when you get there** on to land on arrival. With it off, the aircraft shows "Destination reached" and circles high above the spot.

**Turning it off:** fire the module again (it's a weapon, so firing toggles it), choose *Turn the autopilot off* in the menu, or, in a plane, pull the stick fully back. It also turns off by itself when the fuel runs out ("Autopilot off: out of fuel").

### Destinations

- **Fly to coordinates:** type X and Z.
- **Fly to a player:** pick any player online in the same dimension. If they're on the ground it lands 8+ blocks away from them; if they're flying it follows them.
- **Find a biome:** pick one from the list. The autopilot looks up the nearest one from the world seed, the same way `/locate biome` does, so it knows where it is even if nobody has explored it. "Found: …" appears almost at once, and it flies there and aims well inside the biome, not at its edge.
  - Overworld: Plains, Forest, Dark Forest, Taiga, Snowy Lands, Ice Spikes, Mountains, Desert, Badlands, Savanna, Jungle, Swamp, Cherry Grove, Mushroom Fields, Ocean, Beach, River, Pale Garden.
  - Nether: Nether Wastes, Crimson Forest, Warped Forest, Soul Sand Valley, Basalt Deltas.
- **Find a structure:** pick one from the list. Bedrock dosen't give add-ons any way to locate structures (I tried!), so the autopilot searches every loaded chunk around you (out to 512 blocks, nearest first) for each structure's signature block. Anything you can see is found within about a second. If none is in range, it flies a widening search pattern until one turns up, then lands right beside it. To head for one far away, run `/locate structure …` yourself and use *Fly to coordinates*.
  - Overworld: Village (its bell), Desert Pyramid, Jungle Temple, Ocean Monument, Ruined Portal.
  - Nether: Nether Fortress, Bastion Remnant.
  - End: End City.
- **Fly to my Aircraft Finder's target:** hold an Aircraft Finder bound to another aircraft. It flies there and lands.
- **Fly straight ahead:** holds your heading at a safe height.

### What it does on the way

- **Take-off:** "Autopilot: taking off". Planes first turn to a clear heading if something blocks the way, then roll and lift off. Rotorcraft and airships climb straight up; the Gyrodyne spins up its rotor first.
- **Cruising:** it climbs to at least y 100 on long trips and always stays well above the hills, trees and builds ahead, flying over or around anything tall. "Autopilot: N blocks to go" counts down.
- **Landing:** "Autopilot: landing".
  - Planes pick a flat runway near the destination, line up and touch down, usually 30–60 blocks from the exact spot.
  - Everything else hovers over a flat spot and comes straight down within a few blocks.
  - "Landed" means it's done and the autopilot is off.
  - If there's nowhere safe to land (dense forest, water, cliffs), you get "No safe place to land here. Circling; take the controls to land."

## Aircraft Finder

- **Bind it:** use the Aircraft Finder on an aircraft ("Aircraft Finder bound to …").
- **Find that aircraft:** hold the finder. The action bar shows the distance and direction, and a marker appears on the locator bar.
- **Flight menu:** use the finder while you're riding to open the aircraft panel. It's the only way to reach the panel from inside, because sneaking gets you out.
- **Autopilot:** while you hold a bound finder, the autopilot can fly to its target.

## Aerobatics

Fly a plane (Biplane or Bamboo Hopper) high, with plenty of air below. Open the Aircraft Settings item → **Aerobatics** and pick a move. The plane flies the move by itself and gives you the controls back when its done. *Again: …* repeats the last move.

| Move | Ends heading | Air needed below (above) |
| --- | --- | --- |
| Aileron roll | Same | 5 |
| Slow roll | Same | 5 |
| Barrel roll | Same, drifts sideways | 10 |
| Loop-the-loop | Same | 8 (24 above) |
| Immelmann | Reversed, higher | 5 (24 above) |
| Split-S | Reversed, about 27 lower | 36 |
| Cuban eight | Same | 28 (24 above) |
| Hammerhead | Reversed | 30 (40 above) |
| Wingover | Reversed | 14 (20 above) |
| Chandelle | Reversed, higher | 5 (24 above) |
| Vertical climb | Same | 5 (45 above) |
| Vertical descent | Same, about 74 lower | 85 |
| Snap roll | Same | 5 |
| Victory roll (double roll) | Same | 5 |
| Spin | Same, about 51 lower | 70 |
| Tail slide | Same | 40 (40 above) |
| Knife-edge (on/off) | Holds a 90° bank while you steer; pick it again to roll level | – |
| Inverted flight (on/off) | Flies upside down while you steer; pick it again to roll back | – |

- **Refusals:** a move won't start if you're too low ("Climb higher first…"), there's no room above, you're too slow, or the autopilot is on.
- **Stopping early:** if something gets in the way mid-move, it stops and hands you the controls.
- **Who can:** only the pilot of a plane in the air.

## Parachute System

Install the **Passenger Parachute System** upgrade.

- **When it's ready:** while you're in the air the HUD shows **EJECT READY**.
- **Bailing out:** get out in the air (or press **EJECT (parachute)** in the Aircraft Settings item or the aircraft panel). A parachute opens ("Parachute open").
- **Steering down:** you float down slowly; steer where you look by pushing forward. You can't let go mid-air.
- **Landing:** you let go when you reach ground or water.
- **Without the upgrade,** getting out in the air means a normal fall.

## Aerial battles, ownership and locking

- **Aerial battles** (world setting, on by default): weapons hit other players and their aircraft. Shooting one down posts "*you* shot down *them*" to everyone, and the `ia_kills` scoreboard counts it. With it off, weapons never hit other players' aircraft.
- **Owner:** whoever places an aircraft owns it. The aircraft panel shows the owner.
- **Lock:** the owner (or an operator; anyone, if it has no owner) can **Lock** an aircraft from the aircraft panel. Then nobody else can board, open, change or pick it up, and they see "Locked by …". **Unlock** lets anyone use it again.
- **Pick up:** **Pick up aircraft** in the aircraft panel turns it back into its item. Cargo and upgrades come with it, and placing it again restores them. It refuses while anyone is inside, while it's in the air or moving, and while it's damaged.

## Getting shot down, crashes and wreckage

When an aircraft is shot down in the air, one of these happens:

- **It explodes in mid-air** (about 3 in 10), raining wreckage.
- **It goes down burning.**
  - "You have been shot down! Bail out!" appears, and the kill is announced.
  - It falls like a space capsule re-entering the atmosphere, which looks pretty awesome: the hull glows hot orange, and white-yellow plasma streams off its underside, trailing into orange, red and smoke. The faster it falls, the brighter it glows.
  - Burning chunks break off on the way down, and it explodes on impact.
  - Running out of fuel or cutting the throttle never causes this glow.
- **It breaks apart in mid-air** (some of the burning ones):
  - "Your aircraft is breaking apart!" appears.
  - You're thrown clear; your parachute opens if you have the Parachute System.
  - Every big piece tumbles down on its own, then clangs and blasts a small crater where it lands.
  - The world setting *Shot-down aircraft break apart in mid-air* sets the chance, from 0% (never) to 100% (always), default 40%. It only happens high enough up.

**Wreckage:** a crash leaves big pieces of that aircraft (hull halves, wings, balloon halves, the gondola) and smaller chunks.

- **Metal** parts are bent and twisted. They glow red-hot at first and cool to dull grey over about 20 seconds.
- **Wood and paint** burn with flames for about 35 seconds, then smolder, charring from ember-red to black.
- **Cleanup:** wreckage disappears by itself after about 2 minutes so it dosent lag your world.

**Wildfires:** a plane that explodes on the ground can burn down a whole forest!

- The fire spreads much faster than normal Minecraft fire, through trees, grass, flowers and leaves, and embers jump to nearby trees. Falling wreckage starts it too.
- It burns wool and wooden builds as well, so be careful where you crash.
- By default it stops 32 blocks from the crash. Change that with *Wildfire size after a crash* (0 turns it off, even while it's burning).
- Water next to a block protects it, and rain slows the fire down alot.
- It never starts if *Crash explosions start fires*, mob griefing or fire spread (`doFireTick`) is off.

**Crash settings:** *Explode on crash*, *Crash explosions break blocks*, *Crash explosions start fires*, *Crash explosion size*, *Wildfire size after a crash*, *Crash damage to the pilot* and *Crashes never kill the pilot*. *Nosedives* turns off the burning dives; shot-down aircraft then blow up at once.

## Cargo

- **The aircraft's inventory** opens in the Java mod's layout. Sneak next to the aircraft and use it (the Open button on touch). It holds cargo plus the boiler, booster, weapon, upgrade, banner and dye slots.
- **Manage slots** (aircraft panel) shows the slot layout, can take all cargo out, or puts the item you're holding into cargo.
- **Two cargo banks:** aircraft whose cargo is too big for one screen show **Switch cargo bank** in the aircraft panel.
- **External Cargo Hooks** (upgrade): fly over a mob or a dropped item, use an Aircraft Finder to open the aircraft panel and choose **Hook what is below**. It hangs below the aircraft until you choose **Release the hooked cargo**. The aircraft is 15% slower while carrying.
- **Breaking an aircraft:** with *Drop cargo when broken* on, the cargo spills onto the ground.

## Banners and dyes

- **Banners**
  - **Which aircraft:** the Biplane, the Airship and the Cargo Airship have a banner slot.
  - **Putting one on:** use the aircraft while holding a banner (no sneaking). On the Biplane it shows on top of the upper wing and under the lower wing; on the airships, on the balloon.
  - **Swapping:** using a different banner swaps it in and gives you the old one back.
  - **Patterns:** banners only show their base color, sadly Bedrock doesnt let add-ons read banner patterns.
- **Sail color:** the Airship, Cargo Airship and Warship have a dye slot. Use the aircraft while holding a dye to color its sails. A different dye swaps in.
- **Balloon / hull color:** dye the aircraft *item* in a cauldron of dyed water, like leather armor, then place it.
- **Aircraft without a mount:** using a banner or dye on one tells you which aircraft take it. Sneaking with a banner loads it as fuel instead.

## The Aircraft Settings item

You get one the first time you join a world. More come from the Creative inventory (*Equipment → Aircraft*) or `/give @s ia:aircraft_settings`. Use it anywhere:

- **My settings** (only affects you):
  - **Firing:** *Hold to fire* or *Tap to start firing, tap again to stop*.
  - **Steer by looking:** off = stick only, free look.
  - **Flight camera effects:** speed FOV and shake.
  - **Lock third person while flying.**
  - **Tilt with the aircraft:** off by default; can clash with other add-ons that animate players.
- **Weapons to fire:** while riding, choose one weapon or all of them.
- **Aerobatics:** for the pilot of a plane in the air. See [Aerobatics](#aerobatics).
- **EJECT (parachute):** while airborne with the Parachute System.
- **Controls:** the in-game guide, with the controls for the device you're using.
- **World settings (operators):** every world setting, translated, as a form.

## The aircraft panel

From outside, sneak and hit an aircraft (it never damages it). From inside, use an Aircraft Finder; sneaking would get you out, and hitting your own aircraft fires its weapons. It shows the aircraft's condition, fuel or pilot food, ammunition, upgrade summary and owner, plus buttons for what you can do right now:

- **Manage slots**, **Switch cargo bank**, **Kick out passengers**
- **Lock** / **Unlock**, **Pick up aircraft**
- **Change seat** or **Board a seat**, **Dismount** (or **EJECT** with the Parachute System)
- **Boost** (with firework rockets in the booster slot)
- **Weapons to fire**, **Autopilot destination** (with the Autopilot Module), **Hook what is below** / **Release the hooked cargo** (with External Cargo Hooks)
- **Steering** (follow where you look / stick only), **Flight camera effects**, **Lock third person while flying**
- **Controls**, and **World settings** for operators

## HUD and instruments

- **Engine gauge:** above the hotbar (world setting *Engine gauge above the hotbar*).
- **Hull gauge:** a bar and percentage on the action bar while you ride. The vehicle hearts are hidden.
- **Gyroscope readouts:** the Advanced Gyroscope adds dial readouts and the Electronic Gyroscope a full flight HUD, shown as action-bar text.
- **Telescope:** click to zoom in (with a scope overlay), click again to zoom out.
- **Warnings:** "ENGINE CUT - DIVING!", "OUT OF FUEL - DIVING!", "You have been shot down! Bail out!", "EJECT READY", and lock-on messages.

## Settings

### World settings

You can change them before the world starts in *Settings → Behavior Packs → Immersive Aircraft → gear icon*. While playing, operators can change them through the Aircraft Settings item → *World settings (operators)*, where every option is translated. Changes apply right away.

**Flight**

| Setting | Default |
| --- | --- |
| Speed multiplier | 1.6 (0.5–3.0) |
| Plane lift assist | 1.8 (1.0–3.0) |
| Fuel consumption | 1.0 (0.0–5.0) |
| Burn fuel in Creative | Off |
| Accept vanilla fuel (coal, wood...) | On |
| Airship cruise throttle (the stick sets the speed) | On |
| Nosedives: out of fuel or shot down, planes dive straight down and explode on impact | On |
| Wind in clear weather | 1.0 (0.0–5.0) |
| Wind in rain | 3.0 (0.0–10.0) |
| Wind in thunderstorms | 3.0 (0.0–10.0) |

**Damage, crashes and weapons**

| Setting | Default |
| --- | --- |
| Collision damage | On |
| Collision damage multiplier | 40.0 (0.0–100.0) |
| Aircraft durability | 30 (1–100) |
| Explode on crash | On |
| Crash explosions break blocks | On |
| Crash explosions start fires | On |
| Crash explosion size | 2.0 (0.0–10.0) |
| Wildfire size after a crash (blocks) | 32 (0–64) |
| Cold and thin air at high altitude | On |
| Shot-down aircraft break apart in mid-air (% chance, 0 = never) | 40 (0–100) |
| Crash damage to the pilot | 2.0 (0.0–20.0) |
| Crashes never kill the pilot | Off |
| Weapons break blocks | On |
| Cannons, heavy rockets and heavy bombs break blocks | On |
| Auto-fire at monsters in your sights | On |
| Aerial battles: weapons hit other players and their aircraft | On |
| Rotary cannon damage | 5.0 (0.0–20.0) |
| Heavy crossbow bolt speed | 3.0 (0.5–6.0) |

**Repair**

| Setting | Default |
| --- | --- |
| Repair per click | 0.025 (0.0–0.2) |
| Hunger per repair click | 0.5 (0.0–2.0) |
| Only repair while sneaking | Off |
| Auto-repair every N ticks (0 = off) | 0 (0–1200) |
| Wear while flying (% per minute, 0 = off) | 0.0 (0.0–20.0) |
| Repairs cost an iron nugget and a plank | Off |

**Drops**

| Setting | Default |
| --- | --- |
| Drop the aircraft item when broken | On |
| Drop cargo when broken | On |
| Drop upgrades when broken | Off |
| Drop items when not broken by a player | On |

**Players**

| Setting | Default |
| --- | --- |
| Steer by looking (off = stick only, free look) | On |
| Flight camera: speed FOV and turbulence | On |
| Flight camera base FOV | 70 (30–110) |
| Lock third person while flying | Off |
| Steam trails | On |
| Engine gauge above the hotbar | On |
| Mobs can board aircraft | On |

Minecraft can't translate option names on that pack settings screen yet, so it shows the English names (with a translated note). The in-game form is fully translated.

### Resource pack settings

In *Settings → Resource Packs → Immersive Aircraft → gear icon* (each option has a translated description):

| Setting | Default | What it does |
| --- | --- | --- |
| Shiny metal (MERS maps) | On | Iron and copper parts reflect light like polished metal in *Vibrant Visuals* |
| Surface detail | Normal maps | *Normal maps* give wood, metal and canvas depth. *Heightmaps (experimental)* work on aircraft and 3D items only. *None (flat)* turns it off |
| 3D items in hand | Off | Hold small 3D models of the aircraft, weapons and parts instead of flat icons |
| Holiday look | Off | Christmas textures for every aircraft, weapon, 3D item, wreck and the pilot suit. In *Vibrant Visuals* the string lights glow, metal shines like baubles and light passes through the snow |

## Commands and scoreboards

- **`/ia:recover`** (anyone, no cheats needed): resets your camera and controls if something gets stuck after flying.
- **`/ia:dev`** (operators, with cheats on): opens the developer menu, which has every option from the original mod's config plus buttons to give one of every aircraft, or every upgrade, weapon and the Aircraft Settings item.
- **Scoreboards:** the pack keeps these per player. Show one with `/scoreboard objectives setdisplay sidebar <name>`:

| Scoreboard | Counts |
| --- | --- |
| `ia_distance` | Distance flown |
| `ia_time` | Time in the air |
| `ia_fuel` | Fuel burned |
| `ia_damage` | Damage taken |
| `ia_crashes` | Crashes |
| `ia_kills` | Aircraft shot down |

## *Vibrant Visuals*

All textures in this add-on have MERS & normal maps. With *Vibrant Visuals* on, metal parts (copper, steel, engines, and gauges) shine, everything else (wood, canvas, bamboo, and glass) stays matte, surfaces have real depth, and the Cargo Airship's furnace glows! Switch the shine and the surface detail in the [resource pack settings](#resource-pack-settings).

## Troubleshooting

- **Seeing stuff from an older version** (old messages, bugs I already fixed): Minecraft is running the old copy. Delete both Immersive Aircraft packs in *Settings → Storage* and import the new file. To check which version you have, select the pack in the world's *Behavior Packs* screen and press *Read More*: it should end with **v1.6.0 "Flight Gear Update"**.
- **The recipes aren't in the recipe book:** update to v1.5.1. Before that, they only showed up after you picked up an iron ingot (and the External Cargo Hooks recipe didn't work at all).
- **Backpacks open as a plain chest, or aircraft inventories look like a normal chest:** update to v1.6.0. Before that, this add-on and backpack add-ons like OTG Backpack changed the same chest screen, so only the pack higher in the list worked. Now both work in any order.
- **You can't place any aircraft:** update Minecraft to 1.26.60 or newer, and make sure both packs are active in the world. On older versions the scripts don't load, so the aircraft items do nothing.
- **The add-on does nothing at all:** make sure both packs are active in the world, and that Minecraft is 1.26.60 or newer.
- **Camera or controls stuck after flying:** run `/ia:recover`.
- **Players look odd in other add-ons while flying:** leave *Tilt with the aircraft* off (it's off by default).
- **Reporting a bug:** turn on *Settings → Creator → Content Log GUI* and send me any red lines, it helps alot.

## Differences from Java Mod

There are some differences from the original mod that I may add to Bedrock later. But for now, the engine has a few limits compared to what Java Edition can do.

You tilt with the aircraft, but the first-person camera doesn't roll (Bedrock doesn't let add-ons roll the camera). The cockpit gauges and HUD are shown as action bar text instead of drawn instruments. Banners show their base color, not their patterns. The telescope is click to zoom in & click again to zoom out, since Bedrock can't tell add-ons when a button is held. Aircraft are also a bit faster by default, so set the speed multiplier & plane lift assist to 1 in the world settings for the exact Java feel.

## Credits, Links, & Licensing

The original mod, its code logic, models, textures, animations, sounds, and translations are by **Conczin (Luke100000)** and his repository contributors.

This port is made with his permission. Bedrock port by [**Draco12191712**](https://www.curseforge.com/members/draco12191712/projects). It is licensed under the **GNU GPL v3**, the same as the original. Source code: [GitHub](https://github.com/Draco12191712-VivaanBobade/Immersive-Aircraft-Bedrock-Port). Please report bugs in the port there, not to the original mod.

[GitHub Source Code](https://github.com/Draco12191712-VivaanBobade/Immersive-Aircraft-Bedrock-Port)

[Discord Server](https://discord.com/invite/jQhc6g9qxV)

[YouTube Channel](https://www.youtube.com/@Draco12191)

[CurseForge Account](https://www.curseforge.com/members/draco12191712/projects)
