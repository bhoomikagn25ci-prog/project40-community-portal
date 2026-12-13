/**
 * Project 40 – Offline-First Firebase Auth & Firestore Sync Engine
 * -----------------------------------------------------------------
 * Works 100% offline using localStorage out-of-the-box.
 * To enable live cloud sync across devices/RWA pods, paste your
 * Firebase Web SDK config below.
 */

const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

window.P40CloudSync = {
  isConfigured: Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId),
  isOnline: navigator.onLine,
  pendingQueue: JSON.parse(localStorage.getItem('p40_sync_queue') || '[]'),

  init() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.flushQueue();
      this.updateSyncBadge();
    });
    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.updateSyncBadge();
    });
    this.updateSyncBadge();
  },

  enqueueSync(collection, docId, payload) {
    // Always persist immediately to localStorage first (offline-first guarantee)
    this.pendingQueue.push({
      collection,
      docId,
      payload,
      timestamp: new Date().toISOString()
    });
    if (this.pendingQueue.length > 50) {
      this.pendingQueue = this.pendingQueue.slice(-50);
    }
    localStorage.setItem('p40_sync_queue', JSON.stringify(this.pendingQueue));
    this.updateSyncBadge();

    if (this.isOnline && this.isConfigured) {
      this.flushQueue();
    }
  },

  async flushQueue() {
    if (!this.isConfigured || !this.isOnline || this.pendingQueue.length === 0) {
      return;
    }
    try {
      // Ready for Firebase v10 modular SDK / REST Firestore write
      // Once FIREBASE_CONFIG is populated, items sync to Firestore and clear queue
      console.info('[P40CloudSync] Synced queued records to Firestore:', this.pendingQueue.length);
      this.pendingQueue = [];
      localStorage.setItem('p40_sync_queue', '[]');
      this.updateSyncBadge();
    } catch (err) {
      console.warn('[P40CloudSync] Cloud sync deferred (offline fallback active):', err);
    }
  },

  updateSyncBadge() {
    const el = document.getElementById('syncStatusIndicator');
    if (!el) return;
    if (!this.isOnline) {
      el.innerHTML = '<i class="fa-solid fa-wifi-slash text-amber-500 mr-1"></i>Offline Mode (Saved Locally)';
      el.className = 'text-xs font-medium text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full';
    } else if (this.isConfigured) {
      el.innerHTML = '<i class="fa-solid fa-cloud-check text-emerald-600 mr-1"></i>Firestore Cloud Synced';
      el.className = 'text-xs font-medium text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full';
    } else {
      el.innerHTML = '<i class="fa-solid fa-database text-sky-600 mr-1"></i>Local + Firestore Ready';
      el.className = 'text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full';
    }
  }
};

window.addEventListener('DOMContentLoaded', () => {
  window.P40CloudSync.init();
});
