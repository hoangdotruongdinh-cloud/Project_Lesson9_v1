import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
// We will implement this component to make the test pass
import { Popup } from '../../src/popup/Popup';

// Mock the chrome object globally
const mockTabsQuery = vi.fn();
(global as any).chrome = {
  tabs: {
    query: mockTabsQuery
  }
};

describe('F1 Quick Entry Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('TC-001: Auto-fill valid URL from active tab', async () => {
    mockTabsQuery.mockImplementation((_queryInfo: any, callback: any) => {
      callback([{ url: 'https://example.com/article' }]);
    });

    render(<Popup />);

    await waitFor(() => {
      const urlInput = screen.getByLabelText('sourceUrl') as HTMLInputElement;
      expect(urlInput.value).toBe('https://example.com/article');
    });
  });

  it('TC-002: Do not auto-fill invalid/internal URL', async () => {
    mockTabsQuery.mockImplementation((_queryInfo: any, callback: any) => {
      callback([{ url: 'chrome://extensions' }]);
    });

    render(<Popup />);

    await waitFor(() => {
      const urlInput = screen.getByLabelText('sourceUrl') as HTMLInputElement;
      expect(urlInput.value).toBe('');
    });
  });

  it('TC-003: Auto-focus title field on open', async () => {
    mockTabsQuery.mockImplementation((_queryInfo: any, callback: any) => {
      callback([{ url: 'https://example.com' }]);
    });

    render(<Popup />);

    await waitFor(() => {
      const titleInput = screen.getByLabelText('title');
      expect(document.activeElement).toBe(titleInput);
    });
  });
});
