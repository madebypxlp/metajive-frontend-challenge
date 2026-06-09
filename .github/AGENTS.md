# Agent Instructions

## Request Logging Workflow

**CRITICAL:** Before implementing ANY of the following types of requests, you MUST first log them using the request-logger skill:

- Feature implementations
- Refactoring or code restructuring
- Creation of new services, components, or modules
- Library/tool integrations
- Architectural changes

### Mandatory Workflow:

1. **Identify request type** - Is this a feature/refactoring/implementation?
2. **If YES → Read the request-logger skill** at `.github/skills/request-logger/SKILL.md`
3. **Log the request FIRST** in `notes.md` with status "🔄 In Progress"
4. **Then implement** the requested changes
5. **Update the log entry** with implementation details and status "✅ Completed"

### Exceptions (DO NOT log):

- Tailwind CSS questions or styling help
- Simple clarifications or explanations
- Read-only operations
- Debugging sessions
- General "how-to" questions

## Why This Matters

Logging creates a clear record of:

- What was requested and when
- Technical decisions made
- Dependencies added
- Progress tracking

**Remember:** If you're creating or modifying code files, you probably should be logging it.
