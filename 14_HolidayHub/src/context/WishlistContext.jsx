import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { authContext } from "./AuthContext";

const WishlistContext = createContext();

const getStorageKey = (uid) => `holidayhub_wishlist_${uid}`;

const readUserWishlist = (uid) => {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(getStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(authContext);
  const uid = user?.uid || null;

  const [state, setState] = useState(() => ({
    uid,
    ids: readUserWishlist(uid),
  }));

  // Derive active IDs strictly for the currently signed-in user
  const savedIds = useMemo(() => {
    if (!uid) return [];
    return state.uid === uid ? state.ids : readUserWishlist(uid);
  }, [uid, state]);

  const persist = useCallback((targetUid, nextIds) => {
    setState({ uid: targetUid, ids: nextIds });
    try {
      localStorage.setItem(getStorageKey(targetUid), JSON.stringify(nextIds));
    } catch {
      // Ignore storage errors (private mode / quota)
    }
  }, []);

  const isSaved = useCallback(
    (tripId) => Boolean(uid) && savedIds.includes(Number(tripId)),
    [uid, savedIds]
  );

  const toggleWishlist = useCallback(
    (tripId) => {
      if (!uid) return null;
      const numericId = Number(tripId);
      const current = readUserWishlist(uid);
      const exists = current.includes(numericId);
      const nextIds = exists
        ? current.filter((id) => id !== numericId)
        : [...current, numericId];
      persist(uid, nextIds);
      return !exists;
    },
    [uid, persist]
  );

  const clearWishlist = useCallback(() => {
    if (!uid) return;
    persist(uid, []);
  }, [uid, persist]);

  return (
    <WishlistContext.Provider
      value={{ savedIds, isSaved, toggleWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
