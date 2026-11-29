# AGENTS.md

## Project

Guess the Number is a TypeScript terminal game that runs with Bun. The computer picks a secret number from 1 to the player's chosen maximum, which defaults to 10. After each incorrect guess, the game prints `Higher` or `Lower`. The score is the negative number of wrong guesses. A first-guess win scores 0.

- `index.ts` contains the whole game, including terminal styling, leaderboard storage, input, and the game loop.
- `package.json` defines the ES module and the `start` script.
- `leaderboard.json` stores `{ name, bestScore, gamesPlayed, lastPlayed }` rows and begins with sample data. Playing can update it.
- `README.md` explains how to run and play the game.

## Commands and code conventions

- Run from this directory with `bun start` or `bun run index.ts`.
- Verify changes by playing a few rounds, including invalid guesses, quitting, and piping multiple lines into stdin.
- Use double quotes, two-space indentation, trailing commas in multiline literals, and section comments in the existing style.
- Keep the game in one TypeScript file without package dependencies. Prefer Bun and Node built-ins. Keep the terminal messages in English.
- Send styled text through `style`. Disable styling when stdout is not a TTY or `NO_COLOR` is set.

## Behavior to preserve

- Higher scores rank first. Ties sort by name.
- Match player names case-insensitively for greetings and score updates.
- Record games with at least one valid guess, including games ended early.
- Show the first 10 ranks and, if needed, the current player's row below a separator.
- Buffer input so that pasted and piped lines survive between prompts.
- Start with an empty leaderboard when the file is missing or unreadable.
- Keep the guess limits, default maximum, leaderboard size, and display width as named constants.
- Let the game update `leaderboard.json` during play. Edit it by hand only when requested. After testing, review the diff for accidental sample data changes.

Follow the repository-wide GitHub workflow in [AGENTS.md](../../AGENTS.md). In bug reports for this game, include the Bun version and operating system.
