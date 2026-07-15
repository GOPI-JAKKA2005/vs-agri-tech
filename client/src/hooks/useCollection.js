import { useEffect, useMemo, useState } from "react";
import { subscribeCollection } from "../services/firestore";

export function useCollection(collectionName, fallback = [], options = {}) {
  const [items, setItems] = useState(fallback);
  const [loading, setLoading] = useState(Boolean(collectionName));
  const [error, setError] = useState("");

  const stableOptions = useMemo(
    () => ({
      orderBy: options.orderBy,
      direction: options.direction,
      limit: options.limit
    }),
    [options.direction, options.limit, options.orderBy]
  );

  useEffect(() => {
    setLoading(true);
    setError("");

    try {
      const unsubscribe = subscribeCollection(
        collectionName,
        (nextItems) => {
          setItems(nextItems.length ? nextItems : fallback);
          setLoading(false);
        },
        stableOptions
      );
      return unsubscribe;
    } catch (collectionError) {
      setError(collectionError.message);
      setItems(fallback);
      setLoading(false);
      return () => {};
    }
  }, [collectionName, fallback, stableOptions]);

  return { items, loading, error };
}
