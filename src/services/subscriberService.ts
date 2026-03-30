import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Subscriber {
  id: string;
  email: string;
  createdAt: Timestamp | null;
}

const COLLECTION = "subscribers";

export const subscribeToSubscribers = (
  callback: (subs: Subscriber[]) => void
) => {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const subs = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as Subscriber[];
    callback(subs);
  });
};

export const addSubscriber = async (email: string) => {
  return addDoc(collection(db, COLLECTION), {
    email,
    createdAt: serverTimestamp(),
  });
};

export const deleteSubscriber = async (id: string) => {
  return deleteDoc(doc(db, COLLECTION, id));
};
