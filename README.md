# lab-web

The student-facing web app for the **Remote Robotics Learning Lab**, part of an EPICS in IEEE project with the IEEE Chicago Section.

High school students sign in from a school Chromebook, write Python code for a real robot, press **Run**, and watch the robot move on a live camera feed. Their code's output is shown alongside the video.

---

## About the project

The **Remote Robotics Learning Lab** lets high school students program real robots from anywhere, using only a school Chromebook and a web browser. The robots live in one lab. Students sign in, pick a robot, write Python in the browser, press Run and watch the robot move on a live camera feed. Between sessions every robot resets itself, so the lab runs **with no one in the room**.

### The three tracks

Students move through three kinds of robots, from beginner to advanced:

| Track | Level | Stations | What's at each station | What students learn |
|---|---|---|---|---|
| **Maze Robot** | Entry | 5 | A Makeblock mBot2 | Motor control, sensors, line following, obstacle avoidance |
| **Robotic Arm** | Intermediate | 2 | Two 6-axis SO-ARM101 arms (one leader, one follower) and a depth camera | Pick-and-place, inverse kinematics, leader/follower imitation learning |
| **Self-Driving Vehicle** | Advanced | 3 | A self-built 1/10 scale RC truck with a Jetson Orin Nano Super, 360° LiDAR, a camera and wireless charging | SLAM navigation and deep-learning visual driving through an obstacle course |

Students choose a track, and the system gives them any free station in it.

### How the repos fit together

| Repo | Role |
|---|---|
| [`lab-web`](https://github.com/ieee-chicago-epics/lab-web) | The website students, teachers and admins use |
| [`lab-server`](https://github.com/ieee-chicago-epics/lab-server) | The backend: sign-in, sessions, code checks, station control, health and alerts |
| [`lab-station`](https://github.com/ieee-chicago-epics/lab-station) | Runs on each robot's computer: runs student code safely, drives the robot and resets it |
| [`lab-sdk`](https://github.com/ieee-chicago-epics/lab-sdk) | The Python library students use to control the robots |

```
 Student browser ──▶ lab-web ──▶ lab-server ──▶ lab-station (one per robot) ──▶ Robot
                                                  runs student code that uses lab-sdk
```

### Design rules

- **No human in the room.** Every station resets its robot and its surroundings, recharges, checks itself and recovers from crashes on its own. A person is only called when automatic recovery fails.
- **A reset isn't done until it's verified.** A station is only offered to the next student after a camera check confirms everything is back at the start.
- **Safety is enforced on the robot side.** Student code can only *ask* the robot to move. A trusted driver on the station enforces speed, position and time limits.
- **Every run starts clean.** Student code runs in a fresh, locked-down container that is deleted afterwards.
- **Every failure has a fallback:** take the station out of service safely and alert someone.

The first milestone builds the full loop on the Robotic Arm, using a mock station until the hardware is ready. The Maze Robot and the Self-Driving Vehicle follow.

---

## Where this fits

```
 ┌────────────┐     HTTPS + WebSocket     ┌──────────────┐    Station API    ┌──────────────┐
 │  lab-web   │ ────────────────────────▶ │  lab-server  │ ────────────────▶ │ lab-station  │ ──▶ Robot
 │ (browser)  │ ◀──── output, status ──── │  (backend)   │ ◀──── events ──── │ (per robot)  │
 └────────────┘                           └──────────────┘                   └──────────────┘
       ▲                                                                            │
       └──────────────────────── live video (WebRTC) ───────────────────────────────┘
```

- This app runs **in the student's browser**. It's served as static files from the lab server.
- It talks **only to `lab-server`**. It never talks to robots or stations directly.
- Students write code using the functions from [`lab-sdk`](https://github.com/ieee-chicago-epics/lab-sdk).

---

## The finished repo

When everything is built, `lab-web` is the one website for the lab. It works on a Chromebook (1366×768) in Chrome with nothing to install, and has these parts:

- **Sign-in:** "Sign in with Google" with a school account.
- **Choosing a robot:** the three tracks (Maze Robot, Robotic Arm, Self-Driving Vehicle) with their level and whether a robot is free. Students can join now or book a time slot from a calendar.
- **Student page**, used for the whole session:
  - **Code editor** (Monaco) with Python highlighting, starter templates, SDK autocomplete and a help panel for SDK functions.
  - **Run, Stop and Reset robot** buttons that are only enabled when they can be used.
  - **Output panel** with live program output, plus code errors shown clearly with line numbers.
  - **Live video** of the robot (WebRTC).
  - **Sensor dashboard** with charts of joint angles, distances, LiDAR readings and similar.
  - **Session bar** with the track, the robot's live status and a countdown timer.
  - **Session ended screen** that stops editing and offers to download the code.
  - Reconnects on its own if the connection drops, without losing the student's view.
- **Saved projects and run history,** so students can pick up where they left off.
- **Teacher view:** class lists, bookings and student progress.
- **Admin view:** every station's health and status, with remote reset and power-cycle.

---

## What to build

### Milestone 1: first full loop

| # | Feature | Details |
|---|---|---|
| 1 | **Sign-in page** | "Sign in with Google" button. Redirects to the backend's sign-in flow. |
| 2 | **Student page layout** | Four areas: code editor, live video, output panel, session bar (timer + status). |
| 3 | **Code editor** | Monaco Editor (the editor used in VS Code) with Python syntax highlighting and a starter template. |
| 4 | **Run / Stop buttons** | Run sends the code to the backend; Stop cancels a running program. Disable buttons when they can't be used. |
| 5 | **Output panel** | Shows `print` output and errors live, as they arrive over the WebSocket. Clear it on each new run. |
| 6 | **Validation errors** | If the backend rejects code (syntax error, blocked import), show the message clearly, with the line number. |
| 7 | **Live video panel** | Plays the station's camera stream (WebRTC). Use a test stream until real cameras exist. |
| 8 | **Session bar** | Countdown timer for the session, track name and station status (Available, Running, Resetting, Needs attention). |
| 9 | **Reset robot button** | Asks the backend to send the robot back to its home position. |
| 10 | **Session ended screen** | When time runs out: stop editing, show "Session ended", offer to download the code. |

### Later

- SDK help panel and autocomplete for SDK functions
- Sensor dashboard (charts of joint angles, distances and similar readings)
- Booking calendar for time slots across schools
- Teacher view (class list, student progress)
- Admin view (station health, remote reset and power-cycle)
- Saved projects and run history

---

## Tech stack

| Tech | Used for |
|---|---|
| **React + TypeScript** | The UI |
| **Vite** | Dev server and build tool |
| **Monaco Editor** (`@monaco-editor/react`) | Code editor |
| **WebSocket** (browser built-in) | Live output, status and timer updates from the backend |
| **WebRTC / WHEP player** | Live video from the lab's video server (MediaMTX) |
| **CSS modules or Tailwind** | Styling (decide as a team) |

Must work well on a **Chromebook screen (1366×768)** in Chrome. No installs on the student's machine.

---

## Talking to the backend

The full API is defined in the [`lab-server`](https://github.com/ieee-chicago-epics/lab-server) README. This app uses:

| Call | Purpose |
|---|---|
| `GET /auth/login` | Start Google sign-in |
| `GET /me` | Who is signed in |
| `GET /tracks` | The three tracks and whether each has a free robot |
| `POST /sessions` | Join a track `{track_id}`; returns the station, track name, session end time, video URL |
| `POST /sessions/{id}/runs` | Submit code to run |
| `POST /runs/{id}/stop` | Stop a running program |
| `POST /sessions/{id}/reset-robot` | Send the robot home |
| `WS /sessions/{id}/stream` | Live events: output, errors, run started/ended, station status, timer |

In development, `npm run dev` forwards every request under `/api` to the backend at `http://localhost:8000` (see `vite.config.ts`), so `/api/tracks` reaches `GET /tracks`. Start `lab-server` first (see its README). To use a backend somewhere else, run `API_URL=http://other-host:8000 npm run dev`.

The API client lives in `src/api/client.ts`.

---

## Suggested structure

```
lab-web/
├── src/
│   ├── pages/          StudentPage, StudentWorkspace (later: SignIn, SessionEnded)
│   ├── components/     JoinTrack, CodeEditor, OutputPanel, VideoPanel, SessionBar, RunControls
│   ├── api/            REST calls + WebSocket client (and a mock version)
│   ├── types/          Shared TypeScript types matching the backend API
│   └── main.tsx
├── public/
├── package.json
└── README.md
```

---

## Getting started

### Prerequisites

- **Node.js LTS** (version 22 or newer; Vite requires `^20.19.0` or `>=22.12.0`). Download it from [nodejs.org](https://nodejs.org/) and check with `node -v`.
- **Git**

### Set up and run

```bash
git clone https://github.com/ieee-chicago-epics/lab-web.git
cd lab-web
npm install
npm run dev
```

`npm run dev` starts the Vite dev server and prints a local address (usually <http://localhost:5173>). Open it in Chrome; you should see the three tracks to join. Start `lab-server` first, or the tracks can't load. The page reloads automatically when you edit a file.

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Type-checks and builds the app into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run lint` | Runs the linter |

### Mock or real backend

Run and Stop use a **mock API** by default (code containing `oops` gives a syntax error on that line; anything else prints `hello` after a second). To use the real backend instead:

```bash
VITE_USE_MOCK=false npm run dev
```

The web app doesn't listen to the backend's live stream (`WS /sessions/{id}/stream`) yet, so with the real backend no output appears and a run stays "running" until you press Stop.

---

## Ground rules

- All changes go through a **pull request** and are reviewed before merging.
- Keep PRs small: one feature or fix each.
- **Never commit secrets** (API keys, passwords, tokens). This repo is public.
- If the backend API needs to change, agree on it first and update the `lab-server` README.
