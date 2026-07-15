import { useCallback } from "react";
import { useCollection } from "./useCollection";
import { createDocument, deleteDocument, updateDocument } from "../services/firestore";

export function useAdminCollection(collectionName, fallback = []) {
  const collectionState = useCollection(collectionName, fallback, {
    orderBy: "createdAt",
    direction: "desc"
  });

  const createItem = useCallback(
    (payload) => createDocument(collectionName, payload),
    [collectionName]
  );

  const updateItem = useCallback(
    (id, payload) => updateDocument(collectionName, id, payload),
    [collectionName]
  );

  const deleteItem = useCallback((id) => deleteDocument(collectionName, id), [collectionName]);

  return {
    ...collectionState,
    createItem,
    updateItem,
    deleteItem
  };
}
