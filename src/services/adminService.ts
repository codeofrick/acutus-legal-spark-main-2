import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface ConsultationRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: Timestamp | null;
}

export const subscribeToConsultations = (
  callback: (data: ConsultationRecord[]) => void
) => {
  const q = query(
    collection(db, "consultations"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    const records = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as ConsultationRecord[];
    callback(records);
  });
};

export const updateConsultationStatus = (
  id: string,
  status: ConsultationRecord["status"]
) => updateDoc(doc(db, "consultations", id), { status });

export const deleteConsultation = (id: string) =>
  deleteDoc(doc(db, "consultations", id));
