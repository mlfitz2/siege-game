# Siege — Product & Development Roadmap

A living backlog for tracking ideas, polish items, and future updates for **Siege** (`mlfitz2/siege-game`). Items here are not necessarily immediate priorities—we can add, reprioritize, or check them off as we playtest and iterate.

**Status Key:** `[ ]` Planned / Idea · `[~]` In Progress · `[x]` Done

---

## 1. System Updates
*Login & accounts, score/record tracking, Firestore sync, notifications, and app architecture.*

- [~] **Turn Notifications**: Browser notifications, sound chime, and tab badge now trigger when a human opponent completes their turn while Siege is open; background push notifications (PWA + Firebase Cloud Messaging) or email alerts when the browser is closed remain planned.
- [ ] **Android & iOS Mobile Apps**: Develop and package Siege as native mobile apps for Android and iOS.

---

## 2. Gameplay Changes
*Game rules, unit movement/combat tweaks, map/castle mechanics, and AI opponent improvements.*

- [ ] **More Board Types & Terrain**: Add selectable board layouts beyond the river map—including boards without a river, boards with mountains, and other terrain types with tactical effects.
- [ ] **Unit Balance & Movement Tweaks**: *(Add specific rule or piece adjustments here as playtesting reveals edge cases.)*

---

## 3. UI Changes
*Board visuals, HUD layout, animations, lobby polish, and mobile experience.*

- [ ] **Realistic Strategy-Game Visuals & Per-Player Theme Toggle**: Upgrade the board and pieces with richer, more realistic terrain and unit visuals inspired by games like *Civilization*, paired with an independent client-side toggle so each player can choose between the **Minimalist Chessboard** look and the **Civilization-Style** board on their own screen—even while playing the same match against an opponent using the other style.
- [ ] **Customizable Cultural Army Aesthetics**: Allow players to select cultural/historical army styles (e.g., a Chinese army vs. a Japanese army) to personalize the look of their units.
- [ ] **Commander Avatar Art Style Upgrade (Stylized 3D / Pixar Look)**: Revisit upgrading Commander Avatars from the current 2.5D cel-shaded modular studio to a higher-fidelity Stylized 3D Strategy Game / Pixar look—evaluating a bundled **Curated 3D Portrait Gallery** (free, zero API keys), a **Custom Render Portrait** flow keeping all sliders (pay-as-you-go Gemini image API), or further polishing the modular 2.5D studio.
- [ ] **AI Move Speed & Replay Controls**: Add a speed toggle (Normal / Fast) or "Replay Opponent's Last Turn" animation (useful for both AI and async online matches).
- [ ] **Combat & Action Feedback**: Additional damage popups and optional sound effects with a mute toggle.
- [ ] **Mobile HUD & Touch Polish**: Refine floating widget spacing, unit info bar placement, and tap targets based on mobile playtesting.

---

## Recently Completed
- [x] Fix Google Sign-In authorized domain (`siege-game.mlfitz2.workers.dev`) and mobile redirect fallback
- [x] Configure Firestore Security Rules for `players` and `games` collections
- [x] Add **Play vs AI** mode (Easy / Medium / Hard, Black or Red side, animated move trails)
- [x] Player-bottom board orientation (each player sees their own side at the bottom advancing forward)
- [x] Auto-save every move (online & AI) and enforce one active match per opponent (removed manual Save/Load button)
- [x] Restore & highlight Pillage & Heal functionality (restores full HP and turns green hex permanently brown)
- [x] Side casualty trays displaying killed units (enemy losses on the left, player losses on the right)
- [x] Full multi-hex Knight movement & charge highlighting (all unobstructed 2-hex moves and 3-hex straight-line moves)
- [x] Auto-deselect Knights after moving so clicking another friendly unit selects it instead of accidentally swapping (click the Knight again to use remaining movement)
- [x] Persistent opponent last-turn move trails and geometric kill burst emblems displayed throughout your turn (AI, online, and local modes)
- [x] Distinct timber/stone bridges over river water, grayish-brown pillaged hexes, and 7-point minimalist geometric explosion emblem
- [x] One-hit castle gate destruction (attack each of the 3 gates once to open the castle)
- [x] Friendly castle passage & garrison rules (units can pass through or station inside own castle; ranged units shoot in/out; melee must breach all 3 gates first)
- [x] Rebranded Catapult to **Cannon** with new top-down cannon icon (board & casualty trays)
- [x] Lobby Head-to-Head Match History showing opponents played and win/loss records
- [x] Smooth piece glide animations, ranged projectile animations, and unit death explosion animations (slowed to a graceful pace)
- [x] Real-time online opponent move sync with live remote glide/attack/explosion replay while watching your opponent's turn
- [x] Scoped Firestore Match Queries (subscribing only to the signed-in player's matches) + Resign & one-click Rematch
- [x] Three Separate AI Player Profiles (**Beginner AI**, **Medium AI**, **Expert AI**) with independent active matches and individual Win/Loss records
- [x] Custom Heraldic Piece Colors following the Rules of Tincture (1 Metal [White/Gold] + 1 Color [Red/Blue/Green/Purple]) chosen before each game
- [x] Strategic AI upgrade: strong lethal-hex avoidance, post-kill safety evaluation, rescue retreats, and Pikeman screening
- [x] Interactive step-by-step Tutorial modal organized from basics to advanced tactics with live playable mini-board demos
- [x] Walled fortress castles with 3 distinct directional gates (1-hit gate destruction from each gate's facing side, 2-turn siege requiring units adjacent to every remaining intact gate, and central keep crumbling into OPEN ruins once all 3 gates are destroyed)
- [x] Matching 7-point geometric explosion highlight around recently captured units in the side casualty trays on the following turn
- [x] Personalized Commander Avatar Studio in a 2.5D cel-shaded inked medieval strategy art style (skin/hair/eye colors, face shape, eyes, eyebrows, nose, mouth, complexion details like freckles & scars, hairstyles, fitted beards, 3 distinct ages [Young/Adult/Elder], 11 live facial fine-tuning sliders, medieval tunics/doublets/fur mantles/coifs/armor, and cloak colors) synced to Firestore accounts and displayed above each commander's captives tray during matches
- [x] Refer to players by their chosen piece background color across all victory banners, siege/elimination messages, castle HUDs, unit info bars, and casualty tooltips
- [x] Illustrated Victory & Defeat announcement popups (for live AI, Local, and Online matches plus queued async announcements when an online match finishes while away or in the lobby)

