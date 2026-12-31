import { openDB, type DBSchema } from 'idb'

interface StudyDb extends DBSchema {
  sessions: { key: string; value: unknown }
  answers: { key: string; value: unknown }
  progress: { key: string; value: unknown }
  preferences: { key: string; value: unknown }
}

const dbPromise = () =>
  openDB<StudyDb>('fiduciary-study', 1, {
    upgrade(db) {
      db.createObjectStore('sessions', { keyPath: 'id' })
      db.createObjectStore('answers', { keyPath: 'id' })
      db.createObjectStore('progress', { keyPath: 'questionId' })
      db.createObjectStore('preferences', { keyPath: 'id' })
    },
  })

export const studyDb = {
  async put(store: 'sessions' | 'answers' | 'progress' | 'preferences', value: unknown) {
    const db = await dbPromise()
    await db.put(store, value as never)
  },
  async getAll(store: 'sessions' | 'answers' | 'progress' | 'preferences') {
    const db = await dbPromise()
    return db.getAll(store)
  },
  async get(store: 'sessions' | 'answers' | 'progress' | 'preferences', key: string) {
    const db = await dbPromise()
    return db.get(store, key)
  },
}
