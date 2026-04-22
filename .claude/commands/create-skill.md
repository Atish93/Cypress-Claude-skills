Help me create a new Claude skill. Follow this process:

## Step 1: Capture Intent

Ask me these questions (if I haven't already answered them):

1. What should this skill enable Claude to do?
2. When should this skill trigger? (what phrases or contexts should activate it?)
3. What's the expected output format?

## Step 2: Interview & Research

Ask about edge cases, example inputs/outputs, and success criteria before writing anything.

## Step 3: Write the SKILL.md

Create a skill file at `/mnt/skills/user/<skill-name>/SKILL.md` with this structure:

```
---
name: <skill-name>
description: <When to trigger + what it does. Be specific and slightly "pushy" so Claude uses it when relevant.>
---

# <Skill Title>

<Clear instructions for what Claude should do when this skill is active>

## Steps
<Step-by-step instructions>

## Output Format
<Describe expected output>

## Examples (if helpful)
<Show example inputs and outputs>
```

## Step 4: Test It

Create 3 test prompts that should trigger this skill and run through them to verify it works as intended. Show me the outputs and ask for feedback.

## Step 5: Iterate

Refine the skill based on my feedback. Repeat testing until we're both satisfied.

## Key Guidelines for Writing the Skill:

- Keep SKILL.md under 500 lines
- The `description` field is the primary trigger — make it comprehensive
- Put all "when to use" guidance in the description frontmatter, not the body
- Use a `references/` subfolder for large supporting docs
- Use a `scripts/` subfolder for any executable helpers
