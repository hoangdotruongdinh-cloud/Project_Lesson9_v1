# Unit Test Cases: F1 Quick Entry

## Module: src/utils/url.ts

### Function: `isValidUrl`

| ID | Description | Input | Expected Output | Edge Case? |
|----|-------------|-------|-----------------|------------|
| U-F1-001 | Valid HTTP URL | "http://example.com" | true | No |
| U-F1-002 | Valid HTTPS URL | "https://example.com/path" | true | No |
| U-F1-003 | Invalid URL missing protocol | "example.com" | false | Yes |
| U-F1-004 | Empty string | "" | false | Yes |
| U-F1-005 | Chrome internal URL | "chrome://extensions" | false | Yes |

### Scenarios

#### Happy Path
- [ ] TC-001: Returns true for valid http/https URLs

#### Edge Cases
- [ ] TC-002: Returns false for empty strings
- [ ] TC-003: Returns false for `chrome://` or `edge://` internal URLs (we shouldn't auto-fill or save these as reading diary entries)

#### Error Cases
- [ ] TC-004: Handles null/undefined inputs gracefully
