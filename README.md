# Debounce Implementation

A simple demonstration of debouncing in React using a custom hook.

## Run

```bash
npm install
npm run dev
```

## Files

- `app/hooks/useDebounce.ts` - Custom debounce hook
- `app/components/SearchBar.tsx` - Search component using the hook

## How It Works

The `useDebounce` hook delays updating a value until the user stops typing:

```typescript
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearchTerm = useDebounce(searchTerm, 500);

// API call only happens when debouncedSearchTerm changes
// which is 500ms after user stops typing
```

## Benefits

- Reduces API calls (e.g., typing "hello" = 1 API call instead of 5)
- Improves performance
- Better user experience
- Lower server costs
