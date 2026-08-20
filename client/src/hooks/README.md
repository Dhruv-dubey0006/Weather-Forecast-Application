# Custom Hooks Documentation

Reusable React hooks for common operations in the Weather Application.

## useFavorites Hook

Custom hook for managing favorite cities with full CRUD operations and Redux integration.

### Usage

```javascript
import useFavorites from '@/hooks/useFavorites';

const MyComponent = () => {
  const {
    favorites,           // Array of favorite cities
    loading,            // Loading state
    error,              // Error message
    fetchFavorites,     // Fetch all favorites
    addToFavorites,     // Add new favorite
    removeFromFavoritesById, // Remove by ID
    isFavorited,        // Check if favorited
    getFavoriteByLocation, // Get specific favorite
  } = useFavorites();

  return (
    <div>
      {favorites.map(fav => (
        <div key={fav._id}>
          {fav.city}, {fav.country}
        </div>
      ))}
    </div>
  );
};
```

### Methods

#### `fetchFavorites()`

Fetch all favorites from the API.

**Returns**: Promise (updates Redux store)

```javascript
const { fetchFavorites } = useFavorites();
await fetchFavorites();
```

---

#### `addToFavorites(city, country, latitude, longitude)`

Add a new location to favorites.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)
- `latitude` (number, required)
- `longitude` (number, required)

**Returns**: Promise<FavoriteObject>

**Throws**: Error on failure

```javascript
const { addToFavorites } = useFavorites();

try {
  const favorite = await addToFavorites('Paris', 'France', 48.8566, 2.3522);
  console.log('Added:', favorite);
} catch (error) {
  console.error('Failed:', error.message);
}
```

---

#### `removeFromFavoritesById(id)`

Remove a favorite by its ID.

**Parameters**:
- `id` (string, required) - MongoDB ObjectId

**Returns**: Promise (void)

**Throws**: Error on failure

```javascript
const { removeFromFavoritesById } = useFavorites();

try {
  await removeFromFavoritesById('507f1f77bcf86cd799439011');
} catch (error) {
  console.error('Failed to remove:', error.message);
}
```

---

#### `isFavorited(city, country)`

Check if a location is already favorited.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: boolean

```javascript
const { isFavorited } = useFavorites();

if (isFavorited('London', 'UK')) {
  console.log('Already favorited');
}
```

---

#### `getFavoriteByLocation(city, country)`

Get favorite object for a specific location.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: FavoriteObject | undefined

```javascript
const { getFavoriteByLocation } = useFavorites();

const favorite = getFavoriteByLocation('Berlin', 'Germany');
if (favorite) {
  console.log('ID:', favorite._id);
  console.log('Created:', favorite.createdAt);
}
```

---

### State

```javascript
const { favorites, loading, error } = useFavorites();

// favorites: Array<{
//   _id: string,
//   city: string,
//   country: string,
//   latitude: number,
//   longitude: number,
//   displayName: string,
//   createdAt: Date,
// }>

// loading: boolean - API call in progress

// error: string | null - Error message if operation failed
```

---

### Error Handling

```javascript
const { addToFavorites, error } = useFavorites();

try {
  await addToFavorites('Tokyo', 'Japan', 35.6762, 139.6503);
} catch (err) {
  // Error is also available in the `error` state
  console.log(error); // From hook state
  console.log(err.message); // From catch
}
```

---

### Redux Integration

The hook automatically manages Redux state:

```javascript
// Redux store structure:
{
  favorite: {
    list: Array<FavoriteCity>,
    loading: boolean,
    error: string | null,
  }
}
```

Operations:
- `fetchFavorites()` → dispatches `setFavorites()`
- `addToFavorites()` → dispatches `addFavorite()`
- `removeFromFavoritesById()` → dispatches `removeFavorite()`

---

## Creating New Hooks

Template for creating custom hooks:

```javascript
import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useMyHook = () => {
  const dispatch = useDispatch();
  const state = useSelector((state) => state.myState);

  const myFunction = useCallback(async () => {
    try {
      // Perform operation
    } catch (error) {
      // Handle error
    }
  }, [dispatch]);

  return {
    state,
    myFunction,
  };
};

export default useMyHook;
```

---

## Best Practices

1. **Always use try-catch** in hook functions
2. **Dispatch Redux actions** for state updates
3. **Return memoized callbacks** with useCallback
4. **Handle loading and error states**
5. **Document parameters and return types**
6. **Test with multiple scenarios**

---

## Planned Hooks

Future hooks to implement:

- `useWeather()` - Weather data operations
- `useLocation()` - Geolocation operations
- `useTheme()` - Theme management
- `useHistory()` - Search history operations
- `useNotifications()` - Toast notifications
