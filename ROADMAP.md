# Hex Siege — Product & Development Roadmap

A living backlog for tracking ideas, polish items, and future updates for **Hex Siege** (`mlfitz2/siege-game`). Items here are not necessarily immediate priorities—we can add, reprioritize, or check them off as we playtest and iterate.

**Status Key:** `[ ]` Planned / Idea · `[~]` In Progress · `[x]` Done

---

## 1. System Updates
*Login & accounts, score/record tracking, Firestore sync, notifications, and app architecture.*

- [ ] **Win/Loss & Match Stats Tracking**: Record wins, losses, and win type (Castle Capture vs. 2-Turn Siege vs. Elimination) per player profile in Firestore.
- [ ] **Scoped Firestore Match Queries**: Query only the signed-in player's matches (instead of subscribing to the full `games` collection) and tighten Firestore read rules accordingly.
- [ ] **Game Invites / Rematch & Resign**: Allow players to resign an active online match, decline/cancel pending games, or send a one-click rematch after a match ends.
- [ ] **Turn Notifications**: Notify players (e.g., email or browser notification) when an opponent submits their turn in an async match.
- [ ] **AI Match Save/Resume**: Auto-save in-progress AI games to `localStorage` so refreshing the browser doesn't lose a match.

---

## 2. Gameplay Changes
*Game rules, unit movement/combat tweaks, map/castle mechanics, and AI opponent improvements.*

- [ ] **AI Playtest Tuning**: Gather notes from live matches against Easy/Medium/Hard AI (e.g., opening discipline, bridge control, knight charges, catapult aim, castle defense) and refine decision weights.
- [ ] **Unit Balance & Movement Tweaks**: *(Add specific rule or piece adjustments here as playtesting reveals edge cases.)*
- [ ] **Castle & Siege Rules Review**: *(Track any tweaks to gate HP, siege turn count, or pillaging mechanics.)*
- [ ] **Alternative Maps / Board Presets**: Optional future layouts (e.g., different river/bridge placements or terrain features).

---

## 3. UI Changes
*Board visuals, HUD layout, animations, lobby polish, and mobile experience.*

- [ ] **AI Move Speed & Replay Controls**: Add a speed toggle (Normal / Fast) or "Replay Opponent's Last Turn" animation (useful for both AI and async online matches).
- [ ] **Combat & Action Feedback**: Visual attack animations (arrow arcs, catapult boulder flight, clash indicators, damage popups) and optional sound effects with a mute toggle.
- [ ] **Board Orientation Toggle**: Option to flip the board view so Red players can view their own army at the bottom of the screen.
- [ ] **Lobby & Match History Polish**: Separate "Active Games" from "Completed Games" (collapsible history) and show last-move summaries.
- [ ] **Mobile HUD & Touch Polish**: Refine floating widget spacing, unit info bar placement, and tap targets based on mobile playtesting.

---

## Recently Completed
- [x] Fix Google Sign-In authorized domain (`siege-game.mlfitz2.workers.dev`) and mobile redirect fallback
- [x] Configure Firestore Security Rules for `players` and `games` collections
- [x] Add **Play vs AI** mode (Easy / Medium / Hard, Black or Red side, animated move trails)
