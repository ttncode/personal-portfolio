# ttndev Portfolio Redesign — "The Studio Tour"

Progress tracker for the redesign. See `/home/ttndev/.claude/plans/happy-gliding-eagle.md` for the full approved plan.

## Themes (5)

| # | id | Name | Canvas | Ink | Accent |
|---|----|------|--------|-----|--------|
| 1 | `light` (default) | Studio Light | `#F5F0E8` | `#2A241F` | `#C2622E` |
| 2 | `dark` | Studio Dark | `#1E1A16` | `#F2EBE0` | `#E0925C` |
| 3 | `slate` | Slate | `#EEF1F4` | `#20262E` | `#3D6FB4` |
| 4 | `graphite` | Graphite | `#15181D` | `#E8EDF2` | `#6FA3E0` |
| 5 | `sage` | Sage | `#EFF2EC` | `#232B24` | `#5C7A5E` |

## Room Map

| Room | Tag | Section (id) | Blueprint motif |
|------|-----|---------------|------------------|
| 00 | RECEPTION | `#hero` | Entrance/lobby floor plan, reception desk, doorway |
| 01 | THE OFFICE | `#about` | Open-plan desks, plants, workstations |
| 02 | THE BOARDROOM | `#experience` | Long table, chairs, wall screen |
| 03 | THE STUDIO | `#projects` | Drafting tables, monitor array, shelving |
| 04 | THE LAB | `#skills` | Workbench, shelving grid, rack lines |
| 05 | THE ARCHIVE | `#education` | Bookshelf grid, framed certificates |
| 06 | THE LOBBY | `#contact` | Exit door, directory sign, bench |

## Phases

- [x] **Phase 0 — Foundation**: design tokens, 5 theme palettes, blueprint symbol library, scroll-snap shell, nav shell + room-dot pagination, animation/tilt JS infra, fonts
- [x] **Phase 1 — Room 00 Reception (Hero)** — *checkpoint: pause for visual direction review before continuing*
- [x] **Phase 2 — Room 01 The Office (About)**
- [x] **Phase 3 — Room 02 The Boardroom (Experience)**
- [x] **Phase 4 — Room 03 The Studio (Projects)** — incl. tilt-card gallery
- [x] **Phase 5 — Room 04 The Lab (Skills)**
- [x] **Phase 6 — Room 05 The Archive (Education & Certifications)**
- [x] **Phase 7 — Room 06 The Lobby (Contact/Footer)**
- [x] **Phase 8 — Cross-theme QA, responsive, accessibility, cleanup**

After Phase 1, pause and show the Reception room running locally (all 5 themes) for sign-off before building out the remaining 6 rooms.
