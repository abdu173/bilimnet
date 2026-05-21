import { initializeApp } from "firebase/app";
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  collection,
  query,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

// ВСТАВЬ СВОЙ КОНФИГ СЮДА
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDuBp2v6SmLbmNsMT7tvDXcy3P8DK35fAI",
  authDomain: "bilimnet-kz-bb31a.firebaseapp.com",
  projectId: "bilimnet-kz-bb31a",
  storageBucket: "bilimnet-kz-bb31a.firebasestorage.app",
  messagingSenderId: "970174100317",
  appId: "1:970174100317:web:62d63a83fb76659b25aeb4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const COLLECTIONS = {
  USERS: "users",
  CLASSES: "classes",
  RESULTS: "results",
  TEST_SESSIONS: "testSessions",
  PENDING_TEACHERS: "pendingTeachers",
  LIVE_SESSIONS: "liveSessions",
  SCORE_EDITS: "scoreEdits",
};

export async function loadCollection(collName) {
  const q = query(collection(db, collName));
  const snap = await getDocs(q);
  const items = [];
  snap.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
  return items;
}

export async function saveDocument(collName, id, data) {
  await setDoc(doc(db, collName, id), data, { merge: true });
}

export async function deleteDocument(collName, id) {
  await deleteDoc(doc(db, collName, id));
}

export function listenCollection(collName, callback) {
  const q = query(collection(db, collName));
  return onSnapshot(q, (snap) => {
    const items = [];
    snap.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
    callback(items);
  });
}
