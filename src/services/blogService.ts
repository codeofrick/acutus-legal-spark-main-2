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

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export type BlogPostInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt">;

const COLLECTION = "blog_posts";

export const subscribeToBlogPosts = (
  callback: (posts: BlogPost[]) => void
) => {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const posts = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as BlogPost[];
    callback(posts);
  });
};

export const createBlogPost = async (data: BlogPostInput) => {
  return addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

export const updateBlogPost = async (id: string, data: Partial<BlogPostInput>) => {
  return updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteBlogPost = async (id: string) => {
  return deleteDoc(doc(db, COLLECTION, id));
};

export const uploadBlogImage = async (file: File): Promise<string> => {
  const filename = `blog/${Date.now()}_${file.name}`;
  const storageRef = ref(storage, filename);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};
