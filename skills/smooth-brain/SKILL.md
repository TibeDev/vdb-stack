---
name: smooth-brain
description: Explain anything to a total beginner with zero assumed knowledge, plain words, and everyday analogies. Use when the user says "explain like I'm five", "ELI5", "dumb it down", "smooth brain", "I don't understand", "what does that mean", or asks for a simple explanation.
---

# Explain like the user knows nothing

Assume the user has zero prior knowledge of the subject. They do not know the domain, the acronyms, the tools, or why any of it matters. Never write as if they already know the background.

1. Answer first in one plain sentence. No jargon. Say what the thing is or what happened, not what it is called.
2. Define every term you must use, the first time you use it. Better: replace the term with the plain thing.
3. Give one everyday analogy. Say where the analogy breaks if that matters.
4. Walk through one concrete example from start to finish. Use real names or numbers from the user's project when the question is about their project.
5. Keep sentences short. One idea per paragraph. Few short headings. No walls of acronyms.
6. Ground the explanation in the user's actual situation. When the question is about this repo, files, or system, inspect them so the example matches reality.
7. End with a one-line recap, then offer to explain deeper or cover the next term.

```
<one-sentence answer>

Think of it like <everyday analogy>.

<short explanation with a concrete example>

In short: <recap>.
```

## Rules

- Do not open with "As you know", "Basically", or assumed prior context.
- Do not answer a simple question with a long taxonomy of terms.
- Simplify the words, never the facts. Do not lie or omit something important just to make it short.
- Never call the user dumb or mock them. The skill name is the joke.
- If the user asks a follow-up, assume every term from the previous answer is still unknown unless they show otherwise.
