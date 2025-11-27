'use client';

import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

export function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  return (
    <div className="w-full max-w-lg space-y-6">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Type to search..."
        className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
      />

      <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Input Value:</span>
          <code className="px-3 py-1 bg-white dark:bg-gray-800 border rounded">
            {searchTerm || '""'}
          </code>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Debounced Value:</span>
          <code className="px-3 py-1 bg-blue-50 dark:bg-blue-900 border border-blue-300 dark:border-blue-700 rounded">
            {debouncedSearchTerm || '""'}
          </code>
        </div>

        {searchTerm !== debouncedSearchTerm && (
          <p className="text-sm text-orange-600 dark:text-orange-400 flex items-center gap-2">
            ⏳ Waiting 500ms before updating...
          </p>
        )}

        {/* {debouncedSearchTerm && (
          <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
            ✓ API call would be made with: "{debouncedSearchTerm}"
          </p>
        )} */}
      </div>
    </div>
  );
}
