import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { db } from "./firebase";

const withTimestamp = (payload) => ({
  ...payload,
  updatedAt: serverTimestamp()
});

export function subscribeCollection(collectionName, callback, options = {}) {
  if (!db) {
    callback([]);
    return () => {};
  }

  const constraints = [];
  if (options.orderBy) {
    constraints.push(orderBy(options.orderBy, options.direction || "desc"));
  }
  if (options.limit) {
    constraints.push(limit(options.limit));
  }

  const ref = constraints.length
    ? query(collection(db, collectionName), ...constraints)
    : collection(db, collectionName);

  return onSnapshot(ref, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export async function fetchCollection(collectionName) {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, collectionName));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function createDocument(collectionName, payload) {
  if (!db) throw new Error("Firebase is not configured. Add Firebase env vars to enable writes.");
  const ref = await addDoc(collection(db, collectionName), {
    ...payload,
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function updateDocument(collectionName, id, payload) {
  if (!db) throw new Error("Firebase is not configured. Add Firebase env vars to enable writes.");
  await updateDoc(doc(db, collectionName, id), withTimestamp(payload));
}

export async function deleteDocument(collectionName, id) {
  if (!db) throw new Error("Firebase is not configured. Add Firebase env vars to enable deletes.");
  await deleteDoc(doc(db, collectionName, id));
}

export async function createContact(payload) {
  return createDocument("contacts", payload);
}
