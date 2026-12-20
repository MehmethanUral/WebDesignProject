import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../firebase'
import api from '../api/client'

const AuthContext = createContext(null)

/**
 * Giriş durumunu tüm uygulamaya dağıtır.
 * firebaseUser: Firebase'deki kullanıcı, profile: backend'den gelen bilgi (rol dahil).
 */
export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Sayfa yenilense bile Firebase oturumu hatırlar; burada dinliyoruz.
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const res = await api.get('/auth/me')
          setProfile(res.data)
        } catch {
          setProfile(null)
        }
      } else {
        setProfile(null)
      }
      setLoading(false)
    })
  }, [])

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)

  const register = async (name, email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    await cred.user.getIdToken(true) // isim token'a yansısın
    const res = await api.get('/auth/me')
    setProfile(res.data)
  }

  const logout = () => signOut(auth)

  const value = {
    user: profile,
    isAdmin: profile?.role === 'ADMIN',
    loading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}

/** Firebase hata kodlarını Türkçe mesaja çevirir. */
export function authErrorMessage(err) {
  const messages = {
    'auth/invalid-credential': 'E-posta veya şifre hatalı.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
    'auth/email-already-in-use': 'Bu e-posta ile zaten bir hesap var.',
    'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı, biraz sonra tekrar deneyin.',
    'auth/network-request-failed': 'İnternet bağlantınızı kontrol edin.',
  }
  return messages[err?.code] || 'Bir hata oluştu, tekrar deneyin.'
}
