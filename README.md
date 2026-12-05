<div align="center">

# CollaboCode

**An online platform for interactive, collaborative and competitive programming with gamification mechanisms**

Practice algorithmic problems and technical interviews *with* other people, not just alone: code together in real time, or duel head-to-head, and get every solution evaluated and rated.

[![Live demo](https://img.shields.io/badge/Live%20demo-collabocode--lnzf.vercel.app-black?logo=vercel)](https://collabocode-lnzf.vercel.app)
[![Demo video](https://img.shields.io/badge/Demo%20video-YouTube-red?logo=youtube)](https://www.youtube.com/watch?v=dJTDCTcESmI)
![React](https://img.shields.io/badge/React%2019-TypeScript-61DAFB?logo=react&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20Realtime-3ECF8E?logo=supabase&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

<p align="center">
  <img src="docs/images/screenshots/05-dashboard.png" alt="CollaboCode dashboard with the two modes" width="85%">
</p>

---

## Demo video

[![CollaboCode demo video](https://img.youtube.com/vi/dJTDCTcESmI/maxresdefault.jpg)](https://www.youtube.com/watch?v=dJTDCTcESmI)

> The 7-minute demo shown at the **Gamify 2026 Demo Session** (EASE 2026, Glasgow). Click the image to watch it on YouTube.

---

## Table of contents

- [About the project](#about-the-project)
- [Features](#features)
- [Screenshots](#screenshots)
- [How it works](#how-it-works)
- [Design documentation](#design-documentation)
- [Rating system](#rating-system)
- [Tech stack](#tech-stack)
- [Testing](#testing)
- [Getting started](#getting-started)
- [Known limitations](#known-limitations)
- [Research and publication](#research-and-publication)
- [Authors](#authors)
- [License](#license)

---

## About the project

CollaboCode began as my **engineering (bachelor's) thesis** in Information Technology at the Faculty of Technical Physics, Information Technology and Applied Mathematics, Lodz University of Technology. It was later developed into a **research paper** and presented at an international conference:

> **Gamify 2026 workshop, part of [EASE 2026](https://conf.researchr.org/home/ease-2026)** (International Conference on Evaluation and Assessment in Software Engineering), Glasgow, UK, 12 June 2026.
> Published in the **ACM** proceedings. EASE is a CORE-ranked **A** conference.
> The platform was also accepted for the workshop's **Demo Session**.

📄 **Paper:** `<!-- TODO: paste the ACM Digital Library link to the paper / proceedings here -->`

The platform was built a year before NeetCode introduced its own Versus mode. <!-- TODO: double-check this claim and the dates before publishing -->

### The problem

Technical interview preparation is fragmented and built around **solo problem solving**:

- popular platforms are built around individual learning, with no way to code alongside others in real time,
- none offer a collaborative environment where skill growth can be meaningfully measured,
- there is no unified space where developers can both **compete and collaborate** to grow together.

A developer today often combines LeetCode for practice, Discord or Zoom for talking to a study partner, and a separate screen-sharing tool for pair programming. CollaboCode brings these into one place.

### How existing platforms compare

Feature comparison from the thesis (analysis of existing solutions):

| Platform | Real-time collaboration | Competition mode | Rating system | Integrated chat |
|---|:---:|:---:|:---:|:---:|
| LeetCode | ❌ | ✅ | ✅ | forum only |
| Codeforces | ❌ | ✅ | ✅ | forum only |
| HackerRank | CodePair (limited) | ✅ | ✅ | ✅ |
| Replit | ✅ | ❌ | ❌ | ✅ |
| LeetRooms | ❌ | ✅ | ❌ | ❌ |
| BeatCode | ❌ | ✅ | ✅ | ❌ |
| **CollaboCode** | ✅ | ✅ | ✅ (separate Elo per mode) | ✅ |

The analysis found a clear divide between platforms optimised for competition and platforms designed for collaboration. CollaboCode combines both in a single product, grounded in Social Learning Theory, Competition-Based Learning and gamification research.

### Requirements

| Functional | Non-functional (targets) |
|---|---|
| Registration, login, profile and statistics | Real-time editing latency below 100 ms under typical conditions |
| Session creation (type, time limit, 2–4 players, problem) | Scalable, easy to extend |
| Invitations by username search, accept or decline | HTTPS for all data transmission |
| Lobby with host-controlled start | Always available through cloud hosting |
| Professional code editor with multi-language support | Responsive on desktop and laptop, core use cases within 5 clicks |
| Real-time collaborative editing with visible cursors | Maintainable, modular TypeScript code |
| Code submission and evaluation against test cases | |
| Ranking in duel mode and in collaboration mode | |
| Separate Elo-based ratings for each mode | |
| Session summary with rankings, rating change and comparisons | |

---

## Features

**Two modes**
- ⚔️ **Duel mode.** Players solve the same problem at the same time. Everyone sees the others' progress (tests passed, failed runs, activity feed) and a live text chat. Ranked by correctness first, then submission time.
- 🤝 **Collaboration mode.** 2–4 players solve one problem together in a single shared editor, see each other's colored cursors, and chat. The team submits together and is evaluated as a team.

**Platform**
- Real-time collaborative editor (Monaco + Yjs CRDT) with remote cursors
- Session lobby with invitations, accept/decline, and host-controlled start
- Configurable sessions: problem, programming language, time limit, number of players
- Code execution and test-case judging via Judge0
- Automatic complexity estimation (time and space) from the submitted code
- Notifications for invitations and for finished-session summaries

**Gamification and evaluation**
- Separate **Elo ratings** for duels and collaboration
- Solved-problem counters and profile statistics
- Post-session summaries: leaderboard, solving time, tests passed, time and space complexity, rating change, and a comparison against other solutions to the same problem
- Match and collaboration history so you can track your own progress

---

## Screenshots

### Choosing and starting a session

| Welcome page | Dashboard |
|---|---|
| ![Welcome](docs/images/screenshots/01-welcome-hero.png) | ![Dashboard](docs/images/screenshots/05-dashboard.png) |

| Problem selection | Session configuration |
|---|---|
| ![Problem selection](docs/images/screenshots/08-session-problem-selection.png) | ![Configuration](docs/images/screenshots/09-session-configuration.png) |

| Inviting players | Session lobby |
|---|---|
| ![Invite](docs/images/screenshots/10-session-invite-players.png) | ![Lobby](docs/images/screenshots/12-session-lobby.png) |

### Duel mode

| Live duel (editor, chat, race progress, activity feed) | Duel summary |
|---|---|
| ![Duel](docs/images/screenshots/14-duel-live-activity.png) | ![Duel summary](docs/images/screenshots/18-duel-summary-leaderboard.png) |

### Collaboration mode

| Live collaborative editing | Team summary |
|---|---|
| ![Collaboration](docs/images/screenshots/22-collaboration-live-editing.png) | ![Collaboration summary](docs/images/screenshots/26-collaboration-summary.png) |

### Profile

![Profile](docs/images/screenshots/30-profile-overview.png)

<details>
<summary><b>Full screenshot gallery (32 screens)</b></summary>

| | |
|---|---|
| ![](docs/images/screenshots/02-welcome-stats-story.png) | ![](docs/images/screenshots/03-welcome-two-modes.png) |
| ![](docs/images/screenshots/04-welcome-features.png) | ![](docs/images/screenshots/06-login.png) |
| ![](docs/images/screenshots/07-register.png) | ![](docs/images/screenshots/11-invitation-notification.png) |
| ![](docs/images/screenshots/13-duel-interface.png) | ![](docs/images/screenshots/15-duel-submit-modal.png) |
| ![](docs/images/screenshots/16-duel-opponent-submitted.png) | ![](docs/images/screenshots/17-duel-summary-notification.png) |
| ![](docs/images/screenshots/19-duel-summary-comparison.png) | ![](docs/images/screenshots/20-duel-summary-metrics.png) |
| ![](docs/images/screenshots/21-collaboration-session.png) | ![](docs/images/screenshots/23-collaboration-waiting-for-team.png) |
| ![](docs/images/screenshots/24-collaboration-all-submitted.png) | ![](docs/images/screenshots/25-collaboration-summary-notification.png) |
| ![](docs/images/screenshots/27-collaboration-team-comparison.png) | ![](docs/images/screenshots/28-collaboration-metrics.png) |
| ![](docs/images/screenshots/29-collaboration-solution.png) | ![](docs/images/screenshots/31-profile-duel-history.png) |
| ![](docs/images/screenshots/32-profile-collaboration-history.png) | |

</details>

---

## How it works

### Session lifecycle

```mermaid
flowchart LR
    A[Dashboard] --> B[Choose problem, language,<br/>time limit and players]
    B --> C[Invite users by username]
    C --> D[Waiting lobby]
    D -->|host starts| E{Mode}
    E -->|Duel| F[Own editor per player:<br/>live progress + chat]
    E -->|Collaboration| G[Shared editor:<br/>live cursors + chat]
    F --> H[Submit]
    G --> H
    H --> I[Judge0 evaluation +<br/>complexity analysis]
    I --> J[Rankings, Elo change,<br/>summary]
```

### Duel mode

1. The host creates a session and invites players by username search.
2. Invited users accept or decline; the lobby updates in real time.
3. The host starts the session and every client starts the countdown at the same moment.
4. Each player works in their own editor. Code stays in local state until submission, and test runs through Judge0 do not affect the session.
5. On submit, Judge0 runs the code against all test cases. Results are stored and a live leaderboard entry is broadcast to the others.
6. When everyone has submitted or the timer expires, the session is finalised exactly once (a distributed lock prevents duplicate finalisation): rankings are computed, Elo ratings updated, and history recorded.
7. Everyone is notified and can open the summary.

### Collaboration mode

1. Session creation, invitation and lobby work like in duel mode.
2. On start, every client creates a `Y.Doc`, connects a Supabase-backed Yjs provider to a session channel, binds Monaco to the shared `Y.Text`, and registers its cursor and color in the awareness protocol.
3. Every keystroke becomes a Yjs update broadcast over Supabase Realtime. Because Yjs is a CRDT, simultaneous edits merge deterministically with no server-side conflict resolution.
4. The team submits the shared document, so the evaluated code is always the true shared state. Failed attempts carry no penalty and the team can keep editing.
5. On success or timeout, all members receive the same rating change.

---

## Design documentation

Diagrams from the thesis.

### Use case diagram

Actors: **User**, **Participant** and **Host**.

![Use case diagram](docs/images/diagrams/use-case-diagram.png)

### Architecture

A client-server architecture with real-time extensions: a React single-page app, TypeScript service modules, and Supabase (PostgreSQL, Auth, Realtime) as the backend. Collaborative editing is synchronised through Yjs over Supabase Realtime broadcast channels.

![Component diagram](docs/images/diagrams/component-diagram.png)

```mermaid
flowchart TB
    subgraph Client["Browser: React + TypeScript + Vite + Tailwind"]
        UI[Pages and components]
        Monaco[Monaco editor]
        YjsC[Yjs document]
        Svc[Service layer]
        UI --- Monaco --- YjsC
        UI --- Svc
    end

    subgraph Supabase["Supabase"]
        Auth[Auth - JWT]
        DB[(PostgreSQL)]
        RT[Realtime channels]
    end

    J0[Judge0<br/>sandboxed code execution]

    Svc -->|auth, queries| Auth
    Svc -->|queries| DB
    Svc <-->|presence, chat, notifications| RT
    YjsC <-->|custom Yjs provider| RT
    Svc -->|run / submit code| J0
```

### Database schema

PostgreSQL on Supabase. Duel and collaboration sessions share the same tables and are told apart by `sessions.type`, so ratings, history and notifications are tracked independently per mode.

![Entity-relationship diagram](docs/images/diagrams/er-diagram.png)

| Entity | Purpose | Key attributes |
|---|---|---|
| `profiles` | Account data, ratings and statistics | `username`, `match_rating`, `collaboration_rating`, solved counts |
| `sessions` | Metadata for both session types | `host_id`, `problem_id`, `type`, `status`, `time_limit`, `max_players` (2–4) |
| `session_participants` | Membership, role, live state and final result per user per session | `status`, `code_snapshot`, `test_results`, `ranking`, `is_correct` |
| `problems` | Reusable algorithmic problems | `title`, `description`, `difficulty`, `test_cases`, `starter_code` |
| `session_history` | Immutable record of each user's outcome | `type`, `result`, `ranking`, `rating_change` |
| `chat_messages` | In-session chat log | `session_id`, `user_id`, `content` |
| `session_activities` | Event feed (runs, submissions, status changes) | `type`, `payload` |
| `collaboration_files` | Files of a collaboration session | `filename`, `content`, `language` |
| `summary_notifications` | Post-session notifications | `user_id`, `session_id`, `session_type`, `read` |

### Activity diagrams

| Duel mode | Collaboration mode |
|---|---|
| <img src="docs/images/diagrams/activity-duel.png" alt="Activity diagram for duel mode" width="300"> | <img src="docs/images/diagrams/activity-collaboration.png" alt="Activity diagram for collaboration mode" width="480"> |

### Service layer

| Service | Responsibility |
|---|---|
| `sessionService` | Session CRUD, participant management, real-time subscriptions |
| `matchService` | Elo calculations, ranking, history recording |
| `matchCompletionService` | Auto-finalisation with lock-based concurrency control |
| `userService` | Profile management and statistics aggregation |
| `codeAnalyzerService` | Time and space complexity estimation through pattern analysis (does not execute the code) |

---

## Rating system

An adapted **Elo** system with a separate rating for each mode (everyone starts at **1200**).

```
expectedScore(A, B) = 1 / (1 + 10^((ratingB - ratingA) / 400))
```

| Player rating | K-factor | | Problem difficulty | Multiplier |
|---|:---:|---|---|:---:|
| below 1000 | 32 | | Easy | 0.8× |
| 1000 to 1500 | 24 | | Medium | 1.0× |
| above 1500 | 16 | | Hard | 1.2× |

- **Duel mode:** ranked by correctness first, then submission time. Beating a stronger opponent on a harder problem is worth more.
- **Collaboration mode:** all team members get the same rating change, based on the team's outcome.

---

## Tech stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19, TypeScript | Component-based UI with type safety |
| Build tool | Vite | Fast dev server and builds |
| Styling | Tailwind CSS | Utility-first styling |
| Code editor | Monaco Editor | The editor from VS Code |
| Collaboration | Yjs (CRDT) | Conflict-free collaborative editing |
| Backend | Supabase | PostgreSQL, Auth, Realtime, Storage |
| Code execution | Judge0 | Sandboxed code evaluation |
| State and routing | React Context, React Router v7 | App state and navigation |
| Hosting | Vercel | Deployment |

---

## Testing

The whole workflow was tested manually on the deployed app in **Google Chrome and Mozilla Firefox**, with several browser windows or devices simulating concurrent users. Each scenario was repeated at least four times.

| Suite | Scenarios | Result |
|---|:---:|---|
| Functional requirements (registration, sessions, invitations, lobby, editor, real-time editing, submission, ranking, Elo, summary) | 15 | all passed on both browsers |
| Duel mode evaluation (ranking, timeouts, runtime errors, Elo gains, real-time leaderboard, history) | 14 | all passed on both browsers |
| Collaboration mode evaluation (shared submission, rating changes, timeout, compile errors, real-time sync) | 10 | all passed on both browsers |

---

## Getting started

### Prerequisites

- Node.js 18+ and npm
- A Supabase project
- A Judge0 instance (self-hosted or through RapidAPI)

### Installation

```bash
git clone https://github.com/wmcqueensky/collabocode.git
cd collabocode/web
npm install
```

### Environment variables

Create `web/.env`:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_JUDGE0_BASE_URL=your-judge0-url
VITE_JUDGE0_API_KEY=your-judge0-api-key
```

> ⚠️ Variables prefixed with `VITE_` are bundled into the client and are public. Never put a Supabase **service role key** in them.

### Run

```bash
npm run dev       # development server
npm run build     # production build
npm run preview   # preview the production build
```

### Deployment

The project contains a `vercel.json` and is ready for Vercel (or any static host that supports Vite builds). Set the environment variables above in your hosting provider.

### Project structure

```
collabocode/
├── docs/images/        # screenshots and diagrams used in this README
└── web/
    ├── public/         # static assets
    └── src/
        ├── pages/      # match (duel), collaboration, profile, ...
        └── services/   # Supabase, Judge0 and Yjs provider integrations
```

---

## Known limitations

- **Code execution capacity.** The free Judge0 tier allows only about 50 submissions per day, which is enough for an MVP but not for many users. The planned fix is self-hosting the open-source Judge0.
- **Complexity estimation** is based on code pattern analysis (for example nested loops and recursion), so it is a heuristic and not a formal analysis.
- Sessions support 2–4 participants.

---

## Research and publication

| | |
|---|---|
| **Origin** | Engineering thesis: *Online platform for interactive collaborative and competitive programming with gamification mechanisms*, Lodz University of Technology, 2026 |
| **Venue** | Gamify 2026 workshop at EASE 2026, Glasgow, UK |
| **Date** | 12 June 2026 |
| **Publisher** | ACM |
| **Contribution** | Paper and tool demonstration (Demo Session) |

The thesis builds on Social Learning Theory, pair programming research, Competition-Based Learning, Self-Determination Theory and Flow Theory to motivate combining collaboration, competition and gamification in one platform.

<!-- TODO: fill in the paper title, then keep or remove the BibTeX below -->

```bibtex
@inproceedings{collabocode2026,
  title     = {TODO: paper title},
  author    = {Mokwi{\'n}ski, Wojciech and Poniszewska-Mara{\'n}da, Aneta},
  booktitle = {Proceedings of EASE 2026},
  year      = {2026},
  publisher = {ACM},
  doi       = {TODO}
}
```

---

## Authors

- **Wojciech Mokwiński**: author and developer of the platform ([GitHub](https://github.com/wmcqueensky) · [LinkedIn](https://www.linkedin.com/in/TODO))
- **Prof. Aneta Poniszewska-Marańda**: thesis supervisor and co-author of the research paper, Lodz University of Technology

---

## License

Released under the [MIT License](LICENSE).
