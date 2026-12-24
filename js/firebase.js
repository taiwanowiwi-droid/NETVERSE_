
    import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
    import {
      getAuth,
      signInWithEmailAndPassword,
      signInAnonymously,
      signInWithCustomToken,
      signOut,
      onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
    import {
      getFirestore,
      collection,
      doc,
      setDoc,
      deleteDoc,
      addDoc,
      onSnapshot
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
    import {
      getStorage,
      ref,
      uploadBytes,
      getDownloadURL,
      deleteObject
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-storage.js";

    // Konfigurasi web Firebase dibaca dari js/firebase-config.js.
    const appId = window.NETVERSE_APP_ID || 'netverse-tkj';
    const firebaseConfig = window.NETVERSE_FIREBASE_CONFIG || {};

    let app = null;
    let db = null;
    let auth = null;
    let storage = null;
    let firebaseReady = false;

    if (firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId) {
      try {
        app = initializeApp(firebaseConfig);
        db = getFirestore(app);
        auth = getAuth(app);
        storage = getStorage(app);
        firebaseReady = true;
      } catch (e) {
        console.warn("Inisialisasi Firebase gagal:", e);
      }
    }

    // Expose helper Firebase ke scope global agar terhubung mulus dengan script utama NETVERSE
    window.NETVERSE_FB = {
      isReady: () => firebaseReady,
      appId,
      getAuth: () => auth,
      getDb: () => db,
      getStorage: () => storage,
      currentUser: () => auth?.currentUser || null,
      isAdmin: () => Boolean(auth?.currentUser && !auth.currentUser.isAnonymous),

      async initSession(onCatalogUpdate, onLibraryUpdate, onVisitsUpdate, onAuthChange) {
        if (!firebaseReady) return false;

        // RULE 3: Auth sebelum query Firestore
        try {
          if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
            await signInWithCustomToken(auth, __initial_auth_token);
          } else if (!auth.currentUser) {
            await signInAnonymously(auth);
          }
        } catch (err) {
          console.warn("Auth anonim gagal:", err.message);
        }

        onAuthStateChanged(auth, (user) => {
          onAuthChange?.(user);
        });

        if (!auth.currentUser) return false;

        // RULE 1 & 2: Strict path publik & tanpa compound query
        const catalogCol = collection(db, 'artifacts', appId, 'public', 'data', 'catalog');
        onSnapshot(catalogCol, (snap) => {
          const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          onCatalogUpdate?.(items);
        }, (err) => console.warn("Snapshot katalog error:", err));

        const libraryCol = collection(db, 'artifacts', appId, 'public', 'data', 'library');
        onSnapshot(libraryCol, (snap) => {
          const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          onLibraryUpdate?.(items);
        }, (err) => console.warn("Snapshot perpustakaan error:", err));

        const visitsCol = collection(db, 'artifacts', appId, 'public', 'data', 'visits');
        onSnapshot(visitsCol, (snap) => {
          const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          onVisitsUpdate?.(items);
        }, (err) => console.warn("Snapshot statistik error:", err));

        return true;
      },

      async loginAdmin(email, password) {
        if (!firebaseReady) throw new Error("Firebase belum dikonfigurasi.");
        const cred = await signInWithEmailAndPassword(auth, email, password);
        return cred.user;
      },

      async logoutAdmin() {
        if (!firebaseReady) return;
        await signOut(auth);
        await signInAnonymously(auth);
      },

      async uploadFile(folder, file) {
        if (!firebaseReady || !storage) throw new Error("Firebase Storage belum aktif.");
        if (!this.isAdmin()) throw new Error("Hanya admin terautentikasi yang dapat mengunggah file.");
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const path = `artifacts/${appId}/public/${folder}/${Date.now()}_${safeName}`;
        const storageRef = ref(storage, path);
        await uploadBytes(storageRef, file, { contentType: file.type });
        const url = await getDownloadURL(storageRef);
        return { url, path };
      },

      async deleteFileByPath(storagePath) {
        if (!firebaseReady || !storage || !storagePath) return;
        try {
          await deleteObject(ref(storage, storagePath));
        } catch (err) {
          console.warn("Gagal menghapus file lama di Storage:", err.message);
        }
      },

      async saveCatalogItem(payload) {
        if (!firebaseReady || !this.isAdmin()) throw new Error("Akses admin diperlukan.");
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'catalog', payload.id), payload);
      },

      async deleteCatalogItem(id) {
        if (!firebaseReady || !this.isAdmin()) throw new Error("Akses admin diperlukan.");
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'catalog', id));
      },

      async saveLibraryItem(payload) {
        if (!firebaseReady || !this.isAdmin()) throw new Error("Akses admin diperlukan.");
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'library', payload.id), payload);
      },

      async deleteLibraryItem(id, storagePath) {
        if (!firebaseReady || !this.isAdmin()) throw new Error("Akses admin diperlukan.");
        if (storagePath) await this.deleteFileByPath(storagePath);
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'library', id));
      },

      async recordVisit(pageLabel, date, time) {
        if (!firebaseReady || !auth.currentUser) return;
        try {
          await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'visits'), {
            page: pageLabel,
            date,
            time,
            timestamp: Date.now()
          });
        } catch (err) {
          console.warn("Gagal mencatat kunjungan ke Firestore:", err.message);
        }
      }
    };

    window.dispatchEvent(new Event('netverse-firebase-ready'));
  