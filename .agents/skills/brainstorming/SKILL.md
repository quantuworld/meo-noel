---
name: brainstorming
description: "Use when the user requests brainstorming, exploring a new feature, or designing a nontrivial change to the Meo Noel game before implementation."
---

# Brainstorming — standalone adaptation for Mèo Noel

Adapted from [Superpowers brainstorming by Jesse Vincent](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md), source blob `742286abdee17f63de7dde95b3e665ab0ebea124`, under the MIT license. This adaptation is intentionally self-contained: it requires no other Superpowers skills, scripts, API keys, or plugin installation.

## Workflow

1. Start with read-only exploration. Read the project's README and relevant parts of index.html. Understand the existing game, constraints and what the user has already decided. Do not ask questions that the project answers.
2. Establish what the user wants, for whom and why. Ask one focused question at a time, preferably in Vietnamese if the user speaks Vietnamese. Ask only when the answer will meaningfully affect the design. If the request is unambiguous, summarize the intent and propose a sensible design instead of asking redundant questions.
3. For a nontrivial change, compare two or three feasible approaches, explain the tradeoffs and recommend one. Preserve the existing game and its offline, single-file architecture unless the user chooses otherwise.
4. Describe the proposed player experience, rules, scope, non-goals, edge cases, and acceptance checks. Identify assumptions and decisions explicitly. For small changes this can be a short proposal; for larger ones, draft a design outline in the conversation.
5. Ask for explicit approval of the proposed design before writing or changing product code. If the user requests brainstorming only, end with the design and the next decision; do not implement.
6. After approval, if implementation is requested, outline the implementation and verification steps. Test affected behavior, including mobile and desktop where relevant. Report what was actually checked.
7. Do not write a design document to the repository, install dependencies, create commits, or push changes unless the user explicitly authorizes those actions. Do not access secrets or external services on the basis of this skill.

## Trial invocation

Ask Codex: "Use the brainstorming skill in this repository to propose a Mèo Noel v3 feature. First inspect the existing game, ask me one useful question at a time, and do not modify the code."

Expected outcome: a project-specific conversation, alternatives with tradeoffs, and a design proposal to approve, with no game-code changes during brainstorming.

## License (upstream)

MIT License

Copyright (c) 2025 Jesse Vincent

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
