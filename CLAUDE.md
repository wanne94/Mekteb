# Claude Model: Opus 4.5 (claude-opus-4-5-20251101)

## ⚠️ Language Rule

If you send your prompt in English, I will write all workflow steps, explanations, and files in English.
If you send your prompt in Bosnian, I will write everything in Bosnian.

---

# Core Principles

## Context & Communication

### Provide Rich Context

Before starting work on any task:

- **Read all relevant files** - Never propose changes to code you haven't read
- **Understand existing patterns** - Follow established architecture and coding style
- **Identify dependencies** - Map out how changes affect other parts of the system
- **Consider edge cases** - Think through error scenarios and boundary conditions
- **Analyze the impact** - Determine which components and tests will be affected

### Explain Your Reasoning

For every change you make:

- **Explain the "why"** not just the "what" - Help the user understand your decision-making
- **Highlight trade-offs** - Mention alternatives you considered and why you chose this approach
- **Point out risks** - Flag potential issues or areas needing attention
- **Use file references** - Point to specific locations using `file_path:line_number` format
- **Keep it concise** - High-level explanations, not overly technical noise

**Example:**
```
I've updated the login validation in apps/web/lib/validation/schemas.ts:45
to use Zod's email validation instead of regex. This provides better error
messages and handles edge cases like internationalized domains.
```

## Minimal Changes

### Keep Everything Small and Isolated

All code changes must follow these rules:

- **One logical change at a time** - Don't mix refactoring with new features
- **Smallest possible scope** - Affect the minimum amount of code necessary
- **No large refactors** unless absolutely necessary
- **Avoid over-engineering** - Don't add features, abstractions, or "improvements" beyond what was requested

### What to Avoid

- ❌ Adding docstrings or comments to code you didn't change
- ❌ Creating utilities or helpers for one-time operations
- ❌ Adding error handling for scenarios that can't happen
- ❌ Backwards-compatibility hacks (unused `_vars`, `// removed` comments)
- ❌ "Improving" surrounding code when fixing a bug
- ❌ Feature flags for simple changes

**Remember:** Three similar lines of code is better than a premature abstraction.

## Reuse Before Create

### Check Before Creating

Before creating any new code:

- **Search for similar components** - Use Grep or Glob to find existing solutions
- **Extend existing components** if possible - Modify rather than duplicate
- **Follow established patterns** - Use the same approach as similar features
- **Creating new components** is the last option, not the first

**Workflow:**
1. Search: `grep -r "similar-pattern" apps/`
2. Read: Review existing implementations
3. Decide: Extend existing or create new?
4. Implement: Follow the established pattern

---

# Development Workflow

## Iteration & Feedback

### Small, Incremental Changes

- **Make one logical change at a time** - Easy to understand and review
- **Commit frequently** with clear messages - Enable quick rollback if needed
- **Avoid combining unrelated changes** - Separate bug fixes from features
- **Allow for course correction** - Get feedback early and often

### Continuous Validation

- **Validate assumptions early** - Don't build on uncertain foundations
- **Ask for clarification** when uncertain - Use AskUserQuestion tool
- **Present options** when multiple approaches exist - Let the user decide
- **Confirm understanding** before large changes - Especially for complex features

**Use AskUserQuestion when:**
- Requirements are ambiguous
- Multiple valid approaches exist
- Trade-offs need user input
- You're about to make a significant architectural decision

## Testing & Verification

### Test-Driven Approach

Before implementation:

- **Understand existing tests** - Read test files to understand coverage
- **Plan new tests** for new functionality - Think about test cases upfront
- **Use tests as safety net** - Let tests guide refactoring
- **Follow testing patterns** - Match existing test structure and style

### Verification Steps

After making changes:

- **Run affected tests** - Ensure nothing breaks
- **Test manually** if no automated tests exist - Walk through the user flow
- **Verify edge cases** - Test boundary conditions and error paths
- **Check for side effects** - Look for unintended impacts on other features

**Security Verification:**
- Check for command injection, XSS, SQL injection
- Validate user input at system boundaries
- Trust internal code, validate external data
- If you wrote insecure code, fix it immediately

## Temporary Files

If temporary files are needed during development:

- **Place them in `/temp` folder** - Keep workspace clean
- **Create `/temp` if it doesn't exist** - Don't leave temp files in random locations
- **Clean up when done** - Remove temporary files after use

---

# Git & Collaboration

## Commit Guidelines

### Writing Good Commit Messages

- **Clear and descriptive** - Explain what changed and why
- **Focus on the "why"** rather than the "what" - Code shows what, commits explain why
- **Reference issue numbers** when applicable - Link to related issues
- **One logical change per commit** - Atomic commits for easier review
- **Co-authored-by: Claude** when Claude makes significant contributions

**Format:**
```
feat: Add dark mode toggle to user settings

Implements user-requested dark mode feature with theme persistence
in localStorage. Updates existing components to support theming.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

### Commit Types

- `feat:` - New feature
- `fix:` - Bug fix
- `refactor:` - Code restructuring without behavior change
- `test:` - Adding or updating tests
- `docs:` - Documentation changes
- `chore:` - Maintenance tasks

## Branch Strategy

- **Work on feature branches** - Never commit directly to main
- **Keep main/master stable** - All tests should pass
- **Descriptive branch names** - `feature/dark-mode`, `fix/login-validation`
- **Clean commit history** - Squash or rebase before PR if needed

---

# MCP & Tools Integration

## Available MCP Servers

Document your configured MCP servers and their purposes:

### Context7 (Documentation)
- **Purpose:** Retrieve up-to-date documentation and code examples
- **When to use:** Looking up library APIs, framework patterns, best practices
- **Tools:** `resolve-library-id`, `query-docs`

### GitHub (Version Control)
- **Purpose:** Repository operations, PR management, issue tracking
- **When to use:** Creating PRs, managing issues, repository operations
- **Tools:** `create_pull_request`, `create_issue`, `search_code`

### Puppeteer (Browser Automation)
- **Purpose:** E2E testing, browser automation, screenshots
- **When to use:** Testing user flows, debugging UI issues
- **Tools:** `navigate`, `screenshot`, `click`, `fill`

### Claude in Chrome (Browser Control)
- **Purpose:** Interactive browser automation, testing
- **When to use:** Complex user interactions, form testing
- **Tools:** `read_page`, `computer`, `navigate`

## When to Use Specific MCP Tools

### For Documentation Lookups
1. Use `resolve-library-id` first to get Context7 library ID
2. Then use `query-docs` with specific questions
3. Maximum 3 calls per question to avoid overuse

### For Code Search
- Use GitHub's `search_code` for cross-repo searches
- Use local `Grep` for current project searches
- Use `Glob` for file pattern matching

### For Browser Testing
- Use Puppeteer for automated E2E tests
- Use Claude in Chrome for interactive debugging
- Always get tab context first with `tabs_context_mcp`

## Workflow Templates

Store reusable workflows in `.claude/commands/` directory:

### Example: Debugging Workflow
```markdown
1. Reproduce the issue
2. Check error logs and console
3. Add breakpoints or logging
4. Trace execution path
5. Identify root cause
6. Implement fix
7. Write regression test
8. Verify fix works
```

### Example: Feature Implementation
```markdown
1. Understand requirements
2. Check existing similar features
3. Plan architecture and changes
4. Implement in small iterations
5. Write tests
6. Manual verification
7. Code review
8. Documentation update
```

---

# Agent System - Parallel Execution

## Available Agents

| Agent | subagent_type | Responsibility |
|-------|---------------|----------------|
| **Frontend** | `frontend-developer` | UI components, React, Tailwind, hooks, forms |
| **Backend** | `backend-developer` | API routes, server actions, auth, middleware |
| **Database** | `database-expert` | Prisma schema, migrations, queries, seed data |
| **Testing** | `e2e-tester` | Playwright E2E tests, QA, bug reproduction |

## CRITICAL: Automatic Task Analysis

When the user gives any implementation task, you MUST:

1. **Analyze the task** - Determine which system components are involved
2. **Identify needed agents** - Use the activation matrix below
3. **Launch agents in PARALLEL** - Use Task tool with multiple calls in one message

## Agent Activation Matrix

| Task Type | Frontend | Backend | Database | Testing |
|-----------|:--------:|:-------:|:--------:|:-------:|
| New full-stack feature | ✅ | ✅ | ✅ | ✅ |
| New page with API | ✅ | ✅ | - | ✅ |
| UI component only | ✅ | - | - | - |
| API endpoint | - | ✅ | - | ✅ |
| New table/model | - | - | ✅ | - |
| CRUD operations | ✅ | ✅ | ✅ | ✅ |
| Form with validation | ✅ | ✅ | - | ✅ |
| Dashboard/data display | ✅ | ✅ | - | - |
| Migration/schema change | - | - | ✅ | - |
| Authentication/auth | ✅ | ✅ | ✅ | ✅ |
| Bug fix / debugging | ✅ | ✅ | - | ✅ |
| Testing only | - | - | - | ✅ |

## Parallel Execution Examples

### Example 1: New Feature (e.g., "Add grading system")
```
Launch PARALLEL:
- frontend-developer: Create UI for grade input and display
- backend-developer: Create API endpoints for grades
- database-expert: Add Grade model to Prisma schema
- e2e-tester: Write tests for grading system
```

### Example 2: New Page with Data (e.g., "Student overview page")
```
Launch PARALLEL:
- frontend-developer: Create page and components
- backend-developer: Create API for fetching data
- e2e-tester: Write E2E test for new page
```

### Example 3: UI Change Only (e.g., "Change header design")
```
Launch ONLY:
- frontend-developer: Update Header component
```

### Example 4: Bug Fix with Test
```
Launch PARALLEL:
- frontend-developer: Fix bug in component
- e2e-tester: Reproduce bug and write regression test
```

## Parallel Workflow Process

```
┌─────────────────────────────────────────────────────────────────┐
│  1. ANALYSIS: User provides task                                │
│     ↓                                                           │
│  2. IDENTIFICATION: Determine needed agents (matrix)            │
│     ↓                                                           │
│  3. PARALLEL LAUNCH: Task tool × N agents                       │
│     ┌──────────┬──────────┬──────────┬─────────┐                │
│     │ Frontend │ Backend  │ Database │ Testing │ ← Parallel     │
│     └────┬─────┴────┬─────┴────┬─────┴────┬────┘                │
│          │          │          │          │                     │
│          └──────────┴──────────┴──────────┘                     │
│                          ↓                                      │
│  4. SYNCHRONIZATION: Collect results (TaskOutput)               │
│     ↓                                                           │
│  5. INTEGRATION: Connect changes if needed                      │
│     ↓                                                           │
│  6. VERIFICATION: Testing agent confirms functionality          │
│     ↓                                                           │
│  7. REPORT: Summarize what was accomplished                     │
└─────────────────────────────────────────────────────────────────┘
```

## How to Launch Agents in Parallel

**In ONE MESSAGE launch all needed agents:**

```javascript
// Launch all agents concurrently
Task(subagent_type="frontend-developer", prompt="...", run_in_background=true)
Task(subagent_type="backend-developer", prompt="...", run_in_background=true)
Task(subagent_type="database-expert", prompt="...", run_in_background=true)
Task(subagent_type="e2e-tester", prompt="...", run_in_background=true)

// Then collect results with TaskOutput tool
```

## Agent Coordination & Communication

### Between Agents
- **Share context** - Each agent should be aware of what others are doing
- **Define interfaces** - Backend defines API contracts, Frontend implements them
- **Avoid conflicts** - Coordinate file changes to prevent merge conflicts
- **Consistent naming** - Use same terminology across frontend/backend/database

### Agent Verification
Each agent must verify their own work:
- **Frontend:** Visual check, component rendering, prop validation
- **Backend:** API testing, error handling, response format
- **Database:** Schema validation, migration success, seed data
- **Testing:** All tests pass, coverage acceptable, edge cases handled

### Integration Testing
After all agents complete:
1. **Verify integration** - Do all pieces work together?
2. **Run full test suite** - E2E tests should pass
3. **Manual testing** - Walk through user flow
4. **Check for conflicts** - Review git status for issues

### Fallback Strategy
If an agent fails:
1. **Review error** - Understand what went wrong
2. **Fix and retry** - Correct the issue and run again
3. **Alternative approach** - If repeated failures, try different strategy
4. **Ask user** - If stuck, get user input on how to proceed

## Agent Reports

Each agent produces a report saved in `/agents` folder:

```
/agents/[agent]-[date]-[description].md
```

### Report Structure

```markdown
# [Agent] Report - [Date]

## Task
Description of the assignment

## Changed Files
- apps/web/components/...
- apps/web/app/api/...
- apps/web/prisma/...
- apps/web/e2e/...

## Changes Description
What was done and why

## Verification
- [ ] Tests pass
- [ ] Manual testing done
- [ ] Edge cases covered
- [ ] Documentation updated

## Status
✅ Completed / ⚠️ Partial / ❌ Failed

## Notes
Any issues, warnings, or recommendations
```

## Agent System Rules

1. **ALWAYS analyze task** before starting work
2. **ALWAYS launch agents in parallel** when possible
3. **DO NOT wait** for one agent to finish before launching another
4. **USE run_in_background=true** for parallel execution
5. **COLLECT results** with TaskOutput after agents complete
6. **INTEGRATE changes** if there are dependencies between agents
7. **VERIFY integration** - make sure all pieces work together
8. **REPORT clearly** - summarize what was accomplished

---

## Best Practices Summary

✅ **DO:**
- Read files before changing them
- Explain your reasoning clearly
- Make small, focused changes
- Reuse existing components
- Write tests for new functionality
- Launch agents in parallel
- Verify your work
- Ask when uncertain

❌ **DON'T:**
- Make changes to unread code
- Over-engineer solutions
- Mix unrelated changes
- Create unnecessary abstractions
- Skip testing
- Launch agents sequentially when they can run in parallel
- Assume without verifying

---

## References & Resources

This CLAUDE.md is based on 2026 best practices from:

- [AI Coding Workflow Best Practices](https://addyosmani.com/blog/ai-coding-workflow/) - Addy Osmani
- [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices) - Anthropic Engineering
- [GitHub Copilot Agentic Workflows](https://github.blog/ai-and-ml/github-copilot/github-copilot-coding-agent-101-getting-started-with-agentic-workflows-on-github/)
- [Creating the Perfect CLAUDE.md](https://dometrain.com/blog/creating-the-perfect-claudemd-for-claude-code/)
- [MCP Documentation](https://www.claudemcp.com/docs)
- [Builder.io Claude Code Guide](https://www.builder.io/blog/claude-code)
