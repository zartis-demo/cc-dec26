---
description: Takes one story from docs/stories/ to a verified change, with a human approval gate after planning.
argument-hint: <STORY-n>
disable-model-invocation: true
---

Deliver $ARGUMENTS from docs/stories/.

1. Write docs/plans/$ARGUMENTS.md: the acceptance criteria, the files to change, and one check per criterion. Then stop and wait for my approval.
2. Write one failing test per criterion in tests/, run `npm test` and confirm they fail.
3. Implement until `npm test` passes. Logic goes in src/tasks.js; app.js only wires it up.
4. Run the reviewer subagent on the changes, with the story as the criteria.
5. Fix every must-fix finding and run the tests again. At most 3 rounds.
6. Mark each criterion pass or fail in the plan, with the evidence.

Never commit and never mark the story done: a person does that.
