import { describe, it, expect } from 'vitest';
import { isValidUrl } from '../../src/utils/url';

describe('src/utils/url', () => {
  describe('isValidUrl', () => {
    it('TC-001: Returns true for valid http/https URLs', () => {
      expect(isValidUrl('http://example.com')).toBe(true);
      expect(isValidUrl('https://example.com/path')).toBe(true);
    });

    it('TC-002: Returns false for empty strings', () => {
      expect(isValidUrl('')).toBe(false);
    });

    it('TC-003: Returns false for chrome:// or edge:// internal URLs', () => {
      expect(isValidUrl('chrome://extensions')).toBe(false);
      expect(isValidUrl('edge://settings')).toBe(false);
    });

    it('TC-004: Handles null/undefined inputs gracefully', () => {
      expect(isValidUrl(null)).toBe(false);
      expect(isValidUrl(undefined)).toBe(false);
    });
    
    it('U-F1-003: Returns false for invalid URL missing protocol', () => {
      expect(isValidUrl('example.com')).toBe(false);
    });
  });
});
