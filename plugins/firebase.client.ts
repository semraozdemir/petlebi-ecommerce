import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  configured: boolean
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
}

function isRealConfigValue(val: string | undefined): boolean {
  if (!val) return false
  const trimmed = val.trim()
  if (!trimmed) return false
  if (trimmed.startsWith('your_') || trimmed.includes('000000000000')) return false
  return true
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const pub = config.public

  const apiKey = String(pub.firebaseApiKey || '')
  const projectId = String(pub.firebaseProjectId || '')
  const configured = isRealConfigValue(apiKey) && isRealConfigValue(projectId)

  let services: FirebaseServices = {
    configured: false,
    app: null,
    auth: null,
    db: null
  }

  if (configured) {
    try {
      const existing = getApps()[0]
      const app =
        existing ??
        initializeApp({
          apiKey,
          authDomain: String(pub.firebaseAuthDomain || `${projectId}.firebaseapp.com`),
          projectId,
          storageBucket: String(pub.firebaseStorageBucket || `${projectId}.appspot.com`),
          messagingSenderId: String(pub.firebaseMessagingSenderId || ''),
          appId: String(pub.firebaseAppId || '')
        })

      services = {
        configured: true,
        app,
        auth: getAuth(app),
        db: getFirestore(app)
      }
    } catch (err) {
      console.warn('[Firebase] Başlatılamadı, yerel demo deposu kullanılacak:', err)
    }
  }

  return {
    provide: {
      firebase: services
    }
  }
})
