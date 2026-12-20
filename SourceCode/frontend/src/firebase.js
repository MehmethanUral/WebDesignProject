import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Firebase web yapılandırması (Firebase Console > Proje ayarları > Web uygulaması).
// Not: Bu bilgiler gizli değildir, her web uygulamasında tarayıcıya gönderilir.
// Asıl güvenlik backend'de token doğrulaması ile sağlanır.
// Gizli olan dosya backend'deki firebase-service-account.json'dur.
const firebaseConfig = {
  apiKey: 'AIzaSyA6mUVahbYrcIUyR5C5nCpqPQhKdd-1uqo',
  authDomain: 'ayrac-26165.firebaseapp.com',
  projectId: 'ayrac-26165',
  storageBucket: 'ayrac-26165.firebasestorage.app',
  messagingSenderId: '795958020471',
  appId: '1:795958020471:web:c175709b9d33f9290b7972',
}

const app = initializeApp(firebaseConfig)

// Giriş/kayıt işlemleri bu nesne üzerinden yapılacak.
export const auth = getAuth(app)
