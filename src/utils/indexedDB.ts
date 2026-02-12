export const initDB = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('BakeryPOS_Offline', 1);

        request.onupgradeneeded = (event: any) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('pendingOrders')) {
                db.createObjectStore('pendingOrders', { keyPath: 'id', autoIncrement: true });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
};

export const saveOrderOffline = async (order: any) => {
    const db: any = await initDB();
    const tx = db.transaction('pendingOrders', 'readwrite');
    const store = tx.objectStore('pendingOrders');
    store.add({ ...order, timestamp: new Date().toISOString() });
    return tx.complete;
};
