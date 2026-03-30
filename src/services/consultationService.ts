import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface ConsultationSubmission {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

export const submitConsultation = async (data: ConsultationSubmission) => {
  const docRef = await addDoc(collection(db, "consultations"), {
    ...data,
    status: "new",
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};
