# BUG-1: Low-priority tasks show before medium ones

## What happens

Add one high, one medium and one low priority task. The list shows **high, low, medium**.

## What should happen

The list shows **high, then medium, then low**, keeping the order tasks were added within each group.

## Notes

- No test covers this today.
- Fix it with a failing test first.
