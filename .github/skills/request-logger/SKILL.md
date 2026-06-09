---
name: request-logger
description: 'Log feature requests and implementation tasks to notes.md. Use when: user requests new features, implementations, refactoring, or structural changes. DO NOT use for: Tailwind questions, simple clarifications, or general questions.'
---

# Request Logger Skill

This skill logs user feature requests and implementation tasks to the project's `notes.md` file in a consistent, predefined format.

## When to Use

Use this skill when the user:

- Requests implementation of new features
- Asks for code refactoring or restructuring
- Requests creation of new services, components, or modules
- Asks for integration of libraries or tools
- Requests architectural changes

## When NOT to Use

Do NOT use this skill for:

- Tailwind CSS questions or styling help
- General questions or clarifications
- Debugging existing code
- Simple explanations
- Read-only operations

## Logging Format

Each request should be logged with the following structure:

```markdown
### Request #[N] - [Brief Title]

**Date:** [Current Date]  
**Category:** [Implementation|Refactoring|Feature|Integration|Architecture]  
**Status:** [🔄 In Progress|✅ Completed|⏸️ Paused|❌ Cancelled]

**Requirements:**

- [Bullet point list of what was requested]
- [Include specific details]
- [Technical requirements]

**Implementation:**

- [What was created/changed]
- [File paths and descriptions]
- [Key technical decisions]

**Dependencies Added:**

- [Any npm/yarn packages added]

**Notes:**

- [Additional context]
- [Trade-offs made]
- [Future considerations]

---
```

## Instructions

1. **Read existing notes.md** to determine the next request number
2. **Parse the user's request** to extract:
   - Main objective
   - Specific requirements
   - Technical details
3. **Categorize the request** (Implementation, Refactoring, Feature, Integration, Architecture)
4. **Set initial status** to "🔄 In Progress"
5. **Append the new entry** to notes.md following the format above
6. **After completing the work**, update the entry:
   - Change status to "✅ Completed"
   - Fill in Implementation details
   - Add any dependencies
   - Include relevant notes
7. **DO NOT** log if the user is asking about:
   - Tailwind CSS usage or styling questions
   - Simple clarifications or explanations
   - General "how-to" questions

## Example

```markdown
### Request #2 - Add Dark Mode Support

**Date:** June 8, 2026  
**Category:** Feature  
**Status:** ✅ Completed

**Requirements:**

- Implement dark mode toggle
- Persist user preference
- Update all components to support dark theme
- Add smooth transition between themes

**Implementation:**

- Created `/contexts/ThemeContext.tsx` - Theme provider with localStorage persistence
- Created `/hooks/useTheme.ts` - Custom hook for theme access
- Updated all component styles to use CSS variables
- Added toggle button in header component

**Dependencies Added:**

- None (pure CSS variables approach)

**Notes:**

- Used CSS variables for maximum performance
- Prefers-color-scheme media query for initial theme detection
- Smooth 0.3s transition on theme change

---
```

## Workflow

1. When invoked, check if notes.md exists. If not, create it with the header.
2. Read notes.md to find the last request number
3. Log the new request with incremented number
4. Execute the requested implementation
5. Update the log entry with completion details
