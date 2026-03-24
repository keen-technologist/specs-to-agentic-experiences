# From Specs to Agentic Experiences — Talk Script Final

> **Format:** Pre-recorded screen capture + external video clips, with live voiceover.
> - **[SCREEN]** — what's visible / what you do on screen
> - **[VIDEO]** — cue an external video clip
> - **[SAY]** — voiceover narrative

---

## PART 1: THE LANDSCAPE — Videos First (0:00 – 3:30)

> Goal: Show the audience four things the industry is converging on,
> then promise you'll demonstrate all of them in a single app.

---

### 1.1 Opening Hook (0:00 – 0:20)

**[SCREEN]** Title slide or blank. Just your voice.

**[SAY]**
"Before I show you what we built, I want to show you four things that are happening in the industry right now — because our app touches all of them."

---

### 1.2 Stitch — Design as a Spec (0:20 – 1:00)

**[VIDEO]** Play the **Stitch video** (~35s). https://x.com/stitchbygoogle/status/2034332847893574080

**[SAY]** *(over or right after the video)*
"This is Google Stitch — a vibe-design platform where you describe an app in natural language and get high-fidelity screens on an AI-native canvas. But the real output isn't the pixels. It's a *design spec* — a machine-readable file that captures the principles behind the design. Typography, color system, layout rules. That spec becomes the source of truth for everything downstream."

---

### 1.3 A2UI — Agents Composing UI (1:00 – 1:45)

**[VIDEO]** Play the **A2UI landscape architect demo** (~35s). https://storage.googleapis.com/gweb-developer-goog-blog-assets/original_videos/landscape-architect-demo.mp4

**[SAY]** *(over or right after the video)*
"This is A2UI — an open standard from Google for agent-driven interfaces. Here an agent analyzes a photo, then *streams* UI components — sliders, previews, custom forms — directly to the client. The agent describes *what* to render. The client decides *how*. It's declarative, it's safe, and it works across trust boundaries."

---

### 1.4 Gemini Dynamic View — Generative UI (1:45 – 2:25)

**[VIDEO]** Play the **Gemini Dynamic View video** (~35s). https://youtu.be/_sh7PdH4uOs

**[SAY]** *(over or right after the video)*
"Gemini's Dynamic View takes it further. No component catalog at all — the model generates HTML, CSS, and JavaScript in real time. Every response is a bespoke mini-app. Interactive dashboards, visual planners, galleries — whatever the prompt demands."

---

### 1.5 Dynamic OS — The Endgame (2:25 – 3:05)

**[VIDEO]** Play the **Dynamic OS / Neural OS video** (~35s). https://developers.googleblog.com/simulating-a-neural-operating-system-with-gemini-2-5-flash-lite/

**[SAY]** *(over or right after the video)*
"And here's where it's all heading. A neural operating system — every screen generated on the fly by the model. No static file system. The environment rebuilds itself with every click. A 'UI constitution' keeps it visually consistent — same concept as that design spec from Stitch."

---

### 1.6 The Bridge (3:05 – 3:30)

**[SCREEN]** Your app's home page (`/`) appears.

**[SAY]**
"Now I'll demo an app I built that exercises some of these concepts — and how they fit into the specs-to-experiences story."

---

## PART 2: THE APP — Specs Layer (3:30 – 5:30)

> Goal: Walk through how specs accumulate — from design foundations,
> through component catalogs, to pre-built views — each layer building on the last.

---

### 2.1 Foundations — Design Specs via Stitch (3:30 – 4:15)

**[SCREEN]** Click into the **Foundations** tab. Show the design spec artifacts.

**[SAY]**
"First, we lay down the foundations. I'll start with Stitch. For this site, I used Stitch to generate *foundation design specs* — the color system, typography scale, spacing rules, surface hierarchy. I also generated *design specs for our component catalog* that we'll use on this site for dynamic UX.

These aren't just visual guidelines. They're machine-readable specs that agents and code generators can consume directly."

---

### 2.2 Component Catalog — Specs Generating Code (4:15 – 4:45)

**[SCREEN]** Scroll to the component catalog section. Live component previews render — risk metric cards, CFO summary, stat cards.

**[SAY]**
"Based on those design specs — plus other dev-time specs like best practices, accessibility, and security constraints — I generated a component catalog. Twenty-four typed React components. Banking widgets, layout primitives, interactive controls.

Now my spec layer *accumulates*. It becomes the design, the best practices, *and* the component catalog. Each layer feeds the next."

---

### 2.3 Pre-built Views — The Next Spec Layer (4:45 – 5:30)

**[SCREEN]** Show a pre-built view example — the cash flow forecast or transaction review screen.

**[SAY]**
"Based on this accumulated spec layer, I generate my next layer — pre-built views. We still have pre-built views in the new paradigms. But they'll be increasingly simplified — focused on *review and approval* rather than capturing complex workflows. The complex stuff? That's what the agent handles at runtime.

So that's the spec stack: design foundations, component catalog, pre-built views. Now let's see how the agent *uses* these specs to create runtime experiences."

---

## PART 3: RUNTIME — Agent-Powered Experiences (5:30 – 7:30)

> Goal: Show three modes of runtime experience, each consuming a different layer
> of the spec stack with increasing agent autonomy.

---

### 3.1 Pre-built Mode — Agent as Router (5:30 – 6:00)

**[SCREEN]** Navigate to the pre-built mode. Chat with the agent: *"Show me the cash flow forecast."* A pre-built view launches.

**[SAY]**
"First mode — pre-built. The agent uses pre-built views as its spec and *chooses* which view to launch with what parameters. It's a concierge — it routes to the right experience based on context. Lowest trust, highest safety."

---

### 3.2 Composability Mode — Catalog as Runtime Spec (6:00 – 6:45)

**[SCREEN]** Navigate to the composed mode. Type: *"Show me all flagged transactions with their risk scores."* The UI populates with composed components.

**[SAY]**
"Second mode — composability. Remember the catalog we created? These components now serve as the *spec for the agent at runtime*. The agent composes them into in-context, personalized experiences. It picks components, arranges them, binds data — all dynamically. The catalog is both the building block *and* the security boundary. If it's not in the catalog, it doesn't render."

---

### 3.3 Generated Mode — Dynamic View Style (6:45 – 7:30)

**[SCREEN]** Navigate to generative mode. Type: *"Create a risk heatmap of flagged transactions by country and risk score."* A styled visualization renders.

**[SAY]**
"Third mode — generated. This captures the Dynamic View type of interactions we saw earlier. Very flexible, but still grounded in our design spec. The agent generates standard HTML, CSS, and JavaScript at runtime. Here are some interactive views I generated with this mode.

If you've used Claude's Artifacts feature, it relies on a similar methodology. Maximum creative freedom — but the design tokens from our foundation spec keep everything on brand."

**[SCREEN]** Optionally show another generated view — a timeline or chart.

---

## PART 4: INTEROP — Specs Crossing Boundaries (7:30 – 8:30)

> Goal: Show specs traveling in and out — MCP for inbound integration,
> declarative specs for outbound partner rendering.

---

### 4.1 Inbound — MCP Apps (7:30 – 8:00)

**[SCREEN]** Navigate to **MCP Apps**. Type: *"Analyze fraud for TXN-003."* Interactive fraud report renders inline.

**[SAY]**
"Now the interop layer. We've been building MCP apps to embed in third parties like ChatGPT. But we also need to adopt these as integration standards into *our own* agents and experiences. Here we're integrating an external capability into this agent via MCP Apps. This could become the prevalent model of integration with third parties going forward — into our products, agents, and experiences."

---

### 4.2 Outbound — Partner Rendering (8:00 – 8:30)

**[SCREEN]** Navigate to **Third Party**. Click **"Discover Agent Card"** — JSON appears. Click **"Request Transaction Review"** — partner panel renders.

**[SAY]**
"And an outbound example. The same composition spec — the same declarative spec we showed for in-house dynamic composition — we've shipped out to a partner. Now that same spec renders into the *partner's* design system. The internal agent did not have to change. One spec, multiple renderings, across organizational boundaries."

---

## PART 5: CLOSING (8:30 – 9:00)

**[SCREEN]** Navigate back to the home page (`/`).

**[SAY]**
"So — everything we saw in those four videos, we demonstrated in one app.

Specs accumulate: design foundations, component catalogs, pre-built views. Agents consume those specs at multiple levels — routing to views, composing from catalogs, generating from scratch. And those specs travel across boundaries through MCP and declarative interop.

There are other things we didn't cover in this demo — like adding readability and interactivity by agents to existing experiences. But interop protocols like WebMCP can power internal and external agents likewise.

That's specs to agentic experiences."

---

## TIMING SUMMARY

| # | Section | Duration | Running |
|---|---|---|---|
| — | **PART 1: VIDEOS** | | |
| 1.1 | Opening hook | 0:20 | 0:20 |
| 1.2 | Stitch video + narration | 0:40 | 1:00 |
| 1.3 | A2UI video + narration | 0:45 | 1:45 |
| 1.4 | Dynamic View video + narration | 0:40 | 2:25 |
| 1.5 | Dynamic OS video + narration | 0:40 | 3:05 |
| 1.6 | Bridge to app | 0:25 | 3:30 |
| — | **PART 2: SPECS LAYER** | | |
| 2.1 | Foundations — design specs via Stitch | 0:45 | 4:15 |
| 2.2 | Component catalog — specs generating code | 0:30 | 4:45 |
| 2.3 | Pre-built views — next spec layer | 0:45 | 5:30 |
| — | **PART 3: RUNTIME** | | |
| 3.1 | Pre-built mode — agent as router | 0:30 | 6:00 |
| 3.2 | Composability — catalog as runtime spec | 0:45 | 6:45 |
| 3.3 | Generated — dynamic view style | 0:45 | 7:30 |
| — | **PART 4: INTEROP** | | |
| 4.1 | Inbound — MCP apps | 0:30 | 8:00 |
| 4.2 | Outbound — partner rendering | 0:30 | 8:30 |
| — | **PART 5: CLOSING** | | |
| 5 | Closing | 0:30 | **9:00** |

---

## RECORDING TIPS

1. **Videos first, app second** — record the app demo as one continuous take. Edit the videos in before it during post.
2. **Pre-type all chat prompts** in a notes app. Paste, don't type — saves 10–15s per interaction.
3. **Spec accumulation** — pause briefly when making the "specs accumulate" point in 2.2. It's the conceptual backbone of the talk.
4. **Generative UX** — let the visualization fully render before narrating. The visual sells itself.
5. **Transitions** — hold 1–2 seconds on each new page before acting.
6. **Partner rendering (4.2)** — zoom browser to ~125% so the JSON agent card is legible.
7. **Bridge moment (1.6)** — this is where you pivot from "the industry" to "our app." Deliver it with energy. It's the turn.
8. **Closing arc** — the three-beat rhythm matters: "specs accumulate, agents consume, specs travel." Land each beat.

---

## VIDEO SOURCES

- Stitch: https://x.com/stitchbygoogle/status/2034332847893574080
- A2UI Demo: https://storage.googleapis.com/gweb-developer-goog-blog-assets/original_videos/landscape-architect-demo.mp4
- Gemini Dynamic View: https://youtu.be/_sh7PdH4uOs
- Dynamic OS Blog: https://developers.googleblog.com/simulating-a-neural-operating-system-with-gemini-2-5-flash-lite/

---

## NARRATIVE ARC

```
SPECS ACCUMULATE          AGENTS CONSUME           SPECS TRAVEL
─────────────────    ─────────────────────    ──────────────────
Design foundations   Pre-built: route         Inbound: MCP apps
       ↓             Composed: catalog            ↓
Component catalog    Generated: freeform     Outbound: partner
       ↓                                     rendering
Pre-built views
```
