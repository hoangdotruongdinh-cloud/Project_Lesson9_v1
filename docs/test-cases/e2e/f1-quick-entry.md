# E2E Test Cases: F1 Quick Entry

## User Story: US-1.1 (Partial)

> As a user
> I want to quickly create a diary entry
> So that I can save what I'm reading before I forget

### Test Scenarios

| ID | Scenario | Preconditions | Steps | Expected Result |
|----|----------|---------------|-------|-----------------|
| E-F1-001 | Quick entry shortcut behavior | Chrome browser running, extension installed, current page is a valid web page | 1. Press extension popup shortcut (e.g., simulating popup open)<br>2. Check focused element<br>3. Check URL input | Popup opens. Cursor is focused on "Title" field. URL field is pre-filled with the active tab's URL. |
| E-F1-002 | Opening popup on internal page | Chrome browser running, extension installed, current page is an internal `chrome://` page | 1. Open popup while on `chrome://extensions`<br>2. Check URL input | URL field is empty. |

### Detailed Steps

#### E-F1-001: Quick entry shortcut behavior

**Preconditions:**
- Extension installed in Playwright context
- User is browsing `https://example.com`

**Steps:**
1. Navigate to `https://example.com`
2. Trigger the extension popup action (or navigate to popup HTML simulating extension open)
3. Check the active element on the page
4. Check the value of the `sourceUrl` input

**Expected:**
- The popup opens successfully
- `document.activeElement` is the title input field
- The `sourceUrl` input field has the value `https://example.com/`

#### E-F1-002: Opening popup on internal page

**Preconditions:**
- Extension installed in Playwright context
- User is browsing `chrome://extensions` or an invalid URL

**Steps:**
1. Simulate opening the extension popup without a valid active tab
2. Check the value of the `sourceUrl` input

**Expected:**
- The `sourceUrl` input field is empty
