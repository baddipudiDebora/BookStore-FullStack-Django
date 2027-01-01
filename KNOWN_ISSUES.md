# Known Issues

## UI-001 - Fixed delivery banner creates an accessibility and click-interception issue

- **Status:** Known issue; intentionally left unfixed
- **Purpose:** Demonstrate UI defect detection and QA triage
- **Severity:** Low to medium
- **Accessibility impact:** Keyboard/screen-reader users may encounter overlapping visual content, and pointer users can have catalogue links blocked
- **Affected view:** `/books/` catalogue
- **Related flow:** Price sorting and opening a book details page

### Actual behavior

At smaller or constrained browser viewport sizes, the fixed delivery banner can overlap the top portion of catalogue cards. A normal first-card click can be intercepted by the banner and timed out instead of opening the book details page. The overlap can reduce perceivable and operable access to actionable catalogue content.

### Expected behavior

Catalogue cards and links should remain clickable, and the fixed banner should not intercept pointer events or overlap actionable content.

### Evidence

- Playwright rerun at `1440x900` verified sorting and bag behavior.
- The initial smaller-viewport rerun found the first sorted card could not be clicked because the fixed banner intercepted it.
- Cypress screenshot: `cypress/screenshots/shopper_bag_journey.feature/Shopper bag journey -- Sort descending, add a book, and verify bag totals (failed)`

### Triage classification

- **Type:** UI layout/interaction defect
- **Category:** Locator/UI change or rendered UI overlap
- **Fix decision:** Deliberately deferred for portfolio/demo visibility
- **Retest trigger:** Restore a normal browser viewport or temporarily remove/relocate the delivery banner
