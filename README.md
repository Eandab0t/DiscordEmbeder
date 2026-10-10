# DiscordEmbeder

<p align="center">
  <strong>Build better Discord messages, visually.</strong><br />
  A drag-and-drop editor for Discord Components V2 — no bot token or backend needed.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vite-React-646CFF?logo=vite&logoColor=white" alt="Built with Vite and React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <a href="https://github.com/Eandab0t/DiscordEmbeder/actions/workflows/ci.yml"><img src="https://github.com/Eandab0t/DiscordEmbeder/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT license" /></a>
</p>

Discord's newer message layouts are powerful, but their component rules can be a
little fiddly. DiscordEmbeder gives you a canvas to arrange components, a live
preview to see how the message comes together, and code exports you can use in
your project.

## Make a message, your way

```mermaid
flowchart LR
    A["✨ Start with a template<br/>or a blank canvas"] --> B["🧩 Arrange components<br/>in legal slots"]
    B --> C["👀 Preview and validate<br/>as you go"]
    C --> D["📦 Export code<br/>or send a test"]
```

## What you can do

| ✨ Build | 👀 Preview | 📦 Export & manage |
| --- | --- | --- |
| Drag components into nested layouts; invalid drop targets are clearly rejected. | See a Discord-style dark message preview with markdown, buttons, selects, galleries, mentions, spoilers, and more. | Export as Components V2 JSON, discord.js, discord.py, or cURL. |
| Choose **Simple** mode for a guided starting point, or **Advanced** mode for the full component palette. | Get live feedback for Discord's component limits and requirements, including duplicate IDs and invalid nesting. | Import JSON with helpful path-specific validation errors. |
| Start from one of 10 templates, then customize it or save your own. | Set the bot identity shown in your preview. | Save and load project files; undo and redo edits. |
| Edit component fields in the inspector, including text, styles, URLs, emojis, options, media, and container appearance. | — | Keep named webhook presets in your browser and resend a design with a click. |

### A few useful details

- **The editor follows Discord's layout rules.** Drop targets and validation use
  the same component nesting rules, so an invalid layout is caught before
  export.
- **Exports are ready to take into your project.** The discord.js and discord.py
  exporters generate builder-based code, and JSON preserves the Components V2
  payload.
- **Your work stays local.** Projects and autosaves are stored in your browser
  unless you export or download them. There is no app backend and no bot token
  required.
- **Test sends are optional.** If you choose to send a test, the browser posts
  directly to the webhook URL you provide. Treat that URL like a secret.

## Try it locally

You'll need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5188`).

```bash
npm run build      # type-check, build, and create a self-contained dist/index.html
npm test           # run the test suite
```

The production build is a **single self-contained `dist/index.html`**. You can
copy it elsewhere and open it directly in a browser; it does not need a server.

## For contributors

The main pieces are intentionally straightforward:

```text
src/
  model/          # Components V2 schema, tree, defaults
  store/          # Editor state, history, and browser autosave
  validation/     # Drop rules and message validation
  exporters/      # JSON, discord.js, discord.py, and cURL
  import/         # JSON parsing and schema validation
  templates/      # Starter message layouts
  components/     # Palette, canvas, inspector, preview, and controls
```

The schema in `src/model/discord-components-v2-schema.ts` is the source of
truth for payload types. Component nesting rules live in `ALLOWED_CHILDREN`;
exporters are pure functions, so adding an output format does not require
changing the editor UI.

## License

[MIT](./LICENSE) © Ean da b0t
