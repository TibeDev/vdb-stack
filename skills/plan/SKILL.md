---
name: plan
description: Turn an idea for a feature or project into a researched, technically grounded implementation plan, save it under the project root plans directory, and optionally launch a separate coding agent to implement it.
---

# Plan a feature or project

Use this skill when the user describes an idea, feature, product, or project and wants help determining feasibility, architecture, tools, technology choices, risks, and an implementation approach before coding.

Planning is the task. Do not begin implementing the feature in this skill.

## 1. Understand the request

1. Read the user's description and inspect the repository, existing architecture, conventions, dependencies, and relevant code before proposing a solution.
2. Separate confirmed requirements from assumptions.
3. Identify missing information that could materially change the architecture, scope, feasibility, or implementation.
4. If clarification is necessary, ask through the agent's native structured question UI, prompt tool, or popup. Do not put a list of questions in an ordinary assistant response when a structured question interface is available.
5. Ask focused questions in small groups. Every question must include an option equivalent to "I don't know" or "Choose for me". When the user selects it, investigate and recommend a reasonable answer.
6. Do not ask questions whose answers can be established by inspecting the repository or researching reliable sources. Make and label reasonable assumptions when a decision is low-risk.
7. If the current agent has no structured question/popup capability, state that limitation and use the least disruptive available clarification method. Do not pretend a popup was displayed.

## 2. Research and assess feasibility

Research enough to make the plan actionable. Use current primary documentation for tools, APIs, frameworks, and services when their capabilities or constraints may have changed.

Cover the relevant items:

- Whether the requested outcome is feasible, and what cannot be achieved as described.
- Recommended architecture and how it fits the existing project.
- Recommended language, framework, libraries, services, infrastructure, and development tools.
- Alternatives and why the recommended choices are preferable.
- Required integrations, data flows, APIs, permissions, and external dependencies.
- Implementation stages and dependencies between them.
- Technical risks, edge cases, failure modes, security, privacy, performance, scalability, and operational costs where relevant.
- Testing strategy and measurable acceptance criteria.
- Open questions, assumptions, and decisions the user must make.

Do not add irrelevant sections just to fill a template. Distinguish verified facts from assumptions and recommendations. Cite external sources in the plan when research materially informs a technical decision.

## 3. Produce the plan

The plan must be specific enough that another coding agent can implement it without having to rediscover the architecture or reinterpret the user's goal.

Include:

- Goal and intended user-visible behavior.
- Scope and explicit non-goals.
- Requirements and acceptance criteria.
- Current-project findings relevant to the change.
- Proposed architecture and technology choices, with reasons.
- Data model, interfaces, integrations, and important flows where applicable.
- Ordered implementation phases with concrete tasks.
- Risks, edge cases, and mitigations.
- Test and verification plan.
- Assumptions and unresolved decisions.

Do not implement the feature while writing the plan.

## 4. Save the plan

1. Create a `plans/` directory at the repository root if it does not exist.
2. Save the plan as a descriptive Markdown file, for example `plans/<feature-slug>.md`.
3. Do not overwrite an existing plan. Choose a distinct descriptive filename if the target already exists.
4. Confirm the file exists and that it contains the complete plan.
5. Before presenting the plan or its summary, explicitly invoke `/unslop` and apply it to the plan's explanatory prose. Preserve technical precision, code identifiers, commands, and citations. Do not rewrite technical details in a way that changes their meaning.
6. `full-dev` owns checking and globally installing the pstack `unslop` dependency. Do not duplicate its installation procedure here.

## 5. Offer implementation in a separate CLI session

After the plan is saved, ask whether the user wants a separate agent session to implement it. Use the agent's structured question/prompt UI, not an ordinary conversational question when a popup is available.

Offer:
- Start a new session using OpenCode, if its CLI is installed.
- Start a new session using another detected and supported coding-agent CLI.
- Do not start implementation yet.

If the user chooses a CLI:

1. Check that the selected CLI is installed and inspect its help or documented invocation syntax. Do not guess command-line flags.
2. Start a separate CLI process/session in the repository root and pass it the absolute path to the saved plan.
3. The implementation prompt must tell the new agent to read and follow the `full-dev` skill before changing anything. It must explicitly require `/ultracave`, `ponytail` at maximum capability, and the `build-and-stop` workflow through `full-dev`.
4. Tell the implementation agent to treat the saved plan as the specification, inspect the repository, follow existing conventions, and ask about material conflicts between the plan and the current codebase.
5. Do not implement the feature in the planning session as a substitute for the separate agent.
6. If the selected CLI cannot be launched from the available environment, report the exact limitation and provide the command the user can run. Do not claim a session was started unless it was actually launched.

## Output

Give the saved plan path and a concise summary of the key decisions. Then present the separate-session launch choice through the structured UI. Do not repeat the entire plan in the response unless the user asks for it.
