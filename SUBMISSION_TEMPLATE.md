# Submission: Wiktor Nowak

## Time Spent

Total time: **5hrs** (approximate)

## Ticket Triage

### Tickets I Addressed

List the ticket numbers you worked on, in the order you addressed them:

1. **CFG-148**: I prioritized this one, because description says it causes a crash of application. I tried to reproduce this bug, but couldn't. I was impossible to catch what is wrong, everything looked okay for me, I tried to break this functionality on my own, as well as reproduce from the steps. I figured out that I may need to contact the person who raised the ticket to clarify.
2. **CFG-142**: I decided to use useDebouncedPriceCalculation instead of usePriceCalculation. It had several bugs and I wanted to move solving them to later. Also, it should resolve bug with incorrect calculation of price.
3. **CFG-152**: As accesibillity is very important for client, I prioritized this ticket. Also, the reason is incoming audit.
4. **CFG-147**: Couldn't reproduce the behavior described. Also noticed that the description may be misleading. It should be clarified.
5. **CFG-154**: Couldn't properly understand what approach should we take on discounts calculations but as it influences the price and shows inconcistency I decided to fix that. I took CONTEXT as a source of information. Needs discusion but for now it won't mislead. Hope to clarify till showcase.
6. **CFG-145**: I added support for keyboard shortcut. If this is what customer finds attractive, I wanted to introduce it into the demo. It was not a lot of work, may be a nice gesture towards client satisfaction.

### Tickets I Deprioritized

List tickets you intentionally skipped and why:

| Ticket  | Reason                                                                                                                                                                                                                                                    |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CFG-153 | It is huge feature, should be pushed to another sprint and possibly divided into smaller chunks.                                                                                                                                                          |
| CFG-155 | It is not so easy feature as it seems, involving potential cooperation with UI/UX team including designers.                                                                                                                                               |
| CFG-150 | As it is demo, shown on big screen, and due to the lack of time, I skipped it. I checked and it didn;t break the functionality, so I would fix it in the future.                                                                                          |
| CFG-146 | Described as cosmetic change, deprioritized it. I checked and the time is set properly but probably it is not reflected well in other timezones. To be fixed in the future.                                                                               |
| CFG-157 | Data loss is quite important but in my opinion, due to lack of time, can be skipped for now. Users do not save their data yet, but it is much more important than the other skipped features. I woudl prioritize this one first from all skipped tickets. |
| CFG-143 | Very hard to reproduce, I believe for demo it may be skipped, because customer showcase probably won't even last 15-20 minutes. Yet it is important concern and should be checked but need more information. May require more detailed investigation.     |
| CFG-144 | Actually this part of program seems to be important for client. I assumed to discard it. Possibly needs discussion.                                                                                                                                       |

### Tickets That Need Clarification

List any tickets where you couldn't proceed due to ambiguity:

| Ticket            | Question                                                                                                                                                                                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CFG-148           | Can you please help me reproduce the bug you have found?                                                                                                                                                                                                                                  |
| CFG-147           | Can you please help me reproduce the bug you have found? I could not do it. I have checked and the name - even with special characters is not written into the link. Maybe a contact with customer is needed to check what exact configuration he/she had and then the bug can be traced. |
| CFG-144 / CFG-145 | Please clarify, if this feature should be removed or I should proceed with working on it.                                                                                                                                                                                                 |
| CFG-156           | I checked and all necessary items had their keys. If I may ask for some help in reproducing or clarifying this issue.                                                                                                                                                                     |

---

## Technical Write-Up

### Critical Issues Found

Describe the most important bugs you identified:

#### Issue 1: [Title]

**Ticket(s):** CFG-142

**What was the bug?**

Configuration taken by the function was sometimes old. It caused errors in final result calculated.

**How did you find it?**

I went through the code. First found where and how the price is calculated, then went to hook file responsible for it.

**How did you fix it?**

I found out that there are two functions in the file and I decided to use the debounce one. I decided to use this one to be ready for the demo, and fix the proper one later.

**Why this approach?**

I picked it as an easy fix to focus on proper refinement and reorganization of this code later.

---

#### Issue 2: [Title]

**Ticket(s):** CFG-147

**What was the bug?**

Colour picker didn't have proper attributes and was not able to be focus with keyboard. Modals were not accessible, focus didn't transfer to them after opening.

**How did you find it?**

Went through code.
Colour picker -> As this solution was made using plain divs, these elements were not focusable.
Modals -> I noticed that leaving the modal was done similarly, that the last focused element is remembered and then ref.current.focus() is invoked on it. Decided to go this way.

**How did you fix it?**

Colour picker -> I needed to add tabIndex={0} attribute to make them tab foundable. Also added CSS to make it visible.
Modals -> I used ref to "focus" into the modal.

**Why this approach?**

Another aproach is to change those to radio buttons. Those have proper support but due to lack of time and needed changes in design, ergo possible cooperation with UI/UX to find the solution, I skipped it.

---

#### Issue 3: [Title]

**Ticket(s):** CFG-154

**What was the bug?**

Wrong comparison condition. It affected price so I decided to fix it.

**How did you find it?**

I went through code.

**How did you fix it?**

Changed the condition in 2 places, to determine price calculation and proper badge showed.

**Why this approach?**

I assumed it would do for now, although probably need some polish after discussion.

---

### Other Changes Made

---

## Code Quality Notes

### Things I Noticed But Didn't Fix

List any issues you noticed but intentionally left:

| Issue                                                     | Why I Left It      |
| --------------------------------------------------------- | ------------------ |
| refactor of the code, especially usePriceCalculation hook | Time, out of scope |

### Potential Improvements for the Future

If you had more time, what would you improve?

1. Would try to refactor several useEffects to get rid of or check more in depth how they interact with these setState statements, which are located inside. It may cause problems and should be avoided not to trigger cascade rerenders.
2. Would polish the UI, for instance focus on ticket GFC-149 to add loading indicator and even more on GFC-151 to change error messages.
3. Check the app with a11y tools, like Lighthouse or eg. WAVE or Even NVDA. A11y is a focus of the customer, so it should be delivered, as well as I believe web should be accessed by everyone equally.

---

## Questions for the Team

Questions you would ask in a real scenario:

1. I cannot properly understand whart approach should we take on discounts calculations. Can you tell me what numbers we should use to calculate treshold based discounts for customers?
2.

---

## Assumptions Made

List any assumptions you made to proceed:

1. I assumed that Information found in CONTEXT file is correct about the tresholds granting discounts. I should have asked about it but due to no time, I risked and made this assumption, taking CONTEXT as a source of information.
2. I assumed that QuickAdd feature is important and should proceed with it. I discarded ticket saying it needs to be remooved.

---

## Self-Assessment

### What went well?

I think I navigated through code rather well. Also, I managed to repair the pieces I believe would do good in client demo.

### What was challenging?

When I went through code to understand it I found several issues and it caused (of course intended by design of this task) confusion what to pick first. Also the amount of code in the monolythic component.

### What would you do differently with more time?

It was not an easy task for sure. A huge lesson for the future. Prioritetization is key for efficient software development, yet it is much easier if you have your team to ask questions / know client and relations. Next time I would probably focus on less tasks, due to time limit and check them better.

---

## Additional Notes

I noticed that there are some changes caused by my linter/prettier setup, hope those won't be a huge issue when checking the solution. Sorry for that.
