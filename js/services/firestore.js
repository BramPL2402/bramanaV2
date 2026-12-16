/* ============================================================
   BRAMANA — Wrapper Firestore (operaciones CRUD + listeners)
   ============================================================ */

import {
  db,
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from '../firebase-config.js';

export const firestore = {
  /* ── Documentos ── */
  async set(path, data) {
    const ref = doc(db, path);
    await setDoc(ref, { ...data, updatedAt: serverTimestamp() });
    return ref.id;
  },

  async get(path) {
    const snap = await getDoc(doc(db, path));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  async update(path, data) {
    await updateDoc(doc(db, path), { ...data, updatedAt: serverTimestamp() });
  },

  async remove(path) {
    await deleteDoc(doc(db, path));
  },

  /* ── Colecciones ── */
  async add(path, data) {
    const ref = await addDoc(collection(db, path), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return ref.id;
  },

  async queryCollection(path, constraints = []) {
    const ref = collection(db, path);
    const q = query(ref, ...constraints);
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  },

  /* ── Listener en tiempo real ── */
  subscribe(path, cb, constraints = []) {
    const ref = collection(db, path);
    const q = query(ref, ...constraints);
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      cb(items);
    });
    return unsub;
  },

  subscribeDoc(path, cb) {
    const unsub = onSnapshot(doc(db, path), (snap) => {
      cb(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    });
    return unsub;
  }
};