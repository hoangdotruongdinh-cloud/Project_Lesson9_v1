import { useEffect, useRef, useState } from 'react';
import { isValidUrl } from '../utils/url';

export const Popup = () => {
  const [sourceUrl, setSourceUrl] = useState('');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // F1.4: Auto-focus into title field when opened
    if (titleRef.current) {
      titleRef.current.focus();
    }

    // F1.3: Auto-fill URL of current tab
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0) {
          const url = tabs[0].url;
          if (isValidUrl(url)) {
            setSourceUrl(url as string);
          }
        }
      });
    }
  }, []);

  return (
    <div className="w-[400px] min-h-[500px] max-h-[600px] overflow-y-auto p-4 bg-gray-50">
      <header className="mb-4">
        <h1 className="text-xl font-bold text-gray-800">Reading Diary</h1>
      </header>
      <form>
        <div className="mb-3">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="title"
            name="title"
            aria-label="title"
            ref={titleRef}
            placeholder="Entry Title"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="sourceUrl" className="block text-sm font-medium text-gray-700 mb-1">
            Source URL
          </label>
          <input
            id="sourceUrl"
            name="sourceUrl"
            aria-label="sourceUrl"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </form>
    </div>
  );
};
