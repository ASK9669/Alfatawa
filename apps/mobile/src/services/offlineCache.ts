const DATABASE_NAME = 'alfataawaa-mobile'
const STORE_NAME = 'responses'
const DATABASE_VERSION = 1

let databasePromise: Promise<IDBDatabase> | undefined

function openDatabase(): Promise<IDBDatabase> {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION)

      request.onupgradeneeded = () => {
        request.result.createObjectStore(STORE_NAME)
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () =>
        reject(request.error ?? new Error('Could not open offline storage.'))
      request.onblocked = () =>
        reject(new Error('Offline storage upgrade is blocked.'))
    })
  }

  return databasePromise
}

export async function readCachedResponse<T>(
  key: string,
): Promise<T | undefined> {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readonly')
    const request = transaction.objectStore(STORE_NAME).get(key)

    request.onsuccess = () => resolve(request.result as T | undefined)
    request.onerror = () =>
      reject(request.error ?? new Error('Could not read offline storage.'))
  })
}

export async function writeCachedResponse(
  key: string,
  value: unknown,
): Promise<void> {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite')
    transaction.objectStore(STORE_NAME).put(value, key)
    transaction.oncomplete = () => resolve()
    transaction.onerror = () =>
      reject(transaction.error ?? new Error('Could not write offline storage.'))
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('Offline storage write was aborted.'))
  })
}
