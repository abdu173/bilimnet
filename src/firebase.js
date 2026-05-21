import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, deleteDoc, collection, query, getDocs, onSnapshot } from "firebase/firestore";

// Өз конфигурацияңызды Firebase-тен алып, осында қойыңыз
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "bilimnet-app.firebaseapp.com",
  projectId: "bilimnet-app",
  storageBucket: "bilimnet-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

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
  snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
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
    snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
    callback(items);
  });
}