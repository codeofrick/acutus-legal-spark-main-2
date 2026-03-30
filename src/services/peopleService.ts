import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  role: "partner" | "associate" | "consulting counsel";
  bio: string;
  areas: string[];
  imageUrl: string;
  linkedin: string;
  email: string;
  order: number;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export type TeamMemberInput = Omit<TeamMember, "id" | "createdAt" | "updatedAt">;

const COLLECTION = "team_members";

export const subscribeToTeamMembers = (
  callback: (members: TeamMember[]) => void
) => {
  const q = query(collection(db, COLLECTION), orderBy("order", "asc"));
  return onSnapshot(q, (snapshot) => {
    const members = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as TeamMember[];
    callback(members);
  });
};

export const createTeamMember = async (data: TeamMemberInput) => {
  return addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

export const updateTeamMember = async (id: string, data: Partial<TeamMemberInput>) => {
  return updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteTeamMember = async (id: string) => {
  return deleteDoc(doc(db, COLLECTION, id));
};

export const uploadTeamImage = async (file: File): Promise<string> => {
  const filename = `team/${Date.now()}_${file.name}`;
  const storageRef = ref(storage, filename);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};
