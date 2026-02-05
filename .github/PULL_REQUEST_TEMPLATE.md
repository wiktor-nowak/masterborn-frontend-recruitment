## Summary

<!-- Brief description of what this PR addresses -->

### Tickets Addressed

- [x] CFG-142: Price shows wrong value after rapid option changes
- [ ] CFG-143: App becomes sluggish after extended use
- [ ] CFG-144: Remove the "Quick Add" feature
- [x] CFG-145: Improve Quick Add feature with keyboard shortcut
- [ ] CFG-146: "Last saved" timestamp shows wrong time
- [x] CFG-147: Share link broken for some configurations
- [x] CFG-148: Crash when deselecting "Include Packaging"
- [ ] CFG-149: Add loading indicator during price calculation
- [ ] CFG-150: Fix the CSS alignment on the color picker
- [ ] CFG-151: Error messages are too technical
- [x] CFG-152: Accessibility - Can't navigate with keyboard only
- [ ] CFG-153: Implement "Compare Configurations" feature
- [x] CFG-154: Quantity discount not applying correctly
- [ ] CFG-155: Add dark mode support
- [ ] CFG-156: Console warnings about missing keys in lists
- [ ] CFG-157: Discard unsaved changes confirmation

## Changes Made

<!-- List the key changes in this PR -->

- Fixed accesibility
- Used useDebouncedPriceCalculation instead of usePriceCalculation
- improved quickAdd feature with keyboard shortcut

## How to Test

<!-- Steps to verify your changes -->

1. Go through all elements with keyboard.
2. Select various options and see the calculated result.
3. Use keyboard shortcut ctrl / cmd + enter to check if it uses quickAdd.

## Priority Decisions

I tried to focus on the things that were "more important" to customer, due to information in CONTEXT file, like proper calculations, a11y due to audit and one feature customer might found interesting, which may attract customer to our solution - keyboard shortcut for qquick adding to the cart.

## Questions / Blockers

<!-- Any questions for reviewers or issues that blocked progress -->

## Screenshots (if applicable)

<!-- Before/after screenshots for UI changes -->

## Checklist

- [x] I have tested my changes locally
- [x] I have completed the SUBMISSION_TEMPLATE.md
- [x] I have not introduced new TypeScript errors
- [x] I have considered edge cases (At least I tried.)

---

**Time spent:** **5** hours (approximate)
