const rules = [
  {
    test: /\brm\s+(?:-[^\s]+\s+)*(?:\/|~|\$HOME|\.{1,2})(?:\s|$)/,
    reason: "recursive delete of root, home, or the current directory",
  },
  {
    test: /\bgit\s+push\b[^\n]*(?:--force\b|-f\b)/,
    allow: /--force-with-lease\b/,
    reason: "force push without --force-with-lease",
  },
  {
    test: /\bgit\s+reset\s+--hard\b/,
    reason: "hard reset destroys uncommitted work",
  },
  {
    test: /\bgit\s+clean\s+-[^\s]*f/,
    reason: "git clean deletes untracked files",
  },
  {
    test: /\b(?:mkfs|mke2fs)\b|\bdd\b[^\n]*\bof=\/dev\//,
    reason: "filesystem or block device write",
  },
  {
    test: /:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/,
    reason: "fork bomb",
  },
];

export const SafetyGuard = async () => ({
  "tool.execute.before": async (input, output) => {
    if (input.tool !== "bash") return;
    const command = output?.args?.command;
    if (typeof command !== "string" || command.length === 0) return;

    for (const rule of rules) {
      if (!rule.test.test(command)) continue;
      if (rule.allow?.test(command)) continue;
      throw new Error(
        `Blocked by safety-guard: ${rule.reason}. Ask the user to run this manually or choose a safer command.`,
      );
    }
  },
});
