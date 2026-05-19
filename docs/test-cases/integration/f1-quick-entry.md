# Integration Test Cases: F1 Quick Entry

## Integration Point: Popup Component ↔ Chrome Tabs API

### Data Flow
Popup Component → queries `chrome.tabs` → receives current tab info → populates `sourceUrl` state/field.

### Test Cases

| ID | Description | Components | Trigger | Expected Behavior |
|----|-------------|------------|---------|-------------------|
| I-F1-001 | Auto-fill valid URL from active tab | Popup, chrome.tabs | Component Mount | `sourceUrl` field is pre-filled with tab URL |
| I-F1-002 | Do not auto-fill invalid/internal URL | Popup, chrome.tabs | Component Mount | `sourceUrl` field remains empty |
| I-F1-003 | Auto-focus title field on open | Popup | Component Mount | Title input element has focus |

### Scenarios

#### Component + Chrome API
- [ ] TC-001: Mounts popup with a mocked active tab returning a valid URL, verifies the URL input is populated.
- [ ] TC-002: Mounts popup with a mocked active tab returning `chrome://extensions`, verifies URL input is empty.

#### Component DOM Focus
- [ ] TC-003: Mounts popup and verifies that `document.activeElement` is the Title input field.
