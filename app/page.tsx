import { SearchBar } from './components/SearchBar';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Debounce Implementation
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Custom hook that delays search execution until user stops typing (500ms delay)
          </p>
        </div>
        
        <SearchBar />
        
        <div className="text-sm text-gray-500 dark:text-gray-500 text-center">
          <p>💡 This prevents excessive API calls and improves performance</p>
        </div>
      </div>
    </div>
  );
}
