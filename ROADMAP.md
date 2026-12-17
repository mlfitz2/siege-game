# Hex Siege — Product & Development Roadmap

A living backlog for tracking ideas, polish items, and future updates for **Hex Siege** (`mlfitz2/siege-game`). Items here are not necessarily immediate priorities—we can add, reprioritize, or check them off as we playtest and iterate.

**Status Key:** `[ ]` Planned / Idea · `[~]` In Progress · `[x]` Done

---

## 1. System Updates
*Login & accounts, score/record tracking, Firestore sync, notifications, and app architecture.*

- [ ] **Head-to-Head Win/Loss Records & Dashboard Scores**: Track how many games you have won and lost against each specific opponent (human and AI), and display your head-to-head score against each player on the lobby dashboard.
- [ ] **Three Separate AI Player Profiles**: Replace the single AI difficulty picker with three distinct AI players—**Beginner AI**, **Medium AI**, and **Expert AI**—that you can challenge like separate opponents with individual head-to-head win/loss records across games.
- [ ] **Personalized Account Avatar Creator**: Let players create a saved profile avatar with choices for gender (man or woman), race/ethnicity, age, multiple face variations within each combination, and attire/headgear (e.g., king, queen, knight's helmet, etc.), displayed on opposite sides of the screen during matches (your avatar vs. your opponent's avatar).
- [ ] **Scoped Firestore Match Queries**: Query only the signed-in player's matches (instead of subscribing to the full `games` collection) and tighten Firestore read rules accordingly.
- [ ] **Game Invites / Rematch & Resign**: Allow players to resign an active online match, decline/cancel pending games, or send a one-click rematch after a match ends.
- [ ] **Turn Notifications**: Notify players (e.g., email or browser notification) when an opponent submits their turn in an async match.

---

## 2. Gameplay Changes
*Game rules, unit movement/combat tweaks, map/castle mechanics, and AI opponent improvements.*

- [ ] **One-Hit Castle Gate Destruction**: Change castle gates so a single attack destroys a gate immediately (instead of damaging then destroying it), meaning each gate only needs to be attacked once to breach the castle.
- [ ] **Replace Catapult with Cannon**: Rebrand the Catapult unit to **Cannon** across gameplay, rules, and prompts (paired with a clearer cannon icon in UI Changes).
- [ ] **More Board Types & Terrain**: Add selectable board layouts beyond the river map—including boards without a river, boards with mountains, and other terrain types with tactical effects.
- [ ] **AI Playtest Tuning**: Gather notes from live matches against Beginner/Medium/Expert AI (e.g., opening discipline, bridge control, knight charges, siege aim, castle defense) and refine decision weights.
- [ ] **Unit Balance & Movement Tweaks**: *(Add specific rule or piece adjustments here as playtesting reveals edge cases.)*

---

## 3. UI Changes
*Board visuals, HUD layout, animations, lobby polish, and mobile experience.*

- [ ] **Custom Heraldic Piece Colors (Rules of Tincture)**: Replace fixed Red/Black teams by letting each player choose a piece background color and icon color following heraldry's Rules of Tincture—pairing one metal (**White** or **Gold**) with one color (**Red**, **Blue**, **Green**, or **Purple**)—so one is always metal and the other is a color for crisp contrast.
- [ ] **Cannon & Castle Icon Redesign**: Replace the catapult artwork with a clearer **cannon** icon, and redesign the **castle** icon so it looks immediately recognizable as a castle.
- [ ] **In-Match Player & Opponent Avatars**: Show each player's custom account avatar on opposite sides of the game board during play.
- [ ] **Realistic Strategy-Game Visuals**: Upgrade the board and pieces away from a flat chessboard aesthetic toward richer, more realistic terrain and unit visuals inspired by games like *Civilization*.
- [ ] **Customizable Cultural Army Aesthetics**: Allow players to select cultural/historical army styles (e.g., a Chinese army vs. a Japanese army) to personalize the look of their units.
- [ ] **AI Move Speed & Replay Controls**: Add a speed toggle (Normal / Fast) or "Replay Opponent's Last Turn" animation (useful for both AI and async online matches).
- [ ] **Combat & Action Feedback**: Visual attack animations (arrow arcs, cannonball flight, clash indicators, damage popups) and optional sound effects with a mute toggle.
- [ ] **Lobby & Match History Polish**: Separate "Active Games" from "Completed Games" (collapsible history) and show last-move summaries.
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
